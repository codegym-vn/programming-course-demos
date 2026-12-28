// Response that cua PUT /api/orders/{id}/status (CodeGym Mart API, .NET 10, CSDL moi, 28/12/2026).
// Moi o chay tren CSDL mau; "items" rut gon con 1 dong.
window.DATA = {
 "Pending->Pending": {
  "method": "PUT",
  "path": "/api/orders/7/status",
  "body": {
   "status": "Pending"
  },
  "status": 409,
  "response": {
   "type": "https://tools.ietf.org/html/rfc9110#section-15.5.10",
   "title": "Xung đột dữ liệu",
   "status": 409,
   "detail": "Không chuyển được đơn 7 từ Pending sang Pending."
  }
 },
 "Pending->Shipped": {
  "method": "PUT",
  "path": "/api/orders/7/status",
  "body": {
   "status": "Shipped"
  },
  "status": 409,
  "response": {
   "type": "https://tools.ietf.org/html/rfc9110#section-15.5.10",
   "title": "Xung đột dữ liệu",
   "status": 409,
   "detail": "Không chuyển được đơn 7 từ Pending sang Shipped."
  }
 },
 "Paid->Pending": {
  "method": "PUT",
  "path": "/api/orders/1/status",
  "body": {
   "status": "Pending"
  },
  "status": 409,
  "response": {
   "type": "https://tools.ietf.org/html/rfc9110#section-15.5.10",
   "title": "Xung đột dữ liệu",
   "status": 409,
   "detail": "Không chuyển được đơn 1 từ Paid sang Pending."
  }
 },
 "Paid->Paid": {
  "method": "PUT",
  "path": "/api/orders/1/status",
  "body": {
   "status": "Paid"
  },
  "status": 409,
  "response": {
   "type": "https://tools.ietf.org/html/rfc9110#section-15.5.10",
   "title": "Xung đột dữ liệu",
   "status": 409,
   "detail": "Không chuyển được đơn 1 từ Paid sang Paid."
  }
 },
 "Shipped->Pending": {
  "method": "PUT",
  "path": "/api/orders/3/status",
  "body": {
   "status": "Pending"
  },
  "status": 409,
  "response": {
   "type": "https://tools.ietf.org/html/rfc9110#section-15.5.10",
   "title": "Xung đột dữ liệu",
   "status": 409,
   "detail": "Không chuyển được đơn 3 từ Shipped sang Pending."
  }
 },
 "Shipped->Paid": {
  "method": "PUT",
  "path": "/api/orders/3/status",
  "body": {
   "status": "Paid"
  },
  "status": 409,
  "response": {
   "type": "https://tools.ietf.org/html/rfc9110#section-15.5.10",
   "title": "Xung đột dữ liệu",
   "status": 409,
   "detail": "Không chuyển được đơn 3 từ Shipped sang Paid."
  }
 },
 "Shipped->Shipped": {
  "method": "PUT",
  "path": "/api/orders/3/status",
  "body": {
   "status": "Shipped"
  },
  "status": 409,
  "response": {
   "type": "https://tools.ietf.org/html/rfc9110#section-15.5.10",
   "title": "Xung đột dữ liệu",
   "status": 409,
   "detail": "Không chuyển được đơn 3 từ Shipped sang Shipped."
  }
 },
 "Shipped->Cancelled": {
  "method": "PUT",
  "path": "/api/orders/3/status",
  "body": {
   "status": "Cancelled"
  },
  "status": 409,
  "response": {
   "type": "https://tools.ietf.org/html/rfc9110#section-15.5.10",
   "title": "Xung đột dữ liệu",
   "status": 409,
   "detail": "Không chuyển được đơn 3 từ Shipped sang Cancelled."
  }
 },
 "Cancelled->Pending": {
  "method": "PUT",
  "path": "/api/orders/5/status",
  "body": {
   "status": "Pending"
  },
  "status": 409,
  "response": {
   "type": "https://tools.ietf.org/html/rfc9110#section-15.5.10",
   "title": "Xung đột dữ liệu",
   "status": 409,
   "detail": "Không chuyển được đơn 5 từ Cancelled sang Pending."
  }
 },
 "Cancelled->Paid": {
  "method": "PUT",
  "path": "/api/orders/5/status",
  "body": {
   "status": "Paid"
  },
  "status": 409,
  "response": {
   "type": "https://tools.ietf.org/html/rfc9110#section-15.5.10",
   "title": "Xung đột dữ liệu",
   "status": 409,
   "detail": "Không chuyển được đơn 5 từ Cancelled sang Paid."
  }
 },
 "Cancelled->Shipped": {
  "method": "PUT",
  "path": "/api/orders/5/status",
  "body": {
   "status": "Shipped"
  },
  "status": 409,
  "response": {
   "type": "https://tools.ietf.org/html/rfc9110#section-15.5.10",
   "title": "Xung đột dữ liệu",
   "status": 409,
   "detail": "Không chuyển được đơn 5 từ Cancelled sang Shipped."
  }
 },
 "Cancelled->Cancelled": {
  "method": "PUT",
  "path": "/api/orders/5/status",
  "body": {
   "status": "Cancelled"
  },
  "status": 409,
  "response": {
   "type": "https://tools.ietf.org/html/rfc9110#section-15.5.10",
   "title": "Xung đột dữ liệu",
   "status": 409,
   "detail": "Không chuyển được đơn 5 từ Cancelled sang Cancelled."
  }
 },
 "Pending->Paid": {
  "method": "PUT",
  "path": "/api/orders/7/status",
  "body": {
   "status": "Paid"
  },
  "status": 200,
  "response": {
   "id": 7,
   "userId": 2,
   "createdAt": "2026-11-15T10:10:00Z",
   "status": "Paid",
   "total": 670000.0,
   "items": [
    {
     "productId": 7,
     "productName": "Hạt điều rang muối 500g",
     "quantity": 2,
     "unitPrice": 210000.0,
     "lineTotal": 420000.0
    },
    "..."
   ]
  }
 },
 "Pending->Cancelled": {
  "method": "PUT",
  "path": "/api/orders/7/status",
  "body": {
   "status": "Cancelled"
  },
  "status": 200,
  "response": {
   "id": 7,
   "userId": 2,
   "createdAt": "2026-11-15T10:10:00Z",
   "status": "Cancelled",
   "total": 670000.0,
   "items": [
    {
     "productId": 7,
     "productName": "Hạt điều rang muối 500g",
     "quantity": 2,
     "unitPrice": 210000.0,
     "lineTotal": 420000.0
    },
    "..."
   ]
  }
 },
 "Paid->Shipped": {
  "method": "PUT",
  "path": "/api/orders/1/status",
  "body": {
   "status": "Shipped"
  },
  "status": 200,
  "response": {
   "id": 1,
   "userId": 1,
   "createdAt": "2026-11-02T09:15:00Z",
   "status": "Shipped",
   "total": 543000.0,
   "items": [
    {
     "productId": 1,
     "productName": "Bình giữ nhiệt 500ml",
     "quantity": 2,
     "unitPrice": 189000.0,
     "lineTotal": 378000.0
    },
    "..."
   ]
  }
 },
 "Paid->Cancelled": {
  "method": "PUT",
  "path": "/api/orders/1/status",
  "body": {
   "status": "Cancelled"
  },
  "status": 200,
  "response": {
   "id": 1,
   "userId": 1,
   "createdAt": "2026-11-02T09:15:00Z",
   "status": "Cancelled",
   "total": 543000.0,
   "items": [
    {
     "productId": 1,
     "productName": "Bình giữ nhiệt 500ml",
     "quantity": 2,
     "unitPrice": 189000.0,
     "lineTotal": 378000.0
    },
    "..."
   ]
  }
 },
 "bad-value": {
  "method": "PUT",
  "path": "/api/orders/7/status",
  "body": {
   "status": "Done"
  },
  "status": 400,
  "response": {
   "type": "https://tools.ietf.org/html/rfc9110#section-15.5.1",
   "title": "One or more validation errors occurred.",
   "status": 400,
   "errors": {
    "req": [
     "The req field is required."
    ],
    "$.status": [
     "The JSON value could not be converted to CodeGymMart.Api.Dtos.UpdateOrderStatusRequest. Path: $.status | LineNumber: 0 | BytePositionInLine: 17."
    ]
   }
  }
 },
 "customer": {
  "method": "PUT",
  "path": "/api/orders/6/status",
  "body": {
   "status": "Shipped"
  },
  "status": 403,
  "response": {
   "type": "https://tools.ietf.org/html/rfc9110#section-15.5.4",
   "title": "Forbidden",
   "status": 403
  }
 }
};
