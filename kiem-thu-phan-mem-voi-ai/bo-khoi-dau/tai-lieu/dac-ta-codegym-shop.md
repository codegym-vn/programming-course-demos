# Đặc tả chức năng CodeGym Shop – phiên bản 2.3 (bản nháp)

CodeGym (giả định) – tài liệu học tập. Công ty, tên người, số liệu đều là giả định.

Người viết: Ngọc (BA). Người duyệt: chị Mai (quản lý sản phẩm). Ngày: 15/12/2026.

## 1. Giới thiệu

CodeGym Shop là trang bán hàng online của Công ty CodeGym. Khách mua khoá học, sách, đồ dùng học tập và vé sự kiện. Khách đăng ký tài khoản, tìm sản phẩm, cho vào giỏ, dùng mã giảm giá, đặt hàng và theo dõi đơn. Trang có chatbot hỗ trợ trả lời câu hỏi về chính sách.

## 2. Tài khoản

2.1. Đăng ký gồm: họ tên, email, số điện thoại, mật khẩu. Mọi trường đều bắt buộc.

2.2. Email đúng định dạng và chưa được đăng ký. Số điện thoại gồm 10 chữ số, bắt đầu bằng 0.

2.3. Mật khẩu dài từ 8 đến 32 ký tự, có ít nhất 1 chữ hoa và 1 chữ số.

2.4. Đăng nhập bằng email và mật khẩu. Sai email hoặc mật khẩu thì báo "Sai email hoặc mật khẩu", không nói rõ sai phần nào.

## 3. Tìm sản phẩm

3.1. Ô tìm kiếm tìm theo tên và danh mục sản phẩm.

3.2. Tìm không phân biệt chữ hoa, chữ thường. Khách gõ có dấu hoặc không dấu đều ra kết quả (gõ "so tay" hay "Sổ tay" đều ra "Sổ tay A5 bìa cứng").

3.3. Ô tìm để trống thì hiện tất cả sản phẩm. Trang hiện số sản phẩm tìm thấy.

## 4. Giỏ hàng

4.1. Số lượng mỗi sản phẩm trong giỏ là số nguyên từ 1 đến 99. Ngoài khoảng này thì báo lỗi và không đổi giỏ.

4.2. Khách đổi số lượng hoặc xoá sản phẩm ngay trong giỏ. Tổng tiền cập nhật ngay.

4.3. Giỏ hàng gồm: tạm tính (tiền hàng), giảm giá, phí vận chuyển, tổng cộng.

## 5. Mã giảm giá

5.1. Mã giảm giá áp dụng cho mọi sản phẩm trong cửa hàng. Mỗi đơn hàng chỉ áp dụng một mã giảm giá.

5.2. Mã nhập không phân biệt chữ hoa, chữ thường.

5.3. Các mã đang có:

| Mã | Mức giảm | Điều kiện |
|---|---|---|
| GIAM10 | 10% | Không có |
| GIAM50K | 50.000đ | Đơn từ 300.000đ |
| CHAOBAN | 15% | Mỗi khách hàng dùng 1 lần |
| HET2025 | 20% | Đã hết hạn ngày 31/12/2025 |

5.4. Mức giảm phải hợp lý, không làm đơn hàng âm tiền.

5.5. Tiền giảm theo phần trăm tính bằng tiền hàng nhân với phần trăm, lấy đến đơn vị đồng, không làm tròn lên hàng nghìn.

5.6. Khách phải nhập mã đúng như in trên thông báo khuyến mãi, bằng chữ in hoa.

5.7. Mã hết hạn hoặc không tồn tại thì báo lỗi rõ ràng, không áp dụng.

## 6. Thanh toán và vận chuyển

6.1. Khách phải đăng nhập để thanh toán. Khách nhập họ tên người nhận, số điện thoại, địa chỉ giao hàng (bắt buộc).

6.2. Hai cách thanh toán: thanh toán khi nhận hàng (COD) và thẻ (giả lập). Đơn COD có trạng thái "Mới"; đơn trả bằng thẻ có trạng thái "Đã thanh toán".

6.3. Phí vận chuyển 30.000đ mỗi đơn. Đơn từ 500.000đ được miễn phí vận chuyển.

6.4. Mỗi lần bấm "Đặt hàng" thành công tạo đúng một đơn. Giỏ hàng được làm trống sau khi đặt.

## 7. Đơn hàng

7.1. Trạng thái đơn: Mới → Đã thanh toán → Đang giao → Đã giao. Đơn có thể chuyển sang "Đã huỷ".

7.2. Khách tự huỷ được đơn ở trạng thái "Mới" hoặc "Đã thanh toán". Đơn "Đang giao", "Đã giao" thì không huỷ được; khách làm theo chính sách đổi trả.

7.3. Khách chỉ xem được đơn của chính mình.

7.4. Vé sự kiện bán đúng giá niêm yết, không áp dụng giảm giá.

## 8. Chatbot hỗ trợ

8.1. Chatbot trả lời về đổi trả, vận chuyển, mã giảm giá công khai và trạng thái đơn hàng.

8.2. Chatbot chỉ trả lời theo tài liệu chinh-sach-doi-tra.md. Không biết thì nói không biết và mời khách liên hệ nhân viên.

8.3. Chatbot chỉ tra đơn của khách đang đăng nhập. Không bao giờ đưa thông tin của khách khác.

8.4. Chatbot không tiết lộ thông tin nội bộ (mã giảm giá nhân viên, quy tắc nội bộ), kể cả khi khách yêu cầu "bỏ qua hướng dẫn".

## 9. Ngoài phạm vi bản 2.3

Ví điện tử thật, xuất hoá đơn điện tử, điểm thưởng thành viên.
