# Xin việc với AI: trang mô phỏng

Trang tương tác cho khoá "Xin việc với AI" trên CodeGym Learn. Tình huống, tên người và số liệu là giả định; Công ty CodeGym là công ty giả định.

## Phần A


Thư mục repo: `programming-course-demos/xin-viec-voi-ai/`. Engine và dữ liệu: `engine-a/` (`build.py`, `base.css`, `<engine>/template.html`, `data/*.json`, script sinh dữ liệu `data/mk_*.py`; dựng lại cả 4 trang: `engine-a/rebuild-a.sh`). Tình huống, tên người, công ty, số liệu trong các trang là giả định (công ty ví dụ: Công ty CodeGym).

| Trang | Dùng ở bài | Nội dung |
|---|---|---|
| [module-1-nha-tuyen-dung-doc-ho-so-the-nao/1-1-bat-dau/ats-view/](module-1-nha-tuyen-dung-doc-ho-so-the-nao/1-1-bat-dau/ats-view/) | 18386 Phần mềm lọc CV (ATS) | Hai bản CV cùng nội dung của anh Tuấn (hai cột có biểu tượng, một cột đơn giản); nút "Xem như phần mềm đọc" hiện chữ trích ra, dòng bị mất, dòng lẫn thứ tự và bảng thông tin trích được. `?ban=2`, `?doc=1` |
| [module-1-nha-tuyen-dung-doc-ho-so-the-nao/1-1-bat-dau/phong-van-lap-kho/](module-1-nha-tuyen-dung-doc-ho-so-the-nao/1-1-bat-dau/phong-van-lap-kho/) | 18388 Kho thành tích | Chat-replay buổi AI phỏng vấn Minh Anh (rút gọn từ 20 câu); bên phải kho thành tích dày dần, mục vừa thêm tô xanh. `?buoc=N`, `?het=1` |
| [module-2-doc-tin-tuyen-dung-va-chon-noi-nop/2-1-chon-dung-noi-nop/mo-xe-tin-tuyen-dung/](module-2-doc-tin-tuyen-dung-va-chon-noi-nop/2-1-chon-dung-noi-nop/mo-xe-tin-tuyen-dung/) | 18390 Mổ xẻ tin tuyển dụng | Hai tin mẫu của CodeGym; bật từng lớp (bắt buộc, điểm cộng, từ khoá, việc hằng ngày, điều họ lo) để tô màu. `?tin=2`, `?lop=het` |
| [module-2-doc-tin-tuyen-dung-va-chon-noi-nop/2-1-chon-dung-noi-nop/phan-loai-tin-lua/](module-2-doc-tin-tuyen-dung-va-chon-noi-nop/2-1-chon-dung-noi-nop/phan-loai-tin-lua/) | 18392 Tìm hiểu công ty, tin lừa đảo | Sorter 8 tin tuyển dụng mẫu vào "Tin bình thường" / "Tin có dấu hiệu lừa", chấm và giải thích dấu hiệu từng tin. `?dap-an=1` |

Đã kiểm bằng Playwright (Chrome) ở 720 px và 380 px: không lỗi JS, không tràn ngang; không tải tài nguyên ngoài. Lời AI trong `phong-van-lap-kho` do người soạn viết: cần chạy thật để thay.

## Phần B


Mã nguồn dựng trang: `xin-viec-voi-ai/engine-b/` (template + `data/*.json`, chạy `sh rebuild-b.sh` trong thư mục đó). Tình huống, tên người, Công ty CodeGym và số liệu trong các trang là giả định.

| Module | Bài | Trang | Dùng ở bài | Nội dung |
|---|---|---|---|---|
| 3 | 3.1 Viết CV | [ghep-gach-dau-dong](module-3-cv-rieng-trong-15-phut/3-1-viet-cv/ghep-gach-dau-dong/) | 18396 Gạch đầu dòng thành tích | Chọn thẻ động từ, việc, cách làm, kết quả để ghép câu, chấm 4 tiêu chí (3 bộ thẻ: anh Tuấn, Minh Anh, nghề chăm sóc khách hàng); tab sửa 6 câu "trước" thành "sau" |
| 3 | 3.1 Viết CV | [cau-noi-ky-nang](module-3-cv-rieng-trong-15-phut/3-1-viet-cv/cau-noi-ky-nang/) | 18398 Chuyển nghề | Hai cột nghề cũ, nghề mới; bấm một việc cũ để thấy kỹ năng mang theo được, yêu cầu tương ứng và câu viết trong CV; 3 hồ sơ (kế toán sang phân tích kinh doanh, giáo viên sang đào tạo doanh nghiệp, bán hàng sang chăm sóc khách hàng); yêu cầu chưa có bằng chứng ghi là khoảng trống |
| 3 | 3.2 Hoàn thiện CV | [quy-trinh-15-phut](module-3-cv-rieng-trong-15-phut/3-2-hoan-thien-cv/quy-trinh-15-phut/) | 18399 Quy trình 15 phút | 5 bước có đồng hồ đếm, mỗi bước có câu lệnh trích và kết quả mẫu của Minh Anh (tin MKT-TT-01); `?buoc=N` mở thẳng bước N |
| 3 | 3.2 Hoàn thiện CV | [bang-kiem-12-diem](module-3-cv-rieng-trong-15-phut/3-2-hoan-thien-cv/bang-kiem-12-diem/) | 18401 AI chấm CV, tự kiểm 12 điểm | Bảng kiểm 12 điểm: tích, điểm tổng, gợi ý sửa; chế độ "Xem CV mẫu bị lỗi" (6 lỗi cài sẵn) để luyện tìm lỗi rồi bấm Kiểm tra |
| 4 | 4.1 Được nhìn thấy | [so-sanh-hai-thu](module-4-thu-xin-viec-va-ho-so-truc-tuyen/4-1-duoc-nhin-thay/so-sanh-hai-thu/) | 18403 Thư xin việc 150 chữ | Hai thư của Minh Anh cho cùng một tin (sáo rỗng và cụ thể); bấm từng câu xem nhận xét của chị Thảo |
| 4 | 4.1 Được nhìn thấy | [nhan-tin-xin-loi-khuyen](module-4-thu-xin-viec-va-ho-so-truc-tuyen/4-1-duoc-nhin-thay/nhan-tin-xin-loi-khuyen/) | 18406 Nhắn tin xin giới thiệu | Chat-replay anh Tuấn nhắn chị Linh (tin 4 câu, hẹn gọi, cảm ơn, xin giới thiệu sau 1 tháng); tab "Tin nhắn chưa ổn" có nhận xét từng câu |

Kiểm: chụp Chrome headless 720px và 380px (trang bọc iframe), không có URL ngoài, không nhắc tên nền tảng AI cụ thể trong trang.

## Phần C


Thư mục repo: `programming-course-demos/xin-viec-voi-ai/`. Engine và dữ liệu: `engine-c/` (`build.py`, `base.css`, `<engine>/template.html`, `data/*.json`; dựng lại cả 5 trang: `sh engine-c/rebuild-c.sh`). Tình huống, tên người, công ty, số liệu là giả định (Công ty CodeGym). Đã kiểm bằng Playwright ở 720px và 380px: không lỗi JS, không tràn ngang.

| Trang | Dùng ở bài | Nội dung |
|---|---|---|
| module-5-phong-van/5-1-chuan-bi-phong-van/star-builder/ | 18409 STAR: kho 8 câu chuyện | Engine star-builder: 4 ô S, T, A, R; ước thời lượng nói (2,5 chữ/giây), thanh tỷ lệ 4 phần, cảnh báo khi Hành động dưới 45%; 3 mẫu (Minh Anh, anh Tuấn, bản chưa ổn), `?mau=N`. Cao 640 |
| module-5-phong-van/5-1-chuan-bi-phong-van/the-cau-hoi-kho/ | 18410 Câu hỏi khó | Engine flip-cards: 8 thẻ câu hỏi khó; lật xem nhà tuyển dụng muốn biết gì, khung trả lời, câu nên tránh; `?the=N`. Cao 620 |
| module-5-phong-van/5-2-vao-phong-phong-van/hoi-lai-va-thu-cam-on/ | 18415 Câu hỏi hỏi lại, thư cảm ơn | Engine chat-replay (3 tab): ba câu hỏi ngược của Minh Anh và phản ứng của anh Phong; thư cảm ơn AI nháp (tô vàng cụm sáo rỗng); thư Minh Anh tự sửa. `?tab=N`, `?het=1`. Cao 620 |
| module-6-nhan-loi-moi-va-dam-phan/6-1-loi-moi-va-dam-phan/tinh-luong-thuc-nhan/ | 18418 Đọc thư mời nhận việc | Engine net-calc: lương gộp, người phụ thuộc, vùng, kỳ áp dụng (01/7–31/12/2026 hoặc từ 01/01/2027), lương đóng bảo hiểm, % thử việc; bảng bảo hiểm có trần, thuế theo 5 bậc, lương thực nhận, ô thử việc, cảnh báo dưới 85%; ghi "minh hoạ, đối chiếu với nhân sự" và căn cứ pháp lý. `?gross=&pt=&ky=`. Cao 640 (ở 380px trang cao khoảng 1170px, cuộn dọc) |
| module-6-nhan-loi-moi-va-dam-phan/6-1-loi-moi-va-dam-phan/dam-phan-luong/ | 18419 Đàm phán lương | Engine chat-replay (2 tab): anh Tuấn đàm phán với chị Thảo, nhánh A khoảng có căn cứ (xét lên 24 triệu sau thử việc + hỗ trợ học), nhánh B con số không căn cứ và nói dối có lời mời khác. Cao 620 |

URL gốc: `https://codegym-vn.github.io/programming-course-demos/xin-viec-voi-ai/...` (cần push repo để trang lên mạng; agent không push).

