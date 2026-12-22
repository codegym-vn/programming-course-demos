# Copilot làm việc thay bạn trong Word, Excel, Outlook, Teams (khoá B10)

Trang mô phỏng và bộ tệp thực hành cho khoá B10 trên CodeGym Learn. Tình huống và số liệu là giả định. Mọi trang là "giao diện minh hoạ", không phải giao diện thật của Microsoft; câu trả lời của Copilot trong trang do người soạn viết.

- `bo-tep/`: bộ tệp thực hành (sinh bằng `_planning/B10/tools/tao_bo_tep.py`).
- `engine/`: khuôn trang; dựng bằng `python3 engine/build.py <engine> <data.json> <thư mục đích>`.

## Module 1–3 (agent A)

| Trang | Dùng ở bài | Nội dung |
|---|---|---|
| module-1-ban-co-copilot-nao/1-1-bat-dau/chon-loai-copilot/ | 17908 | license-picker: 3 câu hỏi, chọn nhãn Copilot, 20 việc làm được ngay / cách thay thế |
| module-1-ban-co-copilot-nao/1-1-bat-dau/cau-lenh-4-phan/ | 17910 | prompt-builder: ghép câu lệnh 4 phần, kết quả mẫu đổi theo phần còn thiếu |
| module-2-word/2-1-soan-va-sua-van-ban/nam-soan-de-xuat/ | 17912 | chat-replay: anh Nam soạn đề xuất từ ghi chú và bảng giá, sửa hai lượt |
| module-2-word/2-1-soan-va-sua-van-ban/hoi-dap-quy-che/ | 17914 | doc-qa: hỏi đáp quy chế 28 trang, bấm trích dẫn sáng đoạn gốc; một câu không trích dẫn |
| module-2-word/2-2-van-ban-theo-mau/tim-loi-thu-bao-gia/ | 17916 | error-hunt: tìm 4 lỗi trong thư báo giá gửi Sen Vàng |
| module-3-excel/3-1-phan-tich-bang-so/ha-tinh-qua-han/ | 17919 | chat-replay: chị Hà thêm cột số ngày quá hạn |
| module-3-excel/3-1-phan-tich-bang-so/loc-to-mau/ | 17920 | excel-sim: 20 đơn tháng 11, câu lệnh lọc / sắp xếp / tô màu, một câu mơ hồ |
| module-3-excel/3-1-phan-tich-bang-so/kiem-con-so/ | 17922 | number-check: tự tính và kiểm 3 con số Copilot báo |
