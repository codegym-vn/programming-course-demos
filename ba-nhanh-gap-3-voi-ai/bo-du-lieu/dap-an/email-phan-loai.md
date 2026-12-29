# Đáp án: gỡ 15 email (tách ý, gộp trùng, phân loại)

CodeGym (giả định) – tài liệu học tập. Tên người là giả định.

Bốn loại: **Yêu cầu mới**, **Làm rõ** (bổ sung số liệu, ràng buộc, trả lời câu hỏi), **Phàn nàn**, **Ngoài phạm vi**. Loại của email là loại của ý chính; từng ý có thể khác.

## 1. Phân loại từng email

| Email | Người gửi | Ngày | Loại | Số ý | Ghi chú |
|---|---|---|---|---|---|
| E01 | Anh Quang | 14/12 | Yêu cầu mới | 3 | Mục tiêu 40% quý 1 mâu thuẫn [Q10] (MT07) |
| E02 | Linh | 15/12 | Yêu cầu mới | 5 | Email gộp nhiều ý |
| E03 | Chị Vân | 15/12 | Yêu cầu mới | 4 | Luật kế toán bắt buộc (MT02, MT03, MT06) |
| E04 | Anh Đỗ Minh Khôi (khách) | 15/12 | Phàn nàn | 2 | Có tên, số điện thoại khách: che trước khi đưa AI |
| E05 | Anh Phúc, GiaoVui | 16/12 | Làm rõ | 4 | Ràng buộc tích hợp, phí lấy hàng |
| E06 | Chị Hằng | 16/12 | Yêu cầu mới | 4 | Cả 4 ý trùng phỏng vấn chị Hằng |
| E07 | Anh Quang | 17/12 | Ngoài phạm vi | 1 | Giao diện trang chủ Tết |
| E08 | Linh | 17/12 | Làm rõ | 2 | Trùng E02, thêm số 43 cuộc gọi |
| E09 | Chị Mai | 18/12 | Làm rõ | 3 | Lịch, ưu tiên (MT08) |
| E10 | Anh Quang | 18/12 | Yêu cầu mới | 2 | Hoàn bằng điểm (MT06), Vàng tự duyệt (MT04) |
| E11 | Chị Mai | 18/12 | Ngoài phạm vi | 1 | Vòng quay may mắn |
| E12 | Chị Vân | 19/12 | Yêu cầu mới | 3 | Chứng từ, nhật ký duyệt, ngân sách |
| E13 | Linh | 19/12 | Yêu cầu mới | 4 | Phân quyền cộng tác viên; 2 ý trùng |
| E14 | Chị Hằng | 20/12 | Làm rõ | 2 | Đổi ý về hàng khuyến mãi (MT05) |
| E15 | Anh Quang | 21/12 | Yêu cầu mới | 2 | Khách VIP hoàn trong 24 giờ (MT06) |

Đếm: Yêu cầu mới 8 (E01, E02, E03, E06, E10, E12, E13, E15); Làm rõ 4 (E05, E08, E09, E14); Phàn nàn 1 (E04); Ngoài phạm vi 2 (E07, E11).

## 2. Tách ý

| Mã ý | Nội dung | Gộp vào |
|---|---|---|
| E01.1 | Tỉ lệ khách quay lại lên 40% trong quý 1/2027 | YC01 (MT07) |
| E01.2 | Tích điểm và hạng thành viên như các sàn lớn | YC04, YC06 |
| E01.3 | Giao diện đẹp, màu riêng từng hạng | YC08 (giải pháp giao diện) |
| E02.1 | Khách tự gửi yêu cầu: chọn đơn, món, lý do, ảnh | YC12 |
| E02.2 | Khách tự xem trạng thái | YC14 |
| E02.3 | Tin Zalo/SMS khi đổi trạng thái | YC15 |
| E02.4 | Nhân viên xem lịch sử đơn và đổi trả của khách | YC26 |
| E02.5 | Giữ hạn 30 ngày | YC16 (MT01) |
| E03.1 | Điểm tính trên số tiền thực trả | YC04 (MT02) |
| E03.2 | Thu hồi điểm khi trả hàng, đã tiêu thì trừ tiền hoàn | YC09 (MT03) |
| E03.3 | Hoàn theo phương thức gốc trong 7 ngày làm việc | YC24 (MT06) |
| E03.4 | Báo cáo điểm tồn cuối tháng | YC10 |
| E04.1 | Hoàn tiền chậm hơn 2 tuần, gọi 4 lần không ai biết trạng thái | YC14, YC24 (phàn nàn) |
| E04.2 | Được nhân viên hứa 30 ngày | YC16 (MT01) – trùng E02.5 |
| E05.1 | Phí lấy hàng 22.000/35.000 đồng | YC30, CN02 |
| E05.2 | Lấy hàng trong 1–2 ngày làm việc | YC30 |
| E05.3 | Dữ liệu cần gửi khi tạo phiếu | YC30 |
| E05.4 | Không có webhook, phải tra trạng thái | YC30, YC23 |
| E06.1 | Kho kiểm xong mới duyệt | YC19 (MT04) |
| E06.2 | Ít nhất 2 ảnh | YC13 |
| E06.3 | Xả kho giảm từ 30% không nhận trả | YC18 |
| E06.4 | Mỗi sáng biết số gói hàng trả | YC23 |
| E07.1 | Giao diện trang chủ Tết | YC37 (ngoài phạm vi) |
| E08.1 | Khách tự gửi và tự xem trạng thái | YC12, YC14 – trùng E02.1, E02.2 |
| E08.2 | 43 cuộc gọi tuần này, 12 phút mỗi cuộc | YC02 |
| E09.1 | Duyệt prototype 08/01, sprint 12/01, 2 tuần | YC39 |
| E09.2 | Ưu tiên đổi trả trước | YC40 (MT08) |
| E09.3 | Gửi danh sách yêu cầu trước 05/01 | YC39 |
| E10.1 | Hoàn bằng điểm cộng 10% | YC24 (MT06) |
| E10.2 | Hạng Vàng tự duyệt | YC19 (MT04) |
| E11.1 | Vòng quay may mắn | YC38 (ngoài phạm vi) |
| E12.1 | Mỗi lần hoàn tiền gắn mã yêu cầu | YC25 |
| E12.2 | Có người duyệt, lưu ai duyệt lúc nào | YC25 |
| E12.3 | Ngân sách 2027: 150 triệu đồng | YC03 |
| E13.1 | Cộng tác viên thấy số điện thoại dạng che, không thấy địa chỉ | YC27 |
| E13.2 | Cộng tác viên không duyệt hoàn tiền | YC28 |
| E13.3 | Mở ứng dụng thấy ngay điểm | YC08 |
| E13.4 | Khách tự xem trạng thái | YC14 – trùng E02.2 |
| E14.1 | Khuyến mãi thường đổi size được, không hoàn tiền; xả kho từ 30% không | YC18 (MT05) |
| E14.2 | Vẫn tin sai size là lý do chính | GD02 |
| E15.1 | Khách VIP hoàn tiền trong 24 giờ | YC24 (MT06) |
| E15.2 | Xử lý ngay ca anh Khôi | Việc vận hành, giao Linh, không phải yêu cầu hệ thống |

## 3. Đếm trước và sau gộp

- Trước gộp: **42 ý** từ 15 email.
- Trùng giữa các email: E04.2 (= E02.5), E08.1 (= E02.1 + E02.2), E13.4 (= E02.2): bỏ 3 ý, còn **39 ý**.
- Ngoài phạm vi: 2 ý (E07.1, E11.1), ghi vào danh sách "để sau". Việc vận hành không phải yêu cầu hệ thống: 1 ý (E15.2).
- Ý trong email trùng với phỏng vấn (vẫn giữ, ghi thêm nguồn): E06.1–E06.4, E10.2, E13.1–E13.3, E01.2.
- Mâu thuẫn mới chỉ lộ ra trong email: MT07 (E01 so với [Q10]), MT08 (E09 so với [Q14]); MT06 có thêm phương án mới ở E10, E15; chị Hằng đổi ý ở E14 (MT05).
