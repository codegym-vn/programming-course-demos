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
