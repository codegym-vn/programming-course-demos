# Không quay, không dựng: AI làm video ngắn (khoá A12, course 170)

Trang mô phỏng nhúng vào bài đọc của khoá trên CodeGym Learn. Mỗi trang tự chứa, không tải tài nguyên ngoài, có nhãn "Giao diện mô phỏng".

Tình huống và số liệu là giả định. Tên người, đơn vị, sản phẩm, giá, số điện thoại dùng cho luyện tập.

Engine ở `_engine/`. Agent B: `video-do-hoa-916`, `nghe-thu`, `dong-thoi-gian`, `den-giao-thong`, `so-lieu` (chép từ marketing-30-ngay-voi-ai, đổi màu); `tim-loi` của Agent A.

## Module 4–6 (Agent B)

| Trang | Hoạt động | Đường dẫn | Cao (px) |
|---|---|---|---|
| Mẫu video đồ hoạ 9:16: ưu đãi máy lọc CG-Air 300 | 17887 | `module-4-video-do-hoa-bang-claude-chu-so-va-slide-dong/4-1-claude-dung-video-do-hoa-9-16/video-uu-dai-may-loc-9-16/` | 720 |
| Mẫu video đồ hoạ 9:16: thông báo khai giảng lớp hè | 17889 | `module-4-video-do-hoa-bang-claude-chu-so-va-slide-dong/4-1-claude-dung-video-do-hoa-9-16/video-khai-giang-9-16/` | 720 |
| Nghe thử: cùng lời đọc 30 giây, ba cách | 17891 | `module-5-giong-doc-nguoi-dan-ai-va-phu-de/5-1-giong-doc-tieng-viet-va-nguoi-dan-ai/nghe-thu-3-cach-doc/` | 760 |
| Dòng thời gian: ghép 5 cảnh, giọng, nhạc cho khớp 30 giây | 17894 | `module-5-giong-doc-nguoi-dan-ai-va-phu-de/5-2-phu-de-nhac-va-hoan-thien/ghep-5-canh-30-giay/` | 1300 |
| Tìm lỗi phụ đề tự động trong video bình giữ nhiệt | 17895 | `module-5-giong-doc-nguoi-dan-ai-va-phu-de/5-2-phu-de-nhac-va-hoan-thien/phu-de-sai-o-dau/` | 720 |
| Đèn giao thông: 8 video trước khi đăng | 17898 | `module-6-dung-luat-dang-do-va-du-an-cuoi-khoa/6-1-nhan-ai-dang-va-do/8-video-truoc-khi-dang/` | 900 |
| Đối chiếu 4 nhận xét của AI với bảng số 5 video | 17899 | `module-6-dung-luat-dang-do-va-du-an-cuoi-khoa/6-1-nhan-ai-dang-va-do/doi-chieu-nhan-xet-5-video/` | 800 |

## Module 1–3 (Agent A)

Engine của Agent A: `tim-loi`, `moc-thoi-gian` (viết mới); `sorter`, `truoc-sau` (thêm khối `svg` và tuỳ chọn `maxBody`), `phieu-builder` (thêm `sample` để xem kết quả mẫu) chép từ marketing-30-ngay-voi-ai, đổi màu. Dữ liệu sinh bằng `_planning/A12/A12-illus/trang/tao_trang.py`.

| Trang | Hoạt động | Đường dẫn | Cao (px) |
|---|---|---|---|
| Xếp 10 video vào 4 kiểu video AI | 17862 | `module-1-ai-lam-video-ban-do-cong-cu-va-kich-ban/1-1-bon-kieu-video-ai-lam-duoc-va-clip-dau-tien/xep-10-video-vao-4-kieu/` | 640 |
| So 2 bản clip AI với ảnh sản phẩm gốc | 17864 | `module-1-ai-lam-video-ban-do-cong-cu-va-kich-ban/1-1-bon-kieu-video-ai-lam-duoc-va-clip-dau-tien/so-2-ban-clip-voi-anh-goc/` | 680 |
| Ráp câu lệnh viết kịch bản 4 phần | 17866 | `module-1-ai-lam-video-ban-do-cong-cu-va-kich-ban/1-2-kich-ban-va-cau-lenh-tao-canh/cau-lenh-kich-ban-4-phan/` | 720 |
| Điền câu lệnh tạo cảnh 6 phần | 17867 | `module-1-ai-lam-video-ban-do-cong-cu-va-kich-ban/1-2-kich-ban-va-cau-lenh-tao-canh/cau-lenh-tao-canh-6-phan/` | 760 |
| Tả lại sản phẩm hay chỉ tả chuyển động | 17872 | `module-2-tao-canh-quay-bang-ai-voi-gemini-va-flow/2-1-tu-chu-va-tu-anh-thanh-canh/ta-chuyen-dong-khong-ta-san-pham/` | 680 |
| Tìm lỗi trong 6 khung hình clip AI | 17875 | `module-2-tao-canh-quay-bang-ai-voi-gemini-va-flow/2-2-sua-loi-ai-va-ghep-video-30-giay/tim-loi-6-khung-hinh/` | 690 |
| Kiểm mốc thời gian AI đưa ra | 17879 | `module-3-ai-sua-video-ban-da-co/3-1-ai-xem-va-sua-video-quay-san/kiem-moc-thoi-gian-ai-dua-ra/` | 800 |
| Sửa video bằng cách sửa chữ | 17880 | `module-3-ai-sua-video-ban-da-co/3-1-ai-xem-va-sua-video-quay-san/sua-video-bang-cach-sua-chu/` | 640 |
| Clip này đăng được chưa | 17883 | `module-3-ai-sua-video-ban-da-co/3-2-video-dai-thanh-nhieu-clip-ngan/clip-nay-dang-duoc-chua/` | 660 |
