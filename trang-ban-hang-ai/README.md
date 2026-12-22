# Tự làm trang bán hàng bằng AI trong 1 buổi, không cần biết code

Trang công cụ, trang mẫu và trang minh hoạ tương tác của khoá học trên CodeGym Learn (course 172).

Tình huống và số liệu trong các trang là giả định: CodeGym là công ty ví dụ kinh doanh đa ngành; số điện thoại, số tài khoản, mã QR, email đều là mẫu, không dùng thật. Các trang chạy hoàn toàn trên trình duyệt, không dùng tài nguyên ngoài.

## Công cụ và trang mẫu

| Trang | Nội dung |
|---|---|
| [dong-goi/](dong-goi/) | **Hộp đóng gói trang** (công cụ dùng thật): dán code AI tạo, xem trước khung điện thoại/máy tính, thêm ảnh (tự thu nhỏ, gói vào trang), tải `index.html` hoặc `.zip`. Tham số: `?mau=v1\|v2\|v3` nạp trang mẫu, `&anh=mau` thêm 3 ảnh mẫu, `&khung=pc` |
| [mau/hop-qua-tet/v1/](mau/hop-qua-tet/v1/) | Trang mẫu Hộp quà Tết bản v1 (từ câu lệnh 6 phần, ô ảnh trống, còn [CẦN BỔ SUNG]) |
| [mau/hop-qua-tet/v2/](mau/hop-qua-tet/v2/) | Bản v2 sau khi sửa bằng lời (thêm hạn đặt ở tiêu đề, thành phần, nút "Đặt hộp này", câu hỏi thường gặp) |
| [mau/hop-qua-tet/v3/](mau/hop-qua-tet/v3/) | Bản v3 đầy đủ: khung 7 khối, ảnh đã gói, form (chỗ đặt), mã QR mẫu, nút Zalo/Gọi nổi, chân trang đủ thông tin, thẻ chia sẻ. `ban-chua-anh.html` là bản chưa gói ảnh |
| [mau/lop-ai-cuoi-tuan/](mau/lop-ai-cuoi-tuan/) | Trang mẫu thứ hai "Lớp kỹ năng AI cuối tuần" (bài 17975): khung 7 khối, nút Zalo/Gọi nổi, form mẫu, QR vẽ mẫu, chân trang, thẻ chia sẻ |
| [tai-nguyen/](tai-nguyen/) | Tài nguyên tải về: `goi-cau-lenh.txt` (mọi câu lệnh theo thứ tự bài), `cau-hoi-form-dat-hang.txt` (10 câu hỏi form), `bang-kiem-12-diem.docx`, `phieu-du-kien-san-pham.docx` (phiếu trống và bản điền sẵn) |
| [tai-nguyen/anh-mau/](tai-nguyen/anh-mau/) | 3 ảnh minh hoạ vẽ hộp quà (khoảng 2,5 MB mỗi ảnh) để thử thu nhỏ trong Hộp đóng gói trang |

## Trang minh hoạ theo bài

| Module | Bài | Trang | Nội dung |
|---|---|---|---|
| 1 | 1.1 Vòng đầu tiên (17946) | [dong-goi/](dong-goi/) | Hộp đóng gói trang |
| 1 | 1.2 Câu lệnh dựng trang 6 phần (17948) | [module-1-trang-dau-tien/1-2-cau-lenh-6-phan/cau-lenh-so-sanh/](module-1-trang-dau-tien/1-2-cau-lenh-6-phan/cau-lenh-so-sanh/) | Câu lệnh một dòng và câu lệnh 6 phần, hai trang kết quả cạnh nhau |
| 1 | 1.2 Sửa trang bằng lời (17949) | [module-1-trang-dau-tien/1-2-cau-lenh-6-phan/sua-bang-loi/](module-1-trang-dau-tien/1-2-cau-lenh-6-phan/sua-bang-loi/) | Phiên bản v1 → v2 → lệnh mơ hồ mất khối → quay lại v2 → v3 |
| 2 | 2.1 Khung 7 khối (17952) | [module-2-noi-dung-ban-hang/2-1-khung-trang-va-chu/khung-7-khoi/](module-2-noi-dung-ban-hang/2-1-khung-trang-va-chu/khung-7-khoi/) | Khung 7 khối trên màn hình điện thoại, ví dụ 3 nghề |
| 2 | 2.1 Phiếu dữ kiện sản phẩm (17953) | [module-2-noi-dung-ban-hang/2-1-khung-trang-va-chu/phieu-du-kien/](module-2-noi-dung-ban-hang/2-1-khung-trang-va-chu/phieu-du-kien/) | Câu nào trên trang có nguồn trong phiếu, câu nào bịa |
| 2 | 2.2 Đưa ảnh vào trang (17955) | [dong-goi/?mau=v2&anh=mau](dong-goi/?mau=v2&anh=mau) | Hộp đóng gói trang chế độ ảnh |
| 2 | 2.2 Giao diện gọn và đáng tin (17956) | [module-2-noi-dung-ban-hang/2-2-anh-va-giao-dien/truoc-sau-giao-dien/](module-2-noi-dung-ban-hang/2-2-anh-va-giao-dien/truoc-sau-giao-dien/) | Thanh trượt trước/sau khi áp 5 quy tắc giao diện |

| 3 | 3.1 Form đặt hàng đổ về Google Sheets (17960) | [module-3-nhan-don-nhan-tien-dung-luat/3-1-khach-bam-la-lien-he-duoc/form-ve-sheets/](module-3-nhan-don-nhan-tien-dung-luat/3-1-khach-bam-la-lien-he-duoc/form-ve-sheets/) | 5 bước: khách bấm "Đặt hộp này", form chọn sẵn hộp, khách điền và gửi, đơn vào Sheets, email báo đơn (`?buoc=0..4`) |
| 4 | 4.1 Bảng kiểm 12 điểm (17967) | [module-4-len-mang-dang-hoang/4-1-kiem-truoc-khi-gui-khach/chay-bang-kiem/](module-4-len-mang-dang-hoang/4-1-kiem-truoc-khi-gui-khach/chay-bang-kiem/) | Chạy bảng kiểm trên một trang có 5 lỗi cài sẵn |
| 4 | 4.2 Cập nhật trang an toàn (17971) | [module-4-len-mang-dang-hoang/4-2-ten-mien-cap-nhat-do-hieu-qua/cap-nhat-trang/](module-4-len-mang-dang-hoang/4-2-ten-mien-cap-nhat-do-hieu-qua/cap-nhat-trang/) | Mô phỏng đăng bản mới vào đúng dự án, giữ link; quay lại bản trước |
| 5 | 5.1 10 sự cố hay gặp (17976) | [module-5-du-an-trang-ban-hang/5-1-mot-buoi-mot-trang/10-su-co/](module-5-du-an-trang-ban-hang/5-1-mot-buoi-mot-trang/10-su-co/) | 10 thẻ lật: triệu chứng, nguyên nhân, câu lệnh cứu; lọc theo nhóm |

Thư mục dùng chung: `engine/` (base.css). Không đặt tên thư mục bắt đầu bằng "_" (GitHub Pages bỏ qua).
