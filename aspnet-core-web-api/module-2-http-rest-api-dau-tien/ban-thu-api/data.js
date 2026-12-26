// Request/response chạy thật CodeGym Mart API Module 2 (.NET 10.0.401), ghi bằng tools/cap.py; cổng đổi 5181 -> 5080.
var DATA = [
 {
  "id": "cats",
  "label": "Danh sách danh mục",
  "method": "GET",
  "path": "/api/categories",
  "reqHeaders": {
   "Accept": "application/json"
  },
  "reqBody": null,
  "status": 200,
  "reason": "OK",
  "headers": [
   [
    "Content-Type",
    "application/json; charset=utf-8"
   ],
   [
    "Date",
    "Fri, 25 Dec 2026 08:09:51 GMT"
   ],
   [
    "Server",
    "Kestrel"
   ],
   [
    "Transfer-Encoding",
    "chunked"
   ]
  ],
  "body": "[{\"id\":1,\"name\":\"Đồ gia dụng\",\"slug\":\"do-gia-dung\"},{\"id\":2,\"name\":\"Thực phẩm\",\"slug\":\"thuc-pham\"},{\"id\":3,\"name\":\"Văn phòng phẩm\",\"slug\":\"van-phong-pham\"}]",
  "truncated": false
 },
 {
  "id": "cat2",
  "label": "Danh mục theo id",
  "method": "GET",
  "path": "/api/categories/2",
  "reqHeaders": {},
  "reqBody": null,
  "status": 200,
  "reason": "OK",
  "headers": [
   [
    "Content-Type",
    "application/json; charset=utf-8"
   ],
   [
    "Date",
    "Fri, 25 Dec 2026 08:09:51 GMT"
   ],
   [
    "Server",
    "Kestrel"
   ],
   [
    "Transfer-Encoding",
    "chunked"
   ]
  ],
  "body": "{\"id\":2,\"name\":\"Thực phẩm\",\"slug\":\"thuc-pham\"}",
  "truncated": false
 },
 {
  "id": "cat99",
  "label": "Danh mục không tồn tại",
  "method": "GET",
  "path": "/api/categories/99",
  "reqHeaders": {},
  "reqBody": null,
  "status": 404,
  "reason": "Not Found",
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
  "body": "",
  "truncated": false
 },
 {
  "id": "catslug",
  "label": "Danh mục theo slug",
  "method": "GET",
  "path": "/api/categories/thuc-pham",
  "reqHeaders": {},
  "reqBody": null,
  "status": 200,
  "reason": "OK",
  "headers": [
   [
    "Content-Type",
    "application/json; charset=utf-8"
   ],
   [
    "Date",
    "Fri, 25 Dec 2026 08:09:51 GMT"
   ],
   [
    "Server",
    "Kestrel"
   ],
   [
    "Transfer-Encoding",
    "chunked"
   ]
  ],
  "body": "{\"id\":2,\"name\":\"Thực phẩm\",\"slug\":\"thuc-pham\"}",
  "truncated": false
 },
 {
  "id": "postcat",
  "label": "Tạo danh mục mới",
  "method": "POST",
  "path": "/api/categories",
  "reqHeaders": {
   "Content-Type": "application/json"
  },
  "reqBody": "{\"name\": \"Đồ chơi\", \"slug\": \"do-choi\"}",
  "status": 201,
  "reason": "Created",
  "headers": [
   [
    "Content-Type",
    "application/json; charset=utf-8"
   ],
   [
    "Date",
    "Fri, 25 Dec 2026 08:09:51 GMT"
   ],
   [
    "Server",
    "Kestrel"
   ],
   [
    "Location",
    "/api/categories/4"
   ],
   [
    "Transfer-Encoding",
    "chunked"
   ]
  ],
  "body": "{\"id\":4,\"name\":\"Đồ chơi\",\"slug\":\"do-choi\"}",
  "truncated": false
 },
 {
  "id": "postNoCT",
  "label": "Tạo danh mục, thiếu Content-Type",
  "method": "POST",
  "path": "/api/categories",
  "reqHeaders": {},
  "reqBody": "{\"name\": \"Sách\", \"slug\": \"sach\"}",
  "status": 415,
  "reason": "Unsupported Media Type",
  "headers": [
   [
    "Content-Type",
    "text/plain; charset=utf-8"
   ],
   [
    "Date",
    "Fri, 25 Dec 2026 08:09:51 GMT"
   ],
   [
    "Server",
    "Kestrel"
   ],
   [
    "Transfer-Encoding",
    "chunked"
   ]
  ],
  "body": "Microsoft.AspNetCore.Http.BadHttpRequestException: Expected a supported JSON media type but got \"\".",
  "truncated": true
 },
 {
  "id": "postBadJson",
  "label": "Tạo danh mục, JSON hỏng",
  "method": "POST",
  "path": "/api/categories",
  "reqHeaders": {
   "Content-Type": "application/json"
  },
  "reqBody": "{\"name\": \"Sách\", ",
  "status": 400,
  "reason": "Bad Request",
  "headers": [
   [
    "Content-Type",
    "text/plain; charset=utf-8"
   ],
   [
    "Date",
    "Fri, 25 Dec 2026 08:09:51 GMT"
   ],
   [
    "Server",
    "Kestrel"
   ],
   [
    "Transfer-Encoding",
    "chunked"
   ]
  ],
  "body": "Microsoft.AspNetCore.Http.BadHttpRequestException: Failed to read parameter \"Category input\" from the request body as JSON.",
  "truncated": true
 },
 {
  "id": "prodsKw",
  "label": "Sản phẩm lọc từ khoá và giá",
  "method": "GET",
  "path": "/api/products?keyword=500&minPrice=150000",
  "reqHeaders": {},
  "reqBody": null,
  "status": 200,
  "reason": "OK",
  "headers": [
   [
    "Content-Type",
    "application/json; charset=utf-8"
   ],
   [
    "Date",
    "Fri, 25 Dec 2026 08:09:51 GMT"
   ],
   [
    "Server",
    "Kestrel"
   ],
   [
    "Transfer-Encoding",
    "chunked"
   ]
  ],
  "body": "[{\"id\":1,\"sku\":\"GD-001\",\"name\":\"Bình giữ nhiệt 500ml\",\"price\":189000,\"stock\":40,\"categoryId\":1},{\"id\":5,\"sku\":\"TP-001\",\"name\":\"Cà phê rang xay 500g\",\"price\":165000,\"stock\":60,\"categoryId\":2},{\"id\":7,\"sku\":\"TP-003\",\"name\":\"Hạt điều rang muối 500g\",\"price\":210000,\"stock\":18,\"categoryId\":2},{\"id\":8,\"sku\":\"TP-004\",\"name\":\"Mật ong rừng 500ml\",\"price\":250000,\"stock\":5,\"categoryId\":2}]",
  "truncated": false
 },
 {
  "id": "prodsP3",
  "label": "Sản phẩm trang 3",
  "method": "GET",
  "path": "/api/products?page=3",
  "reqHeaders": {},
  "reqBody": null,
  "status": 200,
  "reason": "OK",
  "headers": [
   [
    "Content-Type",
    "application/json; charset=utf-8"
   ],
   [
    "Date",
    "Fri, 25 Dec 2026 08:09:51 GMT"
   ],
   [
    "Server",
    "Kestrel"
   ],
   [
    "Transfer-Encoding",
    "chunked"
   ]
  ],
  "body": "[{\"id\":11,\"sku\":\"VP-003\",\"name\":\"Giấy A4 70gsm (ram 500 tờ)\",\"price\":75000,\"stock\":80,\"categoryId\":3},{\"id\":12,\"sku\":\"VP-004\",\"name\":\"Đèn bàn LED chống cận\",\"price\":420000,\"stock\":9,\"categoryId\":3}]",
  "truncated": false
 },
 {
  "id": "prod5",
  "label": "Sản phẩm theo id",
  "method": "GET",
  "path": "/api/products/5",
  "reqHeaders": {},
  "reqBody": null,
  "status": 200,
  "reason": "OK",
  "headers": [
   [
    "Content-Type",
    "application/json; charset=utf-8"
   ],
   [
    "Date",
    "Fri, 25 Dec 2026 08:09:51 GMT"
   ],
   [
    "Server",
    "Kestrel"
   ],
   [
    "Transfer-Encoding",
    "chunked"
   ]
  ],
  "body": "{\"id\":5,\"sku\":\"TP-001\",\"name\":\"Cà phê rang xay 500g\",\"price\":165000,\"stock\":60,\"categoryId\":2}",
  "truncated": false
 },
 {
  "id": "prodabc",
  "label": "Sản phẩm id không phải số",
  "method": "GET",
  "path": "/api/products/abc",
  "reqHeaders": {},
  "reqBody": null,
  "status": 404,
  "reason": "Not Found",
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
  "body": "",
  "truncated": false
 },
 {
  "id": "prodsBadMin",
  "label": "Giá tối thiểu sai kiểu",
  "method": "GET",
  "path": "/api/products?minPrice=abc",
  "reqHeaders": {},
  "reqBody": null,
  "status": 400,
  "reason": "Bad Request",
  "headers": [
   [
    "Content-Type",
    "text/plain; charset=utf-8"
   ],
   [
    "Date",
    "Fri, 25 Dec 2026 08:09:51 GMT"
   ],
   [
    "Server",
    "Kestrel"
   ],
   [
    "Transfer-Encoding",
    "chunked"
   ]
  ],
  "body": "Microsoft.AspNetCore.Http.BadHttpRequestException: Failed to bind parameter \"Nullable<decimal> minPrice\" from \"abc\".",
  "truncated": true
 },
 {
  "id": "del",
  "label": "DELETE trên route chỉ có GET",
  "method": "DELETE",
  "path": "/api/categories/1",
  "reqHeaders": {},
  "reqBody": null,
  "status": 405,
  "reason": "Method Not Allowed",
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
   ],
   [
    "Allow",
    "GET"
   ]
  ],
  "body": "",
  "truncated": false
 }
];
