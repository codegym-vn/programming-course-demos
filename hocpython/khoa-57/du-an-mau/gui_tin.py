"""Chương 2 và 4: các kênh nhận, gửi tin; thử lại khi lỗi tạm thời."""
import json
import logging
import time

GIOI_HAN_TELEGRAM = 4096
GIOI_HAN_DISCORD = 2000
SO_LAN_THU = 4


class LoiGui(Exception):
    pass


def cho_bao_lau(ma_loi, lan, retry_after=None):
    """Số giây chờ trước lần thử kế tiếp, None là không thử lại.

    ma_loi None nghĩa là lỗi mạng; lan đếm từ 1.
    """
    if lan >= SO_LAN_THU:
        return None
    if ma_loi == 429:
        return retry_after or 5
    if ma_loi is None or ma_loi >= 500:
        return min(2 ** lan, 30)
    return None


def cat_ngan(chu, gioi_han):
    return chu if len(chu) <= gioi_han else chu[:gioi_han - 1] + "…"


def goi_telegram(chat_id, chu):
    return {"chat_id": chat_id, "text": cat_ngan(chu, GIOI_HAN_TELEGRAM)}


def goi_discord(chu):
    # parse rỗng: nội dung có @everyone cũng không làm phiền cả máy chủ
    return {"content": cat_ngan(chu, GIOI_HAN_DISCORD), "allowed_mentions": {"parse": []}}


class KenhOffline:
    """Đọc hộp thư mẫu và ghi lại tin gửi đi thay vì gọi mạng."""

    def __init__(self, updates):
        self.updates, self.da_gui = updates, []

    def lay_update(self, offset):
        return [u for u in self.updates if u["update_id"] >= offset]

    def gui(self, chat_id, chu):
        self.da_gui.append((chat_id, chu))


class _KenhHttp:
    def __init__(self, transport=None, ngu=time.sleep):
        import httpx
        self.httpx, self.ngu = httpx, ngu
        self.http = httpx.Client(timeout=35, transport=transport)

    def _post(self, url, goi):
        lan = 0
        while True:
            lan += 1
            ma, cho = None, None
            try:
                r = self.http.post(url, json=goi)
                if r.is_success:
                    return r.json() if r.content else {}
                ma = r.status_code
                if ma == 429:
                    than = r.json()
                    cho = than.get("retry_after") or than.get("parameters", {}).get("retry_after")
            except self.httpx.TransportError:
                pass
            except json.JSONDecodeError:
                pass
            giay = cho_bao_lau(ma, lan, cho)
            if giay is None:
                # Không ghi URL: URL chứa token. "from None" cắt luôn lỗi gốc.
                raise LoiGui(f"Gửi thất bại, mã {ma}, sau {lan} lần") from None
            logging.warning("Lỗi %s, thử lại sau %s giây", ma or "mạng", giay)
            self.ngu(giay)


class KenhTelegram(_KenhHttp):
    def __init__(self, token, **k):
        super().__init__(**k)
        self._goc = f"https://api.telegram.org/bot{token}/"

    def lay_update(self, offset):
        return self._post(self._goc + "getUpdates",
                          {"offset": offset, "timeout": 25,
                           "allowed_updates": ["message"]})["result"]

    def gui(self, chat_id, chu):
        self._post(self._goc + "sendMessage", goi_telegram(chat_id, chu))


class KenhDiscord(_KenhHttp):
    def __init__(self, url, **k):
        super().__init__(**k)
        self._url = url

    def gui(self, chu):
        self._post(self._url, goi_discord(chu))
