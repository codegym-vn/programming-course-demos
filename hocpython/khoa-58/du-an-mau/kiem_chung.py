"""Kiểm chứng toàn tuyến trên website giả lập, không cần Internet hay tài khoản.

    python kiem_chung.py
Dữ liệu ghi vào thư mục ket_qua/, xoá và tạo lại ở mỗi lần chạy.
"""
import json
import logging
import os
import shutil
import sqlite3
import sys
import threading
import time
from contextlib import closing
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path

O_DAY = Path(__file__).resolve().parent
for noi in (O_DAY.parent / "du-lieu", O_DAY / "web-mau", O_DAY):
    if (noi / "may_chu_mau.py").exists():
        sys.path.insert(0, str(noi))
        break
else:
    sys.exit("Không thấy may_chu_mau.py. Hãy giải nén web-mau.zip vào thư mục web-mau/.")

from may_chu_mau import mo_may_chu  # noqa: E402

import canh_bao  # noqa: E402
from chuan_hoa import chuan_hoa_gia, chuan_hoa_luong, chuan_hoa_url  # noqa: E402
from thu_thap import USER_AGENT, doc_robots  # noqa: E402
from theo_doi import chay_mot_luot, in_tom_tat  # noqa: E402

CONG, RA = 8058, O_DAY / "ket_qua"
DB = RA / "lich_su_theo_doi.db"
hong = 0


def kiem(ten, thuc, mong):
    global hong
    dung = thuc == mong
    hong += not dung
    print(("  ĐẠT  " if dung else "  HỎNG ") + ten + ("" if dung else f": nhận {thuc!r}, cần {mong!r}"))


def chay(ban, luc, trang):
    with mo_may_chu(ban, CONG) as goc:
        tom_tat, da_gui = chay_mot_luot(goc, luc, DB, trang, thu_muc=RA)
    in_tom_tat(tom_tat, da_gui)
    return {t["trang"]: t for t in tom_tat}, da_gui


class KenhGia(BaseHTTPRequestHandler):
    """Đóng vai Discord: lần đầu báo lỗi 500, các lần sau nhận."""
    da_nhan = []
    lan = 0

    def do_POST(self):
        than = self.rfile.read(int(self.headers["Content-Length"]))
        KenhGia.lan += 1
        if KenhGia.lan > 1:
            KenhGia.da_nhan.append(json.loads(than))
        self.send_response(500 if KenhGia.lan == 1 else 204)
        self.end_headers()

    def log_message(self, *_):
        pass


def main():
    logging.basicConfig(level=logging.WARNING, format="  %(levelname)s %(message)s", stream=sys.stdout)
    for bien in ("TELEGRAM_TOKEN", "DISCORD_WEBHOOK", "SMTP_MAY_CHU"):
        os.environ.pop(bien, None)  # kiểm chứng không bao giờ gửi ra ngoài
    shutil.rmtree(RA, ignore_errors=True)
    RA.mkdir()
    trang = json.loads((O_DAY / "trang.json").read_text(encoding="utf-8"))
    bat_dau = time.perf_counter()

    print("1. Chuẩn hoá")
    for chuoi, mong in [("12.490.000 ₫", 12490000), ("3,5 triệu", 3500000), ("349K", 349000),
                        ("1.290.000đ", 1290000), ("2.150.000 VNĐ", 2150000), ("Liên hệ", None)]:
        kiem(chuoi, chuan_hoa_gia(chuoi), mong)
    for chuoi, mong in [("25–40 triệu", (25000000, 40000000)), ("12 - 18 triệu", (12000000, 18000000)),
                        ("Từ 18 triệu", (18000000, None)), ("Tới 55 triệu", (None, 55000000)),
                        ("Thỏa thuận", (None, None))]:
        kiem(chuoi, chuan_hoa_luong(chuoi), mong)
    kiem("bỏ utm", chuan_hoa_url("a.html?utm_source=x&mau=do#y", "http://h"), "http://h/a.html?mau=do")

    print("2. robots.txt")
    with mo_may_chu("T1", CONG) as goc:
        luat = doc_robots(goc)
        kiem("san-pham.html được phép", luat.can_fetch(USER_AGENT, goc + "/san-pham.html"), True)
        kiem("gio-hang/ bị cấm", luat.can_fetch(USER_AGENT, goc + "/gio-hang/"), False)
        kiem("Crawl-delay", luat.crawl_delay(USER_AGENT), 1)

    print("3. Lượt T1 (21/12)")
    t1, _ = chay("T1", "2026-12-21T07:00", trang)
    kiem("T1: 13 thẻ còn 12 sản phẩm", (t1["san-pham"]["tho"], t1["san-pham"]["so_ban_ghi"]), (13, 12))
    kiem("T1: 3 tin python", t1["viec-lam"]["so_ban_ghi"], 3)

    print("4. Lượt T2 (22/12)")
    t2, gui = chay("T2", "2026-12-22T07:00", trang)
    kieu = {}
    for td in t2["san-pham"]["thay_doi"]:
        kieu.setdefault(td["kieu"], []).append(td["ma"])
    kiem("giảm giá", sorted(kieu["giam_gia"]), ["SP01", "SP02", "SP03", "SP08", "SP09"])
    kiem("tăng, có giá, về hàng, hết hàng, mới, mất",
         [kieu[k] for k in ("tang_gia", "co_gia", "hang_ve", "doi_tinh_trang", "moi", "bien_mat")],
         [["SP07"], ["SP11"], ["SP06"], ["SP05"], ["SP13"], ["SP12"]])
    kiem("đáng báo (ngưỡng 10%)", sorted(c["ma"] for c in t2["san-pham"]["canh_bao"]),
         ["SP01", "SP03", "SP06", "SP08", "SP09", "SP13"])
    kiem("tin mới", sorted(c["ma"] for c in t2["viec-lam"]["canh_bao"]), ["VL109", "VL111"])
    kiem("gửi ra tệp 8 cảnh báo", gui, {"tep": 8})
    payload = json.loads((RA / "payload_canh_bao.json").read_text(encoding="utf-8"))
    print("\n--- Tin nhắn Telegram ---\n" + payload["telegram"][0]["text"] + "\n---")

    print("5. Chạy lại đúng lượt T2")
    lai, gui = chay("T2", "2026-12-22T07:00", trang)
    kiem("không lưu thêm", [t["them"] for t in lai.values()], [0, 0])
    kiem("không gửi lại", gui, {"tep": 0})

    print("6. Trang hỏng một phần: chỉ còn 4 thẻ (nghi ngờ)")
    it = [{**trang[0], "toi_da_trang": 1}]
    ngo, gui = chay("T2", "2026-12-23T07:00", it)
    kiem("trạng thái", ngo["san-pham"]["trang_thai"], "nghi_ngo")
    kiem("không báo biến mất", ngo["san-pham"]["thay_doi"], [])

    print("7. Kênh gửi hỏng rồi hồi phục")
    may = HTTPServer(("127.0.0.1", 0), KenhGia)
    threading.Thread(target=may.serve_forever, daemon=True).start()
    os.environ["DISCORD_WEBHOOK"] = f"http://127.0.0.1:{may.server_port}/bi-mat"
    import kho_du_lieu as kho
    with kho.mo_kho(RA / "thu_kenh.db") as kn:
        kho.xep_hang_gui(kn, t2["san-pham"]["canh_bao"], ["discord"])
        lan = [canh_bao.gui_het(kn, "x", RA / "thu")["discord"] for _ in range(3)]
    may.shutdown()
    kiem("lần 1 hỏng, lần 2 gửi 6, lần 3 không gửi", lan, [None, 6, 0])
    kiem("kênh nhận đúng 1 tin", len(KenhGia.da_nhan), 1)
    del os.environ["DISCORD_WEBHOOK"]

    with closing(sqlite3.connect(DB)) as kn:
        dem = {b: kn.execute(f"SELECT COUNT(*) FROM {b}").fetchone()[0]
               for b in ("muc", "lich_su", "luot", "canh_bao")}
    print("Số dòng trong CSDL:", dem)
    kiem("số dòng", dem, {"muc": 18, "lich_su": 32, "luot": 5, "canh_bao": 8})
    print(f"\n{'TẤT CẢ ĐẠT' if not hong else f'{hong} KIỂM TRA HỎNG'} "
          f"({time.perf_counter() - bat_dau:.0f} giây)")
    return 1 if hong else 0


if __name__ == "__main__":
    sys.exit(main())
