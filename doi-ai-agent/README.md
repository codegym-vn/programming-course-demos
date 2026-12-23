# Đội 4 AI agent chạy công ty nhỏ cho bạn (CodeGym Learn, course 177)

Trang minh hoạ tương tác và tài nguyên của khoá "Đội 4 AI agent chạy công ty nhỏ cho bạn: mỗi ngày chủ chỉ duyệt 15 phút".

Tình huống, tên người, số liệu trong các trang là giả định (CodeGym Coffee, công ty ví dụ). Không trang nào gọi AI thật hay gửi dữ liệu đi đâu.

Thư mục dùng chung: `engine/` (`base.css`, `agt.js`: trình chạy từng bước, tab). Tài nguyên tải về: `tai-nguyen/`.

| Module | Bài | Trang | Nội dung |
|---|---|---|---|
| 1 | 1.1 Agent không phải chatbot | [agent-va-chatbot](module-1-cong-ty-mot-nguoi/agent-va-chatbot/) | Cùng một khách hỏi tiệc lúc 23:05: chủ copy – dán với chatbot và agent tự chạy 5 bước, chạy song song |
| 1 | 1.1 Bản đồ việc chủ đang ôm | [ban-do-viec](module-1-cong-ty-mot-nguoi/ban-do-viec/) | Anh Quân dán nhật ký 3 ngày, AI phân 5 nhóm việc; khung Nhận xét chỉ 2 việc AI xếp nhầm |
| 1 | 1.2 Sơ đồ công ty AI | [so-do-cong-ty-ai](module-1-cong-ty-mot-nguoi/so-do-cong-ty-ai/) | 4 agent quanh Tổng hành dinh: bấm từng agent xem việc, giờ chạy, trang đọc/ghi, ngưỡng (`?chon=a1..a4|boss`) |
| 1 | 1.2 Agent đầu tiên trong 30 phút | [bao-cao-22-gio](module-1-cong-ty-mot-nguoi/bao-cao-22-gio/) | Agent báo cáo lúc 22:00: đọc trang Đơn, gọi AI, email lên điện thoại, dòng mới trong Nhật ký |
| 2 | 2.1 Để AI phỏng vấn bạn | [ai-phong-van](module-2-ban-mo-ta-va-nguong/ai-phong-van/) | AI hỏi anh Quân 12 câu về báo giá tiệc; 3 câu hỏi ngoại lệ được đánh dấu |
| 2 | 2.1 Bản mô tả công việc 7 phần | [mo-ta-1-cau-va-7-phan](module-2-ban-mo-ta-va-nguong/mo-ta-1-cau-va-7-phan/) | Bản mô tả 1 câu và 7 phần, cùng 3 khách hỏi, agent trả lời khác nhau |
| 2 | 2.2 Chế độ nháp và 10 tình huống thử | [bang-10-tinh-huong](module-2-ban-mo-ta-va-nguong/bang-10-tinh-huong/) | Chạy agent bán hàng trên 10 tình huống: v1 8/10, sửa bản mô tả, v2 10/10 (`?v=2`) |
| 3 | 3.1 Agent bán hàng | [ban-hang-23-gio](module-3-bon-agent-vao-viec/ban-hang-23-gio/) | 3 khách hỏi gần 23 giờ: 2 báo giá gửi ngay, 1 xin giảm 15% vào Hàng chờ |
| 3 | 3.1 Agent chăm khách | [phan-loai-phan-hoi](module-3-bon-agent-vao-viec/phan-loai-phan-hoi/) | 5 phản hồi: học viên đoán đường đi (tự trả lời, Hàng chờ, báo đỏ) rồi xem agent chấm (`?xem=1`) |
| 3 | 3.2 Agent kế toán | [tuan-co-agent-ke-toan](module-3-bon-agent-vao-viec/tuan-co-agent-ke-toan/) | Tuần chủ vắng: không có agent (hết sữa, nợ 12 triệu quá hạn 8 ngày) và có agent kế toán |
| 3 | 3.2 Agent báo cáo | [nguong-canh-bao](module-3-bon-agent-vao-viec/nguong-canh-bao/) | Kéo ngưỡng két lệch và doanh thu, xem số tin cảnh báo mỗi tuần trên dữ liệu 30 ngày mẫu |

## Tài nguyên (`tai-nguyen/`)

| Tệp | Nội dung |
|---|---|
| `tong-hanh-dinh-codegym-coffee.xlsx` | Bộ khởi đầu Tổng hành dinh: 12 trang, dữ liệu giả định 30/11–29/12/2026, công thức thật, bản mô tả 7 phần mẫu của 4 agent |
| `doan-ma-mau/` | Đoạn mã Apps Script mẫu (AI viết): agent đầu tiên, hàm dùng chung, 4 agent; `README.txt` hướng dẫn dán |
