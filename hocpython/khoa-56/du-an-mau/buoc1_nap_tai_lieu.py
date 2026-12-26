"""Bước 1: Đọc PDF/Markdown nội bộ Sao Việt, chunking giữ ngữ cảnh và xuất kho_chunks.json."""
import json
import re
from pathlib import Path
import pdfplumber


def tach_cau_thong_minh(van_ban):
    """Tách câu tiếng Việt giữ nguyên 'Điều N.', mục 1-2 số và số tiền có dấu chấm."""
    tam = re.sub(r"\s+", " ", van_ban).strip()
    if not tam:
        return []
    tam = re.sub(r"(Điều\s+\d+)\.", r"\1<DOT>", tam)
    tam = re.sub(r"(?:(?<=^)|(?<=\s))(\d{1,2})\.", r"\1<DOT>", tam)
    parts = re.split(r"(?<=[.!?])\s+", tam)
    return [p.replace("<DOT>", ".").strip() for p in parts if p.replace("<DOT>", ".").strip()]


def cat_chunk_co_goi(ds_cau, max_chars=450, overlap_cau=1):
    """Gom các câu hoàn chỉnh theo max_chars và gối đầu overlap_cau câu cuối."""
    if not ds_cau:
        return []
    chunks, buf = [], []
    for cau in ds_cau:
        cau = cau.strip()
        if not cau:
            continue
        thu = " ".join(buf + [cau])
        if buf and len(thu) > max_chars:
            chunks.append(" ".join(buf))
            buf = buf[-overlap_cau:] if overlap_cau > 0 else []
        buf.append(cau)
    if buf:
        chunks.append(" ".join(buf))
    return chunks


def tach_markdown_theo_muc(md_text):
    """Tách Markdown theo heading '## ' giữ nguyên tên mục làm ngữ cảnh."""
    muc_list, tieu_de, dong_tam = [], "Giới thiệu", []
    for line in md_text.splitlines():
        s = line.strip()
        if s.startswith("## "):
            nd = "\n".join(dong_tam).strip()
            if nd:
                muc_list.append((tieu_de, nd))
            tieu_de = s[3:].strip()
            dong_tam = []
        elif s and not s.startswith("# "):
            dong_tam.append(s)
    nd = "\n".join(dong_tam).strip()
    if nd:
        muc_list.append((tieu_de, nd))
    return muc_list


def chuan_hoa_kho_chunks(raw_list):
    """Lọc rác < 15 ký tự, khử trùng và cấp mã C001, C002..."""
    seen, kq = set(), []
    for item in raw_list:
        nd = " ".join(str(item.get("noi_dung", "")).split())
        if len(nd) < 15 or nd in seen:
            continue
        seen.add(nd)
        kq.append({
            "chunk_id": f"C{len(kq) + 1:03d}",
            "ten_file": item["ten_file"],
            "nguon": item["nguon"],
            "noi_dung": nd,
        })
    return kq


def doc_pdf_sach(pdf_path):
    """Đọc PDF nối mạch văn qua trang và biến bảng thành câu ngữ nghĩa."""
    raw_chunks = []
    with pdfplumber.open(pdf_path) as pdf:
        pages_text = [(p.extract_text() or "").replace("\u00d0", "Đ").strip() for p in pdf.pages]
        # Ghép toàn bộ text PDF (giữ dấu cách nối ở cuối trang bị ngắt lửng câu)
        text_gop = " ".join(pages_text)
        cau_list = tach_cau_thong_minh(text_gop)
        for ch in cat_chunk_co_goi(cau_list, max_chars=450, overlap_cau=1):
            raw_chunks.append({
                "ten_file": pdf_path.name,
                "nguon": f"Nội dung PDF ({len(pdf.pages)} trang)",
                "noi_dung": ch,
            })
        # Trích riêng bảng định mức thành từng câu self-contained
        for p_idx, page in enumerate(pdf.pages, 1):
            for tbl in page.extract_tables():
                if not tbl or len(tbl) < 2:
                    continue
                headers = [str(c or "").replace("\n", " ").strip() for c in tbl[0]]
                for row in tbl[1:]:
                    cap = [f"{headers[i]}: {str(row[i] or '').strip()}" for i in range(min(len(headers), len(row))) if str(row[i] or "").strip()]
                    if cap:
                        raw_chunks.append({
                            "ten_file": pdf_path.name,
                            "nguon": f"Trang {p_idx} · Bảng chi tiết",
                            "noi_dung": " | ".join(cap) + ".",
                        })
    return raw_chunks


def nap_kho_tai_lieu(thu_muc_du_lieu, tep_ra=None):
    """Nạp toàn bộ PDF & Markdown trong thư mục dữ liệu thành kho chunk sạch."""
    data_dir = Path(thu_muc_du_lieu)
    raw = []
    for p in sorted(data_dir.iterdir()):
        if p.suffix.lower() == ".pdf":
            raw.extend(doc_pdf_sach(p))
        elif p.suffix.lower() == ".md":
            md = p.read_text(encoding="utf-8")
            for tieu_de, noi_dung in tach_markdown_theo_muc(md):
                cau_list = tach_cau_thong_minh(noi_dung)
                for ch in cat_chunk_co_goi(cau_list, max_chars=450, overlap_cau=1):
                    raw.append({
                        "ten_file": p.name,
                        "nguon": tieu_de,
                        "noi_dung": f"[{tieu_de}] {ch}",
                    })
    kho = chuan_hoa_kho_chunks(raw)
    if tep_ra:
        Path(tep_ra).write_text(json.dumps(kho, ensure_ascii=False, indent=2), encoding="utf-8")
    return kho


if __name__ == "__main__":
    base = Path(__file__).resolve().parent
    kho = nap_kho_tai_lieu(base.parent / "du-lieu", base / "kho_chunks.json")
    print(f"Đã nạp {len(kho)} chunk sạch vào kho_chunks.json")
