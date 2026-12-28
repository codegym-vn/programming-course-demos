# Laravel × AI: trang mô phỏng

Trang mô phỏng nhúng vào khoá "Laravel × AI: Dựng web app thông minh từ con số 0" (Laravel 13, PHP 8.3 trở lên) trên CodeGym Learn.

Dữ liệu CodeGym TaskHub là giả định: công ty, người dùng, email, dự án và công việc trong các trang đều là dữ liệu ví dụ, chỉ để học. Output, câu SQL và response trong trang lấy từ lần chạy thật lời giải tham khảo trên PHP 8.6 và Laravel 13.49 (ngày cố định 28/12/2026). Câu trả lời của trợ lý AI trong các trang hội thoại là bản minh hoạ rút gọn.

| Trang | Dùng ở bài | Nội dung |
|---|---|---|
| `module-1-php-hien-dai/so-do-taskhub/` | 19592 Khoá học này giúp bạn điều gì | Sơ đồ các khối của TaskHub (trình duyệt, route, middleware, controller, view, model, database, dịch vụ AI); bấm từng khối để xem vai trò và module dạy nó |
| `module-1-php-hien-dai/hoi-ai-dung-cach/` | 19594 Học lập trình cùng trợ lý AI | Hai cuộc trò chuyện về cùng lỗi `each()`: hỏi mơ hồ và hỏi đủ bốn phần; output PHP 8.6 thật |
| `module-1-php-hien-dai/ham-mang-tung-buoc/` | 19596 Mảng chỉ số, mảng kết hợp và vòng lặp foreach | Chạy từng bước `array_filter`, `usort`, `array_map` trên 12 công việc mẫu, theo dõi khoá mảng |
| `module-2-laravel-dau-tien/vong-doi-request/` | 19604 HTTP và mô hình MVC | Theo request `GET /projects/2`, `/projects/9`, `/projects/abc`, `POST /projects` qua từng tầng của Laravel; response thật |
| `module-3-eloquent/migration-tung-buoc/` | 19614 SQLite và migration | Chạy `migrate:status`, `migrate`, `migrate:rollback`, `migrate:fresh`, `migrate:fresh --seed`; output và danh sách bảng thật |
| `module-3-eloquent/loi-n-cong-1/` | 19620 Lỗi N+1 và eager loading | Vòng lặp 12 công việc kiểu lazy (23 câu SQL) và kiểu `with()` (3 câu SQL), SQL ghi bằng `DB::listen` |
| `module-4-form-crud/validation-form/` | 19625 Validation và Form Request | Mô phỏng validation form tạo công việc |
| `module-4-form-crud/loc-phan-trang/` | 19630 Tìm kiếm, lọc và phân trang | Mô phỏng lọc và phân trang danh sách công việc |
| `module-5-dang-nhap-phan-quyen/luong-dang-nhap/` | 19634 Xác thực: session, cookie, băm mật khẩu | Mô phỏng luồng đăng nhập bằng session |
| `module-5-dang-nhap-phan-quyen/bang-quyen-policy/` | 19638 Gate và Policy | Bảng quyền `TaskPolicy` |
| `module-6-rest-api/ban-thu-api/` | 19643 REST API trong Laravel: routes/api.php và trả JSON | Bàn thử API: chọn request, xem status, header, JSON thật và dạng file `.http` |
| `module-6-rest-api/luong-token-sanctum/` | 19645 Xác thực API bằng token Sanctum | Luồng token Sanctum: đăng nhập lấy token, các nhánh 401, 403, 200, thu hồi token |
| `module-7-tich-hop-ai/goi-llm-api/` | 19649 API của mô hình ngôn ngữ lớn | Một lượt gọi Messages API từ TaskHub |
| `module-7-tich-hop-ai/goi-y-uu-tien/` | 19654 Gợi ý độ ưu tiên bằng đầu ra JSON | Prompt, JSON và bước kiểm tra |
| `module-7-tich-hop-ai/dong-bo-va-hang-doi/` | 19655 Queue và job: gọi AI không bắt người dùng chờ | Gọi AI đồng bộ và gọi qua hàng đợi |
| `module-8-kiem-thu-trien-khai/chat-ai-viet-api/` | 19664 Làm việc với trợ lý AI lập trình | Nhờ trợ lý AI viết API báo cáo tiến độ, review và chạy test |

Mã nguồn trang: `_engine-A/pages/` (Module 1–3), `_engine-B/` (Module 4–6), `_engine-C/` (Module 7–8).

Dựng lại trang của Module 1–3: `python3 _engine-A/build.py` (dữ liệu chạy thật ở `_engine-A/data/<trang>.js`, được chép thành `data.js` cạnh `index.html`).

Dựng lại trang của Module 4–6: `python3 _engine-B/build.py` (khuôn ở `_engine-B/pages/`, dữ liệu chạy thật ở `_engine-B/data/`, danh sách trang ở `_engine-B/pages.json`).

Dựng lại trang của Module 7–8: `python3 _engine-C/build.py` (khuôn ở `_engine-C/pages/`, dữ liệu chạy thật ở `_engine-C/data/`, danh sách trang ở `_engine-C/pages.json`). Câu trả lời của `FakeAiClient`, code và output test trong các trang này là kết quả chạy thật; response của mô hình thật chỉ là minh hoạ theo tài liệu Anthropic.
