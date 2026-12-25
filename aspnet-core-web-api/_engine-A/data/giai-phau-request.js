// Request/response thô chạy thật CodeGym Mart API Module 2 (.NET 10.0.401), ghi bằng http.client.
// Response gốc dùng Transfer-Encoding: chunked; body dưới đây đã ghép lại từ các chunk.
var DATA = [
 {
  "id": "post",
  "req": [
   "POST /api/categories HTTP/1.1",
   "Host: localhost:5080",
   "Content-Type: application/json",
   "Accept: application/json",
   "Content-Length: 42"
  ],
  "reqBody": "{\"name\": \"Đồ chơi\", \"slug\": \"do-choi\"}",
  "resp": [
   "HTTP/1.1 201 Created",
   "Content-Type: application/json; charset=utf-8",
   "Date: Fri, 25 Dec 2026 07:34:03 GMT",
   "Server: Kestrel",
   "Location: /api/categories/4",
   "Transfer-Encoding: chunked"
  ],
  "respBody": "{\"id\":4,\"name\":\"Đồ chơi\",\"slug\":\"do-choi\"}"
 },
 {
  "id": "get",
  "req": [
   "GET /api/products?keyword=500&minPrice=150000 HTTP/1.1",
   "Host: localhost:5080",
   "Accept: application/json"
  ],
  "reqBody": "",
  "resp": [
   "HTTP/1.1 200 OK",
   "Content-Type: application/json; charset=utf-8",
   "Date: Fri, 25 Dec 2026 07:34:03 GMT",
   "Server: Kestrel",
   "Transfer-Encoding: chunked"
  ],
  "respBody": "[{\"id\":1,\"sku\":\"GD-001\",\"name\":\"Bình giữ nhiệt 500ml\",\"price\":189000,\"stock\":40,\"categoryId\":1},{\"id\":5,\"sku\":\"TP-001\",\"name\":\"Cà phê rang xay 500g\",\"price\":165000,\"stock\":60,\"categoryId\":2},{\"id\":7,\"sku\":\"TP-003\",\"name\":\"Hạt điều rang muối 500g\",\"price\":210000,\"stock\":18,\"categoryId\":2},{\"id\":8,\"sku\":\"TP-004\",\"name\":\"Mật ong rừng 500ml\",\"price\":250000,\"stock\":5,\"categoryId\":2}]"
 }
];
