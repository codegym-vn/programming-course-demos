"""Chương 5: nhịp tim, sao lưu. Chạy riêng: python suc_khoe.py (mã thoát 0 là khoẻ)."""
import sys
from datetime import datetime, timedelta

from so_du_lieu import GIO_VN

CHAM = timedelta(minutes=2)
CHET = timedelta(minutes=10)


def ghi_nhip(tep, bay_gio):
    tep.write_text(bay_gio.isoformat(), encoding="utf-8")


def ket_luan(tep, bay_gio):
    if not tep.exists():
        return "DA_DUNG"
    tre = bay_gio - datetime.fromisoformat(tep.read_text(encoding="utf-8"))
    return "KHOE" if tre <= CHAM else "CHAM" if tre <= CHET else "DA_DUNG"


def sao_luu(so, thu_muc, moc, giu=7):
    thu_muc.mkdir(parents=True, exist_ok=True)
    so.sao_luu(thu_muc / f"so-{moc:%Y-%m-%d}.db")
    for cu in sorted(thu_muc.glob("so-*.db"))[:-giu]:
        cu.unlink()


if __name__ == "__main__":
    from cau_hinh import nap_cau_hinh
    kq = ket_luan(nap_cau_hinh().thu_muc_so / "nhip_tim.txt", datetime.now(GIO_VN))
    print(kq)
    sys.exit(0 if kq == "KHOE" else 1)
