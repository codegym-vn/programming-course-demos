# Đối chiếu ngân hàng và hoá đơn điện tử tự động với Excel và ChatGPT: trang mô phỏng

Trang minh hoạ tương tác cho khoá trên CodeGym Learn (course 185). Mỗi trang là một tệp `index.html` tự chứa, nhúng vào bài đọc bằng iframe.

Tình huống và số liệu là giả định: Phòng kế toán CodeGym (công ty giả định), khách, người bán, mã số thuế, số tài khoản, Ngân hàng A, B, C đều không có thật. Giao diện cổng hoá đơn, ngân hàng, Excel, ChatGPT trong trang là vẽ lại (giao diện mô phỏng). Câu trả lời của AI trong các trang hội thoại là soạn sẵn để minh hoạ.

Dựng lại trang Module 1–3: `python3 _engine/gen-a.py` (đọc bộ khởi đầu của khoá, tính lại số liệu, ghi `_engine/<engine>/data/*.json` rồi dựng `index.html`).

| Trang | Dùng ở bài | Nội dung |
|---|---|---|
| [ba-vong-doi-chieu](module-1-ba-vong-doi-chieu/1-1-doi-chieu-kieu-moi/ba-vong-doi-chieu/) | 1.1 Ba vòng đối chiếu hằng tháng | Sơ đồ sao kê – sổ – bảng kê hoá đơn; bấm từng vòng xem chìa khoá nối, kết quả tháng 11, ví dụ lệch |
| [khop-trong-khung-chat](module-1-ba-vong-doi-chieu/1-1-doi-chieu-kieu-moi/khop-trong-khung-chat/) | 1.1 Vì sao không để AI khớp 900 dòng trong khung chat | Hội thoại: AI khớp 269 dòng TK-B trong khung chat ra ba lỗi; so với tệp Excel 236/15/18 |
| [che-du-lieu](module-1-ba-vong-doi-chieu/1-1-doi-chieu-kieu-moi/che-du-lieu/) | 1.1 Che dữ liệu trước khi đưa lên AI | Từng bước: sao kê gốc, chỗ lộ thông tin, bảng khoá, lỗi che thiếu (417 dòng), bản đã che |
| [tai-bang-ke-hoa-don](module-2-dua-du-lieu-ve-mot-khuon/2-1-lay-du-lieu-dung-cach/tai-bang-ke-hoa-don/) | 2.1 Tải bảng kê hoá đơn từ cổng hoá đơn điện tử | Màn hình tra cứu vẽ lại: điều kiện tìm, ba loại kết quả kiểm tra (390 + 8 + 54 = 452), xuất Excel, trạng thái |
| [power-query-tung-buoc](module-2-dua-du-lieu-ve-mot-khuon/2-1-lay-du-lieu-dung-cach/power-query-tung-buoc/) | 2.1 Power Query do AI viết | Các bước truy vấn SaoKeChung: nguồn thư mục, hàm theo ngân hàng, gộp, số tiền có dấu, kiểu, kiểm số dòng và tổng |
| [tach-so-hoa-don](module-2-dua-du-lieu-ve-mot-khuon/2-1-lay-du-lieu-dung-cach/tach-so-hoa-don/) | 2.1 Làm sạch nội dung chuyển khoản | 12 nội dung chuyển khoản: tách được (xanh), gắn cờ (vàng), có số nhưng sai (đỏ); bật tắt phân biệt hoa thường |
| [quy-tac-ba-tang](module-3-doi-chieu-ngan-hang-tu-dong/3-1-khop-so-voi-sao-ke/quy-tac-ba-tang/) | 3.1 Quy tắc khớp ba tầng | Thanh trượt số ngày lệch 0–7, tuỳ chọn số hoá đơn ở tầng 1 và tầng khớp gần; 900 dòng chia lại ba tầng |
| [dung-tep-doi-chieu](module-3-doi-chieu-ngan-hang-tu-dong/3-1-khop-so-voi-sao-ke/dung-tep-doi-chieu/) | 3.1 Dựng tệp đối chiếu ngân hàng với ChatGPT | Từ hai bảng đầu vào đến cột Tầng ba màu, trang tóm tắt 812/61/27 và ba phép kiểm |
| [ai-goi-y-ngoai-le](module-3-doi-chieu-ngan-hang-tu-dong/3-1-khop-so-voi-sao-ke/ai-goi-y-ngoai-le/) | 3.1 AI đọc nội dung chuyển khoản để gợi ý, người duyệt | Hội thoại: 6 ngoại lệ đã che, AI gợi ý có căn cứ, một gợi ý sai bị người bác |
| [bang-ke-voi-so-mua-hang](module-4-doi-chieu-hoa-don-dien-tu/4-1-hoa-don-mua-vao/bang-ke-voi-so-mua-hang/) | 4.1 Bảng kê mua vào với sổ mua hàng | Bảng kê cổng và sổ mua hàng cạnh nhau, bốn nhóm tô màu (434/6/12/7), lọc từng nhóm, bấm dòng xem lý do |
| [hoa-don-va-dong-chi](module-4-doi-chieu-hoa-don-dien-tu/4-1-hoa-don-mua-vao/hoa-don-va-dong-chi/) | 4.1 Hoá đơn từ 5 triệu đồng phải có chứng từ thanh toán qua ngân hàng | Hoá đơn mua vào nối dòng chi ngân hàng: xanh có dòng chi đã khớp, đỏ tiền mặt / nhân viên trả hộ / bị thay thế, vàng trả chậm còn hạn |
| [cong-no-khach-hang](module-4-doi-chieu-hoa-don-dien-tu/4-2-hoa-don-ban-ra-va-sai-sot/cong-no-khach-hang/) | 4.2 Hoá đơn bán ra, doanh thu và tiền khách trả | Chọn khách (KH019, KH023, KH031, KH033, KH014, cả công ty): hoá đơn còn nợ, tiền về chưa gắn, thanh tuổi nợ 5 nhóm |
| [thu-hoi-nguoi-ban](module-4-doi-chieu-hoa-don-dien-tu/4-2-hoa-don-ban-ra-va-sai-sot/thu-hoi-nguoi-ban/) | 4.2 AI soạn thư hỏi người bán | Hội thoại: 4 hoá đơn lệch, AI điền nhầm cột ở thư NB013, chuyển sang mẫu thư có chỗ trống, chỉ 2 thư được gửi |
| [mot-nut-doi-chieu](module-5-moi-thang-mot-nut-bam/5-1-van-hanh-hang-thang/mot-nut-doi-chieu/) | 5.1 Một nút bấm: macro do AI viết | Từng bước macro chạy (làm mới, đếm, tô màu, kiểm, nhật ký, lưu bản tháng) và trường hợp tệp có vấn đề |
| [bo-kiem-20-dong](module-5-moi-thang-mot-nut-bam/5-1-van-hanh-hang-thang/bo-kiem-20-dong/) | 5.1 Bộ kiểm công cụ 20 dòng | Ngân hàng đổi tên cột và định dạng ngày: lỗi truy vấn, bộ kiểm đỏ 20/20, sửa xong xanh 20/20 |
| [email-doi-tai-khoan](module-5-moi-thang-mot-nut-bam/5-1-van-hanh-hang-thang/email-doi-tai-khoan/) | 5.1 An toàn: email đổi số tài khoản người bán | Thật hay giả: 4 email báo đổi tài khoản và đề nghị chi DNC-04, xem dấu hiệu từng cái |

Dựng lại trang Module 4–5: `python3 _engine/build-b.py <engine> _engine/<engine>/data/<tep>.json <thư mục trang>` (engine: noi-bang, cong-no, bo-kiem, step-reveal-b, chat-replay-b, that-gia-b; dữ liệu bộ kiểm sinh bằng `_engine/bo-kiem/gen-data.py`).
