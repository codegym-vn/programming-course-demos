"""Chọn đúng tệp để nén bài nộp thành bai-nop.zip.

uv run dong_goi.py               nén bài nộp
uv run dong_goi.py --mang-di     nén trọn mã nguồn để mang sang máy khác

Người chấm chỉ đọc tệp chữ, tối đa 30 tệp, 12.000 kí tự đầu mỗi tệp và
60.000 kí tự tổng cộng. Chương trình này bỏ môi trường ảo, kho, dữ liệu,
nhật ký và các tệp khoá học phát sẵn, rồi báo nếu bài còn quá lớn.
"""
import argparse
import sys
import zipfile
from pathlib import Path

GOC = Path(__file__).resolve().parent
DUOI = {".py", ".sql", ".yml", ".yaml", ".md", ".toml", ".txt"}
BO_THU_MUC = {"target", "logs", "dbt_packages", "dbt_internal_packages",
              "__pycache__", "du-lieu", "bao-cao", "tam", "venv", "env"}
PHAT_SAN = {"sinh_du_lieu.py", "gay_loi.py", "hoi.py", "bx.py", "dong_goi.py"}
SO_TEP, MOI_TEP, TONG = 30, 12_000, 60_000


def chon(goc, mang_di=False, kem=()):
    ra = []
    for f in sorted(goc.rglob("*")):
        rel = f.relative_to(goc)
        if not f.is_file() or any(p.startswith(".") or p in BO_THU_MUC for p in rel.parts):
            continue
        if mang_di:
            if f.suffix in DUOI or f.name == "uv.lock":
                ra.append(rel)
        elif rel.as_posix() in kem or f.name in kem:
            ra.append(rel)
        elif f.suffix in DUOI and f.name not in PHAT_SAN and rel.parts[0] != "lab":
            ra.append(rel)
    return ra


def doc_chu(tep):
    """Trả về (nội dung, có phải đổi mã không). PowerShell cũ hay ghi UTF-16."""
    b = tep.read_bytes()
    if b[:2] in (b"\xff\xfe", b"\xfe\xff"):
        return b.decode("utf-16"), True
    try:
        return b.decode("utf-8-sig"), b[:3] == b"\xef\xbb\xbf"
    except UnicodeDecodeError:
        return b.decode("cp1252", errors="replace"), True


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    p = argparse.ArgumentParser(description="Nén bài nộp")
    p.add_argument("--mang-di", action="store_true", help="nén trọn mã nguồn, không phải bài nộp")
    p.add_argument("--kem", nargs="*", default=[], help="thêm tệp mặc định bị bỏ")
    p.add_argument("--ra", help="tên tệp zip")
    a = p.parse_args()
    ra = GOC / (a.ra or ("mang-di.zip" if a.mang_di else "bai-nop.zip"))
    tep = chon(GOC, a.mang_di, a.kem)
    canh_bao, tong = [], 0
    with zipfile.ZipFile(ra, "w", zipfile.ZIP_DEFLATED) as z:
        for rel in tep:
            chu, doi = doc_chu(GOC / rel)
            z.writestr(rel.as_posix(), chu.encode("utf-8"))
            tong += len(chu)
            print(f"  {len(chu):>7,}  {rel.as_posix()}")
            if doi:
                canh_bao.append(f"{rel.as_posix()} không phải UTF-8, đã đổi trong bản nén")
            if len(chu) > MOI_TEP and not a.mang_di:
                canh_bao.append(f"{rel.as_posix()} dài {len(chu):,} kí tự, "
                                f"người chấm chỉ đọc {MOI_TEP:,} kí tự đầu")
    print(f"{ra.name}: {len(tep)} tệp, {tong:,} kí tự, {ra.stat().st_size / 1000:.0f} KB")
    if not a.mang_di:
        if len(tep) > SO_TEP:
            canh_bao.append(f"có {len(tep)} tệp, người chấm chỉ đọc {SO_TEP}: bớt tệp không cần")
        if tong > TONG:
            canh_bao.append(f"tổng {tong:,} kí tự, người chấm chỉ đọc {TONG:,}")
        co = {t.as_posix() for t in tep}
        canh_bao += [f"chưa có {t}" for t in ("README.md", "ket-qua.md") if t not in co]
    for c in canh_bao:
        print("CẢNH BÁO:", c)
    if not canh_bao:
        print("Không có cảnh báo.")


if __name__ == "__main__":
    main()
