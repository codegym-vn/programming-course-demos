# JavaScript nền tảng (CodeGym Learn, course 201)

Trang mô phỏng và dữ liệu dùng trong khoá. CodeGym Shop là cửa hàng của công ty giả định CodeGym; sản phẩm, giá là ví dụ.

## Dữ liệu dùng chung (API tĩnh cho bài fetch)

| Tệp | URL | Nội dung |
|---|---|---|
| data/products.json | https://codegym-vn.github.io/programming-course-demos/javascript-nen-tang/data/products.json | 12 sản phẩm: id, ten, danhMuc, gia, tonKho, moTa, danhGia, anh |
| data/categories.json | https://codegym-vn.github.io/programming-course-demos/javascript-nen-tang/data/categories.json | 4 danh mục: ma, ten |
| data/anh/spN.svg | .../javascript-nen-tang/data/anh/sp1.svg ... sp12.svg | Ảnh minh hoạ sản phẩm |

## Trang mô phỏng

Trang của agent A (Module 1–3) dựng từ `_src-A/<slug>.html` + `_engine-A/`: `python3 _engine-A/build.py _src-A/<slug>.html <module>/<slug>/index.html`.

| Trang | Dùng ở bài | Nội dung |
|---|---|---|
| [module-1-bien-kieu-du-lieu/hop-bien-let-const/](module-1-bien-kieu-du-lieu/hop-bien-let-const/) | Biến với let và const | Bấm từng dòng: hộp biến let/const được tạo, gán lại, const báo TypeError khi gán lại |
| [module-2-dieu-kien-vong-lap/so-do-phi-giao-hang/](module-2-dieu-kien-vong-lap/so-do-phi-giao-hang/) | if, else if, else và switch | Chọn tổng tiền và khu vực, xem điều kiện nào được kiểm tra, nhánh nào chạy, nhánh nào bị bỏ qua |
| [module-2-dieu-kien-vong-lap/vong-for-tung-buoc/](module-2-dieu-kien-vong-lap/vong-for-tung-buoc/) | Vòng lặp for và while | Đi qua khởi tạo, kiểm tra, thân, bước của vòng for; đổi điều kiện <= / < để thấy số lượt thay đổi |
| [module-3-ham/pham-vi-long-nhau/](module-3-ham/pham-vi-long-nhau/) | Phạm vi biến: toàn cục, hàm, khối | Hộp phạm vi toàn cục, hàm, khối xuất hiện và biến mất; tìm biến từ trong ra ngoài |
| [module-4-mang-doi-tuong/mo-phong-mang/](module-4-mang-doi-tuong/mo-phong-mang/) | Mảng: tạo, truy cập, thêm và bớt phần tử | Bấm push, pop, shift, unshift, splice: từng ô của mảng dịch chuyển, chỉ số đánh lại. Trang của agent B (Module 4–6), dựng bằng `python3 _engine-B/build.py` từ `_engine-B/src/<slug>.html` |
| [module-4-mang-doi-tuong/sao-chep-nong/](module-4-mang-doi-tuong/sao-chep-nong/) | Destructuring, spread và rest | 7 bước gán, spread, sửa thuộc tính lồng: mũi tên tham chiếu cho thấy sao chép nông dùng chung mảng con; tham số ?buoc=N |
| [module-5-dom/cay-dom/](module-5-dom/cay-dom/) | DOM là gì: từ HTML đến cây đối tượng | Bấm dòng HTML hoặc nút trên cây: nút DOM tương ứng sáng lên cùng cha, con, anh em; tham số ?chon=id |
| [module-5-dom/du-lieu-thanh-giao-dien/](module-5-dom/du-lieu-thanh-giao-dien/) | Hiển thị dữ liệu: từ mảng sản phẩm thành giao diện | Sửa mảng dữ liệu (hết hàng, xoá, thêm) rồi bấm render để giao diện vẽ lại từ dữ liệu |
| [module-6-su-kien/lan-truyen-su-kien/](module-6-su-kien/lan-truyen-su-kien/) | Lan truyền sự kiện và ủy quyền sự kiện | Bấm một phần tử rồi Bước tiếp: sự kiện nổi bọt qua từng tầng cha, listener ủy quyền trên ul dùng closest("[data-id]"), tuỳ chọn stopPropagation chặn giữa đường; tham số ?chon=id&buoc=N&stop=1 |
| [module-7-bat-dong-bo/event-loop/](module-7-bat-dong-bo/event-loop/) | JavaScript không chờ: event loop và setTimeout | Mô phỏng event loop (mô hình đơn giản hoá) 12 bước: callback đi qua hẹn giờ, hàng đợi microtask, hàng đợi tác vụ rồi lên call stack; tham số ?buoc=N. Trang của agent C (Module 7–8), mẫu ở `_engine-C/stepper-template.html` |
