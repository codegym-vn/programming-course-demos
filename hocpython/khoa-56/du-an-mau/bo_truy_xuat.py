"""Bước 2: Hybrid Search kết hợp BM25 Sparse + Vector TF-IDF/Embedding + RRF."""
import hashlib
import json
import math
import re
from pathlib import Path
from rank_bm25 import BM25Okapi
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity as sk_cosine


def tach_tu_chuan(van_ban):
    """Tokenizer giữ nguyên mã gạch nối (bm-tc-04, qt-tc-02) và con số."""
    chu = str(van_ban or "").lower()
    return re.findall(r"[a-z0-9à-ỹ]+(?:-[a-z0-9à-ỹ]+)*", chu, flags=re.IGNORECASE)


def cosine_similarity(vec_a, vec_b):
    """Tính Cosine Similarity bằng thư viện math chuẩn, trả 0.0 nếu vector rỗng."""
    if not vec_a or not vec_b or len(vec_a) != len(vec_b):
        return 0.0
    tu = sum(a * b for a, b in zip(vec_a, vec_b))
    na = math.sqrt(sum(a * a for a in vec_a))
    nb = math.sqrt(sum(b * b for b in vec_b))
    if na == 0.0 or nb == 0.0:
        return 0.0
    return tu / (na * nb)


def gop_hang_rrf(ds_bm25, ds_vector, k=60):
    """Reciprocal Rank Fusion trên 2 danh sách chunk_id đã xếp hạng."""
    diem = {}
    for rank, cid in enumerate(ds_bm25, 1):
        diem[cid] = diem.get(cid, 0.0) + 1.0 / (k + rank)
    for rank, cid in enumerate(ds_vector, 1):
        diem[cid] = diem.get(cid, 0.0) + 1.0 / (k + rank)
    return sorted(diem.items(), key=lambda x: x[1], reverse=True)


class HybridRetriever:
    """Bộ truy xuất kép kết hợp BM25 và Vector TF-IDF (kèm cache SHA-256)."""

    def __init__(self, kho_chunks, cache_path=None):
        self.chunks = kho_chunks
        self.by_id = {c["chunk_id"]: c for c in kho_chunks}
        self.corpus_tokens = [tach_tu_chuan(c["noi_dung"]) for c in kho_chunks]
        self.bm25 = BM25Okapi(self.corpus_tokens) if kho_chunks else None

        texts = [c["noi_dung"] for c in kho_chunks]
        self.vec_word = TfidfVectorizer(tokenizer=tach_tu_chuan, token_pattern=None)
        self.mat_word = self.vec_word.fit_transform(texts) if texts else None

        if cache_path:
            sig = hashlib.sha256(json.dumps(texts, ensure_ascii=False).encode()).hexdigest()
            Path(cache_path).write_text(
                json.dumps({"sha256": sig, "so_chunk": len(kho_chunks), "vocab_size": len(self.vec_word.vocabulary_)}, indent=2),
                encoding="utf-8",
            )

    def search_bm25(self, query, top_k=5):
        if not self.bm25:
            return []
        q_toks = tach_tu_chuan(query)
        scores = self.bm25.get_scores(q_toks)
        ranked = sorted(
            [(self.chunks[i]["chunk_id"], float(scores[i])) for i in range(len(self.chunks))],
            key=lambda x: x[1],
            reverse=True,
        )
        return ranked[:top_k]

    def search_vector(self, query, top_k=5):
        if self.mat_word is None:
            return []
        q_vec = self.vec_word.transform([query])
        sims = sk_cosine(q_vec, self.mat_word).flatten()
        ranked = sorted(
            [(self.chunks[i]["chunk_id"], float(sims[i])) for i in range(len(self.chunks))],
            key=lambda x: x[1],
            reverse=True,
        )
        return ranked[:top_k]

    def search(self, query, mode="hybrid", top_k=3):
        bm25_all = self.search_bm25(query, top_k=len(self.chunks))
        vec_all = self.search_vector(query, top_k=len(self.chunks))
        bm25_map = dict(bm25_all)
        vec_map = dict(vec_all)

        if mode == "vector":
            picked = vec_all[:top_k]
        elif mode == "bm25":
            picked = bm25_all[:top_k]
        else:
            bm25_ids = [cid for cid, sc in bm25_all if sc > 0][:10]
            vec_ids = [cid for cid, sc in vec_all if sc > 0][:10]
            picked = gop_hang_rrf(bm25_ids, vec_ids, k=60)[:top_k]

        q_toks = set(tach_tu_chuan(query))
        unseen_idf = math.log(len(self.chunks) + 1) if self.chunks else 1.0
        idf_map = self.bm25.idf if self.bm25 else {}
        idf_sum_q = sum(idf_map.get(t, unseen_idf) for t in q_toks)

        ket_qua = []
        for cid, score in picked:
            c = dict(self.by_id[cid])
            c_toks = set(tach_tu_chuan(c["noi_dung"]))
            idf_hit = sum(idf_map.get(t, 0.0) for t in (q_toks & c_toks))
            c["score"] = round(float(score), 6)
            c["bm25_raw"] = round(bm25_map.get(cid, 0.0), 4)
            c["vector_raw"] = round(vec_map.get(cid, 0.0), 4)
            c["idf_cov"] = round(idf_hit / idf_sum_q, 4) if idf_sum_q else 0.0
            ket_qua.append(c)
        return ket_qua
