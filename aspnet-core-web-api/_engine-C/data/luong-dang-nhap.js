// Du lieu chay that: CodeGym Mart API (loi giai tham khao, .NET 10), 25/12/2026.
// Token rut gon. Du lieu cua hang la gia dinh, chi de hoc.
window.FLOW = {
 "tokens": {
  "an": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "admin": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expired": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "anon": null
 },
 "results": {
  "anon|GET /api/products?pageSize=2": {
   "status": 200,
   "headers": {
    "Content-Type": "application/json; charset=utf-8"
   },
   "body": {
    "items": [
     {
      "id": 1,
      "sku": "GD-001",
      "name": "Bình giữ nhiệt 500ml",
      "price": 189000.0,
      "stock": 40,
      "isActive": true,
      "categoryId": 1,
      "categoryName": "Đồ gia dụng",
      "version": 0
     },
     "... (rút gọn)"
    ],
    "page": 1,
    "pageSize": 2,
    "totalCount": 12,
    "totalPages": 6
   }
  },
  "anon|GET /api/orders/1": {
   "status": 401,
   "headers": {
    "Content-Type": "application/problem+json; charset=utf-8",
    "WWW-Authenticate": "Bearer"
   },
   "body": {
    "type": "https://tools.ietf.org/html/rfc9110#section-15.5.2",
    "title": "Unauthorized",
    "status": 401,
    "traceId": "00-1411ad19f4e..."
   }
  },
  "anon|GET /api/orders/2": {
   "status": 401,
   "headers": {
    "Content-Type": "application/problem+json; charset=utf-8",
    "WWW-Authenticate": "Bearer"
   },
   "body": {
    "type": "https://tools.ietf.org/html/rfc9110#section-15.5.2",
    "title": "Unauthorized",
    "status": 401,
    "traceId": "00-beacd9e98cd..."
   }
  },
  "anon|POST /api/categories": {
   "status": 401,
   "headers": {
    "Content-Type": "application/problem+json; charset=utf-8",
    "WWW-Authenticate": "Bearer"
   },
   "body": {
    "type": "https://tools.ietf.org/html/rfc9110#section-15.5.2",
    "title": "Unauthorized",
    "status": 401,
    "traceId": "00-21089ab92f3..."
   }
  },
  "anon|GET /api/reports/revenue-by-category?from=2026-11-01&to=2026-12-01": {
   "status": 401,
   "headers": {
    "Content-Type": "application/problem+json; charset=utf-8",
    "WWW-Authenticate": "Bearer"
   },
   "body": {
    "type": "https://tools.ietf.org/html/rfc9110#section-15.5.2",
    "title": "Unauthorized",
    "status": 401,
    "traceId": "00-c22e49ab0ee..."
   }
  },
  "expired|GET /api/products?pageSize=2": {
   "status": 200,
   "headers": {
    "Content-Type": "application/json; charset=utf-8"
   },
   "body": {
    "items": [
     {
      "id": 1,
      "sku": "GD-001",
      "name": "Bình giữ nhiệt 500ml",
      "price": 189000.0,
      "stock": 40,
      "isActive": true,
      "categoryId": 1,
      "categoryName": "Đồ gia dụng",
      "version": 0
     },
     "... (rút gọn)"
    ],
    "page": 1,
    "pageSize": 2,
    "totalCount": 12,
    "totalPages": 6
   }
  },
  "expired|GET /api/orders/1": {
   "status": 401,
   "headers": {
    "Content-Type": "application/problem+json; charset=utf-8",
    "WWW-Authenticate": "Bearer error=\"invalid_token\", error_description=\"The token expired at '12/25/2026 07:33:59'\""
   },
   "body": {
    "type": "https://tools.ietf.org/html/rfc9110#section-15.5.2",
    "title": "Unauthorized",
    "status": 401,
    "traceId": "00-39042b2b379..."
   }
  },
  "expired|GET /api/orders/2": {
   "status": 401,
   "headers": {
    "Content-Type": "application/problem+json; charset=utf-8",
    "WWW-Authenticate": "Bearer error=\"invalid_token\", error_description=\"The token expired at '12/25/2026 07:33:59'\""
   },
   "body": {
    "type": "https://tools.ietf.org/html/rfc9110#section-15.5.2",
    "title": "Unauthorized",
    "status": 401,
    "traceId": "00-f856b3eb985..."
   }
  },
  "expired|POST /api/categories": {
   "status": 401,
   "headers": {
    "Content-Type": "application/problem+json; charset=utf-8",
    "WWW-Authenticate": "Bearer error=\"invalid_token\", error_description=\"The token expired at '12/25/2026 07:33:59'\""
   },
   "body": {
    "type": "https://tools.ietf.org/html/rfc9110#section-15.5.2",
    "title": "Unauthorized",
    "status": 401,
    "traceId": "00-fc21cbafd68..."
   }
  },
  "expired|GET /api/reports/revenue-by-category?from=2026-11-01&to=2026-12-01": {
   "status": 401,
   "headers": {
    "Content-Type": "application/problem+json; charset=utf-8",
    "WWW-Authenticate": "Bearer error=\"invalid_token\", error_description=\"The token expired at '12/25/2026 07:33:59'\""
   },
   "body": {
    "type": "https://tools.ietf.org/html/rfc9110#section-15.5.2",
    "title": "Unauthorized",
    "status": 401,
    "traceId": "00-0c6908d5277..."
   }
  },
  "an|GET /api/products?pageSize=2": {
   "status": 200,
   "headers": {
    "Content-Type": "application/json; charset=utf-8"
   },
   "body": {
    "items": [
     {
      "id": 1,
      "sku": "GD-001",
      "name": "Bình giữ nhiệt 500ml",
      "price": 189000.0,
      "stock": 40,
      "isActive": true,
      "categoryId": 1,
      "categoryName": "Đồ gia dụng",
      "version": 0
     },
     "... (rút gọn)"
    ],
    "page": 1,
    "pageSize": 2,
    "totalCount": 12,
    "totalPages": 6
   }
  },
  "an|GET /api/orders/1": {
   "status": 200,
   "headers": {
    "Content-Type": "application/json; charset=utf-8"
   },
   "body": {
    "id": 1,
    "userId": 1,
    "createdAt": "2026-11-02T09:15:00Z",
    "status": "Paid",
    "total": 543000.0,
    "items": [
     {
      "productId": 1,
      "productName": "Bình giữ nhiệt 500ml",
      "quantity": 2,
      "unitPrice": 189000.0,
      "lineTotal": 378000.0
     },
     "... (rút gọn)"
    ]
   }
  },
  "an|GET /api/orders/2": {
   "status": 404,
   "headers": {
    "Content-Type": "application/problem+json"
   },
   "body": {
    "type": "https://tools.ietf.org/html/rfc9110#section-15.5.5",
    "title": "Không tìm thấy",
    "status": 404,
    "detail": "Không có đơn hàng 2.",
    "traceId": "00-c72abd74f08..."
   }
  },
  "an|POST /api/categories": {
   "status": 403,
   "headers": {
    "Content-Type": "application/problem+json; charset=utf-8"
   },
   "body": {
    "type": "https://tools.ietf.org/html/rfc9110#section-15.5.4",
    "title": "Forbidden",
    "status": 403,
    "traceId": "00-a43a29cd346..."
   }
  },
  "an|GET /api/reports/revenue-by-category?from=2026-11-01&to=2026-12-01": {
   "status": 403,
   "headers": {
    "Content-Type": "application/problem+json; charset=utf-8"
   },
   "body": {
    "type": "https://tools.ietf.org/html/rfc9110#section-15.5.4",
    "title": "Forbidden",
    "status": 403,
    "traceId": "00-e11141e89dd..."
   }
  },
  "admin|GET /api/products?pageSize=2": {
   "status": 200,
   "headers": {
    "Content-Type": "application/json; charset=utf-8"
   },
   "body": {
    "items": [
     {
      "id": 1,
      "sku": "GD-001",
      "name": "Bình giữ nhiệt 500ml",
      "price": 189000.0,
      "stock": 40,
      "isActive": true,
      "categoryId": 1,
      "categoryName": "Đồ gia dụng",
      "version": 0
     },
     "... (rút gọn)"
    ],
    "page": 1,
    "pageSize": 2,
    "totalCount": 12,
    "totalPages": 6
   }
  },
  "admin|GET /api/orders/1": {
   "status": 200,
   "headers": {
    "Content-Type": "application/json; charset=utf-8"
   },
   "body": {
    "id": 1,
    "userId": 1,
    "createdAt": "2026-11-02T09:15:00Z",
    "status": "Paid",
    "total": 543000.0,
    "items": [
     {
      "productId": 1,
      "productName": "Bình giữ nhiệt 500ml",
      "quantity": 2,
      "unitPrice": 189000.0,
      "lineTotal": 378000.0
     },
     "... (rút gọn)"
    ]
   }
  },
  "admin|GET /api/orders/2": {
   "status": 200,
   "headers": {
    "Content-Type": "application/json; charset=utf-8"
   },
   "body": {
    "id": 2,
    "userId": 2,
    "createdAt": "2026-11-03T14:30:00Z",
    "status": "Paid",
    "total": 1490000.0,
    "items": [
     {
      "productId": 2,
      "productName": "Nồi chiên không dầu 5L",
      "quantity": 1,
      "unitPrice": 1490000.0,
      "lineTotal": 1490000.0
     }
    ]
   }
  },
  "admin|POST /api/categories": {
   "status": 201,
   "headers": {
    "Content-Type": "application/json; charset=utf-8",
    "Location": "http://localhost:5183/api/categories/4"
   },
   "body": {
    "id": 4,
    "name": "Đồ chơi",
    "slug": "do-choi"
   }
  },
  "admin|GET /api/reports/revenue-by-category?from=2026-11-01&to=2026-12-01": {
   "status": 200,
   "headers": {
    "Content-Type": "application/json; charset=utf-8"
   },
   "body": [
    {
     "categoryId": 1,
     "categoryName": "Đồ gia dụng",
     "quantitySold": 5,
     "revenue": 2416000.0
    },
    {
     "categoryId": 2,
     "categoryName": "Thực phẩm",
     "quantitySold": 7,
     "revenue": 1065000.0
    },
    {
     "categoryId": 3,
     "categoryName": "Văn phòng phẩm",
     "quantitySold": 11,
     "revenue": 785000.0
    }
   ]
  }
 }
};
