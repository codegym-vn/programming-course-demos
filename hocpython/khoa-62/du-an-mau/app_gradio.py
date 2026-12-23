"""Trang demo. Chạy:  python app_gradio.py  rồi mở http://127.0.0.1:7860"""
import json
import tempfile
from pathlib import Path

import cv2
import gradio as gr

from bo_xu_ly_video import (DU_LIEU, KhopJSON, KhopYOLO, NguonJSON, NguonYOLO, chay_cong_truong,
                            chay_tu_the)
from gui_canh_bao import GuiGiaLap, GuiTelegram, HangDoiGui, doc_env

DE_TAI = ["A. An toàn cổng trường", "B. Sức khoẻ học đường"]
CHE_DO = ["Offline (dữ liệu mẫu)", "Live (YOLOv8)"]


def kiem_tham_so(che_do, video, vach_y, conf, so_frame, cooldown):
    """Trả danh sách lỗi; rỗng nghĩa là hợp lệ."""
    loi = []
    if che_do == CHE_DO[1] and not video:
        loi.append("Chế độ Live cần một video tải lên.")
    if vach_y is None or vach_y < 1:
        loi.append("Vạch đếm phải từ 1 trở lên.")
    if not 0 < conf < 1:
        loi.append("Ngưỡng tin cậy phải nằm giữa 0 và 1.")
    if so_frame < 1:
        loi.append("Số frame liên tiếp phải từ 1 trở lên.")
    if cooldown < 0:
        loi.append("Thời gian nghỉ không được âm.")
    return loi


def tom_tat(kq, de_tai):
    dong = [f"Số frame: {kq['so_frame']}"]
    if de_tai == DE_TAI[0]:
        dong.append(f"Xe đi xuống: {len(kq['xuong'])}, xe đi lên: {len(kq['len'])}")
    elif kq["goc"] and kq["goc"][-1] is not None:
        dong.append(f"Góc lưng: {kq['goc'][-1]:.0f} độ")
    dong.append(f"Cảnh báo: {len(kq['canh_bao'])}")
    return "\n".join(dong)


def xu_ly(de_tai, che_do, video, model, vach_y, conf, so_frame, cooldown, telegram):
    loi = kiem_tham_so(che_do, video, vach_y, conf, so_frame, cooldown)
    if loi:
        raise gr.Error(" ".join(loi))
    live, ra = che_do == CHE_DO[1], tempfile.mkdtemp(prefix="an-toan-")
    try:
        gui = HangDoiGui(GuiTelegram() if telegram else GuiGiaLap(ra))
    except ValueError as e:
        raise gr.Error(str(e))
    try:
        if de_tai == DE_TAI[0]:
            if live:
                nguon, vung = NguonYOLO(model or "yolov8n.pt", conf), None
            else:
                tep = DU_LIEU / "detections_yolo_mau.json"
                video, nguon = str(DU_LIEU / "cong_truong_trua.mp4"), NguonJSON(tep)
                vung = json.loads(tep.read_text(encoding="utf-8"))["vung_han_che"]
            chay = chay_cong_truong(video, nguon, ra, gui, int(vach_y), vung, int(so_frame), cooldown, conf)
        else:
            if live:
                nguon = KhopYOLO(model or "yolov8n-pose.pt", conf)
            else:
                video, nguon = str(DU_LIEU / "tu_the_ngoi_hoc.mp4"), KhopJSON(DU_LIEU / "keypoints_tu_the.json")
            chay = chay_tu_the(video, nguon, ra, gui, cooldown=cooldown)
        kq = None
        for frame, kq in chay:
            if kq["so_frame"] % 5 == 1:                 # cập nhật mỗi 5 frame cho nhẹ trình duyệt
                yield cv2.cvtColor(frame, cv2.COLOR_BGR2RGB), tom_tat(kq, de_tai), kq["anh"], None
        if kq is None:
            raise gr.Error("Không đọc được frame nào từ video.")
        yield cv2.cvtColor(frame, cv2.COLOR_BGR2RGB), tom_tat(kq, de_tai), kq["anh"], kq["video"]
    except ValueError as e:
        raise gr.Error(str(e))
    finally:
        gui.dong()


def tao_giao_dien():
    with gr.Blocks(title="Đếm và cảnh báo an toàn") as demo:
        gr.Markdown("# Đếm và cảnh báo an toàn\nChế độ Offline chạy ngay với dữ liệu mẫu, không cần GPU.")
        with gr.Row():
            with gr.Column():
                de_tai = gr.Radio(DE_TAI, value=DE_TAI[0], label="Đề tài")
                che_do = gr.Radio(CHE_DO, value=CHE_DO[0], label="Chế độ")
                video = gr.Video(sources=["upload", "webcam"], label="Video (chỉ dùng ở chế độ Live)")
                model = gr.Textbox(label="Tệp mô hình (để trống sẽ dùng YOLOv8 nano)")
                vach_y = gr.Number(260, precision=0, label="Vạch đếm y (pixel)")
                conf = gr.Slider(0.1, 0.9, 0.4, step=0.05, label="Ngưỡng tin cậy")
                so_frame = gr.Slider(1, 30, 5, step=1, label="Số frame liên tiếp trước khi báo (đề tài A)")
                cooldown = gr.Slider(0, 60, 10, step=1, label="Thời gian nghỉ giữa hai lần báo (giây)")
                telegram = gr.Checkbox(False, label="Gửi qua Telegram thật (cần .env)")
                nut = gr.Button("Chạy", variant="primary")
            with gr.Column():
                anh = gr.Image(label="Khung hình đang xử lý")
                chu = gr.Textbox(label="Kết quả", lines=3)
                bang_chung = gr.Gallery(label="Ảnh bằng chứng", columns=3)
                tep = gr.File(label="Video kết quả")
        nut.click(xu_ly, [de_tai, che_do, video, model, vach_y, conf, so_frame, cooldown, telegram],
                  [anh, chu, bang_chung, tep], api_name="chay")
    return demo


if __name__ == "__main__":
    doc_env()
    tao_giao_dien().launch()
