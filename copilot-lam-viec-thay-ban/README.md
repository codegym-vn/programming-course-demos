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

## Module 4–6 (agent B)

| Trang | Dùng ở bài | Nội dung |
|---|---|---|
| module-4-outlook/4-1-email-voi-copilot/nam-tom-tat-chuoi-thu/ | 17925 | inbox-sim: chuỗi 30 thư với Sen Vàng; tóm tắt 5 ý và 3 việc cần làm, bấm việc thấy thư gốc; tệp đính kèm thư 17 chứa thay đổi lớn mà tóm tắt bỏ qua |
| module-4-outlook/4-1-email-voi-copilot/nam-tu-choi-giam-gia/ | 17927 | chat-replay: anh Nam từ chối giảm 10%, chào giảm 5% nếu ký trước 31/12; Copilot thêm lời hứa ngoài quyền, sửa 2 lượt |
| module-5-teams-powerpoint/5-1-hop-va-chat-trong-teams/linh-hoi-toi-vua-lo-gi/ | 17931 | teams-sim: Linh vào họp giao ban muộn 12 phút, hỏi Copilot 6 câu, bấm mốc giờ thấy câu gốc trong bản ghi chép |
| module-5-teams-powerpoint/5-1-hop-va-chat-trong-teams/linh-tom-tat-kenh-tuyen-dung/ | 17933 | chat-replay: Linh tóm tắt kênh tuyển dụng 200 tin, lọc việc đang chờ mình, soạn tin trả lời anh Nam |
| module-5-teams-powerpoint/5-2-slide-voi-powerpoint/sua-slide-bang-loi/ | 17935 | slide-sim: bộ 6 slide chiến dịch quý 4 của chị Vy, 4 câu lệnh sửa slide kèm điều cần kiểm; tab tóm tắt bộ 40 slide của anh Khoa thành 5 ý |
| module-6-copilot-chat-agent/6-1-rap-thanh-quy-trinh/ha-so-sanh-bao-gia/ | 17937 | chat-replay: chị Hà so sánh 3 báo giá máy tính trong Copilot Chat, phát hiện khác cấu hình, đối chiếu quy chế |
| module-6-copilot-chat-agent/6-1-rap-thanh-quy-trinh/linh-tao-agent-noi-quy/ | 17938 | step-reveal: 7 bước Linh tạo agent "Hỏi đáp nội quy" từ sổ tay nhân viên, thử 3 câu, chia sẻ quyền chỉ dùng |
| module-6-copilot-chat-agent/6-1-rap-thanh-quy-trinh/tuan-lam-viec-voi-copilot/ | 17939 | weekly-planner: xếp 20 việc vào tuần, nhập phút làm tay và với Copilot, thấy phút tiết kiệm; lịch mẫu chị Hà (số ví dụ) |

Tình huống và số liệu là giả định. Câu trả lời của Copilot trong các trang Module 4–6 do người soạn viết, cần chạy thật để thay.
