"""Bước 4: Đánh giá RAG toàn diện (Recall@K, MRR, Answer Pass, Refusal Accuracy, p95)."""
import json
from pathlib import Path
from rag_pipeline import chay_rag_mot_cau


def kiem_tra_tu_khoa_dap_an(cau_tra_loi, tu_khoa_list):
    if not tu_khoa_list:
        return 100.0
    th = cau_tra_loi.lower()
    co = sum(1 for kw in tu_khoa_list if kw.lower() in th)
    return round(co * 100 / len(tu_khoa_list), 2)


def tinh_recall_va_mrr(ds_eval):
    hop_le = [(exp, ret) for exp, ret in ds_eval if exp is not None]
    if not hop_le:
        return 0.0, 0.0
    recalls, rrs = [], []
    for exp, ret in hop_le:
        if exp in ret:
            recalls.append(1.0)
            rrs.append(1.0 / (ret.index(exp) + 1))
        else:
            recalls.append(0.0)
            rrs.append(0.0)
    return round(sum(recalls) / len(hop_le), 4), round(sum(rrs) / len(hop_le), 4)


def phan_loai_loi_rag(answerable, expected_doc, retrieved_docs, da_tu_choi, kw_pct):
    if not answerable:
        return "DAT" if da_tu_choi else "HALLUCINATION"
    if expected_doc not in retrieved_docs:
        return "RETRIEVAL_MISS"
    if da_tu_choi:
        return "FALSE_REFUSAL"
    if kw_pct < 50.0:
        return "INCOMPLETE_ANSWER"
    return "DAT"


def chay_eval_bo_test(retriever, eval_path, mode="hybrid", top_k=3):
    dataset = json.loads(Path(eval_path).read_text(encoding="utf-8"))
    chi_tiet, cap_retrieval, lat_list = [], [], []
    dem_bay, bay_tu_choi, ans_ok = 0, 0, 0

    for item in dataset:
        trace = chay_rag_mot_cau(retriever, item["question"], mode=mode, top_k=top_k)
        ret_docs = [c["ten_file"] for c in trace["retrieved"]]
        cap_retrieval.append((item["expected_doc"], ret_docs))
        kw_pct = kiem_tra_tu_khoa_dap_an(trace["answer"], item["expected_keywords"])
        nhan = phan_loai_loi_rag(item["answerable"], item["expected_doc"], ret_docs, trace["da_tu_choi"], kw_pct)

        if item["answerable"]:
            if nhan == "DAT":
                ans_ok += 1
        else:
            dem_bay += 1
            if trace["da_tu_choi"]:
                bay_tu_choi += 1

        lat_list.append(trace["latency_ms"])
        chi_tiet.append({
            "id": item["id"],
            "answerable": item["answerable"],
            "expected_doc": item["expected_doc"],
            "retrieved_docs": ret_docs,
            "citations": trace["citations"],
            "da_tu_choi": trace["da_tu_choi"],
            "kw_pct": kw_pct,
            "nhan_loi": nhan,
        })

    recall, mrr = tinh_recall_va_mrr(cap_retrieval)
    sap_xep = sorted(lat_list)
    p95 = sap_xep[int(0.95 * (len(sap_xep) - 1))] if sap_xep else 0.0
    tong_answerable = sum(1 for x in dataset if x["answerable"])
    return {
        "mode": mode,
        "recall_at_k": recall,
        "mrr": mrr,
        "answer_pass_rate": round(ans_ok / tong_answerable, 4) if tong_answerable else 0.0,
        "refusal_accuracy": round(bay_tu_choi / dem_bay, 4) if dem_bay else 1.0,
        "p95_ms": p95,
        "chi_tiet": chi_tiet,
    }
