"""Dựng ba gói .zip phát cho học viên từ khung/.   python nen/dung_goi.py [thư mục ra]
Mỗi gói là một thư mục tên riêng, nên giải nén gói sau không đè lên bài của gói trước."""
import sys
import zipfile
from pathlib import Path

NEN = Path(__file__).resolve().parent
KHUNG = NEN / "khung"
CHUNG = {"chang-1": ["kiem_tra_may.py", "dong_goi.py", "so_lieu.py"],
         "chang-2": ["kiem_tra_may.py", "dong_goi.py", "so_lieu.py", "chep_bai_cu.py"],
         "do-an": ["kiem_tra_may.py", "dong_goi.py", "so_lieu.py", "chep_bai_cu.py"]}


def dung(ra):
    ra = Path(ra)
    ra.mkdir(parents=True, exist_ok=True)
    for bai, chung in CHUNG.items():
        tep = {p.relative_to(KHUNG / bai).as_posix(): p for p in sorted((KHUNG / bai).rglob("*"))
               if p.is_file() and "__pycache__" not in p.parts and not p.name.startswith(".")}
        tep |= {t: KHUNG / "chung" / t for t in chung}
        with zipfile.ZipFile(ra / f"du-an-{bai}.zip", "w", zipfile.ZIP_DEFLATED) as z:
            for ten, p in sorted(tep.items()):
                b = p.read_bytes()
                # Excel cần dấu hiệu UTF-8 ở đầu .csv; ngày cố định để hai lần dựng giống nhau
                b = b"\xef\xbb\xbf" + b if p.suffix == ".csv" and b[:3] != b"\xef\xbb\xbf" else b
                tt = zipfile.ZipInfo(f"du-an-{bai}/{ten}", (2026, 12, 27, 0, 0, 0))
                tt.external_attr, tt.compress_type = 0o644 << 16, zipfile.ZIP_DEFLATED
                z.writestr(tt, b)
        print(f"du-an-{bai}.zip: {len(tep)} tệp")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    dung(sys.argv[1] if len(sys.argv) > 1 else NEN / "goi")
