# Đáp án: các bên liên quan và lưới ảnh hưởng–quan tâm

CodeGym (giả định) – tài liệu học tập. Tên người là giả định.

Lưới ảnh hưởng–quan tâm: trục dọc là **ảnh hưởng** (quyền quyết định phạm vi, tiền, luật), trục ngang là **quan tâm** (tính năng chạm vào công việc của họ nhiều đến đâu). Đây là đáp án tham khảo; đặt khác được nếu có lý do.

## Bảng các bên

| Bên | Vai trò | Quan tâm gì | Lo gì | Cần hỏi gì | Ảnh hưởng | Quan tâm | Ô |
|---|---|---|---|---|---|---|---|
| Anh Quang | Giám đốc kinh doanh, người đặt hàng | Khách quay lại, doanh thu, chạy trước Tết | Khách lách điểm, khách VIP phàn nàn | Định nghĩa chỉ số, luật điểm, hết hạn điểm | Cao | Cao | Quản lý chặt |
| Chị Mai | Quản lý sản phẩm (PO), người chốt phạm vi | Lát phát hành 1, lịch sprint | Phạm vi phình to | Chốt mâu thuẫn, ưu tiên | Cao | Cao | Quản lý chặt |
| Chị Hằng | Trưởng kho | Kho không loạn, hàng trả bán lại được | Hàng về ồ ạt, duyệt trước khi kiểm | Luật nhận hàng, hết size | Trung bình–cao | Cao | Quản lý chặt |
| Linh | Trưởng nhóm chăm sóc khách hàng | Giảm cuộc gọi, khách tự xem trạng thái | Khách giận vì đổi hạn 30 thành 7 ngày | Lý do chọn sẵn, phân quyền cộng tác viên | Trung bình–cao | Cao | Quản lý chặt |
| Chị Vân | Kế toán trưởng | Sổ sách đúng, điểm là khoản nợ, không hoàn trùng | Hoàn tiền hai lần, vượt ngân sách | Thu hồi điểm, chứng từ, ngân sách | Cao | Trung bình | Giữ hài lòng |
| Ban giám đốc | Duyệt ngân sách, mục tiêu | 2% doanh thu, 150 triệu năm 2027 | Chi phí | (qua anh Quang) | Cao | Thấp | Giữ hài lòng |
| Khách hàng (có khách VIP như anh Khôi, E04) | Người dùng cuối | Đổi trả dễ, biết trạng thái, có điểm | Chờ lâu, không ai trả lời | Thử prototype, khảo sát ngắn | Thấp (từng người) | Cao | Thông tin đầy đủ |
| Nhân viên chăm sóc khách hàng và 2 cộng tác viên ca tối | Người vận hành hằng ngày | Màn hình gọn, mẫu câu trả lời | Bị giới hạn quyền mà không biết | Thao tác hằng ngày | Thấp | Cao | Thông tin đầy đủ |
| Nhân viên kho | Người vận hành | Biết gói thuộc đơn nào | Lục sổ, thiếu người mùa cao điểm | Thao tác nhận hàng | Thấp | Cao | Thông tin đầy đủ |
| GiaoVui Logistics (anh Phúc) | Đối tác vận chuyển | Phiếu lấy hàng đúng dữ liệu | Shop gọi API quá nhiều | Trường dữ liệu, mã lỗi, webhook | Thấp | Thấp | Theo dõi |
| Bộ phận marketing | Có báo cáo tỉ lệ quay lại, đề xuất vòng quay (E11) | Chiến dịch Tết | | Cách tính tỉ lệ quay lại (MT07) | Thấp | Trung bình | Theo dõi |
| Anh Tuấn (dev), chị Thảo (QA) | Đội làm và kiểm | Yêu cầu đọc là làm, kiểm được | Hoàn tiền tự động khó | Công sức, cách kiểm | Trung bình | Cao | Thông tin đầy đủ (thành viên dự án) |

## Bên AI hay bỏ sót

- **Chị Vân (kế toán)**: chỉ xuất hiện ở khâu hoàn tiền, nhưng có yêu cầu bắt buộc (E03, E12) làm đổi luật điểm.
- **GiaoVui Logistics**: dữ liệu API thiếu ảnh và lý do đổi trả, không có webhook (E05).
- **Cộng tác viên ca tối**: nhóm người dùng có quyền khác ([L28]–[L30], E13).
- **Ban giám đốc**: chủ của ràng buộc ngân sách ([Q20], E12).

## 8 thẻ cho trang kéo thả (bài 20271)

| Thẻ | Ô đáp án | Cách làm việc gợi ý |
|---|---|---|
| Anh Quang | Quản lý chặt | Gặp định kỳ, xác nhận bằng email sau mỗi buổi |
| Chị Mai | Quản lý chặt | Chốt phạm vi, mâu thuẫn hằng tuần |
| Chị Hằng | Quản lý chặt | Mời duyệt prototype phần kho |
| Linh | Quản lý chặt | Mời duyệt prototype phần khách và nhân viên |
| Chị Vân | Giữ hài lòng | Gửi luật điểm và hoàn tiền để duyệt, không mời mọi buổi |
| Khách hàng | Thông tin đầy đủ | Thử prototype với 3–5 khách, thông báo chính sách mới |
| GiaoVui Logistics | Theo dõi | Hỏi khi cần làm rõ API |
| Marketing | Theo dõi | Hỏi định nghĩa chỉ số, báo khi ra mắt |
