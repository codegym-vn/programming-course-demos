// Request/response chạy thật (.NET 10.0.401): API Module 3 và dự án cuối khoá (lời giải 19025) chạy ở máy soạn; token rút gọn; cổng đổi 5181 -> 5080.
var DATA = {
 "web1": {
  "req": "GET /api/products?categoryId=2&maxPrice=200000",
  "auth": null,
  "ct": null,
  "reqBody": null,
  "status": 200,
  "reason": "OK",
  "headers": [
   [
    "Content-Type",
    "application/json; charset=utf-8"
   ]
  ],
  "body": "[{\"id\":5,\"sku\":\"TP-001\",\"name\":\"Cà phê rang xay 500g\",\"price\":165000,\"stock\":60,\"categoryId\":2},{\"id\":6,\"sku\":\"TP-002\",\"name\":\"Trà ô long 200g\",\"price\":120000,\"stock\":35,\"categoryId\":2}]",
  "src": "API Module 3"
 },
 "web2": {
  "req": "GET /api/products/5",
  "auth": null,
  "ct": null,
  "reqBody": null,
  "status": 200,
  "reason": "OK",
  "headers": [
   [
    "Content-Type",
    "application/json; charset=utf-8"
   ]
  ],
  "body": "{\"id\":5,\"sku\":\"TP-001\",\"name\":\"Cà phê rang xay 500g\",\"price\":165000,\"stock\":60,\"categoryId\":2}",
  "src": "API Module 3"
 },
 "app1": {
  "req": "POST /api/auth/login",
  "auth": null,
  "ct": "application/json",
  "reqBody": "{\"email\":\"an@example.com\",\"password\":\"Mart@2026\"}",
  "status": 200,
  "reason": "OK",
  "headers": [
   [
    "Content-Type",
    "application/json; charset=utf-8"
   ]
  ],
  "body": "{\"accessToken\":\"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...\",\"tokenType\":\"Bearer\",\"expiresAt\":\"2026-12-25T09:45:11.392273Z\"}",
  "src": "dự án cuối khoá"
 },
 "app2": {
  "req": "POST /api/orders",
  "auth": "Bearer eyJhbGciOiJIUzI1NiIs...",
  "ct": "application/json",
  "reqBody": "{\"items\":[{\"productId\":8,\"quantity\":2},{\"productId\":9,\"quantity\":3}]}",
  "status": 201,
  "reason": "Created",
  "headers": [
   [
    "Content-Type",
    "application/json; charset=utf-8"
   ],
   [
    "Location",
    "http://localhost:5080/api/orders/9"
   ]
  ],
  "body": "{\"id\":9,\"userId\":1,\"createdAt\":\"2026-12-25T08:45:11.448078Z\",\"status\":\"Pending\",\"total\":680000.0,\"items\":[{\"productId\":8,\"productName\":\"Mật ong rừng 500ml\",\"quantity\":2,\"unitPrice\":250000.0,\"lineTotal\":500000.0},{\"productId\":9,\"productName\":\"Bút bi CodeGym (hộp 20 cây)\",\"quantity\":3,\"unitPrice\":60000.0,\"lineTotal\":180000.0}]}",
  "src": "dự án cuối khoá"
 },
 "par1": {
  "req": "GET /api/reports/revenue-by-category?from=2026-11-01&to=2026-12-01",
  "auth": "Bearer eyJhbGciOiJIUzI1NiIs...",
  "ct": null,
  "reqBody": null,
  "status": 200,
  "reason": "OK",
  "headers": [
   [
    "Content-Type",
    "application/json; charset=utf-8"
   ]
  ],
  "body": "[{\"categoryId\":1,\"categoryName\":\"Đồ gia dụng\",\"quantitySold\":5,\"revenue\":2416000.0},{\"categoryId\":2,\"categoryName\":\"Thực phẩm\",\"quantitySold\":10,\"revenue\":1735000.0},{\"categoryId\":3,\"categoryName\":\"Văn phòng phẩm\",\"quantitySold\":11,\"revenue\":785000.0}]",
  "src": "dự án cuối khoá"
 },
 "par2": {
  "req": "PUT /api/orders/7/status",
  "auth": "Bearer eyJhbGciOiJIUzI1NiIs...",
  "ct": "application/json",
  "reqBody": "{\"status\":\"Paid\"}",
  "status": 200,
  "reason": "OK",
  "headers": [
   [
    "Content-Type",
    "application/json; charset=utf-8"
   ]
  ],
  "body": "{\"id\":7,\"userId\":2,\"createdAt\":\"2026-11-15T10:10:00Z\",\"status\":\"Paid\",\"total\":670000.0,\"items\":[{\"productId\":7,\"productName\":\"Hạt điều rang muối 500g\",\"quantity\":2,\"unitPrice\":210000.0,\"lineTotal\":420000.0},{\"productId\":8,\"productName\":\"Mật ong rừng 500ml\",\"quantity\":1,\"unitPrice\":250000.0,\"lineTotal\":250000.0}]}",
  "src": "dự án cuối khoá"
 }
};
