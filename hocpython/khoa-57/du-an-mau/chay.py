"""Chạy bot. CHE_DO=offline (mặc định) diễn lại hộp thư mẫu; CHE_DO=live là bot thật."""
import json
import logging
import signal
import sys
import threading
from datetime import datetime

from bao_mat import bat_log
from bot import Bot
from cau_hinh import nap_cau_hinh, thu_muc_du_lieu
from dong_bo import BangTinhCSV, BangTinhGoogle, dong_bo
from gui_tin import KenhDiscord, KenhOffline, KenhTelegram, LoiGui
from so_du_lieu import GIO_VN, So
from suc_khoe import ghi_nhip, sao_luu


def chay_offline(ch):
    dl = thu_muc_du_lieu()
    ch.thu_muc_so.mkdir(parents=True, exist_ok=True)
    for ten in ("offline.db", "offline-bang-tinh.csv"):  # mỗi lần diễn lại từ đầu
        (ch.thu_muc_so / ten).unlink(missing_ok=True)
    so = So(ch.thu_muc_so / "offline.db")
    so.nap_san_pham(dl / "san_pham.csv")
    kenh = KenhOffline(json.loads((dl / "tin_nhan_mau.json").read_text(encoding="utf-8"))["result"])
    bang = BangTinhCSV(ch.thu_muc_so / "offline-bang-tinh.csv")
    bot = Bot(ch, so, kenh, bang)
    for u in kenh.lay_update(0):
        tin = u.get("message", {})
        print(f"\n{tin.get('from', {}).get('first_name', '(tin đã sửa)')}: {tin.get('text', '(không có chữ)')}")
        da_co = len(kenh.da_gui)
        bot.xu_ly(u)
        for chat_id, chu in kenh.da_gui[da_co:]:
            print(f"  bot -> {chat_id}: " + chu.replace("\n", "\n      "))
        if len(kenh.da_gui) == da_co:
            print("  bot im lặng")
    print("\nĐồng bộ:", dong_bo(so, bang), "dòng")
    for ten in ("gia_nhap_truoc.json", "gia_nhap_sau.json"):
        bot.tep_gia = dl / ten
        print(f"{ten}:", bot.kiem_gia(), "thay đổi đáng báo")
    print(kenh.da_gui[-1][1])
    so.dong()


def chay_live(ch):
    so = So(ch.thu_muc_so / "so.db")
    so.nap_san_pham(thu_muc_du_lieu() / "san_pham.csv")
    kenh = KenhTelegram(ch.token)
    bang = BangTinhGoogle.mo(ch.credentials, ch.sheet_id) if ch.sheet_id else None
    discord = KenhDiscord(ch.discord_url) if ch.discord_url else None
    bot = Bot(ch, so, kenh, bang, discord, thu_muc_du_lieu() / "gia_nhap_sau.json")
    bot.lich.moi_ngay("sao_luu", 23, 30, lambda moc: sao_luu(so, ch.thu_muc_so / "sao-luu", moc))
    dung = threading.Event()
    for tin_hieu in (signal.SIGINT, signal.SIGTERM):
        signal.signal(tin_hieu, lambda *_: dung.set())
    logging.info("Bot đang chạy, bấm Ctrl+C để dừng")
    while not dung.is_set():
        try:
            bot.chay_mot_vong()
        except LoiGui as loi:
            logging.error("%s. Nghỉ 30 giây.", loi)
            dung.wait(30)
        bay_gio = datetime.now(GIO_VN)
        bot.lich.chay_viec_den_han(bay_gio)
        ghi_nhip(ch.thu_muc_so / "nhip_tim.txt", bay_gio)
    so.dong()
    logging.info("Đã dừng êm")


def lay_id(ch):
    """In id của những người vừa nhắn cho bot, để điền ALLOWED_USER_IDS."""
    for u in KenhTelegram(ch.token).lay_update(0):
        nguoi = u.get("message", {}).get("from")
        if nguoi:
            print(nguoi["id"], nguoi.get("first_name", ""))


if __name__ == "__main__":
    bat_log()
    cau_hinh = nap_cau_hinh()
    if "--lay-id" in sys.argv:
        lay_id(cau_hinh)
    elif cau_hinh.che_do == "live":
        chay_live(cau_hinh)
    else:
        chay_offline(cau_hinh)
