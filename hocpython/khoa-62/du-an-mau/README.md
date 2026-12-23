# Đếm & Cảnh báo An toàn (dự án mẫu khoá 62)

Đọc video, nhận diện, đếm xe qua vạch, phát hiện thiếu mũ bảo hiểm, người trong vùng hạn chế hoặc tư thế cúi lưng, rồi gửi cảnh báo kèm ảnh.

| Tệp | Việc |
|---|---|
| `bo_dem_va_canh_bao.py` | Hình học, bộ đếm, luật an toàn, chống spam. Chỉ dùng thư viện chuẩn |
| `bo_xu_ly_video.py` | Đọc video, nhận diện (nhãn mẫu hoặc YOLO), vẽ, lưu bằng chứng |
| `gui_canh_bao.py` | Gửi giả lập hoặc Telegram, thử lại, hàng đợi |
| `app_gradio.py` | Trang demo |
| `kiem_chung.py` | 30 mục kiểm tra, chạy hoàn toàn trên máy |

## Chế độ Offline (không cần GPU, webcam, mạng)

Python 3.11 trở lên. Thư mục `du-lieu` đặt trong thư mục dự án hoặc ngay cạnh nó.

```bash
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python kiem_chung.py             # kiểm tra tất cả
python bo_xu_ly_video.py         # đề tài A, kết quả trong ket-qua/
python bo_xu_ly_video.py --de-tai B
python app_gradio.py             # mở http://127.0.0.1:7860
```

## Chế độ Live (YOLOv8)

```bash
pip install -r requirements-live.txt
python bo_xu_ly_video.py --live --video duong_dan.mp4
python bo_xu_ly_video.py --live --video 0 --so-giay 20      # webcam
python bo_xu_ly_video.py --live --de-tai B --video tap.mp4
```

- Cần ảnh hoặc video **quay thật**. YOLOv8 huấn luyện trên ảnh chụp nên không nhận ra hình vẽ trong bộ dữ liệu mẫu.
- `yolov8n.pt` có 80 lớp COCO, **không có mũ bảo hiểm**. Với mô hình này, chương trình chỉ đếm xe. Muốn dùng luật thiếu mũ, truyền mô hình đã huấn luyện riêng qua `--model`; tên lớp mũ là `helmet` hoặc `mu_bao_hiem`, kèm lớp `person` và `motorcycle`. Tên khác thì thêm vào `TEN_LOP`.
- `--vach-y` tính theo pixel của video bạn đưa vào.
- Trên Google Colab, webcam của máy bạn không mở được bằng `VideoCapture(0)`. Hãy tải video lên, hoặc gọi `launch(share=True)` để mở trang demo.

## Gửi Telegram

1. Tạo bot với @BotFather, nhắn cho bot một tin.
2. Chép `.env.example` thành `.env`, điền token và chat id. Không đưa `.env` lên GitHub.
3. Thêm `--telegram`, hoặc đánh dấu ô Telegram trên trang demo.

## Giới hạn

- Kết quả 100% của `kiem_chung.py` đo trên nhãn mẫu do chương trình sinh ra. Nó chứng minh phần đếm và luật chạy đúng, **không** nói lên độ chính xác khi nhận diện ngoài đời.
- Chưa thử với bot Telegram thật và mô hình mũ bảo hiểm riêng.
- Quay người thật cần được đồng ý. Chỉ lưu ảnh cần thiết và xoá khi hết hạn.
- Ultralytics dùng giấy phép AGPL-3.0: đọc kỹ trước khi dùng cho sản phẩm thương mại hoặc mã đóng.
