# Design Patterns trong Java: trang mô phỏng

Trang mô phỏng tương tác cho khoá "Design Patterns trong Java: 17 mẫu thiết kế qua bài toán thực tế" trên CodeGym Learn. Kết quả in ra khớp với chạy Java 21 thật.

## Phần A


Nguồn: `programming-course-demos/design-patterns-java/engine-a/` (engine.css, engine.js, build.py, pages/<slug>.html). Sửa nguồn rồi chạy `python3 engine-a/build.py [slug]` để ghép lại trang tự chứa (không tải gì bên ngoài). Trang dạng bước: Bước tiếp / Lùi lại / Chạy hết / Làm lại, phím mũi tên, `?buoc=N`, dark mode, cao 640px ở cột 720px, cuộn dọc ở 380px. Mọi chương trình Java trong trang đã chạy thật bằng `javac --release 21`.

| Trang | Dùng ở bài | Nội dung |
|---|---|---|
| `module-1-mau-khoi-tao/1-1-design-pattern-la-gi/doc-quan-he-uml/` | 18095 Design Pattern là gì và cách đọc UML | Không dạng bước. Thẻ Khám phá: chọn 1 trong 6 quan hệ (kế thừa, hiện thực, liên kết, phụ thuộc, hợp thành, kết tập), xem code Java tô dòng dấu hiệu và mũi tên vẽ đúng ký hiệu. Thẻ Tự nhận ra: 6 đoạn code mới, chọn quan hệ, sai thì gợi ý, đúng thì vẽ mũi tên; đếm số câu đúng ngay lần đầu. `?che-do=tu-nhan-ra` mở thẳng thẻ 2. Cao 540. |
| `module-1-mau-khoi-tao/1-2-singleton/dua-luong-singleton/` | 18097 Singleton | Ba luồng cùng gọi getInstance(); chọn lịch chạy (ra 3 hoặc 2 đối tượng), bật synchronized (ra 1). |
| `module-1-mau-khoi-tao/1-3-static-factory-va-factory-method/chi-nhanh-factory-method/` | 18101 Static Factory và Factory Method | datMon() gọi taoCaPhe() của đúng lớp con; bật chi nhánh Huế (CaPheMuoi, CuaHangHue). |
| `module-1-mau-khoi-tao/1-4-abstract-factory/bo-dung-cu-abstract-factory/` | 18103 Abstract Factory | phucVu(BoDungCu) với BoTaiCho/BoMangDi, đổi thứ tự phục vụ; mỗi factory tạo trọn một họ. |
| `module-1-mau-khoi-tao/1-5-builder/lap-ly-tra-sua-builder/` | 18105 Builder | Chọn size, mức đường (−50..200), topping; chuỗi gọi trả về cùng Builder, build() chặn đường ngoài 0–100. |
| `module-1-mau-khoi-tao/1-6-prototype/sao-chep-nong-sau/` | 18107 Prototype | Bộ nhớ: bản sao nông dùng chung dsMon, bản sao sâu có danh sách riêng; bật dòng in nong.dsMon và ==. |
| `module-2-mau-cau-truc/2-1-adapter/chuyen-doi-sms-adapter/` | 18111 Adapter | Nhập sđt, mã đơn; SmsAdapter đổi thứ tự tham số, 0... thành 84..., gọi SmsCu.send; khung "dữ liệu được chuyển đổi". |
| `module-2-mau-cau-truc/2-2-decorator/boc-lop-ca-phe/` | 18113 Decorator | Tự lắp chuỗi ThemSua/ThemShot (tối đa 5 lớp); gia() đi xuống tới CaPheDen rồi cộng dần ra, call stack lồng nhau. |
| `module-2-mau-cau-truc/2-3-facade/quay-phuc-vu-facade/` | 18115 Facade | Tự gọi 4 hệ thống con so với một lời gọi phucVu(); bật đổi thứ tự in/cộng điểm; thanh trượt số màn hình đếm số chỗ phải sửa. |
| `module-2-mau-cau-truc/2-4-composite/cay-combo-composite/` | 18117 Composite | Cây combo: chế độ tính giá hoặc in; bật combo Tiệc (sâu thêm một tầng). |
| `module-2-mau-cau-truc/2-5-proxy/proxy-kiem-quyen/` | 18119 Proxy | Thêm lời gọi xem() với vai trò quan ly / thu ngan / pha che; Proxy chặn hoặc chuyển tới BaoCaoThat. |
| `module-2-mau-cau-truc/2-6-so-sanh-mau-cau-truc/chon-mau-cau-truc/` | 18122 So sánh Adapter, Decorator, Proxy, Facade | Không dạng bước. 8 tình huống ở quán (khác các câu của 18123), chọn 1 trong 4 mẫu; sai thì gợi ý theo câu hỏi chọn mẫu, đúng thì vẽ sơ đồ ai bọc ai và interface khác/giống/mới; cuối bài thống kê số lần nhầm theo mẫu. Cao 480. |

## Phần B


Nguồn: `design-patterns-java/engine-b/` (engine.css, engine.js, build.py, pages/<slug>.html). Sửa nguồn rồi chạy `python3 engine-b/build.py` để ghép lại các trang tự chứa. Mọi trang: Bước tiếp / Lùi lại / Chạy hết / Làm lại, phím mũi tên, `?buoc=N` mở thẳng bước N, dark mode, cao 640px ở cột 720px, cuộn dọc ở 380px.

| Trang | Dùng ở bài | Nội dung |
|---|---|---|
| `module-3-mau-hanh-vi-1/3-1-on-nhanh-lambda/lambda-la-doi-tuong/` | 18127 Ôn nhanh Lambda và Functional Interface | Chạy playground của bài: mỗi lambda/method reference tạo một đối tượng (Predicate, Function, Supplier, Consumer) có mũi tên từ biến; thân lambda chỉ chạy khi gọi test/apply/get/accept. Đổi ngưỡng và giá đem kiểm. |
| `module-3-mau-hanh-vi-1/3-2-strategy/doi-chien-luoc/` | 18129 Strategy | Chạy main của bài: DonGiao giữ mũi tên `cach` tới chiến lược; phi() uỷ quyền vào tinh() của đúng đối tượng; doiCach chuyển mũi tên, đối tượng cũ mờ đi. Gọi thêm doiCach/println, đổi số km. |
| `module-3-mau-hanh-vi-1/3-3-observer/dang-ky-thong-bao/` | 18131 Observer | QuayPhaChe với danh sách `ds` (từng ô trỏ tới ManHinhGoiSo hoặc lambda app); phaXong duyệt từng ô và gọi capNhat của đối tượng thật. Tự đăng ký (kể cả trùng), huỷ đăng ký, pha món. |
| `module-3-mau-hanh-vi-1/3-4-command/undo-gio-hang/` | 18133 Command | Giỏ hàng (Receiver) và ngăn xếp lịch sử của BoDieuKhien (Invoker): mỗi chay() tạo lệnh ThemMon, thucHien rồi push; undo() pop lệnh đỉnh và hoanTac. Undo khi rỗng thì bỏ qua. |
| `module-3-mau-hanh-vi-1/3-5-template-method/khung-xuat-bao-cao/` | 18135 Template Method | Phương thức khung xuat() của XuatBaoCao gọi xuống moDau/dong/canTongKet của lớp con: sơ đồ lớp tô phương thức đang chạy, call stack, output. Ô bật tắt "XuatCsv ghi đè hook". |
| `module-4-mau-hanh-vi-2/4-1-state/vong-doi-don-hang/` | 18139 State | DonHang trỏ tới đối tượng trạng thái hiện tại; sơ đồ trạng thái Moi/DangPha/DaGiao/DaHuy tô cạnh vừa đi. Tự gọi tiep(), huy(), xem(), tạo đơn mới. |
| `module-4-mau-hanh-vi-2/4-2-iterator/bo-duyet-thuc-don/` | 18141 Iterator | Mảng 10 ô bên trong ThucDon và bộ duyệt ThucDon$1 có `viTri` trỏ vào ô; for-each gọi iterator/hasNext/next. Thêm món (quá 10 món: ArrayIndexOutOfBoundsException), duyệt lại, gọi next() thừa (NoSuchElementException). |
| `module-4-mau-hanh-vi-2/4-3-chain-of-responsibility/chuyen-tiep-yeu-cau/` | 18143 Chain of Responsibility | Lắp chuỗi qua noiTiep (mũi tên `tiep`), yêu cầu đi qua từng mắt xích với call stack xuLy lồng nhau, nhãn "chuyển tiếp"/"xử lý". Đổi thứ tự lắp ráp, gửi thêm yêu cầu. |
| `module-5-java-hien-dai/5-1-pattern-java-21/switch-theo-kieu/` | 18146 Pattern trong Java 21 hiện đại | Duyệt danh sách record, switch thử từng case từ trên xuống (sai kiểu, đúng kiểu nhưng when sai, khớp), hiện biến được gán từ record pattern. Gọi thêm moTa với ApMa(pt tuỳ chọn), ThemMon, HuyMon. |

Mọi output đã đối chiếu với `javac --release 21` / `java` (cả các thao tác thêm: đăng ký trùng, undo khi rỗng, huy ở DaGiao/DaHuy, pt = 50/51, ngoại lệ của Iterator).

