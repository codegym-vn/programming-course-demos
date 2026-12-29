# Đáp án: backlog đã xếp ưu tiên và lát phát hành 1

CodeGym (giả định) – tài liệu học tập. Tên người, số liệu là giả định.

Dùng ở bài 20295 (MoSCoW, RICE) và 20298 (thương lượng phạm vi với anh Tuấn). Đây là **một** phương án tham khảo, dựa trên giả định chị Mai chốt "đổi trả trước" (E09; MT08 vẫn chờ anh Quang đồng ý).

RICE = Phạm vi (Reach) × Tác động (Impact) × Độ tin (Confidence) ÷ Công sức (Effort).
- Phạm vi: số lượt khách hoặc nhân viên dùng mỗi quý (ước tính từ 40 cuộc gọi/tuần [L04] ≈ 520 yêu cầu/quý; khách mua mỗi quý của mẫu dữ liệu chỉ để so sánh tương đối).
- Tác động: 3 = rất lớn, 2 = lớn, 1 = vừa, 0,5 = nhỏ.
- Độ tin: 100% có số liệu và luật đã chốt; 80% có nguồn, luật còn chờ chốt; 50% chỉ là ý kiến.
- Công sức: tuần-người, **anh Tuấn ước lượng (giả định, cần hỏi lại dev)**, không để AI tự đoán.

| Story | MoSCoW | Phạm vi | Tác động | Độ tin | Công sức | RICE | Lát 1? |
|---|---|---|---|---|---|---|---|
| US-01 Gửi yêu cầu đổi trả | Phải có | 520 | 3 | 80% | 2 | 624 | Có |
| US-02 Xem trạng thái | Phải có | 520 | 3 | 100% | 1 | 1.560 | Có |
| US-05 Kho ghi kết quả kiểm | Phải có | 520 | 2 | 80% | 1 | 832 | Có |
| US-07 Xem lý do từ chối | Phải có | 80 | 1 | 100% | 0,5 | 160 | Có |
| US-06 Danh sách chờ hoàn tiền cho kế toán (hoàn tay, có nhật ký) | Phải có | 400 | 2 | 100% | 1 | 800 | Có |
| US-08 Quyền cộng tác viên | Phải có | 6 nhân viên | 3 | 100% | 0,5 | – | Có (bắt buộc dữ liệu cá nhân, không xếp theo RICE) |
| US-03 Tin Zalo khi đổi trạng thái | Nên có | 520 | 2 | 80% | 2 | 416 | Không, lát 2 |
| US-04 Tra gói hàng trả ra yêu cầu | Nên có | 520 | 1 | 80% | 1 | 416 | Không, lát 2 |
| US-12 Màn hình khách cho nhân viên | Nên có | 520 | 1 | 100% | 1,5 | 347 | Không, lát 2 |
| US-09 Cộng điểm | Nên có (Phải có nếu anh Quang thắng MT08) | 1.000 | 2 | 50% | 2 | 500 | Không, lát 2 |
| US-11 Xem điểm và hạng | Nên có | 1.000 | 1 | 80% | 1 | 800 | Không, lát 2 |
| US-10 Đổi điểm lấy phiếu | Có thì tốt | 300 | 1 | 50% | 1,5 | 100 | Không |
| Hoàn tiền tự động qua cổng thanh toán | Lần này không làm | 400 | 1 | 80% | 4 (anh Tuấn: 2 sprint) | 80 | Không: lát 1 hoàn tay có nhật ký |
| Đổi sang món khác cùng giá (YC35) | Lần này không làm | – | – | – | – | – | Không |
| Giao diện Tết (E07), vòng quay (E11) | Ngoài phạm vi | – | – | – | – | – | Không |

## Lát phát hành 1 (nhỏ nhất vẫn có giá trị)

Khách gửi yêu cầu và xem trạng thái (US-01, US-02), kho ghi kết quả kiểm (US-05), khách đọc lý do từ chối (US-07), kế toán hoàn tiền tay từ danh sách có mã yêu cầu và người duyệt (US-06), phân quyền cộng tác viên (US-08). Giá trị: cắt phần lớn cuộc gọi hỏi trạng thái (khoảng một nửa trong 40 cuộc/tuần [L04]) và chặn hoàn tiền trùng (E12).

## Lý do cần kiểm trước khi chốt

- Công sức là giả định: hỏi anh Tuấn từng dòng.
- Tác động của tích điểm phụ thuộc định nghĩa chỉ số (MT07) và luật (MT02, MT03).
- Nếu anh Quang giữ "điểm chạy trước Tết", chị Mai quyết lại MT08; khi đó US-09, US-11 lên "Phải có" và lát 1 cần cắt bớt.
