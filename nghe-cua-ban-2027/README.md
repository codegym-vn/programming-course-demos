# Nghề của bạn năm 2027: AI làm việc gì, bạn giữ việc gì, kế hoạch học 90 ngày

Trang mô phỏng và tài liệu tải về cho khoá học trên CodeGym Learn (course 180).
Tình huống và số liệu là giả định: Công ty CodeGym là công ty giả định kinh doanh đa ngành; Trang, anh Bình, chị Hà, Khang là nhân vật giả định. Các trang không gọi AI thật; lời AI trong trang chat-replay do người soạn viết để minh hoạ.

## Trang mô phỏng

| Trang | Dùng ở bài | Nội dung |
|---|---|---|
| [goi-viec-cua-nghe](module-1-nam-2027-nghe-cua-ban-thay-doi-the-nao/1-1-bat-dau/goi-viec-cua-nghe/) | 1.1 AI thay việc, không thay cả nghề | Chọn 1 trong 8 nhóm nghề, nghề bung ra thành gói việc (CSKH = 24 việc của Trang), tô màu theo ba cột (engine job-bundle) |
| [xep-viec-vao-ba-cot](module-1-nam-2027-nghe-cua-ban-thay-doi-the-nao/1-1-bat-dau/xep-viec-vao-ba-cot/) | 1.1 Ba kiểu thay đổi của một việc | 12 thẻ việc của 4 nghề, bấm hoặc kéo vào AI làm / AI cùng làm / bạn giữ, chấm và giải thích (engine task-sorter) |
| [ai-phong-van-15-cau](module-2-mo-xe-cong-viec-cua-ban/2-1-lap-danh-sach-viec/ai-phong-van-15-cau/) | 2.1 Để AI phỏng vấn bạn 15 câu | AI phỏng vấn Trang 15 câu, bảng việc bên phải dày dần tới 24 việc (engine chat-replay, có panel) |
| [nam-cau-hoi-cham-viec](module-2-mo-xe-cong-viec-cua-ban/2-1-lap-danh-sach-viec/nam-cau-hoi-cham-viec/) | 2.1 Năm câu hỏi chấm mỗi việc | Chọn việc mẫu hoặc gõ việc của mình, chấm 5 câu 0–2, thanh điểm 0–10, cột gợi ý, so với cách chấm mẫu (engine exposure-scorer) |
| [tinh-gio-rong](module-3-ai-lam-viec-gi/3-1-giao-viec-cho-ai/tinh-gio-rong/) | 3.1 Cột "AI cùng làm" | Nhập giờ làm tay, giao, kiểm, sửa của 1–3 việc; giờ ròng mỗi lần và mỗi tháng, báo đỏ khi âm; ví dụ Trang, anh Bình, việc của tôi (engine net-time) |
| [ky-nang-nen-teo](module-4-ban-giu-viec-gi/4-1-phan-ban-giu-va-vai-tro-moi/ky-nang-nen-teo/) | 4.1 Đừng để kỹ năng nền teo đi | Thanh trượt % việc giao AI, 12 tuần, hai đường kỹ năng tự làm và năng suất, bật "mỗi tuần một việc không AI"; mô phỏng minh hoạ, không phải số liệu đo (engine skill-fade) |
| [khoang-trong-ky-nang](module-5-ky-nang-2027-va-ke-hoach-hoc-90-ngay/5-1-chon-ky-nang/khoang-trong-ky-nang/) | 5.1 Tìm khoảng trống kỹ năng | Biểu đồ mạng nhện 8 kỹ năng: tin tuyển dụng cần và tôi đang có; 4 hồ sơ mẫu (Trang, anh Bình, Khang, cô Thu) hoặc nhập điểm của mình, sao chép bảng (engine skill-radar) |
| [ke-hoach-90-ngay](module-5-ky-nang-2027-va-ke-hoach-hoc-90-ngay/5-1-chon-ky-nang/ke-hoach-90-ngay/) | 5.1 Kế hoạch 90 ngày | Trả lời 6 câu, dựng kế hoạch 13 tuần ba chặng, 3 mốc đo, cảnh báo tuần quá 4 giờ, in hoặc sao chép; mẫu của Trang (engine plan-90; `?trong=1` mở bản trống) |
| [check-in-thu-hai](module-5-ky-nang-2027-va-ke-hoach-hoc-90-ngay/5-2-di-het-90-ngay/check-in-thu-hai/) | 5.2 Huấn luyện viên 90 ngày | Ba buổi check-in tuần 1, 3, 6 của Trang với trợ lý, thanh tiến độ 13 tuần, bảng bên phải là các dòng ghi vào tab Kế hoạch (engine chat-replay) |

## Engine dùng chung (`engine/`)

Dựng trang: `python3 engine/build.py <engine> engine/data/<ten>.json <thư mục đích>`. Template có `/*BASE*/` (base.css), `/*DATA*/`, `/*TITLE*/`, `/*HEIGHT*/`. Mỗi trang dựng ra tự chứa, không tải tài nguyên ngoài. Dữ liệu Module 1–2 sinh bởi `_planning/NG27/tools/make_pages_A.py` (từ `trang_data.py`).

| Engine | Dữ liệu (JSON) | Ghi chú |
|---|---|---|
| job-bundle | `title, height, gridHeight, hint, foot, jobs[{name, who, note, tasks[{t, c (0 AI làm, 1 AI cùng làm, 2 bạn giữ), h}]}]` | `?vd=N` chọn nghề, `?to=1` tô màu sẵn |
| task-sorter | `title, height, hint, foot, after, cols[{name, sub, cls (c-ai, c-cung, c-giu, c-moi)}], cards[{id, job, text, ans (chỉ số cột), why}]` | Bấm thẻ rồi bấm cột, hoặc kéo thả; nút Chấm, Xem đáp án, Làm lại. Thêm cột "việc mới vì AI" bằng `cls: c-moi` |
| exposure-scorer | `title, height, hint, foot, questions[{q, short, help, opts[3]}], bands[3], samples[{name, who, job, scores[5], note}]` | `?vd=N` chọn việc mẫu |
| chat-replay | `title, height, logHeight, hint, foot, app, after, panelTitle?, panelUnit?, progress? {weeks, now, label}, msgs[{who: ai/user/note, name, text, code?, add?[]}]` hoặc `scenes[{tab, ...}]` | `==tô sáng==`, `**đậm**`; `add` thêm dòng vào panel bên phải; `progress` vẽ thanh 13 tuần; `?vd=N`, `?buoc=N` |
| net-time | `title, height, hint, foot, after, sets[{name, tasks[{name, n, manual, give, check, fix}]}]` (agent B) | Tối đa 3 việc; `?vd=N` chọn bộ ví dụ. Dữ liệu: `engine/net-time/tinh-gio-rong.json` |
| skill-fade | `title, height, hint, foot` (agent B) | Mô hình cố định trong template; `?pct=80&na=1`. Dữ liệu: `engine/skill-fade/ky-nang-nen-teo.json` |
| skill-radar | `title, height, hint, foot, profiles[{name, who, note, skills[8]{k, need, have}}]` | Mục cuối "Nhập điểm của tôi"; `?vd=N` chọn hồ sơ; nhãn trục là số 1–8, tên ở bảng bên |
| plan-90 | `title, height, tableHeight, hint, foot, marks{"4","9","13"}, pattern[13]{k (1,2,3 hoặc "t"), t (có {k1},{k2},{k3},{v})}, sample{k1,k2,k3,v,start,rows[13][kỹ năng, việc, giờ]}` | Mặc định hiện mẫu; `?trong=1` dựng bản trống; nút In, Sao chép (TSV) |

Engine dự kiến cho Module 3–5 (agent B, C): net-time, skill-fade, skill-radar, plan-90.

## Tài liệu tải về (`bo-tai-lieu/`)

| Tệp | Nội dung |
|---|---|
| `ban-do-nghe-2027.xlsx` | Tệp Bản đồ nghề 2027 trống: 8 tab (Hướng dẫn, Mốc 0, Bảng việc, Nhật ký 7 ngày, Mô tả 2027, Khoảng trống kỹ năng, Kế hoạch 90 ngày, Hồ sơ kết quả), có công thức |
| `ban-do-nghe-2027-mau-trang.xlsx` | Cùng tệp, đã điền mẫu của Trang (giả định) |
| `huan-luyen-vien-90-ngay.txt` | Bản hướng dẫn trợ lý Huấn luyện viên 90 ngày (bài 5.2), kèm cách tạo Gem / dự án / câu lệnh lưu sẵn |
