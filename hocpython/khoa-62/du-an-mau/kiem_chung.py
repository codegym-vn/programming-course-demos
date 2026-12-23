"""Kiểm chứng toàn bộ dự án ở chế độ Offline.  Chạy:  python kiem_chung.py

Không cần GPU, webcam, mạng Internet hay token. Mọi con số in ra đều đo từ lần chạy này.
"""
import json
import tempfile
import threading
import time
from datetime import datetime
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path

import cv2

import bo_dem_va_canh_bao as bd
import bo_xu_ly_video as xl
import gui_canh_bao as gui

KET_QUA = []
NHAN = json.loads((xl.DU_LIEU / "detections_yolo_mau.json").read_text(encoding="utf-8"))
KHOP = json.loads((xl.DU_LIEU / "keypoints_tu_the.json").read_text(encoding="utf-8"))
DAP_AN = NHAN["dap_an"]
VIDEO = str(xl.DU_LIEU / "cong_truong_trua.mp4")


def kiem(ten, dat, chi_tiet=""):
    KET_QUA.append(bool(dat))
    print(f"[{'ĐẠT' if dat else 'HỎNG'}] {ten}" + (f": {chi_tiet}" if chi_tiet != "" else ""))


def hinh_hoc():
    print("\n1. Hình học")
    kiem("Kẹp khung thò ra ngoài", bd.kep_khung([-15, 100, 80, 260], 1280, 720) == [0, 100, 80, 260])
    kiem("Khung nằm hẳn ngoài ảnh trả None", bd.kep_khung([1290, 0, 1350, 50], 1280, 720) is None)
    dong = (xl.DU_LIEU / "cong_truong_sang.txt").read_text().split("\n")[0].split()
    khung = bd.yolo_sang_xyxy(*map(float, dong[1:]), 1280, 720)
    kiem("Đổi nhãn YOLO sang pixel", khung == [315, 245, 405, 355], khung)
    kiem("IoU hai khung rời nhau", bd.iou([0, 0, 10, 10], [20, 20, 30, 30]) == 0)
    kiem("IoU hai khung diện tích 0", bd.iou([5, 5, 5, 5], [5, 5, 5, 5]) == 0)
    v = NHAN["vung_han_che"]
    kiem("Điểm trong và ngoài vùng", bd.trong_da_giac((640, 500), v) and not bd.trong_da_giac((500, 500), v))
    truoc = sum(len(f["detections"]) for f in NHAN["frames"])
    sau = sum(len(bd.nms(f["detections"])) for f in NHAN["frames"])
    trung = sum(d["track_id"] is None for f in NHAN["frames"] for d in f["detections"])
    kiem("NMS bỏ đúng các khung trùng", truoc - sau == trung > 0, f"{truoc} còn {sau}")


def de_tai_a(thu_muc):
    print("\n2. Đề tài A trên video mẫu")
    bo_gui = gui.GuiGiaLap(thu_muc)
    t = time.perf_counter()
    kq = xl.chay_het(xl.chay_cong_truong(VIDEO, xl.NguonJSON(xl.DU_LIEU / "detections_yolo_mau.json"),
                                         thu_muc, bo_gui, NHAN["vach_y"], NHAN["vung_han_che"],
                                         bat_dau=datetime(2026, 12, 23, 11, 30)))
    giay = time.perf_counter() - t
    kiem("Xử lý đủ số frame", kq["so_frame"] == NHAN["so_frame"], kq["so_frame"])
    kiem("Xe đi xuống", kq["xuong"] == DAP_AN["xuong"], kq["xuong"])
    kiem("Xe đi lên", kq["len"] == DAP_AN["len"], kq["len"])
    for luat, khoa in (("thieu_mu", "khong_mu"), ("vao_vung", "vao_vung")):
        ph = [c["track_id"] for c in kq["canh_bao"] if c["luat"] == luat]
        p, r = bd.precision_recall(ph, DAP_AN[khoa])
        kiem(f"Luật {luat}", sorted(ph) == DAP_AN[khoa], f"{sorted(ph)}, precision {p:.2f}, recall {r:.2f}")
    kiem("Xe 1 bị sót mũ 2 frame không bị báo nhầm", all(c["track_id"] != 1 for c in kq["canh_bao"]))
    anh = [cv2.imread(p) for p in kq["anh"]]
    kiem("Mỗi cảnh báo có một ảnh đọc được", len(anh) == len(kq["canh_bao"]) and all(a is not None for a in anh), len(anh))
    dong = [json.loads(s) for s in bo_gui.tep.read_text(encoding="utf-8").splitlines()]
    kiem("Payload giả lập khớp số cảnh báo", len(dong) == len(kq["canh_bao"]), len(dong))
    cap = cv2.VideoCapture(kq["video"])
    n = 0
    while cap.read()[0]:
        n += 1
    cap.release()
    kiem("Video kết quả đọc lại đủ frame", n == NHAN["so_frame"], n)
    print(f"    Tốc độ xử lý trên máy này: {kq['so_frame'] / giay:.0f} frame/giây (nhãn mẫu, không chạy YOLO)")


def chong_spam():
    print("\n3. Debounce và cooldown")
    so_vi_pham = 0
    bao = {(1, 0): 0, (5, 0): 0, (5, 10): 0}
    loc = {k: bd.BoLocCanhBao(*k) for k in bao}
    for f in NHAN["frames"]:
        mu = [d["xyxy"] for d in f["detections"] if d["ten"] == "mu_bao_hiem"]
        for d in f["detections"]:
            if d["ten"] == "nguoi":
                thieu = not bd.co_mu(d["xyxy"], mu)
                so_vi_pham += thieu
                for k in bao:
                    bao[k] += loc[k].cap_nhat(d["track_id"], thieu, f["frame"] / NHAN["fps"])
    kiem("Không lọc: mỗi frame vi phạm là một tin", bao[(1, 0)] == so_vi_pham, f"{bao[(1, 0)]} tin")
    kiem("Chỉ debounce 5 frame vẫn còn dồn dập", 2 < bao[(5, 0)] < so_vi_pham, f"{bao[(5, 0)]} tin")
    kiem("Debounce 5 frame và cooldown 10 giây", bao[(5, 10)] == 2, f"{bao[(5, 10)]} tin")


def de_tai_b(thu_muc):
    print("\n4. Đề tài B")
    kq = xl.chay_het(xl.chay_tu_the(str(xl.DU_LIEU / "tu_the_ngoi_hoc.mp4"),
                                    xl.KhopJSON(xl.DU_LIEU / "keypoints_tu_the.json"),
                                    thu_muc, gui.GuiGiaLap(thu_muc)))
    kiem("Góc lưng thấp nhất và cao nhất", (min(kq["goc"]), max(kq["goc"])) == (6.0, 36.1),
         f"{min(kq['goc'])} và {max(kq['goc'])} độ")
    kiem("Cúi lâu chỉ báo một lần", len(kq["canh_bao"]) == 1, f"frame {[c['frame'] for c in kq['canh_bao']]}")
    n = xl.dem_squat(KHOP["squat"])
    kiem("Đếm squat, bỏ lần nhún nửa chừng", n == KHOP["dap_an"]["squat_dung"], n)


class TelegramGia(BaseHTTPRequestHandler):
    """Máy chủ giả trên máy này: trả lần lượt các mã trong MA, hết thì 200."""
    MA, NHAN_DUOC, CHO = [], [], 0

    def do_POST(self):
        than = self.rfile.read(int(self.headers["Content-Length"]))
        type(self).NHAN_DUOC.append((self.path, than))
        time.sleep(type(self).CHO)
        self.send_response(type(self).MA.pop(0) if type(self).MA else 200)
        self.end_headers()

    def log_message(self, *a):
        pass


def telegram(thu_muc):
    print("\n5. Gửi qua Telegram (máy chủ giả trên máy này)")
    try:
        gui.GuiTelegram(token="", chat_id="")
        kiem("Thiếu token thì dừng sớm", False)
    except ValueError:
        kiem("Thiếu token thì dừng sớm", True)
    may = HTTPServer(("127.0.0.1", 0), TelegramGia)
    threading.Thread(target=may.serve_forever, daemon=True).start()
    bo = gui.GuiTelegram("TOKEN-GIA", "123", f"http://127.0.0.1:{may.server_port}", cho=0.01)
    anh = next(Path(thu_muc).glob("*thieu_mu*.jpg"))
    bg = bd.tao_ban_ghi("thieu_mu", 2, 9, 12, datetime(2026, 12, 23, 11, 30))
    kiem("Gửi ảnh kèm lời nhắn", bo.gui(bg, anh) and anh.read_bytes() in TelegramGia.NHAN_DUOC[0][1]
         and "sendPhoto" in TelegramGia.NHAN_DUOC[0][0])
    TelegramGia.NHAN_DUOC.clear()
    TelegramGia.MA[:] = [500, 500]
    kiem("Máy chủ lỗi 2 lần, lần 3 thành công", bo.gui(bg, anh) and len(TelegramGia.NHAN_DUOC) == 3)
    TelegramGia.NHAN_DUOC.clear()
    TelegramGia.MA[:] = [401]
    kiem("Sai token thì không thử lại", not bo.gui(bg, anh) and len(TelegramGia.NHAN_DUOC) == 1)
    TelegramGia.CHO = 0.3
    hang = gui.HangDoiGui(bo)
    t = time.perf_counter()
    for _ in range(3):
        hang.gui(bg, anh)
    cho = time.perf_counter() - t
    hang.dong()
    kiem("Hàng đợi không chặn vòng lặp video", cho < 0.1 and hang.thanh_cong == 3, f"xếp 3 tin mất {cho * 1000:.1f} ms")
    may.shutdown()


def giao_dien():
    print("\n6. Trang demo Gradio")
    from gradio_client import Client

    import app_gradio as app
    loi = app.kiem_tham_so(app.CHE_DO[1], None, 260, 0.4, 5, 10)
    kiem("Live mà thiếu video thì báo lỗi", len(loi) == 1, loi[0])
    demo = app.tao_giao_dien()
    _, url, _ = demo.launch(prevent_thread_lock=True, quiet=True)
    try:
        kh = Client(url, verbose=False)
        for de_tai, can in ((app.DE_TAI[0], ("xuống: 3", "lên: 1", "Cảnh báo: 3")), (app.DE_TAI[1], ("Cảnh báo: 1",))):
            _, chu, bang_chung, tep = kh.predict(de_tai, app.CHE_DO[0], None, "", 260, 0.4, 5, 10, False, api_name="/chay")
            kiem(f"Chạy đề tài {de_tai[0]} qua trang web", all(c in chu for c in can) and tep and bang_chung,
                 chu.replace("\n", ", "))
    finally:
        demo.close()


if __name__ == "__main__":
    with tempfile.TemporaryDirectory() as tam:
        hinh_hoc()
        de_tai_a(Path(tam) / "a")
        chong_spam()
        de_tai_b(Path(tam) / "b")
        telegram(Path(tam) / "a")
        giao_dien()
    print(f"\nKết quả: {sum(KET_QUA)}/{len(KET_QUA)} mục đạt")
    raise SystemExit(0 if all(KET_QUA) else 1)
