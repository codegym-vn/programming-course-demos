# Đáp án: user story mẫu và tiêu chí Given–When–Then

CodeGym (giả định) – tài liệu học tập. Tên người, số liệu là giả định.

Các luật còn chờ chốt được dùng ở đây với **giả định ghi rõ**, để luyện viết tiêu chí có số:
- A1: hạn đổi trả 7 ngày kể từ ngày nhận hàng (MT01, giả định cần xác nhận).
- A2: điểm tính trên số tiền khách thực trả, 10.000 đồng = 1 điểm, làm tròn xuống (MT02, giả định cần xác nhận).
- A3: kho kiểm xong mới duyệt (MT04, giả định cần xác nhận).
- Đã có nguồn: 100 điểm đổi phiếu 10.000 đồng [Q16]; Bạc từ 3 triệu, Vàng từ 10 triệu chi tiêu 6 tháng, Vàng nhân 1,5 điểm [Q18]; ít nhất 2 ảnh [H24]; kho kiểm trong 2 ngày làm việc [H26].

## Story

| Mã | Story | Nguồn | INVEST cần lưu ý |
|---|---|---|---|
| US-01 | Là khách đã mua hàng, tôi muốn gửi yêu cầu đổi trả cho một món trong đơn, để không phải gọi tổng đài | YC12; [L06], E02 | Đã tách khỏi "theo dõi" và "hoàn tiền" cho đủ nhỏ |
| US-02 | Là khách, tôi muốn xem yêu cầu đổi trả của mình đang ở trạng thái nào, để không phải gọi hỏi | YC14; [L04], [L06], E08 | |
| US-03 | Là khách, tôi muốn nhận tin Zalo mỗi khi yêu cầu đổi trạng thái, để biết ngay khi có tiến triển | YC15; [L06], E02 | Phụ thuộc US-02 (trạng thái) |
| US-04 | Là nhân viên kho, tôi muốn quét hoặc tra gói hàng trả ra đúng yêu cầu, để không phải lục sổ | YC21; [H06], [H25] | Không ghi "mã QR" vào story (giải pháp) |
| US-05 | Là nhân viên kho, tôi muốn ghi kết quả kiểm (đạt / không đạt kèm lý do), để yêu cầu được duyệt hoặc từ chối | YC19, YC20; [H18], [L34] | Theo giả định A3 |
| US-06 | Là kế toán, tôi muốn danh sách yêu cầu chờ hoàn tiền có mã yêu cầu và người duyệt, để hoàn đúng và không hoàn trùng | YC25; E12 | |
| US-07 | Là khách bị từ chối, tôi muốn đọc lý do từ chối, để hiểu vì sao và không phải gọi cãi | YC20; [L34] | |
| US-08 | Là cộng tác viên ca tối, tôi chỉ thấy số điện thoại dạng che và không có nút duyệt hoàn tiền, để dữ liệu khách được bảo vệ | YC27, YC28; [L28]–[L30], E13 | Thực chất là quy định phân quyền; có thể viết thành yêu cầu phi chức năng |
| US-09 | Là khách, tôi muốn được cộng điểm khi đơn hoàn tất, để có lý do mua lại | YC04; [Q16] | Theo giả định A2 |
| US-10 | Là khách, tôi muốn đổi 100 điểm lấy phiếu mua hàng 10.000 đồng, để dùng điểm của mình | YC05; [Q16] | Chưa có luật hết hạn điểm (CN01) |
| US-11 | Là khách, tôi muốn mở ứng dụng là thấy điểm, hạng và số tiền còn thiếu để lên hạng, để biết mình được gì | YC06, YC08; [Q18], [Q30], E13 | |
| US-12 | Là nhân viên chăm sóc khách hàng, tôi muốn xem lịch sử đơn, điểm, hạng và các lần đổi trả của khách trên một màn hình, để trả lời nhanh | YC26; [L28], E02 | |

Story **quá lớn** để tách (ví dụ cho bài 20284): "Là khách, tôi muốn đổi trả hàng online" → tách thành US-01, US-02, US-03, US-05, US-07 (theo luồng và theo vai trò).

## Tiêu chí chấp nhận mẫu

```text
US-01. Gửi yêu cầu đổi trả
K1 (trong hạn)
  Given khách nhận hàng ngày 01/12/2026
  When  khách gửi yêu cầu ngày 08/12/2026
    kèm 2 ảnh và lý do "giao nhầm"
  Then  hệ thống tạo yêu cầu trạng thái "Mới"
    và hiện mã yêu cầu cho khách
K2 (ca biên quá hạn)
  Given khách nhận hàng ngày 01/12/2026
  When  khách mở đơn ngày 09/12/2026
  Then  nút gửi yêu cầu không bấm được
    và hiện "Đơn đã quá hạn đổi trả 7 ngày"
K3 (thiếu ảnh)
  Given khách đã chọn món và lý do
  When  khách gửi với 1 ảnh
  Then  hệ thống không tạo yêu cầu
    và báo "Cần ít nhất 2 ảnh"
```

```text
US-05. Kho ghi kết quả kiểm
K1 (đạt)
  Given yêu cầu ở trạng thái "Đã nhận hàng"
  When  nhân viên kho chọn "Đạt"
  Then  trạng thái giữ "Đã nhận hàng"
    và yêu cầu vào danh sách chờ hoàn tiền
    (hoặc chờ xuất hàng đổi)
K2 (không đạt)
  Given yêu cầu ở trạng thái "Đã nhận hàng"
  When  nhân viên kho chọn "Không đạt"
    và lý do "Hàng đã qua sử dụng"
  Then  trạng thái đổi thành "Bị từ chối"
    và khách thấy lý do đó (US-07)
K3 (thời hạn kiểm)
  Given kho nhận gói ngày thứ Hai 14/12/2026
  When  đến hết thứ Tư 16/12/2026 chưa có kết quả
  Then  yêu cầu hiện trong danh sách "Quá hạn kiểm"
    của trưởng kho
```

```text
US-09. Cộng điểm
K1 (đơn có giảm giá)
  Given đơn 500.000 đồng, giảm 50.000 đồng
    khách hạng Đồng
  When  đơn hoàn tất
  Then  khách được cộng 45 điểm
K2 (làm tròn xuống)
  Given khách hạng Đồng thực trả 129.000 đồng
  When  đơn hoàn tất
  Then  khách được cộng 12 điểm
K3 (hạng Vàng)
  Given khách hạng Vàng thực trả 1.000.000 đồng
  When  đơn hoàn tất
  Then  khách được cộng 150 điểm
```

```text
US-10. Đổi điểm lấy phiếu
K1 (đủ điểm)
  Given khách có 100 điểm
  When  khách đổi 1 phiếu 10.000 đồng
  Then  khách nhận phiếu, còn 0 điểm
K2 (thiếu 1 điểm)
  Given khách có 99 điểm
  When  khách mở màn hình đổi điểm
  Then  nút đổi không bấm được
    và hiện "Còn thiếu 1 điểm"
```

```text
US-08. Quyền của cộng tác viên
K1
  Given nhân viên đăng nhập bằng tài khoản cộng tác viên
  When  mở yêu cầu của khách có số 0912 345 000
  Then  thấy "0912 *** 000", không thấy địa chỉ
K2
  Given tài khoản cộng tác viên
  When  mở yêu cầu đang chờ hoàn tiền
  Then  không có nút "Duyệt hoàn tiền"
```
