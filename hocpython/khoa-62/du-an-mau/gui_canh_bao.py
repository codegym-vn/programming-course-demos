"""Gửi cảnh báo: giả lập (ghi ra tệp) hoặc Telegram thật. Token chỉ đọc từ .env."""
import os
import queue
import threading
import time
from pathlib import Path

import requests

from bo_dem_va_canh_bao import ghi_dong_json, tao_loi_nhan


def doc_env(duong_dan=".env"):
    """Đọc .env dạng TEN=gia_tri vào biến môi trường, không ghi đè biến đã có."""
    p = Path(duong_dan)
    if not p.exists():
        return
    for dong in p.read_text(encoding="utf-8").splitlines():
        dong = dong.strip()
        if dong and not dong.startswith("#") and "=" in dong:
            ten, gia_tri = dong.split("=", 1)
            os.environ.setdefault(ten.strip(), gia_tri.strip().strip("\"'"))


class GuiGiaLap:
    """Ghi payload ra canh_bao.jsonl thay vì gửi qua mạng."""

    def __init__(self, thu_muc):
        self.tep = Path(thu_muc) / "canh_bao.jsonl"

    def gui(self, ban_ghi, duong_dan_anh):
        ghi_dong_json(self.tep, {"text": tao_loi_nhan(ban_ghi), "photo": Path(duong_dan_anh).name})
        return True


class GuiTelegram:
    def __init__(self, token=None, chat_id=None, goc="https://api.telegram.org",
                 so_lan=3, cho=1.0, timeout=5):
        self.token = token or os.environ.get("TELEGRAM_BOT_TOKEN")
        self.chat_id = chat_id or os.environ.get("TELEGRAM_CHAT_ID")
        if not self.token or not self.chat_id:
            raise ValueError("Thiếu TELEGRAM_BOT_TOKEN hoặc TELEGRAM_CHAT_ID trong .env")
        self.goc, self.so_lan, self.cho, self.timeout = goc, so_lan, cho, timeout

    def gui(self, ban_ghi, duong_dan_anh):
        for lan in range(self.so_lan):
            try:
                with open(duong_dan_anh, "rb") as anh:
                    r = requests.post(f"{self.goc}/bot{self.token}/sendPhoto",
                                      data={"chat_id": self.chat_id, "caption": tao_loi_nhan(ban_ghi)},
                                      files={"photo": anh}, timeout=self.timeout)
                if r.status_code == 200:
                    return True
                if r.status_code < 500 and r.status_code != 429:
                    print("Telegram từ chối, mã", r.status_code)      # sai token, sai chat_id
                    return False
            except requests.RequestException as loi:
                # Không in nguyên lỗi: thông báo có thể chứa URL kèm token
                print("Lỗi mạng khi gửi cảnh báo:", type(loi).__name__)
            if lan < self.so_lan - 1:
                time.sleep(self.cho * 2 ** lan)
        return False


class HangDoiGui:
    """Gửi ở luồng riêng để mạng chậm không làm đứng vòng lặp video."""

    def __init__(self, bo_gui, toi_da=50):
        self.bo_gui, self.hang = bo_gui, queue.Queue(maxsize=toi_da)
        self.thanh_cong = self.that_bai = 0
        self.luong = threading.Thread(target=self._chay, daemon=True)
        self.luong.start()

    def gui(self, ban_ghi, duong_dan_anh):
        try:
            self.hang.put_nowait((ban_ghi, duong_dan_anh))
            return True
        except queue.Full:
            self.that_bai += 1
            return False

    def _chay(self):
        while (viec := self.hang.get()) is not None:
            try:
                ok = self.bo_gui.gui(*viec)
            except Exception as loi:                      # một cảnh báo hỏng không được làm chết luồng
                print("Không gửi được cảnh báo:", type(loi).__name__)
                ok = False
            if ok:
                self.thanh_cong += 1
            else:
                self.that_bai += 1

    def dong(self):
        """Chờ gửi nốt rồi dừng luồng."""
        self.hang.put(None)
        self.luong.join()
