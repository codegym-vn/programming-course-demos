# Quy trình đổi trả hiện tại của CodeGym Shop

CodeGym (giả định) – tài liệu học tập. Tên người, số liệu là giả định.

Ngọc viết lại bằng lời sau khi ngồi cùng nhóm chăm sóc khách hàng và kho ngày 17/12/2026. Đây là cách mọi người **đang làm thật**, chưa có văn bản quy định chính thức. Mã bước [B1]…[B10] để trích nguồn khi vẽ sơ đồ.

## Người tham gia

- **Khách hàng**: mua trên web, ứng dụng hoặc đặt qua điện thoại.
- **Nhóm chăm sóc khách hàng** (Linh và 6 nhân viên, trong đó 2 cộng tác viên ca tối): nghe tổng đài, trả lời Zalo, ghi sổ.
- **Kho** (chị Hằng và 4 nhân viên): nhận hàng trả, kiểm hàng.
- **Kế toán** (chị Vân): chuyển khoản hoàn tiền.
- **Bưu tá** của đơn vị vận chuyển: mang hàng trả về kho (khách tự gửi qua bưu cục).

## Các bước

[B1] Khách gọi tổng đài hoặc nhắn Zalo của shop, nói muốn đổi hoặc trả hàng. Nhân viên chăm sóc khách hàng hỏi mã đơn, món hàng, lý do. Nhiều khách không nhớ mã đơn, nhân viên phải tìm theo tên hoặc số điện thoại trên phần mềm bán hàng.

[B2] Nhân viên ghi một dòng vào sổ Excel "DoiTra_2026.xlsx" trên ổ chung: ngày, tên khách, số điện thoại, mã đơn, món, lý do (gõ tự do), trạng thái, người xử lý, ghi chú. File không khoá khi nhiều người cùng mở, đôi khi bị lưu đè.

[B3] Nhân viên tự quyết khách có được đổi trả không, dựa vào kinh nghiệm. Hạn đổi trả mỗi người nói một kiểu (có người nói 7 ngày, có người nói 30 ngày). Không có bước từ chối chính thức: nếu không đồng ý, nhân viên gọi điện giải thích, không ghi lý do vào sổ.

[B4] Nhân viên hướng dẫn khách đóng gói và tự gửi hàng về kho qua bưu cục, ghi mã đơn ngoài gói. Ai trả phí gửi thì tuỳ ca: lúc khách tự trả, lúc shop hoàn lại phí cho khách, không có quy định.

[B5] Hàng về kho sau 2–6 ngày. Nhân viên kho mở gói, kiểm hàng (còn mác, chưa dùng, đúng món). Nếu gói không ghi mã đơn, kho gọi lên chăm sóc khách hàng hỏi, có khi để đến hôm sau.

[B6] Kho chụp ảnh hàng, gửi vào nhóm Zalo "Đổi trả" kèm một dòng mô tả, và ghi vào tờ giấy nhận hàng. Tin nhắn trong nhóm hay bị trôi.

[B7] Nhân viên chăm sóc khách hàng đọc nhóm Zalo, cập nhật trạng thái trong sổ Excel. Nếu là đổi hàng: báo kho xuất món mới, kho tạo đơn giao mới. Nếu kho hết size, nhân viên gọi khách hỏi, chưa có cách xử lý chung.

[B8] Nếu là trả tiền: cuối ngày nhân viên lọc các dòng "chờ hoàn tiền" trong sổ, gửi file cho chị Vân qua email.

[B9] Chị Vân chuyển khoản hoàn tiền hai lần mỗi tuần (thứ Ba và thứ Sáu), dò theo tên khách để đối chiếu với hoá đơn, rồi ghi "đã hoàn" vào file của kế toán (file riêng, không phải sổ của chăm sóc khách hàng).

[B10] Nhân viên chăm sóc khách hàng gọi điện báo khách đã hoàn tiền hoặc đã gửi hàng đổi. Nếu bận, bước này hay bị bỏ qua, khách tự gọi lại hỏi.

## Chỗ hay sai và tốn thời gian (Ngọc ghi nhận)

| Mã | Chỗ | Hậu quả |
|---|---|---|
| V1 | [B2] sổ Excel nhiều người cùng sửa | Mất dòng; tháng 11 có 2 đơn bị hoàn tiền hai lần |
| V2 | [B2] lý do gõ tự do | Không thống kê được lý do đổi trả |
| V3 | [B3] mỗi người một hạn đổi trả | Khách nghe 30 ngày, kho áp 7 ngày, khách phàn nàn |
| V4 | [B5] gói hàng không có mã đơn | Kho mất 30 phút thay vì 10 phút mỗi gói |
| V5 | [B6]–[B7] báo qua nhóm Zalo | Tin bị trôi, có ca chậm hơn 2 tuần |
| V6 | [B8]–[B9] hai file riêng, hoàn tiền 2 lần/tuần | Khách chờ lâu, kế toán dò tên dễ nhầm |
| V7 | [B10] báo khách bằng điện thoại | Khách không biết trạng thái, gọi lại nhiều lần (khoảng một nửa số cuộc gọi) |
| V8 | Không có bước từ chối có ghi lý do | Khách cãi, không có căn cứ |

## Con số nhóm tự báo (chưa kiểm bằng dữ liệu)

- Khoảng 40 cuộc gọi đổi trả mỗi tuần, khoảng 12 phút mỗi cuộc (Linh, [L04]).
- Kho kiểm một gói 10 phút nếu có mã đơn, 30 phút nếu không (chị Hằng, [H26]).
- Thời gian từ lúc khách gọi đến lúc được hoàn tiền: thường 7–10 ngày, có ca hơn 2 tuần (Linh, [L20]).
- Điểm thưởng: hiện chưa có chương trình nào.

## Ghi chú

- Phần mềm bán hàng hiện có lưu đơn và khách, không có chức năng đổi trả.
- Sổ Excel có thông tin cá nhân của khách. Không dán sổ thật vào AI cá nhân; dùng bảng `yeu-cau-doi-tra.csv` trong bộ dữ liệu (đã giả định, không có tên, số điện thoại).
