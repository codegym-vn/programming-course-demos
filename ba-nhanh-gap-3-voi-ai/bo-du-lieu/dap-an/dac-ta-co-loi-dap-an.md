# Đáp án: 6 lỗi cài sẵn trong `dac-ta-co-loi.md`

CodeGym (giả định) – tài liệu học tập. Tên người, số liệu là giả định.

Dùng cho hội thoại 20288 (rà đặc tả cùng chị Thảo). Mỗi lỗi: ở đâu, vì sao sai, nguồn, cách sửa, câu chị Thảo sẽ hỏi. Gắn với bảng kiểm 6 điểm (bài 20287).

| Mã | Ở đâu | Lỗi | Điểm bảng kiểm | Nguồn đúng | Sửa thành | Chị Thảo hỏi |
|---|---|---|---|---|---|---|
| LOI1 | Mục 3.1 | Hạn đổi trả "30 ngày" ghi như đã chốt. Các bên nói khác nhau, chưa ai quyết: AI chọn phe Linh | Có nguồn; Ghi rõ giả định | [H08] 7 ngày; [L12], E02 30 ngày; [Q24] không nhớ (MT01) | "Hạn đổi trả: giả định cần xác nhận (7 ngày [H08] hay 30 ngày [L12]); chị Mai chốt trước 05/01/2027." Thêm vào mục 9 | "Tester viết ca biên ngày thứ 8 hay ngày thứ 31?" |
| LOI2 | Mục 6.1 | "Xử lý nhanh chóng, khách hài lòng": không đo được | Đo được | [H26] kho kiểm trong 2 ngày làm việc; E03 hoàn tiền 7 ngày làm việc (chờ MT06) | "Given kho nhận gói hàng trả ngày D; Then kho xác nhận kết quả kiểm chậm nhất ngày làm việc D+2" | "Nhanh là bao nhiêu phút, bao nhiêu ngày?" |
| LOI3 | Mục 4.1 và 6.2 | 4.1 tính điểm trên giá niêm yết; 6.2 tính trên số tiền thực trả (45 điểm). Theo 4.1 thì đơn 500.000 đồng là 50 điểm | Không mâu thuẫn nội bộ | [Q16] trước giảm; E03, [L24] sau giảm (MT02) | Một luật duy nhất, đánh dấu "giả định cần xác nhận" đến khi chốt; ví dụ 6.2 tính lại theo luật đã chọn | "Đơn này tôi kiểm ra 45 hay 50 điểm?" |
| LOI4 | Mục 5 | Chỉ có luồng thành công; không có nhánh từ chối (quá hạn, hàng không đạt khi kho kiểm), không có trạng thái "Bị từ chối" | Đủ ca ngoại lệ | [L34] ghi lý do từ chối cho khách đọc; [H18], [H20] hàng không đạt; quy trình [B3], V8 | Thêm bước: kho kiểm không đạt thì trạng thái "Bị từ chối", lưu lý do chọn sẵn, gửi tin cho khách; thêm tiêu chí chấp nhận cho ca từ chối | "Khách gửi ngày thứ 10 thì màn hình hiện gì?" |
| LOI5 | Mục 2, 3.4, 10 dùng "hoàn tiền"; mục 5 bước 6 và 6.4 dùng "trả tiền", trạng thái "Đã trả tiền" | Một khái niệm hai tên | Nhất quán thuật ngữ | Từ điển mục 10 chỉ định nghĩa "Hoàn tiền" | Dùng "hoàn tiền" ở mọi chỗ, trạng thái "Đã hoàn tiền"; mục 10 thêm cột "không dùng: trả tiền" | "Trả tiền và hoàn tiền là một hay hai trạng thái?" |
| LOI6 | Mục 8 (và cả bản) | Không có quy định ai được xem, được làm gì: cộng tác viên ca tối thấy đủ số điện thoại, địa chỉ, được duyệt hoàn tiền? | Đủ ca ngoại lệ; Có nguồn | [L28]–[L30], E13 | Thêm NF: "Cộng tác viên chỉ thấy số điện thoại dạng 0912 *** 000, không thấy địa chỉ; không có nút duyệt hoàn tiền. Nhân viên chính thức và trưởng nhóm duyệt được." | "Tôi đăng nhập bằng tài khoản cộng tác viên thì phải thấy gì?" |

## Không phải lỗi cài sẵn (đừng tính, nhưng ghi nhận được thì tốt)

- Mục 9 đã ghi đúng các mâu thuẫn MT03, MT04, MT05, MT06 (AI không chọn phe ở các chỗ này).
- Bản nháp giả định khách đã đăng nhập (mục 5 bước 1): đây là câu hỏi còn mở CN04, nên thêm vào mục 9.
- Chưa nói phí lấy hàng trả ai chịu (CN02), hết size thì sao (CN03).

## Tiêu chí đạt của hội thoại 20288

- Tìm được ít nhất 5/6 lỗi, chỉ đúng mục.
- Mỗi chỗ sửa dẫn nguồn ([Hxx], [Lxx], [Qxx], Exx).
- Câu chữ sửa đo được (có số, có trạng thái cụ thể).
- Chỗ chưa chốt ghi "giả định cần xác nhận", có người quyết.
- Thái độ hợp tác, không đổ lỗi cho AI hay cho QA.
