"""Máy chủ cục bộ cho website giả lập.

Chạy:  python may_chu_mau.py            (bản chụp T1, cổng 8000)
       python may_chu_mau.py T2         (bản chụp T2)
Dùng trong code:
       with mo_may_chu("T1") as goc: ...   # goc = "http://127.0.0.1:<cổng>"
Dừng: Ctrl+C.
"""
import sys
import threading
from contextlib import contextmanager
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

THU_MUC_WEB = Path(__file__).resolve().parent / "web"


class XuLy(SimpleHTTPRequestHandler):
    """Phục vụ tệp tĩnh và ghi User-Agent của mỗi lượt truy cập."""

    im_lang = False
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map,
                      ".html": "text/html; charset=utf-8",
                      ".js": "text/javascript; charset=utf-8",
                      ".json": "application/json; charset=utf-8",
                      ".txt": "text/plain; charset=utf-8"}

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_message(self, dinh_dang, *gia_tri):
        if not self.im_lang:
            ua = self.headers.get("User-Agent", "-") if hasattr(self, "headers") else "-"
            print(f"{dinh_dang % gia_tri} | UA: {ua}", flush=True)


def _tao(ban, cong, im_lang):
    thu_muc = THU_MUC_WEB / ban
    if not thu_muc.is_dir():
        raise SystemExit(f"Không thấy bản chụp {ban!r} trong {THU_MUC_WEB}")
    lop = type("XuLyBan", (XuLy,), {"im_lang": im_lang})
    return ThreadingHTTPServer(("127.0.0.1", cong), partial(lop, directory=str(thu_muc)))


@contextmanager
def mo_may_chu(ban="T1", cong=0, im_lang=True):
    """Mở máy chủ ở luồng nền; cong=0 để hệ điều hành chọn cổng trống."""
    may_chu = _tao(ban, cong, im_lang)
    luong = threading.Thread(target=may_chu.serve_forever, daemon=True)
    luong.start()
    try:
        yield f"http://127.0.0.1:{may_chu.server_address[1]}"
    finally:
        may_chu.shutdown()
        may_chu.server_close()


if __name__ == "__main__":
    ban = sys.argv[1] if len(sys.argv) > 1 else "T1"
    cong = int(sys.argv[2]) if len(sys.argv) > 2 else 8000
    may_chu = _tao(ban, cong, im_lang=False)
    print(f"Website giả lập bản {ban}: http://127.0.0.1:{cong}  (Ctrl+C để dừng)", flush=True)
    try:
        may_chu.serve_forever()
    except KeyboardInterrupt:
        print("\nĐã dừng máy chủ.")
    finally:
        may_chu.server_close()
