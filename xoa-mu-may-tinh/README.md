# Xoá mù máy tính trong 14 ngày

Trang mô phỏng và tài nguyên của khoá "Xoá mù máy tính trong 14 ngày: dùng thành thạo Windows từ con số 0, có AI chỉ từng bước" trên CodeGym Learn (course 199).

Tình huống, tên người, email, số điện thoại và mật khẩu Wi-Fi trong các trang là giả định (CodeGym là công ty giả định đa ngành). Màn hình kiểu Windows 11 được **vẽ lại trung tính**, không dùng logo hay biểu tượng thật của Microsoft; mọi trang ghi "Giao diện mô phỏng". Câu trả lời của AI trong các trang là ví dụ do khoá viết.

Dựng trang: `python3 engine/build.py --all` (dựng mọi trang trong `engine/pages*.json`) hoặc `python3 engine/build.py <engine> engine/data/<tệp>.json <thư mục đích>`.
Engine dùng chung (agent A): `base.css` (chữ ≥ 16px, nút cao ≥ 44px), `win.css` + `win.js` (màn hình nền, thanh tác vụ, Start, cửa sổ 3 nút, kéo – chia đôi, menu chuột phải, Cài đặt nhanh), `task.js` (danh sách nhiệm vụ, báo đúng/sai, đếm tiến độ), `telex.js` (bộ gõ Telex, kiểm thử: `node engine/tests/telex.test.js`), `chat-replay/` (hội thoại với AI từng lượt). Engine riêng: `engine/a-*` (A), `engine/b-*` (B), `engine/c-*` (C); B, C không sửa tệp của A.

| Module | Bài | Trang | Nội dung |
|---|---|---|---|
| 1 | 1.1 Các bộ phận của máy tính (19129) | [bo-phan-may](module-1-lam-quen-may-tinh/bo-phan-may/) | Laptop và máy tính bàn vẽ lại; bấm từng bộ phận, cổng cắm (sạc, USB-A, USB-C, HDMI, tai nghe) để xem tên, công dụng, lưu ý; đếm số bộ phận đã xem |
| 1 | 1.2 Năm thao tác chuột (19132) | [luyen-chuot](module-1-lam-quen-may-tinh/luyen-chuot/) | Trò chơi 5 màn dùng chuột thật: nhấp chấm tròn, nhấp đúp mở hộp quà, chuột phải chọn menu, kéo táo vào giỏ, cuộn tìm ngôi sao; đếm thời gian, số lần trượt, bảng kết quả |
| 1 | 1.3 Bàn phím (19134) | [luyen-ban-phim](module-1-lam-quen-may-tinh/luyen-ban-phim/) | Bàn phím ảo tô phím vừa nhấn (bắt `keydown` thật): tìm 12 phím; gõ đúng địa chỉ email, địa chỉ web, tên thư mục (báo ký tự sai, Caps Lock, chữ có dấu); thử Ctrl + A, C, V, Z |
| 1 | 1.3 Gõ tiếng Việt Telex (19135) | [go-telex](module-1-lam-quen-may-tinh/go-telex/) | Ô gõ thử có bộ chuyển Telex viết bằng JS, nút VIE/ENG, bảng 14 quy tắc bấm được (hiện từng phím ra chữ gì), 5 câu luyện chấm đúng/sai từng chữ |
| 2 | 2.1 Màn hình nền, Start, thanh tác vụ (19138) | [man-hinh-windows](module-2-man-hinh-windows/man-hinh-windows/) | Màn hình mô phỏng: bấm vùng nào hiện tên vùng đó; nhiệm vụ mở Start, tìm Máy tính (Calculator), ghim lên thanh tác vụ, mở từ thanh tác vụ, xem giờ và pin |
| 2 | 2.1 Làm việc với cửa sổ (19139) | [cua-so](module-2-man-hinh-windows/cua-so/) | Hai cửa sổ: thu nhỏ, mở lại, phóng to, khôi phục, kéo thanh tiêu đề, kéo sát cạnh để chia đôi, Alt + Tab và Win + D giả lập, đóng có hỏi lưu |
| 2 | 2.2 Cài đặt hay dùng (19141) | [cai-dat](module-2-man-hinh-windows/cai-dat/) | Cài đặt nhanh và ứng dụng Cài đặt: kết nối Wi-Fi "CodeGym-Guest" có mật khẩu, Trợ năng › Kích cỡ văn bản 125% + Áp dụng, bật Trình tiết kiệm năng lượng; báo đúng/sai |
| 2 | 2.2 Bí thì hỏi AI (19142) | [hoi-ai](module-2-man-hinh-windows/hoi-ai/) | Ba cách hỏi AI (chat-replay): hỏi mơ hồ, câu lệnh 4 phần kèm ảnh chụp màn hình, AI chỉ sai thì chụp ảnh mới và hỏi lại |
| 3 | 3.1 Tệp, thư mục và ổ đĩa (19145) | [file-explorer](module-3-tep-thu-muc/file-explorer/) | File Explorer mô phỏng: mở Tải xuống, đọc thanh địa chỉ, bật Phần mở rộng tên tệp, đổi kiểu xem Chi tiết, xếp theo Ngày sửa đổi, tìm tệp, nhận ra tệp .pdf.exe giả tài liệu |
| 3 | 3.1 Tạo, đổi tên, sao chép, di chuyển, xoá tệp (19146) | [thao-tac-tep](module-3-tep-thu-muc/thao-tac-tep/) | Thư mục 12 tệp lộn xộn: tạo 3 thư mục, đổi tên giữ đuôi, chuyển tệp đúng chỗ, xoá rồi khôi phục từ Thùng rác |
| 3 | 3.2 Nén, giải nén và sao lưu (19149) | [nen-sao-luu](module-3-tep-thu-muc/nen-sao-luu/) | Kéo tệp vào "phong bì" .zip, giải nén, kéo lên đám mây và đọc biểu tượng đồng bộ (mũi tên xoay, dấu tích xanh, X đỏ) |
| 4 | 4.1 Trình duyệt, địa chỉ web và thẻ (19153) | [trinh-duyet](module-4-internet/trinh-duyet/) | Trình duyệt mô phỏng: gõ thanh địa chỉ (cảnh báo khi gõ vào ô tìm trong trang), thẻ mới, đóng và mở lại thẻ, dấu trang, phóng to chữ, đọc tên miền .gov.vn thật/giả |
| 4 | 4.2 Bản đồ, dịch, video, dịch vụ công (19156) | [dich-vu](module-4-internet/dich-vu/) | Bốn việc: Maps tìm đường và giờ mở cửa, Google Dịch, YouTube bật CC và tốc độ 0.75, chọn đúng trang dịch vụ công |
| 5 | 5.1 Viết, trả lời và gửi email (19161) | [soan-email](module-5-email-zalo-goi-video/soan-email/) | Khung soạn thư mô phỏng: điền Tới, Tiêu đề, nội dung 4 phần, đính kèm tệp, kiểm trước khi gửi; bản nháp thiếu hiện danh sách lỗi |
| 5 | 5.2 Gọi video và họp trực tuyến (19164) | [hop-truc-tuyen](module-5-email-zalo-goi-video/hop-truc-tuyen/) | Thanh nút cuộc họp: bật micro, tắt camera, giơ tay, Trình bày ngay > Một cửa sổ, dừng trình bày, chọn cách sửa "không nghe tiếng", rời phòng |
| 6 | 6.1 Soạn văn bản với Word hoặc Google Docs (19167) | [soan-van-ban](module-6-van-ban-bang-tinh-in/soan-van-ban/) | Trình soạn thảo mô phỏng lá đơn xin nghỉ phép của anh Lực: chọn tiêu đề, in đậm, căn giữa, cỡ chữ 16, gạch đầu dòng cho hai lý do, lưu vào Tài liệu > Thuc-hanh với tên rõ ràng; báo lỗi "chưa chọn chữ" |
| 6 | 6.2 Bảng tính đầu tiên (19170) | [bang-tinh](module-6-van-ban-bang-tinh-in/bang-tinh/) | Bảng tính 10 mặt hàng của cô Dung: gõ =D2*E2 (báo lỗi thiếu dấu =), kéo nút kéo xuống F11 (có nút thay thế), Σ AutoSum hoặc Alt + = ra =SUM(F2:F11) = 5.555.000, sửa số lượng gạo thấy tổng thành 5.855.000 |
| 7 | 7.1 Mật khẩu, tài khoản và lừa đảo (19172) | [nhan-dien-lua-dao](module-7-an-toan-go-roi/nhan-dien-lua-dao/) | 8 tình huống (cửa sổ virus giả, thông báo Bảo mật Windows, tin trúng thưởng, trang ngân hàng giả, email người quen, cuộc gọi đòi cài UltraViewer, tệp .pdf.exe, trang dichvucong.gov.vn): chọn an toàn hay lừa đảo, xem giải thích và việc nên làm |
| 7 | 7.2 Cài, gỡ phần mềm và dọn máy (19175) | [cai-go-phan-mem](module-7-an-toan-go-roi/cai-go-phan-mem/) | Màn 1: trình cài đặt có "Cài nhanh (khuyên dùng)", 2 ô phần mềm đi kèm đánh dấu sẵn và màn ưu đãi phải Từ chối. Màn 2: Cài đặt › Ứng dụng › Ứng dụng đã cài đặt, gỡ "Trình tăng tốc PC Siêu Tốc", cảnh báo khi định gỡ phần mềm của máy |
| 7 | 7.2 Tự gỡ rối 10 lỗi hay gặp (19176) | [go-roi](module-7-an-toan-go-roi/go-roi/) | Cây chẩn đoán 10 lỗi (mạng, tiếng, treo, ứng dụng, tiếng Việt, chuột/bàn phím, màn hình, máy in, đầy ổ đĩa, quên mật khẩu): câu hỏi Có/Không dẫn tới cách sửa, cuối cùng là câu hỏi AI 4 phần có nút sao chép |

## Tài nguyên (`tai-nguyen/`)

| Tệp | Nội dung | Agent |
|---|---|---|
| `bang-phim-tat.pdf` | Bảng phím và phím tắt hay dùng trên Windows 11, một trang A4 in được | A |
| `bang-go-telex.pdf` | Bảng gõ Telex, một trang A4, kèm 5 câu luyện | A |
| `lich-hoc-14-ngay.xlsx`, `lich-hoc-14-ngay.pdf` | Lịch học 14 ngày, mỗi ngày 30–45 phút, có ô đánh dấu đã học | A |
| `thu-muc-thuc-hanh/` | 28 tệp lộn xộn (ảnh, docx, xlsx, pdf, txt, zip; không có .exe) để luyện sắp xếp, tìm, nén ở Module 3 | B |
| `mau-email.txt` | 3 mẫu email 4 phần (báo cáo cuối ca, nộp bài, gửi ảnh) và 4 điều kiểm trước khi gửi | B |
| `mau-don-xin-nghi-phep.docx` | Mẫu đơn xin nghỉ phép của anh Lực đã định dạng (Quốc hiệu, tiêu đề đậm căn giữa cỡ 16, gạch đầu dòng) | C |
| `bang-hang-hoa-mau.xlsx` | 10 mặt hàng: trang Nhap-hang có công thức Thành tiền và Tổng (5.555.000), trang Thuc-hanh để tự gõ công thức | C |
| `bang-20-viec.pdf` | Phiếu tự đánh giá 20 việc hằng ngày, một trang A4 | C |
| `so-tay-go-roi-10-loi.pdf` | Sổ tay gỡ rối 10 lỗi, mẫu hỏi AI 4 phần, khi nào mang ra tiệm (2 trang A4) | C |
| `cau-hoi-ai-mau.txt` | Gộp câu hỏi AI mẫu của mọi bài (A, B, C), xếp theo module | C |
| `README.txt` | Danh sách tệp và cách mở bộ tài liệu cho học viên | C |
