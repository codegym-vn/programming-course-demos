# API CodeGym Shop (chạy trên máy)

CodeGym (giả định) – tài liệu học tập. API mẫu có lỗi cài sẵn để luyện kiểm thử. Tên người, số liệu là giả định.

## Chạy

Cần Node.js 18 trở lên. Không cần cài thư viện.

```bash
cd api
node server.js
```

Máy chủ chạy tại `http://localhost:3000`. Mở địa chỉ đó trên trình duyệt để xem danh sách đường dẫn.

- Bản đã sửa (để so): `FIXED=1 node server.js` (Windows PowerShell: `$env:FIXED=1; node server.js`).
- Đổi cổng: `PORT=3001 node server.js`.
- Dữ liệu nằm trong bộ nhớ. Tắt máy chủ (Ctrl+C) hoặc gọi `POST /reset` là về dữ liệu ban đầu.

Tài khoản thử: `an@vidu.vn` / `Matkhau123`, `binh@vidu.vn` / `Matkhau123`.

## Thử nhanh bằng curl

```bash
curl -s http://localhost:3000/health
curl -s -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"an@vidu.vn","password":"Matkhau123"}'
```

Lấy `token` trong phản hồi, gửi kèm header `Authorization: Bearer <token>` cho các đường dẫn cần đăng nhập (giỏ hàng, đơn hàng).

`shop-rules.js` là luật nghiệp vụ dùng chung với giao diện CodeGym Shop.
