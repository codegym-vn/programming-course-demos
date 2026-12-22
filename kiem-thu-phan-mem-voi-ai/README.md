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
