# Chống lừa đảo thời deepfake: trang mô phỏng

Trang tương tác cho khoá CodeGym Learn "Chống lừa đảo thời deepfake: nhận ra 12 chiêu lừa, xác minh trong 1 phút" (course 178). Mỗi trang là một tệp `index.html` tự chứa, nhúng vào bài đọc bằng iframe.

Tình huống, tên người, số điện thoại (`09xx xxx 000`), số tài khoản (`0000 1234 5678`), tên miền (`.vidu`, `codegym-vn.co`, `c0degym.vn`) và số liệu trong trang là **giả định**. Không có logo ngân hàng, Zalo, Facebook thật; giao diện chỉ để minh hoạ.

## Trang Module 1–3

| Trang | Dùng ở bài | Nội dung |
|---|---|---|
| `module-1-lua-dao-thoi-ai/1-1-bat-dau/tro-ly-soat-tin/` | 18207 Trợ lý AI soát tin khả nghi | chat-replay: ba tin khả nghi dán vào trợ lý, tab "trợ lý bị lừa"; `?tab=N` |
| `module-1-lua-dao-thoi-ai/1-1-bat-dau/nut-bam-tam-ly/` | 18205 Sáu nút bấm tâm lý | sorter: 12 câu, kéo vào nút gấp, sợ, tham, thương, nể, bí mật; `?dap-an=1` |
| `module-2-nhan-dien-tin-nhan-va-cuoc-goi-gia/2-1-tin-nhan-email-duong-link-ung-dung/hop-tin-nhan/` | 18209 Tin nhắn giả | phone-inbox: 10 tin của bà Tư, đánh dấu thật/lừa, chấm; `?dap-an=1` |
| `module-2-nhan-dien-tin-nhan-va-cuoc-goi-gia/2-1-tin-nhan-email-duong-link-ung-dung/kiem-duong-link/` | 18211 Đường link, mã QR | link-check: tách tên miền thật, ô tự nhập link; `?dap-an=1` |
| `module-2-nhan-dien-tin-nhan-va-cuoc-goi-gia/2-2-cuoc-goi-va-loi-moi/cuoc-goi-gia-danh/` | 18213 Cuộc gọi giả danh | call-sim: cuộc gọi "công an" với bà Tư, chọn câu trả lời |
| `module-2-nhan-dien-tin-nhan-va-cuoc-goi-gia/2-2-cuoc-goi-va-loi-moi/hanh-trinh-lam-nhiem-vu/` | 18214 Bẫy lợi ích kéo dài | flow-steps: 8 bước "làm nhiệm vụ" của chị Ngọc, bộ đếm nạp/rút; `?buoc=N` |
| `module-3-deepfake-va-xac-minh/3-1-nhan-dien-va-xac-minh/thu-thach-video-call/` | 18217 Video call giả | call-sim chế độ video: "em Hùng" gọi, chọn thử thách xác minh theo thứ tự |

Trang Module 4–6: xem `engine-b/` và `engine-b/rebuild-b.sh` (agent B).

## Engine dùng chung (`engine/`)

- `base.css`: kiểu chung (màu, nút, khung, quy tắc mobile).
- Template: `chat-replay`, `sorter`, `phone-inbox`, `link-check`, `call-sim`, `flow-steps`; dữ liệu trong `engine/data/*.json`.
- Dựng một trang: `python3 engine/build.py <engine> <data.json> <thư mục đích>`.
- Dựng lại cả 7 trang Module 1–3: `sh engine/rebuild-a.sh`.

## Bộ tài liệu tải về (`bo-tai-lieu/`)

- `tro-ly-soat-tin-kha-nghi.md`: bản hướng dẫn chuẩn cho trợ lý soát tin khả nghi (bài 18207, dùng xuyên khoá).
- `the-mat-khau-gia-dinh.md` + `.webp`: thẻ 3 bước in được (bài 18218).
- `quy-trinh-goi-lai-kenh-thu-hai.md` + `so-do-goi-lai-kenh-thu-hai.webp`: quy trình mẫu cho công ty (bài 18219).
- Tệp `b-*.md`: của Module 4–6 (agent B).

## Trang Module 4–6

| Trang | Dùng ở bài | Nội dung |
|---|---|---|
| `module-4-phong-thu-cho-cong-ty/4-1-phong-thu-cho-cong-ty/quy-trinh-chuyen-tien/` | 4.1 (18223) Quy trình chuyển tiền an toàn | Điền ngưỡng, người duyệt, kênh xác minh; trang ghép thành quy trình một trang, chỉ ra lỗ hổng, sao chép hoặc in. `?vd=1` điền sẵn ví dụ. |
| `module-4-phong-thu-cho-cong-ty/4-1-phong-thu-cho-cong-ty/bao-ve-tai-khoan-cong-viec/` | 4.3 (18225) Dữ liệu khách và tài khoản công việc | Bảng kiểm 10 việc bảo vệ tài khoản công việc, ba nhóm, tick dần, thanh tiến độ, in được. |
| `module-5-phong-thu-cho-gia-dinh/5-1-phong-thu-cho-gia-dinh/cai-dat-dien-thoai-bo-me/` | 5.1 (18228) Cài đặt điện thoại cho bố mẹ | Bảng kiểm hai tab Android (10 mục) và iPhone (9 mục), mỗi mục có cách làm và lý do, in được. `?tab=1` mở tab iPhone. |
| `module-6-khi-lo-bi-lua-va-ke-hoach-phong-thu/6-1-xu-ly-su-co/30-phut-dau/` | 6.1 (18233) Lỡ chuyển tiền: 30 phút đầu | Đồng hồ 30 phút, 6 bước mở dần theo thứ tự, mỗi bước có nơi gọi và câu mẫu. `?nhanh=1` xem nhanh tất cả bước. |
| `module-6-khi-lo-bi-lua-va-ke-hoach-phong-thu/6-2-ke-hoach-phong-thu-va-du-an-cuoi-khoa/ke-hoach-phong-thu/` | 6.4 (18236) Kế hoạch phòng thủ một trang | Trả lời 8 câu hỏi, kế hoạch một trang hiện dần, kiểm đủ/thiếu, sao chép hoặc in. `?vd=1` điền kế hoạch mẫu của Lan. |

Engine của Module 4–6: `engine-b/` (builder, checklist, timer-checklist), dữ liệu ở `engine-b/data/*.json`, dựng lại bằng `engine-b/rebuild-b.sh`.
