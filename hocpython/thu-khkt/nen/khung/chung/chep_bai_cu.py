"""Chép bài của chặng trước sang thư mục này. Tệp nào ở đây đã có thì GIỮ NGUYÊN, không đè.

    python chep_bai_cu.py                     tự tìm thư mục chặng trước ở cạnh thư mục này
    python chep_bai_cu.py "đường dẫn"         hoặc chỉ rõ thư mục

Bài cũ vẫn còn nguyên ở chỗ cũ.
"""
import shutil
import sys
from pathlib import Path

from so_lieu import GOC, doc_bang, doc_chu, nfc, tim_tep

TRUOC = {"du-an-chang-2": "du-an-chang-1", "du-an-do-an": "du-an-chang-2"}
# Phần khung phát sẵn, ghi lại mỗi lần đóng gói: không chép
BO_QUA = {"huong-dan.md", "dong_goi.py", "so_lieu.py", "kiem_tra_may.py", "chep_bai_cu.py", "kho.py",
          "bai-nop.zip", "ket-qua.md", "du-lieu-goc.md"}
BO_THU_MUC = {"__pycache__", "venv", "env", "node_modules"}


def con_trong(tep):
    """Tệp ở đây còn nguyên như bản phát chưa, tức chưa có gì của em?"""
    if tep.suffix == ".csv":
        return not doc_bang(tep)
    return tep.name == "cong_cu.py" and "def " not in doc_chu(tep).split("if __name__")[0]


def tim_chang_truoc(ten):
    """Tìm ở cạnh thư mục này. Extract All của Windows hay tạo hai lớp thư mục trùng tên, nên tìm thêm một lớp."""
    for cho in (GOC.parent, GOC.parent.parent):
        cu = tim_tep(cho, ten)
        if cu is not None and cu.is_dir():
            trong = tim_tep(cu, ten)
            return trong if trong is not None and trong.is_dir() else cu
    return None


def main():
    for ong in (sys.stdout, sys.stderr):
        ong.reconfigure(encoding="utf-8")
    if len(sys.argv) > 1:
        cu = Path(sys.argv[1]).expanduser().resolve()
    else:
        ten = next((v for k, v in TRUOC.items() if GOC.name.startswith(k)), "")
        cu = tim_chang_truoc(ten) if ten else None
    if cu is None or not cu.is_dir():
        sys.exit("Không thấy thư mục chặng trước. Gõ: python chep_bai_cu.py \"đường dẫn tới thư mục đó\"")
    if cu == GOC:
        sys.exit("Đây chính là thư mục đang đứng. Hãy chỉ tới thư mục của chặng trước.")
    print("Chép từ", nfc(cu.name), "sang", nfc(GOC.name))
    chep = giu = 0
    for p in sorted(cu.rglob("*")):
        rel = p.relative_to(cu)
        if not p.is_file() or any(x.startswith((".", "~$")) or x in BO_THU_MUC for x in rel.parts):
            continue
        if any((o / "pyvenv.cfg").exists() for o in p.parents if cu in o.parents):
            continue
        if nfc(p.name).lower() in BO_QUA:
            continue
        den = GOC / rel
        if den.exists() and den.read_bytes() == p.read_bytes():
            continue
        if den.exists() and not con_trong(den):
            print("  GIỮ bản đang có ở đây, không chép:", nfc(rel.as_posix()))
            giu += 1
            continue
        den.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(p, den)
        print("  chép", nfc(rel.as_posix()))
        chep += 1
    print(f"Đã chép {chep} tệp, giữ {giu} tệp đang có ở đây.")


if __name__ == "__main__":
    main()
