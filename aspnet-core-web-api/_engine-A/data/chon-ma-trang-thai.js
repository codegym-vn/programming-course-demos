// Response chạy thật (.NET 10.0.401) của CodeGym Mart API Module 2, Module 3 và dự án cuối khoá. Body 500 rút gọn phần exception.
var DATA = {
 "404route": {
  "req": "GET /api/product",
  "reqBody": null,
  "reqCT": null,
  "status": 404,
  "reason": "Not Found",
  "headers": [
   [
    "Content-Length",
    "0"
   ]
  ],
  "body": "",
  "src": "Module 2"
 },
 "405": {
  "req": "DELETE /api/categories/1",
  "reqBody": null,
  "reqCT": null,
  "status": 405,
  "reason": "Method Not Allowed",
  "headers": [
   [
    "Content-Length",
    "0"
   ],
   [
    "Allow",
    "GET"
   ]
  ],
  "body": "",
  "src": "Module 2"
 },
 "415": {
  "req": "POST /api/products",
  "reqBody": "{\"sku\":\"VP-006\",\"name\":\"Kẹp giấy\",\"price\":15000,\"stock\":40,\"categoryId\":3}",
  "reqCT": null,
  "status": 415,
  "reason": "Unsupported Media Type",
  "headers": [
   [
    "Content-Type",
    "application/problem+json; charset=utf-8"
   ]
  ],
  "body": "{\"type\":\"https://tools.ietf.org/html/rfc9110#section-15.5.16\",\"title\":\"Unsupported Media Type\",\"status\":415,\"traceId\":\"00-7c44190aacbbfb763ccc0af006386532-0734b58c685cd49e-00\"}",
  "src": "Module 3"
 },
 "400": {
  "req": "POST /api/products",
  "reqBody": "{\"sku\":\"VP-005\",\"name\":\"Bìa hồ sơ\",\"price\":-5000,\"stock\":3,\"categoryId\":3}",
  "reqCT": "application/json",
  "status": 400,
  "reason": "Bad Request",
  "headers": [
   [
    "Content-Type",
    "application/problem+json; charset=utf-8"
   ]
  ],
  "body": "{\"type\":\"https://tools.ietf.org/html/rfc9110#section-15.5.1\",\"title\":\"One or more validation errors occurred.\",\"status\":400,\"errors\":{\"Price\":[\"The field Price must be between 1000 and 100000000.\"]},\"traceId\":\"00-83b5c191611a2c8cfef8a6500a5b3ef5-35e8995cbd969dfd-00\"}",
  "src": "Module 3"
 },
 "404": {
  "req": "GET /api/products/99",
  "reqBody": null,
  "reqCT": null,
  "status": 404,
  "reason": "Not Found",
  "headers": [
   [
    "Content-Type",
    "application/problem+json; charset=utf-8"
   ]
  ],
  "body": "{\"type\":\"https://tools.ietf.org/html/rfc9110#section-15.5.5\",\"title\":\"Not Found\",\"status\":404,\"traceId\":\"00-9638764b3d5b83a414a551580d0e61e5-52057b6b5de76e97-00\"}",
  "src": "Module 3"
 },
 "409": {
  "req": "POST /api/products",
  "reqBody": "{\"sku\":\"GD-005\",\"name\":\"Chảo chống dính 28cm\",\"price\":359000,\"stock\":10,\"categoryId\":1}",
  "reqCT": "application/json",
  "status": 409,
  "reason": "Conflict",
  "headers": [
   [
    "Content-Type",
    "application/problem+json; charset=utf-8"
   ]
  ],
  "body": "{\"type\":\"https://tools.ietf.org/html/rfc9110#section-15.5.10\",\"title\":\"SKU đã tồn tại\",\"status\":409,\"detail\":\"Đã có sản phẩm mang SKU GD-005.\",\"traceId\":\"00-d7d194de73f3c1757f317f14f4d28cd4-972e192dae6c5535-00\"}",
  "src": "Module 3"
 },
 "200": {
  "req": "GET /api/products/5",
  "reqBody": null,
  "reqCT": null,
  "status": 200,
  "reason": "OK",
  "headers": [
   [
    "Content-Type",
    "application/json; charset=utf-8"
   ]
  ],
  "body": "{\"id\":5,\"sku\":\"TP-001\",\"name\":\"Cà phê rang xay 500g\",\"price\":165000,\"stock\":60,\"categoryId\":2}",
  "src": "Module 3"
 },
 "201": {
  "req": "POST /api/products",
  "reqBody": "{\"sku\":\"GD-005\",\"name\":\"Chảo chống dính 26cm\",\"price\":329000,\"stock\":15,\"categoryId\":1}",
  "reqCT": "application/json",
  "status": 201,
  "reason": "Created",
  "headers": [
   [
    "Content-Type",
    "application/json; charset=utf-8"
   ],
   [
    "Location",
    "http://localhost:5080/api/products/13"
   ]
  ],
  "body": "{\"id\":13,\"sku\":\"GD-005\",\"name\":\"Chảo chống dính 26cm\",\"price\":329000,\"stock\":15,\"categoryId\":1}",
  "src": "Module 3"
 },
 "204": {
  "req": "DELETE /api/products/13",
  "reqBody": null,
  "reqCT": null,
  "status": 204,
  "reason": "No Content",
  "headers": [],
  "body": "",
  "src": "Module 3"
 },
 "500": {
  "req": "GET /api/products/5",
  "reqBody": null,
  "reqCT": null,
  "status": 500,
  "reason": "Internal Server Error",
  "headers": [
   [
    "Content-Type",
    "application/problem+json"
   ]
  ],
  "body": "{\"type\":\"https://tools.ietf.org/html/rfc9110#section-15.6.1\",\"title\":\"Microsoft.AspNetCore.Routing.Matching.AmbiguousMatchException\",\"status\":500,\"detail\":\"The request matched multiple endpoints. Matches: \\n\\nCodeGymMart.Api.Controllers.ProductsController.GetById (CodeGymMart.Api)\\nCodeGymMart.Api.Controllers.ProductsController.GetBySku (CodeGymMart.Api)\",\"exception\":{...},...}",
  "src": "Module 3, bài tìm lỗi (hai route trùng nhau)"
 },
 "401": {
  "req": "POST /api/orders",
  "reqBody": "{\"items\":[{\"productId\":8,\"quantity\":2}]}",
  "reqCT": "application/json",
  "reqAuth": null,
  "status": 401,
  "reason": "Unauthorized",
  "headers": [
   [
    "Content-Type",
    "application/problem+json; charset=utf-8"
   ],
   [
    "WWW-Authenticate",
    "Bearer"
   ]
  ],
  "body": "{\"type\":\"https://tools.ietf.org/html/rfc9110#section-15.5.2\",\"title\":\"Unauthorized\",\"status\":401,\"traceId\":\"00-1c6dbc68636317d3ae06f4ba4d9de5d8-17d6d3693e23e1da-00\"}",
  "src": "dự án cuối khoá, Module 8: đặt hàng không gửi token"
 },
 "403": {
  "req": "GET /api/reports/revenue-by-category?from=2026-11-01&to=2026-12-01",
  "reqBody": null,
  "reqCT": null,
  "reqAuth": "Bearer eyJhbGciOiJIUzI1NiIs...",
  "status": 403,
  "reason": "Forbidden",
  "headers": [
   [
    "Content-Type",
    "application/problem+json; charset=utf-8"
   ]
  ],
  "body": "{\"type\":\"https://tools.ietf.org/html/rfc9110#section-15.5.4\",\"title\":\"Forbidden\",\"status\":403,\"traceId\":\"00-1849e9b8503729be0cefe33d3dee11ce-c96286720cac69bd-00\"}",
  "src": "dự án cuối khoá, Module 8: Customer xem báo cáo doanh thu"
 }
};
