"""Đọc video, nhận diện, áp luật an toàn, vẽ kết quả và lưu ảnh bằng chứng.

Offline:  python bo_xu_ly_video.py
Tư thế:   python bo_xu_ly_video.py --de-tai B
Live:     python bo_xu_ly_video.py --live --video duong_dan.mp4 --model yolov8n.pt
Webcam:   python bo_xu_ly_video.py --live --video 0 --so-giay 20
"""
import argparse
import json
from datetime import datetime
from pathlib import Path

import cv2

from bo_dem_va_canh_bao import (BoDemSquat, BoDemVach, BoLocCanhBao, chan_khung, co_mu, goc_lung,
                                goc_tai, kep_khung, nms, tam_khung, tao_ban_ghi, trong_da_giac)
from gui_canh_bao import GuiGiaLap, GuiTelegram, HangDoiGui, doc_env

GOC = Path(__file__).resolve().parent
DU_LIEU = next((p for p in (GOC / "du-lieu", GOC.parent / "du-lieu") if p.exists()), GOC / "du-lieu")
XANH_LA, DO, VANG, XANH, DEN = (60, 170, 40), (50, 50, 220), (0, 255, 255), (200, 120, 0), (40, 40, 40)
CHU = cv2.FONT_HERSHEY_SIMPLEX
# Tên lớp của mô hình -> tên dùng trong dự án
TEN_LOP = {"person": "nguoi", "motorcycle": "xe_may", "helmet": "mu_bao_hiem",
           "nguoi": "nguoi", "xe_may": "xe_may", "mu_bao_hiem": "mu_bao_hiem"}


# ---------- Nguồn nhận diện: cùng một cách gọi, trả cùng một dạng dữ liệu ----------

class NguonJSON:
    """Chế độ Offline: đọc nhãn mẫu theo số frame."""
    co_lop_mu = True

    def __init__(self, duong_dan):
        d = json.loads(Path(duong_dan).read_text(encoding="utf-8"))
        self.theo_frame = {f["frame"]: f["detections"] for f in d["frames"]}

    def nhan_dien(self, frame, so_frame):
        return self.theo_frame.get(so_frame, [])


class NguonYOLO:
    """Chế độ Live: chạy Ultralytics YOLO kèm bộ theo dõi."""

    def __init__(self, model="yolov8n.pt", conf=0.4):
        from ultralytics import YOLO          # chỉ cần khi chạy Live
        self.model, self.conf = YOLO(model), conf
        self.co_lop_mu = any(TEN_LOP.get(t.lower()) == "mu_bao_hiem" for t in self.model.names.values())

    def nhan_dien(self, frame, so_frame):
        kq = self.model.track(frame, persist=True, conf=self.conf, verbose=False)[0]
        ds = []
        for b in kq.boxes:
            ten = TEN_LOP.get(self.model.names[int(b.cls)].lower())
            if ten:
                ds.append({"track_id": None if b.id is None else int(b.id), "ten": ten,
                           "conf": float(b.conf), "xyxy": [round(v) for v in b.xyxy[0].tolist()]})
        return ds


# ---------- Vẽ ----------

def ve_khung(anh, khung, chu, mau):
    x1, y1, x2, y2 = khung
    cv2.rectangle(anh, (x1, y1), (x2, y2), mau, 2)
    cv2.putText(anh, chu, (x1, max(18, y1 - 8)), CHU, 0.6, mau, 2, cv2.LINE_AA)


def cat_bang_chung(anh, khung, le=0.15):
    """Cắt vùng quanh khung, thêm lề và kẹp vào ảnh."""
    cao, rong = anh.shape[:2]
    x1, y1, x2, y2 = khung
    dx, dy = round((x2 - x1) * le), round((y2 - y1) * le)
    k = kep_khung([x1 - dx, y1 - dy, x2 + dx, y2 + dy], rong, cao)
    return None if k is None else anh[k[1]:k[3], k[0]:k[2]]


def mo_video(video):
    cap = cv2.VideoCapture(video)
    if not cap.isOpened():
        raise ValueError(f"Không mở được video: {video}")
    fps = cap.get(cv2.CAP_PROP_FPS) or 25.0          # vài webcam trả về 0
    return cap, fps, int(cap.get(cv2.CAP_PROP_FRAME_WIDTH)), int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))


def _ghi_canh_bao(kq, anh, khung, luat, tid, f, fps, bat_dau, thu_muc, bo_gui):
    bg = tao_ban_ghi(luat, tid, f, fps, bat_dau, khung)
    cat = cat_bang_chung(anh, khung)
    if cat is None:
        return
    duong_dan = thu_muc / bg["anh"]
    cv2.imwrite(str(duong_dan), cat)
    kq["canh_bao"].append(bg)
    kq["anh"].append(str(duong_dan))
    bo_gui.gui(bg, duong_dan)


# ---------- Đề tài A: an toàn cổng trường ----------

def chay_cong_truong(video, nguon, thu_muc_ra, bo_gui, vach_y=260, vung=None, so_frame_loc=5,
                     cooldown=10.0, conf=0.4, bat_dau=None, so_giay=None):
    """Hàm sinh: mỗi frame trả (ảnh đã vẽ, kết quả tới lúc đó)."""
    thu_muc = Path(thu_muc_ra)
    thu_muc.mkdir(parents=True, exist_ok=True)
    cap, fps, rong, cao = mo_video(video)
    tep_ra = thu_muc / "ket_qua.mp4"
    ghi = cv2.VideoWriter(str(tep_ra), cv2.VideoWriter_fourcc(*"mp4v"), fps, (rong, cao))
    dem, loc = BoDemVach(vach_y), BoLocCanhBao(so_frame_loc, cooldown)
    bat_dau = bat_dau or datetime.now()
    kq = {"so_frame": 0, "xuong": dem.xuong, "len": dem.len, "canh_bao": [], "anh": [],
          "video": str(tep_ra)}
    try:
        while True:
            ret, frame = cap.read()
            if not ret or (so_giay and kq["so_frame"] >= so_giay * fps):
                break
            f, sach = kq["so_frame"], frame.copy()
            ds = nms([d for d in nguon.nhan_dien(frame, f) if d["conf"] >= conf])
            ds_mu = [d["xyxy"] for d in ds if d["ten"] == "mu_bao_hiem"]
            for d in ds:
                tid, khung = d["track_id"], d["xyxy"]
                if d["ten"] == "xe_may":
                    ve_khung(frame, khung, f"xe {tid if tid is not None else '?'}", XANH)
                    if tid is not None:
                        dem.cap_nhat(tid, tam_khung(khung)[1])
                elif d["ten"] == "nguoi":
                    thieu = nguon.co_lop_mu and not co_mu(khung, ds_mu)
                    chu = ("KHONG MU" if thieu else "CO MU") if nguon.co_lop_mu else "nguoi"
                    ve_khung(frame, khung, chu, DO if thieu else XANH_LA)
                    if tid is None:
                        continue
                    trong = bool(vung) and trong_da_giac(chan_khung(khung), vung)
                    for luat, vi_pham in (("thieu_mu", thieu), ("vao_vung", trong)):
                        if loc.cap_nhat((luat, tid), vi_pham, f / fps):
                            _ghi_canh_bao(kq, sach, khung, luat, tid, f, fps, bat_dau, thu_muc, bo_gui)
            cv2.line(frame, (0, vach_y), (rong, vach_y), VANG, 3)
            if vung:
                for a, b in zip(vung, vung[1:] + vung[:1]):
                    cv2.line(frame, tuple(a), tuple(b), DO, 2)
            cv2.putText(frame, f"Xuong {len(dem.xuong)}  Len {len(dem.len)}  Canh bao {len(kq['canh_bao'])}",
                        (20, cao - 20), CHU, 0.9, DEN, 2, cv2.LINE_AA)
            ghi.write(frame)
            kq["so_frame"] += 1
            yield frame, kq
    finally:                                      # chạy cả khi lỗi hoặc người dùng bấm dừng
        cap.release()
        ghi.release()


# ---------- Đề tài B: tư thế ----------

class KhopJSON:
    def __init__(self, duong_dan, phan="ngoi_hoc"):
        self.ds = json.loads(Path(duong_dan).read_text(encoding="utf-8"))[phan]

    def khop(self, frame, so_frame):
        return self.ds[so_frame] if so_frame < len(self.ds) else None


class KhopYOLO:
    """Khớp nửa người bên trái theo thứ tự COCO: 5 vai, 11 hông, 13 gối, 15 cổ chân."""
    CHI_SO = {"dau": 3, "vai": 5, "hong": 11, "goi": 13, "co_chan": 15}

    def __init__(self, model="yolov8n-pose.pt", conf=0.5):
        from ultralytics import YOLO
        self.model, self.conf = YOLO(model), conf

    def khop(self, frame, so_frame):
        kq = self.model(frame, verbose=False)[0]
        if kq.keypoints is None or kq.keypoints.conf is None or len(kq.boxes) == 0:
            return None
        xy, tin = kq.keypoints.xy[0].tolist(), kq.keypoints.conf[0].tolist()
        return {ten: [round(v) for v in xy[i]] for ten, i in self.CHI_SO.items() if tin[i] >= self.conf}


def chay_tu_the(video, nguon, thu_muc_ra, bo_gui, nguong_goc=20, giay_cui=1.5, cooldown=30.0,
                bat_dau=None, so_giay=None):
    thu_muc = Path(thu_muc_ra)
    thu_muc.mkdir(parents=True, exist_ok=True)
    cap, fps, rong, cao = mo_video(video)
    tep_ra = thu_muc / "ket_qua_tu_the.mp4"
    ghi = cv2.VideoWriter(str(tep_ra), cv2.VideoWriter_fourcc(*"mp4v"), fps, (rong, cao))
    loc = BoLocCanhBao(max(1, round(giay_cui * fps)), cooldown)
    bat_dau = bat_dau or datetime.now()
    kq = {"so_frame": 0, "goc": [], "canh_bao": [], "anh": [], "video": str(tep_ra)}
    try:
        while True:
            ret, frame = cap.read()
            if not ret or (so_giay and kq["so_frame"] >= so_giay * fps):
                break
            f, sach = kq["so_frame"], frame.copy()
            k = nguon.khop(frame, f) or {}
            goc = goc_lung(k["vai"], k["hong"]) if "vai" in k and "hong" in k else None
            cui = goc is not None and goc > nguong_goc
            kq["goc"].append(None if goc is None else round(goc, 1))
            if goc is not None:
                cv2.line(frame, tuple(k["hong"]), tuple(k["vai"]), DO if cui else XANH_LA, 6)
                cv2.putText(frame, f"Goc lung {goc:.0f} do", (20, 50), CHU, 1.0, DO if cui else XANH_LA, 2)
            if loc.cap_nhat(("cui_lung", 1), cui, f / fps):
                _ghi_canh_bao(kq, sach, [0, 0, rong, cao], "cui_lung", 1, f, fps, bat_dau, thu_muc, bo_gui)
            ghi.write(frame)
            kq["so_frame"] += 1
            yield frame, kq
    finally:
        cap.release()
        ghi.release()


def dem_squat(ds_khop):
    """Đếm số lần squat từ danh sách khớp hông, gối, cổ chân."""
    bo = BoDemSquat()
    for k in ds_khop:
        bo.cap_nhat(goc_tai(k["hong"], k["goi"], k["co_chan"]))
    return bo.so_lan


def chay_het(ham_sinh):
    """Chạy hàm sinh tới cuối, trả kết quả sau cùng."""
    kq = None
    for _, kq in ham_sinh:
        pass
    return kq


def main():
    p = argparse.ArgumentParser(description="Đếm xe và cảnh báo an toàn")
    p.add_argument("--de-tai", choices=["A", "B"], default="A")
    p.add_argument("--live", action="store_true", help="dùng YOLO thật thay cho nhãn mẫu")
    p.add_argument("--video", help="đường dẫn video, hoặc 0 để dùng webcam (chỉ khi --live)")
    p.add_argument("--model", help="mặc định yolov8n.pt hoặc yolov8n-pose.pt")
    p.add_argument("--vach-y", type=int, default=260)
    p.add_argument("--so-giay", type=float)
    p.add_argument("--telegram", action="store_true")
    p.add_argument("--ra", default="ket-qua")
    a = p.parse_args()
    doc_env()
    Path(a.ra).mkdir(parents=True, exist_ok=True)
    gui = HangDoiGui(GuiTelegram() if a.telegram else GuiGiaLap(a.ra))
    mac_dinh = "cong_truong_trua.mp4" if a.de_tai == "A" else "tu_the_ngoi_hoc.mp4"
    video = int(a.video) if a.live and a.video and a.video.isdigit() else a.video or str(DU_LIEU / mac_dinh)
    if a.de_tai == "A":
        if a.live:
            nguon, vung = NguonYOLO(a.model or "yolov8n.pt"), None
            if not nguon.co_lop_mu:
                print("Mô hình này không có lớp mũ bảo hiểm: tắt luật thiếu mũ, chỉ đếm xe.")
        else:
            d = json.loads((DU_LIEU / "detections_yolo_mau.json").read_text(encoding="utf-8"))
            nguon, vung = NguonJSON(DU_LIEU / "detections_yolo_mau.json"), d["vung_han_che"]
        kq = chay_het(chay_cong_truong(video, nguon, a.ra, gui, a.vach_y, vung, so_giay=a.so_giay))
    else:
        nguon = KhopYOLO(a.model or "yolov8n-pose.pt") if a.live else KhopJSON(DU_LIEU / "keypoints_tu_the.json")
        kq = chay_het(chay_tu_the(video, nguon, a.ra, gui, so_giay=a.so_giay))
    gui.dong()
    if kq is None:
        raise SystemExit("Không đọc được frame nào.")
    print("Số frame:", kq["so_frame"])
    if a.de_tai == "A":
        print("Xe đi xuống:", kq["xuong"], "| Xe đi lên:", kq["len"])
    for c in kq["canh_bao"]:
        print(f"Cảnh báo {c['luat']}, đối tượng {c['track_id']}, frame {c['frame']}")
    print(f"Đã gửi {gui.thanh_cong}, thất bại {gui.that_bai}. Kết quả nằm trong {a.ra}/")


if __name__ == "__main__":
    main()
