# Clean Code, Refactoring và SOLID trong Java – trang mô phỏng

Trang mô phỏng của khoá 132 trên CodeGym Learn. Output lấy từ chạy Java 21 thật; tên người, số liệu là giả định.

# Trang mô phỏng khoá 132, Module 1–2 (agent A)

Nguồn: `clean-code-solid-java/engine-a/pages/<slug>.html` + `engine.css`, `engine.js`; dựng bằng `python3 clean-code-solid-java/engine-a/build.py [slug]` (ghép thành trang tự chứa). Dữ liệu sinh sẵn: `engine-a/data/`. Mọi output trong trang lấy từ chạy thật `javac --release 21`. Tham số tiện kiểm: `?buoc=N` mở thẳng bước N; `?vd=...` chọn ví dụ.

| Trang | Dùng ở bài | Nội dung |
|---|---|---|
| `module-1-clean-code/1-2-dat-ten-co-y-nghia/doi-ten-cho-ro-y/` | 1.2 Quy tắc đặt tên (15938) | Đoạn code có 6 tên kém (`tinh`, `d`, `s`, `t`, `500000`, `0.9`); bấm từng tên, chọn 1 trong 3 tên gợi ý, có giải thích vì sao tên sai (viết tắt, đánh lừa kiểu, đọc lại con số...). Đổi số ma thuật thì hằng số xuất hiện ở đầu lớp. Output 770000.0 trước và sau. |
| `module-1-clean-code/1-3-ham-nho-mot-muc-truu-tuong/ham-cap-cao-goi-ham-con/` | 1.3 Hàm nhỏ, một mức trừu tượng (15941) | Chạy từng bước code `xuLyDonHang` của bài: call stack có nhãn "cấp cao/bước con", biến cục bộ mỗi khung, console. Chọn giỏ `{45000, 30000}`, `{}`, `{45000, 30000, 25000}`. |
| `module-1-clean-code/1-4-command-query-separation/query-co-tac-dung-phu/` | 1.4 CQS (15944) | Hai phiên bản `tinhTong` (Query thuần / có `giaMon.add(30)`): bộ nhớ cho thấy `gio` và `giaMon` cùng trỏ một ArrayList, danh sách lớn dần; in 300/300 so với 330/360. |
| `module-1-clean-code/1-5-comment-dung-cho/phan-loai-comment/` | 1.5 Comment (15947) | Phân loại 9 comment: nên giữ / nên xoá, phản hồi kèm lý do và cách sửa, hai ngăn kết quả, điểm số. |
| `module-1-clean-code/1-7-xu-ly-loi-gon-gang/nem-va-bat-exception/` | 1.7 Exception (15951) | Code `Kho`/`HetHangException` của bài: khung `xuat` bị huỷ khi ném, exception đi tìm `catch`, đối tượng exception trong bộ nhớ, tồn kho không bị trừ. Chọn lần xuất thứ hai 5 hoặc 1. |
| `module-2-refactoring-va-code-smell/2-1-refactoring-la-gi/refactor-tung-buoc-nho/` | 2.1 Refactoring (15958) | Vòng "đổi nhỏ → chạy kiểm tra → PASS/FAIL" trên hàm `t(a, b)` → `tinhTienSauGiam`; kịch bản có một bước sai (0.92 → 0.9) bị bắt ngay và hoàn tác. |
| `module-2-refactoring-va-code-smell/2-2-luoi-an-toan/luoi-an-toan-bat-loi/` | 2.2 Lưới an toàn (15960) | Lưới 4 ca `PhiGuiXe` chạy trên code gốc và 4 bản "đã refactor" (1 đúng, 3 sai: mất Math.min, `<` thay `<=`, ngưỡng 3 giờ); bảng PASS/FAIL và output khớp Java thật. Không dùng biến thể `(soGio - 1)` của "Thử ngay". |
| `module-2-refactoring-va-code-smell/2-3-smell-ve-do-dai/tach-ham-gom-tham-so/` | 2.3 Smell độ dài (15962) | `inBaoCao` 25 dòng, 7 tham số → Extract Method 3 lần → Introduce Parameter Object (`KhoangNgay`, `KhoangGia`); dòng mới tô xanh, thước đo số dòng/tham số, output giống hệt sau mỗi bước (5 bản Java đều đã chạy). |
| `module-2-refactoring-va-code-smell/2-4-smell-ve-trung-lap/doi-quy-dinh-giam-gia/` | 2.4 Duplicated Code, Magic Number (15965) | Ba hàm thanh toán chép đoạn giảm giá: chọn yêu cầu đổi ngưỡng/tỉ lệ, thấy phải sửa 3 chỗ (trước) hay 1 hằng số (sau); "sửa nhưng quên 1 chỗ" làm kênh giao nhanh tính sai. |
| `module-2-refactoring-va-code-smell/2-5-smell-ve-dieu-kien/da-hinh-loai-khach/` | 2.5 Replace Conditional with Polymorphism (15967) | Chạy vòng lặp qua mảng `LoaiKhach[]`: bộ nhớ mảng/đối tượng, lời gọi nhảy vào đúng `tinhGiam` của lớp thật; bật "Thêm KhachNhanVien" (lớp mới tô xanh, in thêm 255000), `thanhToan` không sửa. |

# Trang mô phỏng agent B (khoá 132, Module 3–4)

Gốc: `programming-course-demos/clean-code-solid-java/`. Nguồn trang: `engine-b/pages/<slug>.html` + `engine-b/engine.css`, `engine-b/engine.js`; dựng bằng `python3 engine-b/build.py` (đọc mã Java đã chạy thật trong `_planning/java-design/minh-hoa-132/java-b/`, biên dịch `javac --release 21`). Mỗi trang tự chứa, có tab chọn thiết kế, nút Bước tiếp / Lùi lại / Chạy hết / Làm lại, phím mũi tên, `?tab=<id>&buoc=<n>`.

| Trang | Dùng ở bài | Nội dung |
|---|---|---|
| `module-3-solid-srp-ocp/srp-ham-dung-chung/` | 15981 SRP | Tab "Trước": `DonHang` có `lamTron()` dùng chung cho `tinhThue()` (kế toán) và `xuatFileKho()` (kho); anh Minh đổi làm tròn tới nghìn thì thuế HD02 nhảy 9900 → 10000. Tab "Sau": `BoTinhThue`, `XuatFileKho` tách riêng, sửa của kho không chạm thuế. Bảng đếm lớp phải mở và dòng thuế bị đổi. |
| `module-3-solid-srp-ocp/ocp-them-don-vi-giao/` | 15987 OCP | Thêm đơn vị Hoả tốc: tab if-else (chỉ thêm tên vào `main` thì ném `IllegalArgumentException` lúc chạy, phải mở `BangGiaGiao` sửa) so với tab interface `DonViGiao` (thêm lớp `GiaoHoaToc`, `BangGiaGiao` không đổi). Đếm lớp cũ phải sửa / lớp mới. |
| `module-4-solid-lsp-isp-dip/lsp-thay-lop-con/` | 15994 LSP | Hàm `veKhung(HinhChuNhat h)` chạy từng lệnh với đối tượng `HinhChuNhat` hoặc `HinhVuong`; bộ nhớ hiện `rong`, `cao`, bản ghi đè nào chạy; kết quả 20 (đúng) và 16 (mong 20). |
| `module-4-solid-lsp-isp-dip/composition-ngan-xep/` | 15998 Composition | Chạy `main` của bài: mảng bên trong `Stack` khi `push`, `add(0, "Z")` chèn xuống đáy; `NganXep` uỷ quyền cho `ArrayList` bên trong; bước cuối thêm `nx.add(0, "Z")` ra lỗi biên dịch thật và bảng phương thức mỗi lớp mở ra. |
| `module-4-solid-lsp-isp-dip/isp-interface-beo/` | 16000 ISP | Tab interface béo `NhanVienQuan`: `MayBanTuDong` phải ném `UnsupportedOperationException`, vòng lặp pha cà phê nổ lúc chạy. Tab `PhaChe`/`ThuNgan`: chạy đúng; gán `MayBanTuDong` cho `PhaChe` bị chặn lúc biên dịch. Bảng lớp × phương thức. |
| `module-4-solid-lsp-isp-dip/di-tiem-phu-thuoc/` | 16005 DI | Tab "Tự new bên trong": kiểm tra cũng ghi vào MySQL. Tab "Constructor Injection": `main` tạo `KhoMySql`, `KhoGhiNho`, truyền vào `DichVuDatHang`; sơ đồ đối tượng có mũi tên trường `kho`, `daLuu` đổi theo từng lời gọi, kết thúc `PASS`. |

Kiểm: Playwright ở 720×640 và 380 rộng, không lỗi JS, không tràn ngang; đã xem ảnh chụp.
