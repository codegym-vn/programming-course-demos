# Đáp án: danh sách yêu cầu có nguồn

CodeGym (giả định) – tài liệu học tập. Tên người, số liệu là giả định.

Gộp từ 3 bản ghi phỏng vấn ([Qxx] anh Quang, [Hxx] chị Hằng, [Lxx] Linh), 15 email (E01–E15) và quy trình hiện tại ([Bx]). Đây là **một** đáp án tham khảo: bảng của bạn có thể tách, gộp khác, miễn là mỗi dòng có nguồn và không có ý bịa.

Loại: MT = mục tiêu; CN = chức năng; LU = luật nghiệp vụ; PCN = phi chức năng; RB = ràng buộc; KPM = việc không phải phần mềm (quy trình, chính sách, cơ sở vật chất). Mức chắc chắn: Cao = một nguồn rõ hoặc nhiều nguồn khớp; Chờ chốt = các bên nói khác nhau (xem `mau-thuan-va-cau-hoi-mo.md`); Thấp = chỉ là ý kiến, chưa có số hoặc định nghĩa.

## Mục tiêu và ràng buộc

| Mã | Yêu cầu | Loại | Nguồn | Mức chắc chắn | Ghi chú |
|---|---|---|---|---|---|
| YC01 | Tăng tỉ lệ khách quay lại: từ khoảng 30% (báo cáo marketing, chưa rõ cách tính) lên 45% sau 6 tháng chạy chương trình | MT | [Q08], [Q10]; E01 | Chờ chốt | E01 ghi 40% trong quý 1/2027 (MT07). Dữ liệu mẫu: 50,8% khách mua từ 2 lần trong 6 tháng, cần thống nhất định nghĩa |
| YC02 | Giảm cuộc gọi về đổi trả (hiện khoảng 40 cuộc/tuần, 12 phút/cuộc, một nửa là hỏi trạng thái) | MT | [Q12], [L04]; E08 (43 cuộc tuần này) | Cao | Chưa có con số mục tiêu: hỏi Linh, chị Mai |
| YC03 | Tổng chi phí điểm thưởng và quà không quá 2% doanh thu; ngân sách 2027 là 150 triệu đồng | RB | [Q20]; E12 | Cao | Hai con số cùng phải thoả |
| YC39 | Duyệt prototype 08/01/2027; sprint đầu bắt đầu 12/01/2027, sprint 2 tuần; gửi danh sách yêu cầu trước 05/01 | RB | E09 | Cao | |
| YC40 | Thứ tự ưu tiên lát phát hành 1: tích điểm trước Tết hay đổi trả trước | RB | [Q14], [Q36]; E09 | Chờ chốt | MT08, chị Mai chốt |

## Khách thân thiết (điểm và hạng)

| Mã | Yêu cầu | Loại | Nguồn | Mức chắc chắn | Ghi chú |
|---|---|---|---|---|---|
| YC04 | Khách được cộng điểm khi mua: 10.000 đồng = 1 điểm | LU | [Q16]; E01 | Chờ chốt (cơ sở tính) | Trên giá niêm yết [Q16] hay số tiền thực trả E03, [L24]: MT02 |
| YC05 | Đủ 100 điểm đổi được phiếu mua hàng 10.000 đồng | LU | [Q16] | Cao | Chưa ai nói điểm hết hạn (CN01) |
| YC06 | Ba hạng: Đồng (mọi khách đăng ký), Bạc (chi tiêu 6 tháng từ 3 triệu), Vàng (từ 10 triệu) | LU | [Q18] | Cao | "6 tháng" cuốn chiếu hay theo kỳ, hạ hạng khi nào: CN06 |
| YC07 | Hạng Vàng được nhân 1,5 lần điểm | LU | [Q18] | Cao | |
| YC08 | Khách mở web hoặc ứng dụng hiện có là thấy ngay số điểm, hạng, khoảng cách lên hạng; không làm ứng dụng riêng | CN | [Q04], [Q30], [Q31]; E13 | Cao | "Giao diện đẹp, màu riêng từng hạng" (E01, [Q04]) là giải pháp giao diện, để nhóm thiết kế đề xuất |
| YC09 | Xử lý điểm khi khách trả hàng (thu hồi hay không, thu hồi cả đơn hay món) | LU | [Q22], [Q34]; [H30]; [L26]; E03 | Chờ chốt | MT03 |
| YC10 | Báo cáo cuối tháng tổng điểm khách đang giữ, quy ra tiền | CN | E03 | Cao | Người dùng: kế toán |
| YC11 | Ngăn khách mua rồi trả để lấy điểm | LU | [Q32] | Thấp | Nhu cầu rõ, chưa có luật; phụ thuộc YC09 |

## Đổi trả

| Mã | Yêu cầu | Loại | Nguồn | Mức chắc chắn | Ghi chú |
|---|---|---|---|---|---|
| YC12 | Khách tự gửi yêu cầu đổi trả trên web và ứng dụng: chọn đơn, chọn món, chọn lý do từ danh sách có sẵn, đính kèm ảnh | CN | [Q02], [L06], [L32]; E02, E08 | Cao | |
| YC13 | Mỗi yêu cầu có ít nhất 2 ảnh: toàn bộ món hàng và chỗ lỗi hoặc mác | LU | [H24]; E06 | Cao | API đối tác không nhận ảnh (E05): ảnh lưu ở CodeGym Shop |
| YC14 | Khách tự xem yêu cầu của mình đang ở trạng thái nào | CN | [L06]; E02, E08, E13 | Cao | |
| YC15 | Gửi tin Zalo hoặc SMS cho khách mỗi lần yêu cầu đổi trạng thái | CN | [L06]; E02 | Cao | |
| YC16 | Hạn gửi yêu cầu đổi trả | LU | [H08]; [L12], [L14]; [Q24]; E02, E04 | Chờ chốt | MT01: 7 ngày từ khi nhận hàng / 30 ngày / "như sàn lớn" |
| YC17 | Không nhận: đồng phục đã giặt hoặc thêu in tên riêng; thiết bị bóc tem trừ khi lỗi; sách bị viết vẽ | LU | [H20] | Cao | Chưa ai nói về khoá học online (CN05) |
| YC18 | Đổi trả hàng khuyến mãi | LU | [Q26]; [H20], [H22]; [L18]; E06, E14 | Chờ chốt | MT05. Chị Hằng đổi ý ở E14 |
| YC19 | Ai duyệt yêu cầu đổi trả, duyệt trước hay sau khi kho kiểm | LU | [L16]; [H18], [H36]; [Q28]; E06, E10 | Chờ chốt | MT04 |
| YC20 | Khi từ chối, hệ thống ghi lý do từ chối để khách đọc | CN | [L34]; [B3] | Cao | |
| YC21 | Kho nhận gói hàng trả biết ngay thuộc đơn và yêu cầu nào | CN | [H06], [H24], [H25]; [B5] | Cao | Mã QR là giải pháp chị Hằng đề xuất, ghi ở cột ghi chú, không phải yêu cầu |
| YC22 | Kho kiểm xong hàng trả trong 2 ngày làm việc kể từ khi nhận | PCN | [H26] | Cao | |
| YC23 | Mỗi sáng kho biết trước số gói hàng trả sẽ về trong ngày | CN | [H36]; E06 | Cao | Phụ thuộc trạng thái phiếu của đối tác (E05, không có webhook) |
| YC24 | Phương thức và thời hạn hoàn tiền | LU | [L20]; E03; E10; E15 | Chờ chốt | MT06: 3 ngày / 7 ngày làm việc theo phương thức gốc / hoàn bằng điểm +10% / VIP 24 giờ |
| YC25 | Mỗi lần hoàn tiền gắn mã yêu cầu đổi trả, có người duyệt, lưu ai duyệt và lúc nào | CN | E12; [H06] | Cao | Tránh hoàn tiền hai lần (tháng 11 có 2 đơn) |
| YC26 | Nhân viên chăm sóc khách hàng xem trên một màn hình: lịch sử đơn, điểm, hạng, các yêu cầu đổi trả trước | CN | [L28]; E02 | Cao | |
| YC27 | Cộng tác viên chỉ thấy số điện thoại dạng che (ví dụ 0912 *** 000), không thấy địa chỉ đầy đủ | PCN | [L28], [L29]; E13 | Cao | Phân quyền, dữ liệu cá nhân |
| YC28 | Cộng tác viên không được duyệt hoàn tiền; chỉ nhân viên chính thức hoặc trưởng nhóm duyệt | PCN | [L30]; E13 | Cao | |
| YC29 | Có mẫu câu trả lời cho nhân viên | CN | [L32] | Cao | Ưu tiên thấp |
| YC30 | Tạo phiếu lấy hàng trả với GiaoVui qua API và tra trạng thái phiếu | RB | E05; `api-doi-tac-van-chuyen.yaml` | Cao | Phí 22.000/35.000 đồng; ai chịu phí: CN02 |
| YC31 | Đổi size: khi kho xác nhận hàng trả đạt, xuất món cùng mẫu khác cỡ | CN | [H04]; [L18]; [B7] | Cao | Hết size thì sao: CN03 |
| YC32 | Xử lý riêng ca "giao thiếu" (không có hàng trả) | CN | [L08], [L09] | Thấp | Danh sách lý do chưa có "giao thiếu": CN07 |

## Không phải phần mềm (đưa vào bảng khoảng trống)

| Mã | Yêu cầu | Loại | Nguồn | Mức chắc chắn | Ghi chú |
|---|---|---|---|---|---|
| YC33 | Kệ riêng cho hàng trả, nhãn "chờ kiểm", "bán lại được", "hỏng" | KPM | [H28] | Cao | Cơ sở vật chất |
| YC34 | Một chính sách đổi trả thống nhất, công bố cho khách | KPM | [H10], [L14]; [B3] | Cao | Chính sách, phụ thuộc MT01 |

## Để sau và ngoài phạm vi

| Mã | Yêu cầu | Loại | Nguồn | Mức chắc chắn | Ghi chú |
|---|---|---|---|---|---|
| YC35 | Khách đổi sang món khác cùng giá | CN | [L32] | Để sau | Linh tự nói "để sau cũng được" |
| YC36 | Bảng size lớn trên trang sản phẩm | CN | [H12] | Để sau | Giải pháp cho sai size; dữ liệu cho thấy sai size chỉ 15,3% yêu cầu (GD02) |
| YC37 | Đổi giao diện trang chủ dịp Tết | CN | E07 | Ngoài phạm vi | |
| YC38 | Vòng quay may mắn | CN | E11 | Ngoài phạm vi | Chị Mai đã nói không thuộc dự án |

## Ý hay bị AI bịa (không có trong nguồn, phải xoá hoặc ghi "giả định cần xác nhận")

- "Hạn đổi trả 30 ngày" ghi như đã chốt (nguồn chỉ có các bên nói khác nhau).
- "Khách được đổi điểm lấy tiền mặt", "điểm hết hạn sau 12 tháng", "miễn phí vận chuyển hàng trả" (không ai nói).
- "Khách hạng Bạc được ưu tiên xử lý" (chỉ hạng Vàng được nhắc ở [Q28], E10).
- "Hoàn tiền trong 24 giờ cho mọi khách" (E15 chỉ nói khách VIP, và còn mâu thuẫn MT06).

Tổng: 40 dòng (YC01–YC40). 8 dòng "Chờ chốt", mỗi dòng gắn một mâu thuẫn: YC16–MT01, YC04–MT02, YC09–MT03, YC19–MT04, YC18–MT05, YC24–MT06, YC01–MT07, YC40–MT08.
