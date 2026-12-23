# Kiểm thử phần mềm nhanh gấp 3 với AI

Ứng dụng thực hành và các trang mô phỏng nhúng trong khoá "Kiểm thử phần mềm nhanh gấp 3 với AI" trên CodeGym Learn. Tình huống và số liệu là giả định (Công ty CodeGym, cửa hàng mẫu CodeGym Shop). Mỗi trang là một tệp `index.html` tự chứa, không dùng thư viện ngoài.

- `codegym-shop/`: CodeGym Shop, cửa hàng mẫu có lỗi cài sẵn để luyện kiểm thử, có công tắc "Bản đã sửa" để so.
- `bo-khoi-dau/`: bộ khởi đầu (tài liệu yêu cầu, API Node.js chạy trên máy). Xem `bo-khoi-dau/README.md`.
- `engine/`: khuôn dựng các trang mô phỏng (`python3 engine/build.py <engine> <data.json> <thư mục đích>`).

| Trang | Dùng ở bài | Nội dung |
|---|---|---|
| [codegym-shop](codegym-shop/) | Làm quen CodeGym Shop và mọi bài thực hành | Cửa hàng mẫu: tìm sản phẩm, giỏ hàng, mã giảm giá, thanh toán, đơn hàng, chatbot hỗ trợ |
| [che-du-lieu-log](module-1-ai-vao-nghe-kiem-thu/1-1-bat-dau/che-du-lieu-log/) | An toàn khi dùng AI | Che dữ liệu nhạy cảm trong một log mẫu trước khi đưa cho AI |
| [cau-lenh-4-phan](module-1-ai-vao-nghe-kiem-thu/1-1-bat-dau/cau-lenh-4-phan/) | Câu lệnh cho tester | Ghép câu lệnh 4 phần, xem câu trả lời minh hoạ đổi theo |
| [soat-dac-ta-ma-giam-gia](module-2-tu-yeu-cau-ra-test-case/2-1-soat-yeu-cau-va-thiet-ke-test-case/soat-dac-ta-ma-giam-gia/) | AI soát yêu cầu | Tìm chỗ mơ hồ, thiếu, mâu thuẫn trong đặc tả mã giảm giá |
| [gia-tri-bien](module-2-tu-yeu-cau-ra-test-case/2-1-soat-yeu-cau-va-thiet-ke-test-case/gia-tri-bien/) | Phân vùng tương đương và giá trị biên | Kéo khoảng hợp lệ, xem vùng, biên và bảng test case tự sinh |
| [trang-thai-don-hang](module-2-tu-yeu-cau-ra-test-case/2-1-soat-yeu-cau-va-thiet-ke-test-case/trang-thai-don-hang/) | Bảng quyết định và chuyển trạng thái | Sơ đồ trạng thái đơn hàng, test case cho từng mũi tên |
| [ra-test-case-ai-viet](module-2-tu-yeu-cau-ra-test-case/2-2-kiem-bo-test-case-va-du-lieu-test/ra-test-case-ai-viet/) | Rà bộ test case AI viết | Giữ, sửa hay bỏ 12 ca theo bảng kiểm 5 điểm |
| [phien-tham-do-30-phut](module-3-tham-do-va-bao-loi/3-1-tham-do-va-bao-loi/phien-tham-do-30-phut/) | Kiểm thử thăm dò | Đồng hồ 30 phút, bản hướng thăm dò, ghi chú có nhãn, gom thành câu lệnh |
| [bao-loi-tu-ghi-chu](module-3-tham-do-va-bao-loi/3-1-tham-do-va-bao-loi/bao-loi-tu-ghi-chu/) | Báo lỗi | Soát từng dòng báo lỗi viết từ ghi chú vội |
| [giai-phau-yeu-cau-api](module-4-kiem-thu-api/4-1-api-tu-tai-lieu-den-bo-kiem-thu/giai-phau-yeu-cau-api/) | Ca kiểm thử API từ tài liệu | Bấm từng phần của yêu cầu và phản hồi đăng nhập, so bản có lỗi và bản đã sửa |
| [postman-agent-mode](module-4-kiem-thu-api/4-1-api-tu-tai-lieu-den-bo-kiem-thu/postman-agent-mode/) | Kiểm tra tự động trong Postman | Nhờ agent viết kiểm tra cho API đăng nhập, kéo kết quả mong đợi về tài liệu |
| [luong-dat-hang](module-4-kiem-thu-api/4-1-api-tu-tai-lieu-den-bo-kiem-thu/luong-dat-hang/) | Luồng nhiều bước | Chạy 5 yêu cầu nối nhau, token và mã đơn chuyển giữa các bước |
| [doc-test-playwright](module-5-tu-dong-hoa-giao-dien/5-1-tu-test-case-den-code-test/doc-test-playwright/) | Test Playwright đầu tiên | Đọc từng dòng test GIAM10, kết quả chạy thật ở hai bản |
| [ai-viet-test-dang-nhap](module-5-tu-dong-hoa-giao-dien/5-1-tu-test-case-den-code-test/ai-viet-test-dang-nhap/) | Code test từ test case | Ba lượt nhờ AI viết test đăng nhập, lỗi chạy thật ở mỗi lượt |
| [ba-agent-kiem-thu](module-5-tu-dong-hoa-giao-dien/5-1-tu-test-case-den-code-test/ba-agent-kiem-thu/) | Ba agent kiểm thử | Kế hoạch, test sinh ra, test hỏng, hai bản sửa: bản nào che lỗi |
| [test-chap-chon](module-5-tu-dong-hoa-giao-dien/5-2-ra-code-test-va-test-chap-chon/test-chap-chon/) | Test chập chờn | Chạy 20 lần, bật tắt từng nguyên nhân, so code xấu và code đã sửa |
| [cham-chatbot](module-6-kiem-thu-tinh-nang-ai/6-1-kiem-thu-tinh-nang-dung-ai/cham-chatbot/) | Chấm chatbot bằng bộ câu hỏi | Chấm 10 câu trả lời thật của chatbot theo 4 tiêu chí, so chấm mẫu |
| [ke-hoach-vong-phat-hanh](module-6-kiem-thu-tinh-nang-ai/6-2-rap-thanh-quy-trinh-va-du-an-cuoi-khoa/ke-hoach-vong-phat-hanh/) | Ráp thành quy trình của nhóm | Xếp 20 việc vào vòng phát hành 2 tuần, đo phút trước và sau |
