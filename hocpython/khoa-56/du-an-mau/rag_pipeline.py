"""Bước 3: Pipeline sinh câu trả lời có trích dẫn & Guardrail chống ảo giác."""
import re
import time

CAU_TU_CHOI_CHUAN = "Tôi không tìm thấy thông tin này trong tài liệu nội bộ được cung cấp."


def dung_prompt_rag(cau_hoi, ds_chunks):
    """Gắn thẻ [chunk_id | ten_file] cho từng chunk và tạo Prompt ép trích dẫn."""
    ngu_canh = "\n".join(
        f"[{c['chunk_id']} | {c['ten_file']} | {c['nguon']}] {c['noi_dung']}"
        for c in ds_chunks
    )
    return (
        "Bạn là Trợ lý Tài liệu Nội bộ Công ty Sao Việt.\n"
        "LUẬT BẮT BUỘC:\n"
        "1. Chỉ trả lời dựa trên NGỮ CẢNH dưới đây.\n"
        "2. Mọi thông tin khẳng định phải kèm mã trích dẫn dạng [C001].\n"
        f"3. Nếu ngữ cảnh không chứa đáp án, trả đúng câu: '{CAU_TU_CHOI_CHUAN}'\n\n"
        f"NGỮ CẢNH:\n{ngu_canh}\n\n"
        f"CÂU HỎI: {cau_hoi}"
    )


def kiem_tra_nguong_tu_choi(ds_chunks, nguong_bm25=1.2, nguong_vec=0.14, nguong_cov=0.36):
    """Chặn trước khi sinh nếu chunk không đạt độ phủ ngữ nghĩa/từ khoá (IDF Coverage)."""
    dat = [
        c for c in ds_chunks
        if (c.get("bm25_raw", 0.0) >= nguong_bm25 or c.get("vector_raw", 0.0) >= nguong_vec)
        and c.get("idf_cov", 1.0) >= nguong_cov
    ]
    if not dat:
        return False, []
    return True, dat


def kiem_tra_trich_dan(cau_tra_loi, tap_id_hop_le):
    """Rút toàn bộ thẻ [C...] và tách nhóm hợp lệ vs bịa đặt."""
    found = re.findall(r"\[(C\d+)\]", cau_tra_loi)
    hop_le = [cid for cid in found if cid in tap_id_hop_le]
    bia_dat = [cid for cid in found if cid not in tap_id_hop_le]
    return hop_le, bia_dat


def hau_kiem_guardrail(cau_tra_loi, tap_id_hop_le):
    """Kiểm tra phản hồi cuối cùng trước khi trả ra người dùng."""
    if CAU_TU_CHOI_CHUAN.lower() in cau_tra_loi.lower():
        return {"hop_le": True, "da_tu_choi": True, "citations": [], "ly_do": "Từ chối an toàn"}
    hop_le, bia_dat = kiem_tra_trich_dan(cau_tra_loi, tap_id_hop_le)
    if bia_dat:
        return {"hop_le": False, "da_tu_choi": True, "citations": [], "ly_do": f"Phát hiện trích dẫn giả: {bia_dat}"}
    if not hop_le:
        return {"hop_le": False, "da_tu_choi": True, "citations": [], "ly_do": "Thiếu thẻ trích dẫn nguồn"}
    return {"hop_le": True, "da_tu_choi": False, "citations": list(dict.fromkeys(hop_le)), "ly_do": "Đạt kiểm định"}


def bo_sinh_grounded_offline(cau_hoi, chunks_dat):
    """Offline Grounded Extractor (0đ API): tổng hợp câu trả lời bám sát chunk truy xuất."""
    noi_bat = []
    for c in chunks_dat[:2]:
        noi_bat.append(f"{c['noi_dung']} [{c['chunk_id']}]")
    return "Theo tài liệu nội bộ: " + " ".join(noi_bat)


def chay_rag_mot_cau(retriever, cau_hoi, mode="hybrid", top_k=3):
    """Chạy đầy đủ Retrieval -> Threshold Guardrail -> Sinh -> Citation Verifier -> Trace."""
    t0 = time.perf_counter()
    ds_chunks = retriever.search(cau_hoi, mode=mode, top_k=top_k)
    du_tin_cay, chunks_dat = kiem_tra_nguong_tu_choi(ds_chunks)
    if not du_tin_cay:
        ms = round((time.perf_counter() - t0) * 1000, 2)
        return {
            "cau_hoi": cau_hoi,
            "answer": CAU_TU_CHOI_CHUAN,
            "da_tu_choi": True,
            "citations": [],
            "retrieved": ds_chunks,
            "latency_ms": ms,
        }

    prompt = dung_prompt_rag(cau_hoi, chunks_dat)
    raw_answer = bo_sinh_grounded_offline(cau_hoi, chunks_dat)
    tap_hop_le = {c["chunk_id"] for c in chunks_dat}
    check = hau_kiem_guardrail(raw_answer, tap_hop_le)
    final_answer = raw_answer if check["hop_le"] else CAU_TU_CHOI_CHUAN
    ms = round((time.perf_counter() - t0) * 1000, 2)
    return {
        "cau_hoi": cau_hoi,
        "prompt": prompt,
        "answer": final_answer,
        "da_tu_choi": check["da_tu_choi"],
        "citations": check["citations"],
        "retrieved": chunks_dat,
        "latency_ms": ms,
    }
