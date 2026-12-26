# Bán trên TikTok Shop với AI: trang tương tác

Trang tương tác nhúng trong khoá học CodeGym Learn "Bán trên TikTok Shop với AI: 20 video và 3 phiên livestream mỗi tuần, chỉ một buổi chiều soạn nội dung" (https://learn.codegym.vn/course/191).

Tình huống và số liệu là giả định: shop CodeGym Home, chị Linh, Tùng, Mai, sản phẩm, giá, đánh giá, số liệu video và phiên live đều do khoá dựng để học. Phí và chính sách sàn thay đổi thường xuyên; giao diện trong các trang là giao diện mô phỏng.

| Trang | Dùng ở bài | Nội dung |
|---|---|---|
| module-1-tiktok-shop-van-hanh/1-1-ban-tiktok-shop-kieu-moi/bon-nguon-don | Bốn nguồn đơn: video, livestream, trang sản phẩm và tiếp thị liên kết | Sơ đồ bốn nguồn đơn, đổi tuần T3/T4, xem chỉ số và việc AI làm, việc người làm |
| module-1-tiktok-shop-van-hanh/1-1-ban-tiktok-shop-kieu-moi/may-tinh-phi | Mở shop đúng loại hình | Máy tính phí sàn, thuế khấu trừ, tiền về shop trên một đơn |
| module-2-trang-san-pham/2-1-dung-trang-san-pham/tom-danh-gia-doi-thu | Chọn sản phẩm và đọc đối thủ | Từng bước: 300 đánh giá thành 5 điểm bán và 3 nỗi lo |
| module-2-trang-san-pham/2-1-dung-trang-san-pham/tieu-de-truoc-sau | Tiêu đề, mô tả, thuộc tính | Bản cũ và bản AI viết lại, bấm chỗ tô màu để xem vì sao sửa |
| module-2-trang-san-pham/2-1-dung-trang-san-pham/bang-tinh-lai | Giá, combo và ưu đãi | Bảng tính lãi sau phí: giảm giá, combo, hoa hồng tiếp thị liên kết |
| module-3-video-ngan/3-1-video-ban-hang/30-moc-cau | Công thức video bán hàng 15–30 giây | Hội thoại: AI viết 30 móc câu, người lọc còn 5 |
| module-3-video-ngan/3-1-video-ban-hang/bang-30-video | Đọc số video | Bảng 30 video: lọc nhóm Nhân bản, Sửa móc câu, Bỏ; đọc theo lô |
| module-4-livestream-ban-hang-voi-ai/4-1-chuan-bi-phien-live/kich-ban-12-khoi | AI viết kịch bản live 60 phút theo khối 5 phút | Dòng thời gian 12 khối: mục tiêu, lời dẫn mẫu, câu then chốt, sản phẩm ghim, việc người phụ |
| module-4-livestream-ban-hang-voi-ai/4-1-chuan-bi-phien-live/soat-cau-cam | Câu nói cấm khi live | Từng bước: AI soát 12 câu then chốt, tô đỏ 4 câu rủi ro, câu thay, người duyệt |
| module-4-livestream-ban-hang-voi-ai/4-2-trong-va-sau-phien-live/binh-luan-live | Trong phiên: bộ trả lời mẫu cho 30 câu hỏi hay gặp | Bình luận live chạy, bấm xem câu trả lời mẫu (viết tay) và việc người phụ |
| module-4-livestream-ban-hang-voi-ai/4-2-trong-va-sau-phien-live/phut-roi-nguoi-xem | Sau phiên: AI đọc bảng số live và chỉ ra phút rơi người xem | Biểu đồ người xem theo phút của 6 phiên, phút rơi ở khối 8, gợi ý sửa |
| module-5-tiep-thi-lien-ket-quang-cao-nhip-tuan/5-1-mo-rong-don-va-van-hanh-deu/xep-hang-nha-sang-tao | Nhà sáng tạo tiếp thị liên kết | Bảng 40 nhà sáng tạo: đổi trọng số, xem thứ hạng và thư mời (viết tay) |
| module-5-tiep-thi-lien-ket-quang-cao-nhip-tuan/5-1-mo-rong-don-va-van-hanh-deu/roi-hoa-von | Quảng cáo nhỏ có kiểm soát | Máy tính ROI hoà vốn và lãi, lỗ 14 ngày quảng cáo |

`_engine/` chứa khuôn trang (template.html) và dữ liệu (data/*.json); dựng lại bằng `build-a.py`.

Trang module 4–5 dùng khuôn riêng trong `_engine/` (`*-b`, dữ liệu `data-b/*.json`); dựng lại bằng `python3 _engine/gen-b.py`. Tình huống và số liệu là giả định.
