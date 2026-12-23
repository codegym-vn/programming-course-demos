# Bộ khởi đầu CodeGym Shop

CodeGym (giả định) – tài liệu học tập. Dùng trong khoá "Kiểm thử phần mềm nhanh gấp 3 với AI" trên CodeGym Learn. Công ty, tên người, số điện thoại, email, địa chỉ, khoá API trong bộ này đều là giả định.

CodeGym Shop là trang bán hàng mẫu **có lỗi cài sẵn** để bạn luyện kiểm thử. Giao diện chạy trên trình duyệt:
https://codegym-vn.github.io/programming-course-demos/kiem-thu-phan-mem-voi-ai/codegym-shop/

Thanh trên cùng có công tắc "Bản đã sửa" để so bản có lỗi với bản đúng (hoặc thêm `?fixed=1` vào cuối địa chỉ), và nút "Xoá dữ liệu thử".

| Thư mục, tệp | Dùng để làm gì | Bài dùng |
|---|---|---|
| `tai-lieu/dac-ta-codegym-shop.md` | Đặc tả chức năng (bản nháp, còn chỗ mơ hồ) | Module 2, 3 |
| `tai-lieu/cau-chuyen-nguoi-dung.md` | 8 câu chuyện người dùng | Module 2 |
| `tai-lieu/tieu-chi-chap-nhan.md` | Tiêu chí chấp nhận, ưu tiên hơn đặc tả | Module 2–6 |
| `tai-lieu/chinh-sach-doi-tra.md` | Chính sách đổi trả, nguồn đúng để kiểm chatbot | Module 6 |
| `tai-lieu/log-mau.txt` | Log lỗi có dữ liệu cá nhân giả, luyện che dữ liệu | Module 1 |
| `api/` | API chạy trên máy bằng Node.js; `openapi.yaml` và trang `tai-lieu-api.html` (hoặc `/docs`) | Module 4 |
| `postman/` | Bộ yêu cầu Postman 16 yêu cầu, 30 kiểm tra, kèm môi trường | Module 4 |
| `playwright/` | 9 test Playwright mẫu chạy vào CodeGym Shop, README cách chạy | Module 5 |
| `github-actions/playwright.yml` | Chạy test Playwright tự động mỗi lần đẩy code và mỗi đêm | Module 5 |
| `chatbot/` | Bộ câu hỏi đánh giá 30 câu, bảng tiêu chí chấm, script gửi câu hỏi qua API | Module 6 |

Tài khoản thử: `an@vidu.vn` / `Matkhau123`.
