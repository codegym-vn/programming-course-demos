// Request/response that: CodeGym Mart API (.NET 10), CSDL moi, 28/12/2026.
// Token Admin rut gon. Gia tri tren may ban se giong vi CSDL mau co dinh.
window.DATA = {
 "getA": {
  "method": "GET",
  "path": "/api/products/2",
  "body": null,
  "status": 200,
  "response": {
   "id": 2,
   "sku": "GD-002",
   "name": "Nồi chiên không dầu 5L",
   "price": 1490000.0,
   "stock": 12,
   "isActive": true,
   "categoryId": 1,
   "categoryName": "Đồ gia dụng",
   "version": 0
  }
 },
 "getB": {
  "method": "GET",
  "path": "/api/products/2",
  "body": null,
  "status": 200,
  "response": {
   "id": 2,
   "sku": "GD-002",
   "name": "Nồi chiên không dầu 5L",
   "price": 1490000.0,
   "stock": 12,
   "isActive": true,
   "categoryId": 1,
   "categoryName": "Đồ gia dụng",
   "version": 0
  }
 },
 "putA": {
  "method": "PUT",
  "path": "/api/products/2",
  "body": {
   "name": "Nồi chiên không dầu 5L",
   "price": 1390000,
   "costPrice": 1050000,
   "categoryId": 1,
   "version": 0
  },
  "status": 200,
  "response": {
   "id": 2,
   "sku": "GD-002",
   "name": "Nồi chiên không dầu 5L",
   "price": 1390000.0,
   "stock": 12,
   "isActive": true,
   "categoryId": 1,
   "categoryName": "Đồ gia dụng",
   "version": 1
  }
 },
 "putB": {
  "method": "PUT",
  "path": "/api/products/2",
  "body": {
   "name": "Nồi chiên không dầu 5L",
   "price": 1450000,
   "costPrice": 1050000,
   "categoryId": 1,
   "version": 0
  },
  "status": 409,
  "response": {
   "type": "https://tools.ietf.org/html/rfc9110#section-15.5.10",
   "title": "Xung đột dữ liệu",
   "status": 409,
   "detail": "Sản phẩm 2 vừa được người khác sửa. Hãy tải lại rồi thử lại."
  }
 },
 "reload": {
  "method": "GET",
  "path": "/api/products/2",
  "body": null,
  "status": 200,
  "response": {
   "id": 2,
   "sku": "GD-002",
   "name": "Nồi chiên không dầu 5L",
   "price": 1390000.0,
   "stock": 12,
   "isActive": true,
   "categoryId": 1,
   "categoryName": "Đồ gia dụng",
   "version": 1
  }
 },
 "putB2": {
  "method": "PUT",
  "path": "/api/products/2",
  "body": {
   "name": "Nồi chiên không dầu 5L",
   "price": 1450000,
   "costPrice": 1050000,
   "categoryId": 1,
   "version": 1
  },
  "status": 200,
  "response": {
   "id": 2,
   "sku": "GD-002",
   "name": "Nồi chiên không dầu 5L",
   "price": 1450000.0,
   "stock": 12,
   "isActive": true,
   "categoryId": 1,
   "categoryName": "Đồ gia dụng",
   "version": 2
  }
 }
};
