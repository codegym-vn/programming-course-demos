# Bộ khởi đầu: Hồ sơ dự án "Khách thân thiết và đổi trả" (CodeGym Shop)

CodeGym (giả định) – tài liệu học tập. **Tên người, số liệu là giả định.** Mọi email dùng tên miền @vidu.vn, số điện thoại dạng 09xx xxx 000, công ty GiaoVui Logistics cũng là giả định.

Dùng cho khoá "BA nhanh gấp 3 với AI" trên CodeGym Learn. Công ty CodeGym (giả định, kinh doanh đa ngành) có trang bán hàng CodeGym Shop: khoá học online, sách, văn phòng phẩm, thiết bị nhỏ, đồng phục. "Hôm nay" trong khoá là thứ Hai 21/12/2026.

Quy tắc trích nguồn: mỗi lượt phỏng vấn có mã ([Q..] anh Quang, [H..] chị Hằng, [L..] Linh), mỗi email có mã E01–E15, mỗi bước quy trình có mã [B1]–[B10]. Ghi mã này cạnh mỗi yêu cầu. Không có nguồn thì ghi "giả định cần xác nhận".

## Tệp và bài dùng

| Tệp | Nội dung | Dùng ở bài |
|---|---|---|
| phong-van-anh-quang.md | Phỏng vấn anh Quang (giám đốc kinh doanh), 15/12, [Q01]–[Q39] | 20269, 20272, 20273, 20274, 20276 |
| phong-van-chi-hang.md | Phỏng vấn chị Hằng (trưởng kho), 16/12, [H01]–[H39] | 20269, 20274, 20276, 20280 |
| phong-van-linh.md | Phỏng vấn Linh (chăm sóc khách hàng), 17/12, [L01]–[L37]. **Lượt [L08] có tên, số điện thoại, địa chỉ khách: che trước khi đưa AI** | 20267, 20269, 20274, 20276, 20286 |
| email/E01.md … E15.md | 15 email (anh Quang, Linh, chị Vân, khách hàng anh Khôi, GiaoVui, chị Hằng, chị Mai) | 20269, 20275, 20276 |
| email-tong-hop.md | 15 email ghép một tệp để dán vào AI | 20275 |
| quy-trinh-doi-tra-hien-tai.md | Quy trình đổi trả hiện tại bằng lời, [B1]–[B10], chỗ hay sai V1–V8 | 20278, 20279, 20282 |
| khach-hang.csv | 120 khách (mẫu, tên giả định): customer_id, ten_gia_dinh, tinh_thanh, ngay_dang_ky | 20281, 20292 |
| don-hang-6-thang.csv | 462 đơn 01/07–20/12/2026: order_id, customer_id, order_date, total_vnd (giá niêm yết), discount_vnd, category, channel | 20267, 20281, 20292, 20295 |
| yeu-cau-doi-tra.csv | 72 yêu cầu đổi trả: return_id, order_id, request_date, reason, status, refund_vnd | 20280, 20281, 20292 |
| sql-playground-mini.sql | CREATE TABLE + INSERT bản rút gọn (60 khách, 246 đơn, 38 yêu cầu), cùng xu hướng | 20292 |
| dac-ta-co-loi.md | Đặc tả đổi trả do AI viết, có đúng 6 lỗi cài sẵn | 20287, 20288 |
| mau-dac-ta-rut-gon.md | Mẫu trống đặc tả một tính năng + bảng kiểm 6 điểm | 20287, 20300 |
| mau-user-story-va-tieu-chi.md | Mẫu user story, Given–When–Then, chấm INVEST, Sẵn sàng / Hoàn thành | 20284, 20285, 20300 |
| api-doi-tac-van-chuyen.yaml | OpenAPI rút gọn của GiaoVui: tạo phiếu lấy hàng trả, tra trạng thái, huỷ, mã lỗi | 20293 |
| dap-an/danh-sach-yeu-cau.md | 40 yêu cầu có nguồn | 20274, 20275, 20276 |
| dap-an/mau-thuan-va-cau-hoi-mo.md | 8 mâu thuẫn, 2 giả định kiểm bằng dữ liệu, 7 chỗ chưa ai nói, câu hỏi gửi từng người | 20276, 20292 |
| dap-an/cac-ben-lien-quan.md | Các bên liên quan, lưới ảnh hưởng–quan tâm | 20271 |
| dap-an/email-phan-loai.md | Phân loại 15 email, tách 42 ý, gộp còn 39 | 20275 |
| dap-an/ket-qua-truy-van.md | 11 truy vấn SQL và kết quả chạy thật bằng sqlite3 | 20292 |
| dap-an/dac-ta-co-loi-dap-an.md | 6 lỗi của đặc tả và cách sửa | 20288 |
| dap-an/user-story-mau.md | 12 user story và tiêu chí Given–When–Then mẫu | 20284, 20285 |
| dap-an/backlog-uu-tien.md | Backlog MoSCoW + RICE, lát phát hành 1 | 20295, 20298 |

Dự án cuối khoá (20300) dùng toàn bộ hồ sơ.

## Lưu ý

- Bảng CSV là **mẫu 120 khách** (giả định), không phải toàn bộ khách của CodeGym Shop; con số các bên tự báo (ví dụ 40 cuộc gọi mỗi tuần) là của cả shop. Mã đơn trong email và phỏng vấn (dạng CGS-…) là mã hệ thống, không có trong CSV.
- Khách thực trả = `total_vnd - discount_vnd`. Dữ liệu có ngày đặt, **không có ngày nhận hàng**.
- Các bên **cố tình nói mâu thuẫn** ở vài chỗ: đó là bài tập, không phải lỗi của bộ dữ liệu.
- Đáp án là một phương án tham khảo để tự so; bài của bạn có thể khác nếu có nguồn.
- Không dán dữ liệu khách thật của công ty bạn vào AI cá nhân; luyện trên bộ giả định này.
