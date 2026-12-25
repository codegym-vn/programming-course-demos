// Hoi thoai minh hoa; moi output (JSON, so cau SQL) lay tu lan chay that
// CodeGym Mart API (.NET 10). CodeGym Mart la cua hang gia dinh.
window.REVIEW = [
 {
  "who": "me",
  "name": "Bạn",
  "text": "Viết endpoint báo cáo doanh thu theo danh mục cho CodeGym Mart, chỉ tính đơn Paid và Shipped, lọc theo from/to.",
  "note": "Prompt ngắn, không nói ai được xem, không nói hiệu năng."
 },
 {
  "who": "ai",
  "name": "Trợ lý AI",
  "text": "Đây là controller báo cáo. Mình thêm cả endpoint order-lines để bạn đối chiếu.",
  "pre": "[ApiController]\n[Route(\"api/reports\")]\n[Authorize]\npublic class ReportsController(MartDbContext db,\n    ILogger<ReportsController> logger) : ControllerBase\n{\n    [HttpGet(\"revenue-by-category\")]\n    public async Task<ActionResult<List<RevenueRow>>> Revenue(\n        DateTime? from, DateTime? to)\n    {\n        try\n        {\n            var result = new List<RevenueRow>();\n            var categories = await db.Categories.ToListAsync();\n            foreach (var category in categories)\n            {\n                double revenue = 0;\n                var products = await db.Products\n                    .Where(p => p.CategoryId == category.Id)\n                    .ToListAsync();\n                foreach (var product in products)\n                {\n                    var items = await db.OrderItems\n                        .Where(i => i.ProductId == product.Id)\n                        // ... Join Orders, loc Paid/Shipped, from/to\n                        .ToListAsync();\n                    foreach (var item in items)\n                        revenue += (double)item.UnitPrice\n                            * item.Quantity;\n                }\n                result.Add(new RevenueRow(category.Id,\n                    category.Name, revenue));\n            }\n            return Ok(result.OrderByDescending(r => r.Revenue));\n        }\n        catch (Exception ex)\n        {\n            logger.LogError(ex, \"Loi bao cao doanh thu\");\n            return Ok(new List<RevenueRow>());\n        }\n    }\n\n    [HttpGet(\"order-lines\")]   // tra moi dong hang, khong gioi han\n    public async Task<ActionResult<List<OrderLineRow>>> OrderLines(\n        DateTime? from, DateTime? to) { /* ... */ }\n}",
  "note": "Code build được ngay. Đừng vội tin: hãy chạy thử và đọc từng dòng."
 },
 {
  "who": "term",
  "name": "Chạy thử bằng tài khoản khách An (Customer)",
  "text": "GET http://localhost:5080/api/reports/revenue-by-category?from=2026-11-01&to=2026-12-01",
  "pre": "HTTP/1.1 200\nContent-Type: application/json; charset=utf-8\n\n[\n  {\n    \"categoryId\": 1,\n    \"categoryName\": \"Đồ gia dụng\",\n    \"revenue\": 2416000\n  },\n  {\n    \"categoryId\": 2,\n    \"categoryName\": \"Thực phẩm\",\n    \"revenue\": 1065000\n  },\n  {\n    \"categoryId\": 3,\n    \"categoryName\": \"Văn phòng phẩm\",\n    \"revenue\": 785000\n  }\n]",
  "note": "Khách hàng xem được doanh thu toàn cửa hàng. Log EF Core đếm được 16 câu SQL cho một request."
 },
 {
  "who": "rv",
  "name": "anh Quân (backend lead) review",
  "list": [
   "<b>Phân quyền</b>: <code>[Authorize]</code> chỉ cần đăng nhập. Báo cáo doanh thu phải là <code>[Authorize(Policy = \"AdminOnly\")]</code>.",
   "<b>N+1</b>: vòng lặp danh mục, rồi sản phẩm, mỗi vòng một truy vấn. 3 danh mục, 12 sản phẩm thành 16 câu SQL. Dữ liệu thật sẽ là hàng nghìn câu.",
   "<b>Tiền dùng double</b>: <code>(double)item.UnitPrice</code> có thể lệch số lẻ. Giữ <code>decimal</code> từ đầu đến cuối.",
   "<b>order-lines</b>: không ai yêu cầu, trả mọi dòng hàng, không phân trang. Thêm endpoint là thêm chỗ lộ dữ liệu.",
   "<b>Nuốt lỗi</b>: <code>catch</code> rồi trả <code>Ok</code> danh sách rỗng. Lỗi CSDL biến thành \"doanh thu bằng 0\". Để lỗi đi tới exception handler, trả 500 dạng ProblemDetails."
  ],
  "note": "Mỗi vấn đề là một câu hỏi trong bảng tự kiểm của bài đọc."
 },
 {
  "who": "me",
  "name": "Bạn",
  "text": "Viết lại: chỉ Admin (policy AdminOnly). Một truy vấn GroupBy trong ReportService, không vòng lặp gọi CSDL. Tiền là decimal. Bỏ order-lines. Không try/catch trong controller. Thêm CancellationToken.",
  "note": "Prompt lần hai nêu rõ ràng buộc: ai được gọi, bao nhiêu truy vấn, kiểu dữ liệu, phạm vi."
 },
 {
  "who": "ai",
  "name": "Trợ lý AI",
  "text": "Đã chuyển logic sang ReportService, controller chỉ gọi service.",
  "pre": "[ApiController]\n[Route(\"api/reports\")]\n[Authorize(Policy = \"AdminOnly\")]\npublic class ReportsController(IReportService reports)\n    : ControllerBase\n{\n    [HttpGet(\"revenue-by-category\")]\n    public async Task<List<RevenueByCategoryResponse>> Revenue(\n        DateTime? from, DateTime? to, CancellationToken ct)\n        => await reports.RevenueByCategoryAsync(from, to, ct);\n}\n\n// ReportService: mot truy van, tien la decimal\nvar rows = await items          // OrderItems Join Orders,\n    .GroupBy(x => new           // da loc Paid/Shipped, from/to\n    {\n        x.Item.Product!.CategoryId,\n        x.Item.Product.Category!.Name\n    })\n    .Select(g => new RevenueByCategoryResponse(\n        g.Key.CategoryId, g.Key.Name,\n        g.Sum(x => x.Item.Quantity),\n        g.Sum(x => x.Item.UnitPrice * x.Item.Quantity)))\n    .ToListAsync(ct);",
  "note": "Code ngắn hơn và đúng yêu cầu. Vẫn phải kiểm lại bằng request thật."
 },
 {
  "who": "term",
  "name": "Kiểm lại: khách An (Customer)",
  "text": "GET .../api/reports/revenue-by-category?from=2026-11-01&to=2026-12-01",
  "pre": "HTTP/1.1 403 Forbidden\nContent-Type: application/problem+json; charset=utf-8\n\n{\n  \"type\": \"https://tools.ietf.org/html/rfc9110#section-15.5.4\",\n  \"title\": \"Forbidden\",\n  \"status\": 403,\n  \"traceId\": \"00-fad1c2ffdd92ea7f612edd0353cb1b6e-7e459ef3d147d6b0-00\"\n}",
  "note": "Khách hàng bị chặn ở bước phân quyền: 403."
 },
 {
  "who": "term",
  "name": "Kiểm lại: quản trị viên (Admin)",
  "text": "Cùng request, token Admin. Log EF Core chỉ còn 1 câu SQL:",
  "pre": "HTTP/1.1 200 OK\n\n[\n  {\n    \"categoryId\": 1,\n    \"categoryName\": \"Đồ gia dụng\",\n    \"quantitySold\": 5,\n    \"revenue\": 2416000.0\n  },\n  {\n    \"categoryId\": 2,\n    \"categoryName\": \"Thực phẩm\",\n    \"quantitySold\": 7,\n    \"revenue\": 1065000.0\n  },\n  {\n    \"categoryId\": 3,\n    \"categoryName\": \"Văn phòng phẩm\",\n    \"quantitySold\": 11,\n    \"revenue\": 785000.0\n  }\n]\n\n-- SQL do EF Core sinh (1 câu)\nSELECT \"p\".\"CategoryId\", \"c\".\"Name\", COALESCE(SUM(\"o\".\"Quantity\"), 0), COALESCE(ef_sum(ef_multiply(\"o\".\"UnitPrice\", CAST(\"o\".\"Quantity\" AS TEXT))), '0.0')\nFROM \"OrderItems\" AS \"o\"\nINNER JOIN \"Orders\" AS \"o0\" ON \"o\".\"OrderId\" = \"o0\".\"Id\"\nINNER JOIN \"Products\" AS \"p\" ON \"o\".\"ProductId\" = \"p\".\"Id\"\nINNER JOIN \"Categories\" AS \"c\" ON \"p\".\"CategoryId\" = \"c\".\"Id\"\nWHERE \"o0\".\"Status\" IN ('Paid', 'Shipped') AND \"o0\".\"CreatedAt\" >= @f AND \"o0\".\"CreatedAt\" < @t\nGROUP BY \"p\".\"CategoryId\", \"c\".\"Name\"",
  "note": "Số liệu giống bản cũ, nhưng 16 câu SQL còn 1, tiền là decimal (SQLite lưu decimal dạng TEXT nên JSON hiện 2416000.0)."
 }
];
