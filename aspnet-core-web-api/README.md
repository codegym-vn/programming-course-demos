# ASP.NET Core Web API: trang mô phỏng

Trang mô phỏng nhúng vào khoá "ASP.NET Core Web API: tự xây API bán hàng 20 endpoint với EF Core, JWT, kiểm thử và triển khai" (.NET 10) trên CodeGym Learn.

CodeGym Mart là cửa hàng giả định. Mọi tên người, email, đơn hàng, doanh thu trong các trang đều là dữ liệu ví dụ, chỉ để học. Request và response trong trang lấy từ lần chạy thật lời giải tham khảo trên .NET 10. Khoá JWT xuất hiện trong trang là khoá dev chỉ để học, không dùng ở môi trường thật.

| Module | Trang | Đường dẫn | Bài đọc | Nguồn |
|---|---|---|---|---|
| 1. C# hiện đại | Ai gọi CodeGym Mart API | `module-1-csharp-hien-dai/client-va-api/` | 18946 | `_engine-A/pages/client-va-api.html` |
| 1. C# hiện đại | LINQ từng bước | `module-1-csharp-hien-dai/linq-tung-buoc/` | 18949 | `_engine-A/pages/linq-tung-buoc.html` |
| 1. C# hiện đại | Đồng bộ và bất đồng bộ: 12 request, 4 luồng | `module-1-csharp-hien-dai/dong-bo-bat-dong-bo/` | 18954 | `_engine-A/pages/dong-bo-bat-dong-bo.html` |
| 2. HTTP, REST và API đầu tiên | Giải phẫu request và response | `module-2-http-rest-api-dau-tien/giai-phau-request/` | 18959 | `_engine-A/pages/giai-phau-request.html` |
| 2. HTTP, REST và API đầu tiên | Chọn mã trạng thái | `module-2-http-rest-api-dau-tien/chon-ma-trang-thai/` | 18960 | `_engine-A/pages/chon-ma-trang-thai.html` |
| 2. HTTP, REST và API đầu tiên | Bàn thử API | `module-2-http-rest-api-dau-tien/ban-thu-api/` | 18965 | `_engine-A/pages/ban-thu-api.html` |
| 3. Controller, DTO, kiểm tra dữ liệu | Minimal API và Controller | `module-3-controller-dto-kiem-tra-du-lieu/minimal-vs-controller/` | 18969 | `_engine-A/pages/minimal-vs-controller.html` |
| 4. DI, middleware và cấu hình | Vòng đời Singleton, Scoped, Transient | `module-4-di-middleware-cau-hinh/vong-doi-service/` | 18980 | `_engine-B/pages/vong-doi-service.html` |
| 4. DI, middleware và cấu hình | Đổi thứ tự middleware | `module-4-di-middleware-cau-hinh/thu-tu-middleware/` | 18983 | `_engine-B/pages/thu-tu-middleware.html` |
| 5. EF Core | Chạy migration từng bước | `module-5-ef-core-co-ban/migration-tung-buoc/` | 18991 | `_engine-B/pages/migration-tung-buoc.html` |
| 5. EF Core | Change Tracker theo từng thao tác | `module-5-ef-core-co-ban/change-tracker/` | 18995 | `_engine-B/pages/change-tracker.html` |
| 5. EF Core | LINQ thành SQL | `module-5-ef-core-co-ban/linq-thanh-sql/` | 18996 | `_engine-B/pages/linq-thanh-sql.html` |
| 6. EF Core nâng cao | Lỗi N+1: đếm câu SQL | `module-6-ef-core-nang-cao/loi-n-cong-1/` | 19002 | `_engine-B/pages/loi-n-cong-1.html` |
| 6. EF Core nâng cao | Lọc, sắp xếp, phân trang | `module-6-ef-core-nang-cao/phan-trang/` | 19004 | `_engine-B/pages/phan-trang.html` |
| 7. Bảo mật API | Luồng xác thực và phân quyền | `module-7-bao-mat-api/luong-dang-nhap/` | 19009 | `_engine-C/pages/luong-dang-nhap.html` |
| 7. Bảo mật API | Giải mã và kiểm chữ ký JWT | `module-7-bao-mat-api/giai-ma-jwt/` | 19011 | `_engine-C/pages/giai-ma-jwt.html` |
| 8. Kiểm thử, AI và triển khai | Review code AI sinh | `module-8-kiem-thu-ai-trien-khai/review-code-ai/` | 19021 | `_engine-C/pages/review-code-ai.html` |

Dựng lại trang của Module 7–8: `python3 _engine-C/build.py`.

Dựng lại trang của Module 1–3: `python3 _engine-A/build.py` (dữ liệu chạy thật ở `_engine-A/data/<trang>.js`, chép thành `data.js` cạnh `index.html`).

Dựng lại trang của Module 4–6: `python3 _engine-B/build.py` (dữ liệu chạy thật ở `_engine-B/data/<trang>.js`, chép thành `data.js` cạnh `index.html`).
