# Trang mô phỏng khoá "Giao một lần, nhận lại file hoàn chỉnh: Claude Cowork"

Trang nhúng iframe cho khoá CWK trên CodeGym Learn. Mỗi trang là một tệp index.html tự chứa, gắn nhãn "Giao diện mô phỏng". Tình huống và số liệu là giả định (công ty CodeGym giả định, theo bộ khởi đầu của khoá); lời của Claude trong các trang là bản minh hoạ.

Engine dùng chung ở `_engine/` (cowork-sim, sorter, chon-tinh-huong, truoc-sau, scorer, phieu-builder, doi-soat); trang được sinh bằng `_planning/CWK/CWK-illus/html-src/build_pages.py`.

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
