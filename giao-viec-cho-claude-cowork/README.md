# Trang mô phỏng khoá "Giao một lần, nhận lại file hoàn chỉnh: Claude Cowork"

Trang nhúng iframe cho khoá CWK trên CodeGym Learn. Mỗi trang là một tệp index.html tự chứa, gắn nhãn "Giao diện mô phỏng". Tình huống và số liệu là giả định (công ty CodeGym giả định, theo bộ khởi đầu của khoá); lời của Claude trong các trang là bản minh hoạ.

Engine dùng chung ở `_engine/` (cowork-sim, sorter, chon-tinh-huong, truoc-sau, scorer, phieu-builder, doi-soat, nguon-sim, lich-sim); trang được sinh bằng `_planning/CWK/CWK-illus/html-src/build_pages.py`.

| Trang | Dùng ở bài | Nội dung |
|---|---|---|
| [chon-dung-cho](module-1-tu-hoi-ai-sang-giao-ca-goi-viec/1-1-chat-chi-cach-lam-cowork-lam-luon/chon-dung-cho/) | 1.1 Chat chỉ cách làm, Cowork làm luôn | Xếp 12 việc vào Chat, Cowork, Claude in Chrome, Claude Code; chấm và giải thích |
| [don-thu-muc-tai-ve](module-1-tu-hoi-ai-sang-giao-ca-goi-viec/1-1-chat-chi-cach-lam-cowork-lam-luon/don-thu-muc-tai-ve/) | 1.1 Chat chỉ cách làm, Cowork làm luôn | Mô phỏng Cowork dọn 60 tệp Tải về: kế hoạch, duyệt, cây thư mục trước/sau, nhật ký đổi tên |
| [chon-thu-muc-va-che-do-duyet](module-1-tu-hoi-ai-sang-giao-ca-goi-viec/1-2-trao-quyen-an-toan-va-do-moc/chon-thu-muc-va-che-do-duyet/) | 1.2 Trao quyền an toàn và đo mốc | 6 tình huống: chọn thư mục cấp quyền và chế độ duyệt |
| [lenh-an-trong-hoa-don](module-1-tu-hoi-ai-sang-giao-ca-goi-viec/1-2-trao-quyen-an-toan-va-do-moc/lenh-an-trong-hoa-don/) | 1.2 Trao quyền an toàn và đo mốc | Hoá đơn có chữ trắng nhắm vào AI; dữ liệu không nên đưa vào |
| [do-moc-3-goi-viec](module-1-tu-hoi-ai-sang-giao-ca-goi-viec/1-2-trao-quyen-an-toan-va-do-moc/do-moc-3-goi-viec/) | 1.2 Trao quyền an toàn và đo mốc | Bảng đo mốc giờ/tháng, tô 3 gói việc đáng giao |
| [viet-phieu-5-phan](module-2-phieu-giao-viec-ra-dung-ket-qua/2-1-phieu-giao-viec-5-phan/viet-phieu-5-phan/) | 2.1 Phiếu giao việc 5 phần | Viết phiếu 5 phần, chấm từng phần, sao chép phiếu |
| [tim-buoc-nguy-hiem](module-2-phieu-giao-viec-ra-dung-ket-qua/2-1-phieu-giao-viec-5-phan/tim-buoc-nguy-hiem/) | 2.1 Phiếu giao việc 5 phần | Kế hoạch 6 bước có một bước đổi tên tệp gốc: tìm, sửa, xem hậu quả nếu không sửa |
| [sau-loi-hay-gap](module-2-phieu-giao-viec-ra-dung-ket-qua/2-2-khi-cowork-lam-sai-va-khi-het-han-muc/sau-loi-hay-gap/) | 2.2 Khi Cowork làm sai và khi hết hạn mức | 6 lỗi hay gặp: phiếu thiếu và kết quả sai, dòng thêm vào phiếu và kết quả đúng |
| [sap-xep-200-tep](module-3-nhom-viec-1-tep-chung-tu-va-so-lieu/3-1-tu-dong-tep-thanh-bang/sap-xep-200-tep/) | 3.1 Từ đống tệp thành bảng | Mô phỏng Cowork áp quy tắc đặt tên cho 200 tệp, thư mục can-xem, mục lục Excel |
| [trich-25-hoa-don](module-3-nhom-viec-1-tep-chung-tu-va-so-lieu/3-1-tu-dong-tep-thanh-bang/trich-25-hoa-don/) | 3.1 Từ đống tệp thành bảng | 6 hoá đơn mẫu (PDF, USD, lệnh ẩn, ảnh mờ, nghiêng, tối) và bảng 25 dòng có cột độ chắc chắn |
| [doi-soat-sao-ke-va-so](module-3-nhom-viec-1-tep-chung-tu-va-so-lieu/3-2-doi-soat-va-bao-cao-so/doi-soat-sao-ke-va-so/) | 3.2 Đối soát và báo cáo số | Sổ thu chi 99 dòng và sao kê 95 dòng cạnh nhau; bấm dòng lệch thấy dòng ghép, lý do, kiểm tổng |
| [lam-sach-800-khach](module-3-nhom-viec-1-tep-chung-tu-va-so-lieu/3-2-doi-soat-va-bao-cao-so/lam-sach-800-khach/) | 3.2 Đối soát và báo cáo số | 10 dòng khách bẩn và sạch, bảng khách sau gộp, nhật ký thay đổi, kiểm 800 − 206 = 594 |
| [nguon-tung-cau](module-4-tai-lieu-thanh-pham/4-1-van-ban-va-bo-ho-so/nguon-tung-cau/) | 4.1 Văn bản và bộ hồ sơ | Tờ trình ngân sách hội thảo: bấm từng câu, từng số thấy tệp nguồn; tô 2 câu không có nguồn |
| [40-chung-nhan](module-4-tai-lieu-thanh-pham/4-1-van-ban-va-bo-ho-so/40-chung-nhan/) | 4.1 Văn bản và bộ hồ sơ | Mô phỏng Cowork tạo 40 giấy chứng nhận từ danh sách: làm mẫu 2 tệp, duyệt, tạo 38 tệp, bảng kiểm |
| [slide-thay-o-nguon](module-4-tai-lieu-thanh-pham/4-2-slide-ban-tim-hieu-va-mini-project/slide-thay-o-nguon/) | 4.2 Slide, bản tìm hiểu và mini project | 8 slide báo cáo tháng: bấm số thấy ô Excel nguồn; tìm số không có nguồn |
| [bang-so-co-nguon](module-4-tai-lieu-thanh-pham/4-2-slide-ban-tim-hieu-va-mini-project/bang-so-co-nguon/) | 4.2 Slide, bản tìm hiểu và mini project | Bảng so 5 nhà cung cấp phần mềm: bấm số mở nguồn và ngày truy cập; tô ô thiếu nguồn, ô suy đoán |
| [dat-quyen-ket-noi](module-5-noi-ung-dung-dung-lai-va-tu-chay/5-1-noi-cowork-voi-ung-dung/dat-quyen-ket-noi/) | 5.1 Nối Cowork với ứng dụng công việc | 4 kết nối (Gmail, Drive, Microsoft 365, Slack): đặt quyền cho từng nhóm công cụ, xem rủi ro |
| [ba-lop-huong-dan](module-5-noi-ung-dung-dung-lai-va-tu-chay/5-2-luu-mot-lan-dung-mai/ba-lop-huong-dan/) | 5.2 Lưu một lần, dùng mãi | Cùng một yêu cầu báo cáo tuần, kết quả khi thêm hướng dẫn chung, hướng dẫn theo thư mục, Project |
| [skill-bao-cao-tuan](module-5-noi-ung-dung-dung-lai-va-tu-chay/5-2-luu-mot-lan-dung-mai/skill-bao-cao-tuan/) | 5.2 Lưu một lần, dùng mãi | Phiếu 25 dòng và một câu gọi skill; mô tả skill mơ hồ và rõ; skill nên và không nên chứa gì |
| [lich-hen-gio](module-5-noi-ung-dung-dung-lai-va-tu-chay/5-2-luu-mot-lan-dung-mai/lich-hen-gio/) | 5.2 Lưu một lần, dùng mãi | 4 sáng thứ Hai của việc hẹn giờ báo cáo tuần: nhật ký, kết quả, chọn cách duyệt (engine lich-sim) |
| [quyet-toan-4-nhanh](module-6-viec-lon-ca-doi-va-du-an/6-1-viec-lon-va-ca-doi/quyet-toan-4-nhanh/) | 6.1 Việc lớn và cả đội | Mô phỏng Cowork quyết toán 299 chứng từ: phân loại, 4 tác tử con song song, điểm ghép, bảng quyết toán, ngoại lệ |
