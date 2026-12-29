# Đặc tả rút gọn: Đổi trả online (bản nháp do AI viết, v0.1)

CodeGym (giả định) – tài liệu học tập. Tên người, số liệu là giả định.

> Bản nháp này do AI soạn từ 3 bản ghi phỏng vấn và 15 email, Ngọc **chưa rà**. Dùng cho bài luyện rà đặc tả cùng chị Thảo (trưởng nhóm QA). Bản nháp có **đúng 6 lỗi** cài sẵn; đáp án ở `dap-an/dac-ta-co-loi-dap-an.md`. Mã trong ngoặc vuông là nguồn AI ghi.

## 1. Mục tiêu

Giảm số cuộc gọi hỏi về đổi trả (hiện khoảng 40 cuộc mỗi tuần, khoảng 12 phút mỗi cuộc [L04], E08) bằng cách cho khách tự gửi yêu cầu đổi trả và tự theo dõi trạng thái trên web và ứng dụng CodeGym Shop [L06], E02.

## 2. Phạm vi

- **Trong phạm vi:** khách gửi yêu cầu đổi trả; khách theo dõi trạng thái; tin báo qua Zalo khi trạng thái thay đổi; kho xác nhận nhận hàng và kết quả kiểm; hoàn tiền cho khách.
- **Ngoài phạm vi lần này:** đổi sang món khác cùng giá [L32]; vòng quay may mắn E11; giao diện trang chủ dịp Tết E07.

## 3. Luật đổi trả

3.1. Khách được gửi yêu cầu đổi trả trong vòng **30 ngày** kể từ ngày nhận hàng.

3.2. Mỗi yêu cầu gồm: mã đơn, món hàng trong đơn, lý do chọn từ danh sách có sẵn, ít nhất 2 ảnh (một ảnh toàn bộ món hàng, một ảnh chỗ lỗi hoặc mác) [H24], E06, [L32].

3.3. Không nhận đổi trả: đồng phục đã giặt hoặc đã thêu in tên riêng; thiết bị đã bóc tem niêm phong, trừ khi hàng lỗi; sách bị viết vẽ [H20].

3.4. Hàng xả kho giảm từ 30% trở lên: không đổi, không trả. Hàng khuyến mãi khác: được đổi size, không hoàn tiền [L18], E14.

3.5. Kho kiểm xong hàng trả trong 2 ngày làm việc kể từ khi nhận [H26].

## 4. Điểm thưởng liên quan đến đổi trả

4.1. Điểm của mỗi đơn được tính trên **giá niêm yết trước giảm giá**: 10.000 đồng được 1 điểm [Q16].

4.2. Khi khách trả hàng, có thu hồi điểm của món bị trả hay không: giả định cần xác nhận (anh Quang chưa chốt [Q34]; chị Vân yêu cầu thu hồi E03).

## 5. Luồng xử lý

1. Khách đăng nhập, mở "Đơn của tôi", chọn đơn và món muốn đổi trả, chọn lý do, tải ảnh, bấm gửi.
2. Hệ thống tạo mã yêu cầu, trạng thái **Mới**, gửi tin Zalo xác nhận cho khách.
3. Yêu cầu được duyệt (người duyệt: giả định cần xác nhận, xem mục 9), trạng thái **Chờ khách gửi hàng**; hệ thống tạo phiếu lấy hàng với đối tác vận chuyển.
4. Kho nhận hàng, kiểm, bấm xác nhận; trạng thái **Đã nhận hàng**.
5. Nếu là đổi size: kho xuất món mới, trạng thái **Đã đổi hàng**.
6. Nếu là trả hàng: kế toán trả tiền cho khách, trạng thái **Đã trả tiền**.
7. Ở mỗi bước, khách nhận tin Zalo báo trạng thái mới [L06].

## 6. Tiêu chí chấp nhận

6.1. Hệ thống xử lý yêu cầu đổi trả **nhanh chóng**, khách hài lòng.

6.2. Given khách mua đơn 500.000 đồng, được giảm 50.000 đồng; When đơn hoàn tất; Then khách được cộng **45 điểm** (tính trên số tiền khách thực trả).

6.3. Given khách đã gửi yêu cầu; When kho bấm xác nhận nhận hàng; Then trạng thái yêu cầu đổi thành "Đã nhận hàng" và khách nhận tin Zalo báo trạng thái mới.

6.4. Given kho đã xác nhận hàng trả đạt; When yêu cầu là trả hàng; Then kế toán trả tiền theo đúng phương thức khách đã thanh toán, trong 7 ngày làm việc E03.

## 7. Dữ liệu chính

Yêu cầu đổi trả: mã yêu cầu, mã đơn, món hàng, lý do, ảnh, ngày gửi, trạng thái, người xử lý từng bước, số tiền hoàn, ngày hoàn tiền. Mỗi lần hoàn tiền gắn mã yêu cầu để kế toán đối chiếu hoá đơn điều chỉnh E12.

## 8. Yêu cầu phi chức năng

8.1. Màn hình gửi yêu cầu dùng được trên điện thoại.

8.2. Hệ thống lưu nhật ký: ai duyệt hoàn tiền, lúc nào E12.

8.3. Ảnh khách tải lên được lưu cùng yêu cầu để kho và chăm sóc khách hàng xem lại.

## 9. Giả định và câu hỏi mở

- Ai duyệt yêu cầu đổi trả: chăm sóc khách hàng duyệt trước [L16], kho kiểm xong mới duyệt [H18], E06, hay hạng Vàng tự duyệt [Q28], E10. Chị Mai chốt.
- Thu hồi điểm khi trả hàng: xem 4.2.
- Hàng khuyến mãi: mục 3.4 theo [L18] và E14; anh Quang muốn hàng khuyến mãi được đổi trả như hàng thường [Q26]. Chị Mai chốt.
- Phương thức và thời hạn hoàn tiền: theo E03; anh Quang muốn hoàn bằng điểm E10 và hoàn trong 24 giờ cho khách VIP E15. Chị Mai chốt cùng chị Vân.

## 10. Thuật ngữ

- **Yêu cầu đổi trả:** yêu cầu khách gửi để đổi size hoặc trả lại một món hàng trong đơn.
- **Hoàn tiền:** công ty chuyển lại cho khách số tiền khách đã thanh toán cho món hàng bị trả.
- **Đổi size:** khách gửi trả món hàng và nhận món cùng mẫu, khác cỡ.

## 11. Lịch sử thay đổi

| Phiên bản | Ngày | Người | Nội dung |
|---|---|---|---|
| 0.1 | 21/12/2026 | AI (Ngọc chưa rà) | Bản nháp đầu |
