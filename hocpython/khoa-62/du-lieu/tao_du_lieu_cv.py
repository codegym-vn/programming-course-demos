"""Sinh bộ ảnh, video và nhãn mẫu cho dự án Thị giác máy tính cổng trường.

Chạy:  python tao_du_lieu_cv.py
Cần:   pip install numpy opencv-python-headless

Mọi hình đều do script vẽ ra, không dùng ảnh người thật. Chạy lại cho cùng nội dung.
Chữ trên ảnh viết không dấu vì cv2.putText không có dấu tiếng Việt.
"""
import json
import math
import random
from pathlib import Path

import cv2
import numpy as np

THU_MUC = Path(__file__).resolve().parent
RONG, CAO, FPS, SO_FRAME = 1280, 720, 12, 60
VACH_Y = 260
VUNG_HAN_CHE = [[560, 420], [720, 420], [720, 640], [560, 640]]
LOP = {0: "nguoi", 1: "xe_may", 2: "mu_bao_hiem"}

# Màu theo thứ tự BGR của OpenCV
XANH_LA, DO, TRANG, DEN = (60, 170, 40), (50, 50, 220), (255, 255, 255), (40, 40, 40)
AO = {1: (190, 120, 40), 2: (60, 140, 230), 3: (150, 80, 140), 4: (130, 130, 50)}


def nen():
    """Khung cảnh cổng trường nhìn từ camera."""
    anh = np.full((CAO, RONG, 3), (205, 225, 215), dtype=np.uint8)
    cv2.rectangle(anh, (240, 0), (1040, CAO), (150, 150, 150), -1)
    for x in (240, 1040):
        cv2.rectangle(anh, (x - 25, 0), (x + 25, 110), (70, 90, 170), -1)
    cv2.rectangle(anh, (215, 0), (1065, 58), (120, 70, 30), -1)
    cv2.putText(anh, "TRUONG THPT SAO VIET", (430, 40),
                cv2.FONT_HERSHEY_SIMPLEX, 1.0, TRANG, 2, cv2.LINE_AA)
    return anh


def khung_cua(cx, cy, doi_mu):
    """Khung xyxy của xe, người và mũ; (cx, cy) là tâm xe."""
    k = {1: [cx - 45, cy - 55, cx + 45, cy + 55],
         0: [cx - 40, cy - 150, cx + 40, cy + 10]}
    if doi_mu:
        k[2] = [cx - 26, cy - 150, cx + 26, cy - 116]
    return k


def ve_nguoi_di_xe(anh, cx, cy, doi_mu, mau_ao, bien_so):
    cv2.rectangle(anh, (cx - 8, cy + 5), (cx + 8, cy + 55), DEN, -1)          # bánh
    cv2.ellipse(anh, (cx, cy - 5), (30, 38), 0, 0, 360, (95, 95, 95), -1)     # thân xe
    cv2.line(anh, (cx - 45, cy - 40), (cx + 45, cy - 40), DEN, 6)             # tay lái
    cv2.rectangle(anh, (cx - 32, cy - 104), (cx + 32, cy - 32), mau_ao, -1)   # áo
    cv2.circle(anh, (cx, cy - 122), 21, (150, 190, 235), -1)                  # đầu
    if doi_mu:
        cv2.ellipse(anh, (cx, cy - 117), (26, 33), 0, 180, 360, XANH_LA, -1)
    else:
        cv2.ellipse(anh, (cx, cy - 126), (21, 20), 0, 180, 360, (35, 35, 60), -1)
    cv2.rectangle(anh, (cx - 36, cy + 8), (cx + 36, cy + 28), TRANG, -1)      # biển số
    cv2.putText(anh, bien_so, (cx - 33, cy + 23),
                cv2.FONT_HERSHEY_SIMPLEX, 0.42, DEN, 1, cv2.LINE_AA)


def quy_dao(f):
    """Tâm xe của từng track tại frame f: {track_id: (cx, cy, doi_mu)}."""
    xe = {1: (380, 165 + 8 * f, True), 4: (490, 640 - 8 * f, False)}
    if f >= 5:
        xe[2] = (640, 165 + 9 * (f - 5), False)
    if f >= 10:
        if f <= 25:
            y = 168 + 6 * (f - 10)
        elif f <= 40:                       # dừng ngay trên vạch, khung rung nhẹ
            y = 260 + (3 if f % 2 else -3)
        else:
            y = 260 + 9 * (f - 40)
        xe[3] = (880, y, True)
    return xe


def bien_so(tid):
    return f"99-Z{tid} 00{tid}"


def tao_anh():
    anh = nen()
    canh = [(360, 300, True), (560, 420, False), (760, 330, True), (940, 520, False)]
    for i, (cx, cy, mu) in enumerate(canh, 1):
        ve_nguoi_di_xe(anh, cx, cy, mu, AO[i], bien_so(i))
    cv2.imwrite(str(THU_MUC / "cong_truong_sang_goc.png"), anh)
    nhan = []
    for cx, cy, mu in canh:
        for cls, (x1, y1, x2, y2) in khung_cua(cx, cy, mu).items():
            nhan.append(f"{cls} {(x1 + x2) / 2 / RONG:.6f} {(y1 + y2) / 2 / CAO:.6f} "
                        f"{(x2 - x1) / RONG:.6f} {(y2 - y1) / CAO:.6f}")
            if cls == 2:
                continue
            mau = (200, 120, 0) if cls == 1 else (XANH_LA if mu else DO)
            cv2.rectangle(anh, (x1, y1), (x2, y2), mau, 3)
        chu = "CO MU" if mu else "KHONG MU"
        cv2.putText(anh, chu, (cx - 40, cy - 160),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.7, XANH_LA if mu else DO, 2, cv2.LINE_AA)
    cv2.imwrite(str(THU_MUC / "cong_truong_sang.png"), anh)
    (THU_MUC / "cong_truong_sang.txt").write_text("\n".join(nhan) + "\n", encoding="utf-8")


def mo_video(ten):
    ghi = cv2.VideoWriter(str(THU_MUC / ten), cv2.VideoWriter_fourcc(*"mp4v"), FPS, (RONG, CAO))
    if not ghi.isOpened():
        raise RuntimeError(f"Không tạo được {ten}")
    return ghi


def tao_video_va_nhan():
    rng = random.Random(13)
    ghi, frames = mo_video("cong_truong_trua.mp4"), []
    for f in range(SO_FRAME):
        anh, ds = nen(), []
        for tid, (cx, cy, mu) in sorted(quy_dao(f).items()):
            ve_nguoi_di_xe(anh, cx, cy, mu, AO[tid], bien_so(tid))
            for cls, xyxy in khung_cua(cx, cy, mu).items():
                if cls == 2 and tid == 1 and f in (20, 21):
                    continue                # detector bỏ sót mũ trong 2 frame
                ds.append({"track_id": tid, "cls": cls, "ten": LOP[cls],
                           "conf": round(rng.uniform(0.78, 0.96), 2), "xyxy": xyxy})
            if tid == 2 and f % 10 == 0:    # khung trùng, để luyện NMS
                x1, y1, x2, y2 = khung_cua(cx, cy, mu)[1]
                ds.append({"track_id": None, "cls": 1, "ten": LOP[1], "conf": 0.55,
                           "xyxy": [x1 + 6, y1 + 4, x2 + 6, y2 + 4]})
        ghi.write(anh)
        frames.append({"frame": f, "detections": ds})
    ghi.release()
    ghi_json("detections_yolo_mau.json", {
        "mo_ta": "Nhãn mô phỏng đầu ra của detector kèm bộ theo dõi. Không phải kết quả chạy YOLO thật.",
        "video": "cong_truong_trua.mp4", "width": RONG, "height": CAO, "fps": FPS,
        "so_frame": SO_FRAME, "lop": LOP, "vach_y": VACH_Y, "vung_han_che": VUNG_HAN_CHE,
        "dap_an": {"xuong": [1, 2, 3], "len": [4], "khong_mu": [2, 4], "vao_vung": [2]},
        "frames": frames})


def ngoi_hoc():
    """60 frame nhìn ngang: ngồi thẳng, cúi dần, cúi sát bàn, ngồi lại."""
    kq = []
    for f in range(60):
        if f < 15:
            goc = 6
        elif f < 25:
            goc = 6 + 3 * (f - 14)
        elif f < 45:
            goc = 36
        else:
            goc = max(6, 36 - 5 * (f - 44))
        a, b = math.radians(goc), math.radians(goc * 1.5)
        hong = (520, 500)
        vai = (round(520 + 200 * math.sin(a)), round(500 - 200 * math.cos(a)))
        dau = (round(vai[0] + 85 * math.sin(b)), round(vai[1] - 85 * math.cos(b)))
        kq.append({"frame": f, "dau": dau, "vai": vai, "hong": hong})
    return kq


def squat():
    """64 frame: ba lần đủ sâu và một lần chỉ nhún nửa chừng."""
    kq = []
    for f in range(64):
        sau = 38 if f // 16 == 2 else 85
        gap = sau * (1 - math.cos(2 * math.pi * (f % 16) / 16)) / 2
        a = math.radians(gap / 2)
        co_chan, goi = (600, 640), (round(600 + 150 * math.sin(a)), round(640 - 150 * math.cos(a)))
        hong = (round(goi[0] - 150 * math.sin(a)), round(goi[1] - 150 * math.cos(a)))
        kq.append({"frame": f, "vai": (hong[0] + 20, hong[1] - 170),
                   "hong": hong, "goi": goi, "co_chan": co_chan})
    return kq


def tao_tu_the():
    ngoi = ngoi_hoc()
    ghi = mo_video("tu_the_ngoi_hoc.mp4")
    for p in ngoi:
        anh = np.full((CAO, RONG, 3), (235, 240, 240), dtype=np.uint8)
        cv2.rectangle(anh, (650, 440), (1050, 460), (60, 100, 150), -1)   # mặt bàn
        cv2.rectangle(anh, (1010, 460), (1030, 660), (60, 100, 150), -1)
        cv2.rectangle(anh, (440, 515), (610, 532), (110, 110, 110), -1)   # ghế
        cv2.rectangle(anh, (515, 532), (535, 660), (110, 110, 110), -1)
        for a, b in (("hong", "vai"), ("vai", "dau")):
            cv2.line(anh, p[a], p[b], (190, 120, 40), 26, cv2.LINE_AA)
        cv2.line(anh, p["hong"], (690, 505), (120, 70, 30), 28, cv2.LINE_AA)
        cv2.circle(anh, p["dau"], 40, (150, 190, 235), -1, cv2.LINE_AA)
        ghi.write(anh)
    ghi.release()
    ghi_json("keypoints_tu_the.json", {
        "mo_ta": "Toạ độ khớp mô phỏng (x, y) theo pixel, nhìn ngang. Không phải kết quả chạy YOLO thật.",
        "video": "tu_the_ngoi_hoc.mp4", "width": RONG, "height": CAO, "fps": FPS,
        "ngoi_hoc": ngoi, "squat": squat(), "dap_an": {"squat_dung": 3}})


def ghi_json(ten, du_lieu):
    """Ghi JSON, mỗi frame một dòng cho dễ đọc."""
    dong = json.dumps(du_lieu, ensure_ascii=False)
    dong = dong.replace('{"frame":', '\n{"frame":')
    (THU_MUC / ten).write_text(dong + "\n", encoding="utf-8")


if __name__ == "__main__":
    tao_anh()
    tao_video_va_nhan()
    tao_tu_the()
    for p in sorted(THU_MUC.iterdir()):
        print(f"{p.name:30} {p.stat().st_size / 1024:8.1f} KB")
