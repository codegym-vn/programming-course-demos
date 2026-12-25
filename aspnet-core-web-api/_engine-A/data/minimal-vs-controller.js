// Response chạy thật (.NET 10.0.401): Minimal API Module 2 và ProductsController Module 3.
var DATA = {
 "minimal200": "{\"id\":5,\"sku\":\"TP-001\",\"name\":\"Cà phê rang xay 500g\",\"price\":165000,\"stock\":60,\"categoryId\":2}",
 "minimal404": {
  "status": 404,
  "headers": [
   [
    "Content-Length",
    "0"
   ],
   [
    "Date",
    "Fri, 25 Dec 2026 08:09:51 GMT"
   ],
   [
    "Server",
    "Kestrel"
   ]
  ],
  "body": ""
 },
 "controller200": "{\"id\":5,\"sku\":\"TP-001\",\"name\":\"Cà phê rang xay 500g\",\"price\":165000,\"stock\":60,\"categoryId\":2}",
 "controller404": "{\"type\":\"https://tools.ietf.org/html/rfc9110#section-15.5.5\",\"title\":\"Not Found\",\"status\":404,\"traceId\":\"00-9638764b3d5b83a414a551580d0e61e5-52057b6b5de76e97-00\"}"
};
