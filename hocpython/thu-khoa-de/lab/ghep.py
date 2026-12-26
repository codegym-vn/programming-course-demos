"""Ghép dự án Bến Xanh ở một thời điểm của khoá từ các lớp trong nguon/.

    python3 lab/ghep.py 3-2-1 /đường/dẫn/thư-mục     trạng thái ngay SAU lab 3.2.1
    python3 lab/ghep.py moc-4 /đường/dẫn/thư-mục     mốc bắt đầu chương 4
    python3 lab/ghep.py rong                         tìm dòng mã dài quá 45 kí tự

Lớp N-0-0 là thứ phát ở đầu chương N. Lớp N-M-K là tệp học viên viết hoặc sửa ở
lab N.M.K. Lớp sau đè lớp trước, nên mỗi bản của mỗi tệp chỉ nằm ở một chỗ.
"""
import re
import shutil
import sys
from pathlib import Path

GOC_KHOA = Path(__file__).resolve().parent.parent
NGUON = GOC_KHOA / "nguon"


def ma(ten):
    return tuple(int(x) for x in ten.split("-"))


def cac_lop():
    return sorted((d.name for d in NGUON.iterdir()
                   if re.fullmatch(r"\d-\d-\d", d.name)), key=ma)


def chep_lop(lop, dich):
    for f in sorted((NGUON / lop).rglob("*")):
        if f.is_file() and "__pycache__" not in f.parts and f.name != ".DS_Store":
            d = dich / f.relative_to(NGUON / lop)
            d.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(f, d)


def ghep(toi, dich):
    """toi = 'moc-4' hoặc '3-2-1'."""
    dich = Path(dich)
    gioi_han = (int(toi[4:]), 0, 0) if toi.startswith("moc-") else ma(toi)
    for lop in cac_lop():
        if ma(lop) <= gioi_han:
            chep_lop(lop, dich)
    return dich


def rong():
    """Tệp được trích vào bài đọc phải vừa màn hình điện thoại."""
    ra = 0
    for lop in cac_lop():
        for f in sorted((NGUON / lop).rglob("*")):
            trich = (f.suffix == ".sql" or f.suffix == ".yml" or f.name in ("nap.py", "phat_hanh.py")
                     or f.parent.name == "dags")
            if f.is_file() and trich:
                for i, d in enumerate(f.read_text(encoding="utf-8").splitlines(), 1):
                    if len(d) > 45:
                        ra += 1
                        print(f"{f.relative_to(NGUON)}:{i} {len(d)} | {d}")
    return ra


if __name__ == "__main__":
    if sys.argv[1:] == ["rong"]:
        sys.exit(1 if rong() else 0)
    print("Đã ghép vào", ghep(sys.argv[1], sys.argv[2]))
