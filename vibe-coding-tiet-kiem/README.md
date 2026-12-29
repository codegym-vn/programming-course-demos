# Vibe coding tiết kiệm: prompt trúng ngay lần đầu, giảm một nửa token khi làm app với AI

Trang mô phỏng của khoá "Vibe coding tiết kiệm" trên CodeGym Learn (course 211).

Tình huống, tên người (Hiếu, chị Thư, Đạt) và mọi số token, lượt, credit trong các trang là **giả định** (CodeGym là công ty giả định đa ngành). Giao diện công cụ được vẽ lại trung tính, không dùng logo hay giao diện thật của nhà cung cấp; mọi trang ghi "Giao diện mô phỏng". Câu trả lời của AI trong trang là câu trả lời mẫu do khoá viết.

Dựng trang: `python3 engine/build.py --all` (mọi trang trong `engine/pages*.json`) hoặc `python3 engine/build.py <engine> engine/data/<tệp>.json <thư mục đích>`.

Engine dùng chung (agent A): `base.css` (chữ ≥ 16px, nút cao ≥ 44px, thanh `.meter`), `task.js` (danh sách nhiệm vụ, báo đúng/sai), `phien/` (phiên làm việc với AI bấm từng lượt, 1 cột hoặc 2 cột so sánh, thanh ngữ cảnh, dải màu tách ngữ cảnh theo phần, câu hỏi cuối), `ghep-prompt/` (trình ghép prompt nhiều phần, dòng "Nhãn: nội dung", câu thêm tuỳ chọn, sao chép, so prompt một dòng), `chon-dong/` (chọn dòng đúng trong log/file/kế hoạch, chấm và giải thích từng dòng). Engine riêng: `engine/a-*` (A), `engine/b-*` (B), `engine/c-*` (C); B, C không sửa tệp của A, thêm dòng vào `engine/pages-b.json`, `engine/pages-c.json`.

| Module | Bài | Trang | Nội dung |
|---|---|---|---|
| 1 | 1.1 Token, ngữ cảnh và vì sao mỗi lượt đều gửi lại cả cuộc trò chuyện (19995) | [token-dong-lai](module-1-token-di-dau/token-dong-lai/) | Phiên 6 lượt của Đạt: thanh ngữ cảnh dài dần, dải màu tách file quy tắc, lịch sử, file AI đọc, log, kết quả lệnh; câu hỏi vì sao lượt đổi màu lại đắt |
| 1 | 1.2 Thực hành: Đo mốc ban đầu bằng Sổ đo token (19998) | [so-do-token](module-1-token-di-dau/so-do-token/) | Bảng nhập 3 việc chuẩn, tự tính tổng lượt, token/credit, số việc phải sửa lại, thời gian; lưu trên máy; tải CSV; sổ mẫu của Hiếu và chị Thư |
| 2 | 2.1 Prompt mơ hồ tốn ở đâu (20001) | [vong-sua](module-2-prompt-trung-ngay/vong-sua/) | Hai cột chạy song song: phiên 9 lượt (prompt mơ hồ) và phiên 2 lượt (giao việc rõ) của chị Thư, tổng token chạy theo lượt |
| 2 | 2.1 Mẫu giao việc 5 phần (20002) | [ghep-prompt-5-phan](module-2-prompt-trung-ngay/ghep-prompt-5-phan/) | Trình ghép prompt 5 phần cho 3 tình huống (Hiếu, Đạt, chị Thư), thanh đủ/thiếu, sao chép, so với prompt một dòng |
| 2 | 2.2 Sửa lỗi: thông báo lỗi, bước tái hiện, mong đợi và thực tế (20006) | [cat-log](module-2-prompt-trung-ngay/cat-log/) | Log dài mô phỏng; chọn đúng các dòng cần dán cho AI (Đạt: đặt lịch trùng giờ, Hiếu: lỗi khi tìm đơn), trang chấm và giải thích |
| 3 | 3.1 Một việc một cuộc trò chuyện: mở mới, thu gọn và bàn giao (20010) | [cuoc-tro-chuyen-dai](module-3-gon-ngu-canh/cuoc-tro-chuyen-dai/) | Hai cột: Đạt làm 3 việc trong một cuộc trò chuyện 8 lượt và theo cách một việc một cuộc có ghi chú bàn giao; thanh ngữ cảnh, tổng token, câu hỏi cuối |
| 3 | 3.2 File quy tắc ngắn mà đúng (20013) | [cat-file-quy-tac](module-3-gon-ngu-canh/cat-file-quy-tac/) | Chọn dòng nên giữ trong AGENTS.md của Đạt và hướng dẫn dự án của chị Thư; chấm và giải thích từng dòng |
| 4 | 4.1 Duyệt kế hoạch trước khi AI viết code (20018) | [duyet-ke-hoach](module-4-ke-hoach-truoc/duyet-ke-hoach/) | Hai kế hoạch mẫu (Đạt sửa lỗi trùng giờ, chị Thư thêm mã giới thiệu); chọn bước sai hướng, chấm và giải thích |
| 5 | 5.1 Dấu hiệu vòng lặp sửa lỗi và quy tắc 2 lần (20023) | [vong-lap](module-5-thoat-vong-lap/vong-lap/) | Phiên sửa lỗi 8 lượt của Đạt; học viên chọn lượt bấm "Dừng", trang so token khi dừng rồi làm lại với khi để AI chạy hết |
| 5 | 5.1 Tự sửa tay chỗ nhỏ (20025) | [tim-va-sua](module-5-thoat-vong-lap/tim-va-sua/) | Cây file CodeGym Booking rút gọn: tìm chữ "Đặt lịch ngay" trong dự án, mở đúng file (không phải thu-nghiem-cu/), tự đổi chữ và xem trước |
| 6 | 6.1 Các khoản tốn ngầm (20029) | [ton-ngam](module-6-chon-mo-hinh-dung-lai/ton-ngam/) | Một lượt agent tách thành 8 khoản (lịch sử, file quy tắc, MCP, file tự đọc, log, test, ảnh); học viên cắt từng khoản, tổng token giảm |
| 6 | 6.2 Thư viện prompt và lệnh tắt (20031) | [thu-vien-prompt](module-6-chon-mo-hinh-dung-lai/thu-vien-prompt/) | 10 prompt mẫu gộp từ cả khoá, lọc theo loại việc, nút sao chép |
