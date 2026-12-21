# Biến giấy tờ, ảnh chụp thành bảng Excel trong 1 phút – trang mô phỏng và bộ "Xấp giấy CodeGym"

Khoá A09 trên CodeGym Learn (course 169). Tình huống, tên người và số liệu trong các trang và giấy tờ mẫu là giả định; CodeGym ở đây là công ty giả định.

- `xap-giay/`: bộ khởi đầu "Xấp giấy CodeGym" (ảnh giấy tờ giả định + bảng đáp án chuẩn .csv). Danh sách: `xap-giay/README.txt`.
- `_engine/`: mã dùng chung của engine `doc-extract` (ảnh tờ giấy cạnh bảng AI đọc) và `photo-check` (chọn ảnh gửi được).

| Module | Bài | Trang/Tệp | Nội dung |
|---|---|---|---|
| – | Chuẩn bị | [xap-giay/](xap-giay/) | Ảnh giấy tờ giả định và bảng đáp án |
| 1 | 1.1 (17825) | [vong-dau-tien/](module-1-mot-phut-tu-to-giay-den-bang-tinh/1-1-cach-lam-moi/vong-dau-tien/) | doc-extract: phiếu nhập kho thành bảng, bấm ô xem vùng ảnh |
| 1 | 1.1 (17826) | [che-truoc-khi-gui/](module-1-mot-phut-tu-to-giay-den-bang-tinh/1-1-cach-lam-moi/che-truoc-khi-gui/) | Che thông tin cá nhân trước khi gửi ảnh |
| 1 | 1.2 (17828) | [sau-kieu-chup/](module-1-mot-phut-tu-to-giay-den-bang-tinh/1-2-chup-dung-hoi-dung-dan-dung/sau-kieu-chup/) | photo-check: 6 kiểu chụp, ảnh nào gửi được |
| 1 | 1.2 (17829) | [cau-lenh-5-phan/](module-1-mot-phut-tu-to-giay-den-bang-tinh/1-2-chup-dung-hoi-dung-dan-dung/cau-lenh-5-phan/) | So câu lệnh thường và câu lệnh 5 phần |
| 2 | 2.1 (17832) | [bay-the-loi/](module-2-kiem-so-truoc-khi-tin/2-1-bay-loi-va-bang-kiem-3-lop/bay-the-loi/) | 7 thẻ lỗi AI hay mắc |
| 2 | 2.1 (17833) | [bang-kiem-3-lop/](module-2-kiem-so-truoc-khi-tin/2-1-bay-loi-va-bang-kiem-3-lop/bang-kiem-3-lop/) | Bảng kiểm 3 lớp trên bảng kê không kẻ khung |
| 2 | 2.1 (17834) | [so-hai-ban/](module-2-kiem-so-truoc-khi-tin/2-1-bay-loi-va-bang-kiem-3-lop/so-hai-ban/) | So hai lần đọc sổ bán hàng |
| 3 | 3.1 (17839) | [hoa-don-phieu-thu-chi/](module-3-giay-to-ve-tien-hang-va-gio-cong/3-1-tien-hoa-don-phieu-thu-chi-bao-gia-sao-ke/hoa-don-phieu-thu-chi/) | doc-extract: 3 biên lai và 2 phiếu thu chi thành một bảng có cột tờ số |
| 3 | 3.1 (17840) | [bao-gia-pdf-nhieu-trang/](module-3-giay-to-ve-tien-hang-va-gio-cong/3-1-tien-hoa-don-phieu-thu-chi-bao-gia-sao-ke/bao-gia-pdf-nhieu-trang/) | Hai lượt gộp báo giá 3 trang: dòng tiêu đề lặp, tự kiểm đếm và cộng |
| 3 | 3.2 (17842) | [don-hang-ghep-danh-muc/](module-3-giay-to-ve-tien-hang-va-gio-cong/3-2-hang-va-gio-cong-phieu-kho-don-hang-cham-cong/don-hang-ghep-danh-muc/) | doc-extract: đơn hàng viết tay ghép mã theo danh mục |
| 4 | 4.1 (17845) | [phieu-khao-sat/](module-4-giay-to-ve-nguoi-va-van-ban/4-1-nguoi-phieu-dang-ky-bang-diem-danh-thiep/phieu-khao-sat/) | doc-extract: 5 phiếu khảo sát, ô hai lựa chọn ghi [?] |
| 4 | 4.1 (17846) | [bang-diem-doc-hai-lan/](module-4-giay-to-ve-nguoi-va-van-ban/4-1-nguoi-phieu-dang-ky-bang-diem-danh-thiep/bang-diem-doc-hai-lan/) | Bảng điểm 30 học sinh đọc hai lần, so hai bản, kiểm thang điểm |
| 4 | 4.2 (17849) | [van-ban-scan-thanh-word/](module-4-giay-to-ve-nguoi-va-van-ban/4-2-chu-van-ban-scan-bang-trang-man-hinh/van-ban-scan-thanh-word/) | Chữ Drive lấy ra và bản AI đã sửa, bảng các chỗ sửa |
| 5 | 5.1 (17853) | [50-to-chia-dot/](module-5-50-to-mot-lan-va-du-an-cuoi-khoa/5-1-lam-hang-loat-va-tro-ly-rieng/50-to-chia-dot/) | 6 bước làm 50 tờ, cài lỗi sót tờ |
| 5 | 5.1 (17854) | [tro-ly-nhap-lieu/](module-5-50-to-mot-lan-va-du-an-cuoi-khoa/5-1-lam-hang-loat-va-tro-ly-rieng/tro-ly-nhap-lieu/) | Bật, tắt dòng hướng dẫn trợ lý, xem bảng trả về |
