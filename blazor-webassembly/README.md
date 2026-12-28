# Blazor WebAssembly: trang mô phỏng và bộ khởi đầu

Tài nguyên cho khoá "Blazor WebAssembly: tự làm web bán hàng 14 trang bằng C#, gọi API thật, đăng nhập JWT và trang quản trị" (.NET 10) trên CodeGym Learn.

Dữ liệu CodeGym Mart là giả định. Mọi tên sản phẩm, khách hàng, đơn hàng trong các trang là dữ liệu ví dụ, chỉ để học. Code, request, response, HTML sinh ra và log trong trang lấy từ lần chạy thật trên .NET 10.

## Bộ khởi đầu

`bo-khoi-dau/bo-khoi-dau-BLZ.zip`: CodeGym Mart API (20 endpoint), dự án Blazor WebAssembly `CodeGymMart.Web` cổng 5173, dữ liệu mẫu `products.json`, README cách chạy.

## Trang mô phỏng

| Trang | Dùng ở bài | Nội dung |
|---|---|---|
| `module-1-blazor-va-du-an/so-do-fullstack/` | Bài 19528 (giới thiệu khoá) | 6 bước một request: trình duyệt tải _framework, C# chạy trong tab, HttpClient đi qua fetch kèm Origin, API kiểm CORS và đọc SQLite, JSON thật của `GET /api/products?pageSize=2` |
| `module-1-blazor-va-du-an/razor-sinh-html/` | Bài 19531 (cú pháp Razor) | `GioiThieu.razor` cạnh HTML thật Blazor sinh ra; bấm Quan tâm 3 lần, dòng HTML đổi được tô sáng |
| `module-2-component-va-binding/bind-onchange-oninput/` | Bài 19539 (data binding) | Hai ô `@bind` mặc định và `@bind:event="oninput"`, giá trị trường C# và danh sách 12 sản phẩm lọc theo từng phím |
| `module-2-component-va-binding/vong-doi-component/` | Bài 19540 (vòng đời component) | Mở /products/2, sang /products/1, rời trang: phương thức vòng đời nào chạy, log Console thật |
| `module-3-goi-api-httpclient/url-query-response/` | Bài 19588 (phân trang, bộ lọc trên URL) | 11 thao tác thật trên /products: URL, request gửi API và response rút gọn, kể cả Back/Forward và từ khoá viết thường trả 0 |
| `module-4-form-trang-thai-gio-hang/kiem-tra-form-dat-hang/` | Bài 19546 (kiểm tra dữ liệu form) | Form đặt hàng với các luật DataAnnotations của CheckoutModel: nhập sai từng ô, xem luật nào chặn và lỗi hiện dưới ô nào, khi nào OnValidSubmit chạy |
| `module-4-form-trang-thai-gio-hang/cartstate-ve-lai/` | Bài 19549 (CartState) | Thêm sản phẩm, chuyển /products và /cart, xem OnChange báo cho component nào; ô "Quên huỷ đăng ký" cho thấy component cũ vẫn vẽ lại |
| `module-5-dang-nhap-jwt-phan-quyen/luong-dang-nhap-jwt/` | Bài 19554 (đăng nhập JWT) | 7 bước đăng nhập với tài khoản an hoặc admin: request, response, payload giải mã, header Bearer; sửa 3 ký tự cuối của token thì API trả 401 |
| `module-6-trang-quan-tri/hai-tab-admin-409/` | Bài 19564 (sửa sản phẩm, xử lý 409) | 2 tab Admin cùng sửa sản phẩm Id 2: tab lưu sau nhận 409 thật, tải lại rồi lưu với version mới |
| `module-6-trang-quan-tri/may-trang-thai-don/` | Bài 19566 (quản lý đơn hàng) | Sơ đồ Pending/Paid/Shipped/Cancelled, 4 đơn mẫu, mọi lần chuyển gửi tới API thật: 200, 409, 400 (giá trị sai), 403 (token Customer) |
