# Kiến trúc & Nội thất × AI: Phác tay ra phối cảnh trong 10 phút

Trang mô phỏng tương tác cho khoá NTA trên CodeGym Learn (course 224). Mỗi trang là một tệp `index.html` tự chứa, không gọi API AI thật, có chế độ tối, dùng được ở bề rộng 380px.

Tình huống và số liệu trong các trang là giả định (studio CodeGym Home, căn hộ A2-1208, khách chị Mai và anh Dũng, bảng đơn giá ví dụ).

| Module | Bài | Trang | Nội dung |
|---|---|---|---|
| 1 | AI làm được gì và không làm được gì trong thiết kế nội thất | [m1/phan-loai-viec](m1/phan-loai-viec/) | Xếp 12 việc của người làm nội thất vào 3 ô: giao AI, AI hỗ trợ bạn kiểm, bạn tự làm; có giải thích sau mỗi lần xếp |
| 1 | Nhận dự án căn hộ A2-1208 và đo mốc thời gian của bạn | [m1/moc-thoi-gian](m1/moc-thoi-gian/) | Bảng mốc thời gian trước/sau khoá cho 3 việc, lưu trong trình duyệt, tự tính phần trăm giảm |
| 2 | Chụp và làm rõ bản phác bằng điện thoại | [m2/lam-ro-ban-phac](m2/lam-ro-ban-phac/) | Chỉnh ảnh chụp bản phác P1: đen trắng, khử bóng, độ sáng, tương phản, ngưỡng; có nhận xét ảnh đã sẵn sàng gửi AI chưa |
| 3 | Câu lệnh 6 phần để AI giữ đúng bản phác | [m3/cau-lenh-6-phan](m3/cau-lenh-6-phan/) | Tạo câu lệnh 6 phần: chọn đồ cần giữ, phong cách PA1–PA3, ánh sáng, đầu ra; thanh đủ/thiếu 6 phần, bản tiếng Việt/tiếng Anh, nút sao chép |
| 3 | Render đầu tiên trong 10 phút: làm cùng chị Linh | [m3/dong-ho-10-phut](m3/dong-ho-10-phut/) | Đồng hồ 10 phút chia 4 bước có checklist từng bước, tô đỏ bước quá giờ, lưu 5 lần đo gần nhất trên trình duyệt |
| 3 | Sửa từng vùng thay vì làm lại từ đầu | [m3/sua-tung-vung](m3/sua-tung-vung/) | Chat-replay 3 lượt sửa ảnh PA1 (đổi sofa, câu sửa mơ hồ làm hỏng ảnh, bỏ chậu cây) kèm ảnh minh hoạ và khung nhận xét |
| 3 | Ánh sáng ngày, đêm và góc nhìn thứ hai | [m3/anh-sang-trong-ngay](m3/anh-sang-trong-ngay/) | Kéo giờ 6:00–22:00 đổi ánh sáng tranh PA1, gợi ý phần Ánh sáng của câu lệnh theo hướng Đông Nam |
| 3 | Kiểm lỗi AI hay mắc trước khi gửi khách | [m3/tim-loi-anh-ai](m3/tim-loi-anh-ai/) | Bấm vào 5 chỗ sai trên ảnh minh hoạ (mất cột, thêm cửa sổ, điều hoà trên kính, chữ lạ, sofa quá dài), có gợi ý và đáp án |
| 3 | Ảnh hiện trạng căn hộ thô thành phối cảnh cải tạo | [m3/hien-trang-truoc-sau](m3/hien-trang-truoc-sau/) | Thanh kéo so sánh hiện trạng P1 thô với phối cảnh cải tạo PA1/PA2/PA3 |
| 4 | Bóc khối lượng từ bản phác cùng AI | [m4/boc-khoi-luong](m4/boc-khoi-luong/) | Nhập kích thước P1, xem từng bước tính sàn, tường (trừ cửa), sơn, trần, rèm; bỏ tick "Trừ cửa" để thấy lỗi AI hay mắc |
| 4 | Báo giá tự tính trong Google Sheets: AI viết công thức | [m4/bao-gia-tu-tinh](m4/bao-gia-tu-tinh/) | Báo giá P1 12 hạng mục: đổi gói, sửa khối lượng, bỏ dòng, đổi % dự phòng và VAT; tổng tự nhảy, bấm dòng xem công thức INDEX/MATCH |
| 4 | Ba gói giá: đổi phương án, giá tự nhảy | [m4/ba-goi-ngan-sach](m4/ba-goi-ngan-sach/) | Bật/tắt hạng mục, xem tổng 3 gói (đã gồm dự phòng, VAT) so với phần ngân sách dành cho P1 |
| 4 | Nhờ AI rà báo giá trước khi gửi | [m4/ai-ra-bao-gia](m4/ai-ra-bao-gia/) | Chat-replay AI rà bản nháp V1 của Ngọc: bắt 3 lỗi, một câu "giá thị trường" không nên tin, khung nhận xét |
| 5 | Kịch bản buổi gặp 60 phút: nghe, phác, render, báo giá | [m5/buoi-gap-dau](m5/buoi-gap-dau/) | Chạy lại buổi gặp đầu của chị Linh với chị Mai và anh Dũng qua 4 chặng, khung nhận xét từng lượt |
| 5 | Sau buổi gặp: chỉnh sửa qua Zalo không bị kéo dài | [m5/zalo-sua-phuong-an](m5/zalo-sua-phuong-an/) | Tin nhắn sau buổi gặp: tóm tắt, 2 lượt sửa miễn phí, phiên bản V2–V3, xử lý khi khách xin thêm nhiều bản |
| 6 | Đóng gói bộ quy trình riêng của bạn | [m6/thoi-gian-truoc-sau](m6/thoi-gian-truoc-sau/) | So sánh thời gian trước/sau cho 3 việc, dùng chung dữ liệu lưu với trang mốc thời gian Module 1, tính giờ tiết kiệm mỗi tháng |
