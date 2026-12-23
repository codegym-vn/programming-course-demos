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

## Tài liệu API

- `openapi.yaml`: đặc tả OpenAPI 3.0 (17 đường dẫn, 19 thao tác). Tài liệu mô tả hành vi **đúng theo yêu cầu**; bản có lỗi cài sẵn có chỗ làm khác.
- `tai-lieu-api.html`: trang xem tài liệu, mở thẳng bằng trình duyệt hoặc vào `http://localhost:3000/docs` khi máy chủ chạy. Đặc tả gốc: `http://localhost:3000/openapi.yaml`.
- Có thể Import `openapi.yaml` vào Postman để có sẵn bộ yêu cầu.

## Mã trạng thái theo tài liệu

| Mã | Khi nào |
|---|---|
| 200 | Thành công (đọc, sửa, huỷ) |
| 201 | Tạo mới: đăng ký, đặt hàng |
| 400 | Dữ liệu gửi lên thiếu hoặc sai (thiếu trường, số lượng ngoài 1–99, mã giảm giá không dùng được) |
| 401 | Chưa đăng nhập, token sai, hoặc sai email/mật khẩu |
| 404 | Không có tài nguyên, hoặc đơn không thuộc tài khoản của bạn |
| 409 | Xung đột trạng thái: email đã đăng ký, đơn không huỷ được |

`shop-rules.js` là luật nghiệp vụ dùng chung với giao diện CodeGym Shop.
