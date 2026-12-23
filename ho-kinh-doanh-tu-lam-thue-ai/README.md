# Hộ kinh doanh tự làm sổ sách, hoá đơn, kê khai thuế trên điện thoại với AI

Trang mô phỏng tương tác dùng trong khoá học trên CodeGym Learn. Tình huống và số liệu là giả định (dãy phố CodeGym: chị Hạnh, anh Tùng, chị Linh, chị Phương). Con số quy định theo quy định áp dụng năm 2026, kiểm ngày 23/12/2026. Câu trả lời AI trong các trang hội thoại là soạn sẵn để minh hoạ.

| Trang | Dùng ở bài | Nội dung |
|---|---|---|
| [Thẻ nghĩa vụ](module-1-ho-cua-ban-o-nhom-nao/1-1-bo-thue-khoan-roi-gio-lam-gi/the-nghia-vu/) | 1.1 Ba câu hỏi xác định hộ của bạn phải làm gì | Trả lời 3 câu hỏi, ra thẻ nghĩa vụ: sổ, hoá đơn, kỳ khai, thuế, kèm căn cứ (engine `the-nghia-vu`) |
| [Lịch thuế cả năm](module-1-ho-cua-ban-o-nhom-nao/1-1-bo-thue-khoan-roi-gio-lam-gi/lich-thue-ca-nam/) | 1.1 Lịch thuế cả năm của hộ | Chọn nhóm hộ, xem 12 tháng có hạn, bấm hạn xem việc cần làm (engine `lich-thue`) |
| [Hỏi AI theo luật cũ](module-1-ho-cua-ban-o-nhom-nao/1-1-bo-thue-khoan-roi-gio-lam-gi/hoi-ai-luat-cu/) | 1.1 Hỏi AI về thuế mà không bị trả lời theo luật cũ | Chatbot chung trả lời "500 triệu", hỏi lại kèm văn bản ra "1 tỷ, Điều 3 khoản 1" (engine `chat-replay-a`) |
| [Dựng sổ trên Trang tính](module-2-so-sach-5-phut-moi-toi/2-1-chon-so-va-dung-so/dung-so-tren-trang-tinh/) | 2.1 Dựng sổ trên Google Trang tính bằng AI | Từng bước: mẫu sổ, công thức, danh sách chọn, kiểm 3 dòng, ghim (engine `step-reveal-a`) |
| [Ghi sổ bằng một câu nói](module-2-so-sach-5-phut-moi-toi/2-2-ghi-so-moi-ngay/ghi-so-mot-cau-noi/) | 2.2 Ghi sổ bằng một câu nói hoặc một tấm ảnh | Chị Hạnh nói cuối ngày, AI trả dòng sổ, số nghe nhầm đánh [?] (engine `chat-replay-a`) |
| [Sổ và sao kê](module-2-so-sach-5-phut-moi-toi/2-2-ghi-so-moi-ngay/so-va-sao-ke/) | 2.2 Tiền vào từ nhiều nơi | Sổ tháng 11 của chị Linh cạnh sao kê, dòng lệch tô màu, bấm xem giải thích (engine `doi-chieu-a`) |
| [Loại hoá đơn](module-3-hoa-don-dien-tu-khong-so-sai/3-1-hoa-don-cua-ho/loai-hoa-don/) | 3.1 Hộ nào phải dùng hoá đơn điện tử | Chọn doanh thu, cách bán, khách; ra loại hoá đơn và hạn đăng ký (engine `the-nghia-vu`) |
| [Tìm lỗi hoá đơn](module-3-hoa-don-dien-tu-khong-so-sai/3-1-hoa-don-cua-ho/tim-loi-hoa-don/) | 3.1 Xuất hoá đơn đúng ngay lần đầu | Bản nháp có 3 lỗi cài sẵn, bấm tìm, trang chấm (engine `tim-loi-hoa-don`) |
| [Tổng hợp hoá đơn tháng](module-3-hoa-don-dien-tu-khong-so-sai/3-1-hoa-don-cua-ho/tong-hop-hoa-don-thang/) | 3.1 AI tổng hợp hoá đơn tháng và đối chiếu với sổ | AI đọc 120 dòng hoá đơn, ra tổng và 3 ngày lệch (engine `chat-replay-a`) |
| [Máy tính thử thuế](module-4-tinh-thue-khai-nop/4-1-tinh-thue-truoc-khi-khai/may-tinh-thue/) | 4.1 Tính thử thuế của hộ bằng bảng tính | Chọn hộ mẫu hoặc nhập số của mình, ra GTGT, TNCN và dòng giải thích (engine `may-tinh-thue`, chế độ calc) |
| [Tỷ lệ hay thu nhập](module-4-tinh-thue-khai-nop/4-1-tinh-thue-truoc-khi-khai/ty-le-hay-thu-nhap/) | 4.1 Hộ 1 tỷ đến 3 tỷ: tính TNCN theo tỷ lệ hay theo thu nhập | Kéo lãi trên doanh thu, xem thuế hai cách và điểm hoà (engine `may-tinh-thue`, chế độ compare) |
| [Thông báo doanh thu năm](module-4-tinh-thue-khai-nop/4-2-khai-va-nop-tren-etax-mobile/thong-bao-doanh-thu-nam/) | 4.2 Thông báo doanh thu năm cho hộ từ 1 tỷ trở xuống | 9 màn hình eTax Mobile vẽ trung tính, mỗi ô chỉ dòng sổ của anh Tùng (engine `etax-sim`) |
| [Tờ khai quý](module-4-tinh-thue-khai-nop/4-2-khai-va-nop-tren-etax-mobile/to-khai-quy/) | 4.2 Tờ khai quý cho hộ trên 1 tỷ, có Trợ lý ảo kiểm lại | Tờ khai quý 4 chị Hạnh với Trợ lý ảo, 8 điểm kiểm đánh dấu dần (engine `etax-sim`) |
| [Lịch nhắc hạn](module-5-ca-nam-khong-quen-viec/5-1-van-hanh-va-an-toan/lich-nhac-han/) | 5.1 Lịch nhắc hạn tự động trên điện thoại | AI tạo sự kiện từ lịch thuế, một ngày sai được bắt và sửa (engine `chat-replay-b`) |
| [Trợ lý Sổ thuế](module-5-ca-nam-khong-quen-viec/5-1-van-hanh-va-an-toan/tro-ly-so-thue/) | 5.1 Trợ lý "Sổ thuế nhà mình" | Chọn nhóm hộ, ngành, mẫu sổ; xem chỉ dẫn ghép lại và câu trả lời mẫu (engine `tro-ly-builder`) |
| [Thật hay giả](module-5-ca-nam-khong-quen-viec/5-1-van-hanh-va-an-toan/that-hay-gia/) | 5.1 An toàn: tài khoản thuế, mã OTP và cuộc gọi giả danh | 6 tin nhắn, cuộc gọi; chọn thật hoặc giả, trang chỉ dấu hiệu (engine `that-gia`) |

Dựng lại trang: `python3 _engine/build-a.py <engine> _engine/<engine>/data/<tệp>.json <thư mục đích>`.

Trang Module 4–5 (engine `*-b`, `may-tinh-thue`, `etax-sim`, `tro-ly-builder`, `that-gia`): `python3 _engine/build-b.py <engine> _engine/<engine>/data/<tệp>.json <thư mục đích>`. Tình huống và số liệu là giả định.
