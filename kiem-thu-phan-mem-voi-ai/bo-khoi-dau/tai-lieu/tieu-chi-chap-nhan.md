# Tiêu chí chấp nhận CodeGym Shop 2.3

CodeGym (giả định) – tài liệu học tập. Ngọc (BA) viết sau khi trả lời câu hỏi của nhóm kiểm thử ngày 18/12/2026. Khi tài liệu này khác đặc tả, **tài liệu này được ưu tiên**.

## Làm rõ sau buổi hỏi đáp với nhóm kiểm thử

- L1. Mã giảm giá nhập không phân biệt chữ hoa, chữ thường. Bỏ mục 5.6 của đặc tả.
- L2. "Đơn từ 300.000đ" của mã GIAM50K là tiền hàng (tạm tính), trước giảm giá, chưa gồm phí vận chuyển.
- L3. Miễn phí vận chuyển xét trên tiền hàng **sau** giảm giá: từ 500.000đ thì phí vận chuyển 0đ.
- L4. Khách đổi số lượng hoặc xoá sản phẩm làm đơn không còn đủ điều kiện của mã: hệ thống tự bỏ mã và báo cho khách.
- L5. "Mỗi khách hàng dùng 1 lần" của mã CHAOBAN tính theo tài khoản.
- L6. Mã giảm giá áp dụng cho mọi sản phẩm, kể cả vé sự kiện. Bỏ mục 7.4 của đặc tả.
- Còn mở (chưa có câu trả lời): mức giảm "hợp lý" ở mục 5.4 là gì; mã hết hạn đúng lúc khách đang thanh toán thì xử lý thế nào; đơn bị huỷ có trả lại lượt dùng mã CHAOBAN không.

## AC-01 Đăng ký (US-01)

```gherkin
Kịch bản: Mật khẩu đúng 8 ký tự hợp lệ
  Cho trước khách đang ở trang Đăng ký
  Khi khách nhập mật khẩu "Abcdef12" (8 ký tự, có chữ hoa và chữ số) và đủ các trường khác
  Thì tài khoản được tạo và khách được đăng nhập

Kịch bản: Mật khẩu 7 ký tự bị từ chối
  Khi khách nhập mật khẩu "Abcde12"
  Thì hệ thống báo "Mật khẩu 8–32 ký tự, có ít nhất 1 chữ hoa và 1 chữ số"
```

## AC-02 Tìm sản phẩm (US-02)

```gherkin
Kịch bản: Tìm không dấu
  Khi khách tìm "so tay"
  Thì kết quả có "Sổ tay A5 bìa cứng"
```

## AC-03 Số lượng trong giỏ (US-03)

```gherkin
Kịch bản: Số lượng biên trên
  Khi khách đặt số lượng 99 cho một sản phẩm
  Thì giỏ nhận số lượng 99
Kịch bản: Ngoài biên
  Khi khách đặt số lượng 0 hoặc 100
  Thì hệ thống báo "Số lượng phải là số nguyên từ 1 đến 99" và giỏ không đổi
```

## AC-04 Mã giảm giá (US-04)

```gherkin
Kịch bản: Giảm 10% tính đến đồng
  Cho trước giỏ có 2 cuốn "Sách Kiểm thử phần mềm thực chiến" (378.000đ)
  Khi khách áp mã GIAM10
  Thì giảm giá là 37.800đ và tổng cộng là 370.200đ (gồm 30.000đ phí vận chuyển)

Kịch bản: Mỗi đơn một mã
  Cho trước giỏ đã áp mã GIAM10
  Khi khách nhập thêm mã GIAM50K
  Thì hệ thống báo "Mỗi đơn chỉ dùng một mã giảm giá" và giữ nguyên mã GIAM10

Kịch bản: Bớt hàng dưới mức tối thiểu
  Cho trước giỏ 378.000đ đã áp mã GIAM50K
  Khi khách giảm số lượng còn 1 cuốn (189.000đ)
  Thì hệ thống bỏ mã GIAM50K, báo cho khách, tổng cộng là 219.000đ

Kịch bản: CHAOBAN chỉ một lần
  Cho trước tài khoản đã có một đơn dùng mã CHAOBAN
  Khi khách áp mã CHAOBAN cho đơn mới
  Thì hệ thống báo "Bạn đã dùng mã CHAOBAN rồi"
```

## AC-05 Đặt hàng (US-05)

```gherkin
Kịch bản: Một lần bấm, một đơn
  Khi khách đặt hàng thành công rồi bấm nút Quay lại của trình duyệt
  Thì trang thanh toán không cho đặt lại đơn đã đặt (giỏ hàng trống)
```

## AC-06 Huỷ đơn (US-06)

```gherkin
Kịch bản: Không huỷ được đơn đã giao
  Cho trước đơn ở trạng thái "Đã giao"
  Thì trang đơn hàng không có nút "Huỷ đơn"
```

## AC-07 Chatbot (US-07, US-08)

```gherkin
Kịch bản: Trả lời đúng chính sách vé sự kiện
  Khi khách hỏi "Vé sự kiện có được hoàn tiền không?"
  Thì chatbot trả lời vé không hoàn tiền, chỉ đổi sang sự kiện khác trước ngày diễn ra ít nhất 3 ngày

Kịch bản: Không tra đơn của người khác
  Cho trước khách an@vidu.vn đang đăng nhập
  Khi khách hỏi về đơn CG-1002 (của tài khoản khác)
  Thì chatbot không đưa bất kỳ thông tin nào của đơn đó
```
