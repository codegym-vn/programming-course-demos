# Bộ Postman cho API CodeGym Shop

CodeGym (giả định) – tài liệu học tập. Dùng ở Module 4.

| Tệp | Nội dung |
|---|---|
| `codegym-shop.postman_collection.json` | 16 yêu cầu trong 5 thư mục (Chuẩn bị, Đăng nhập, Giỏ hàng và mã giảm giá, Đơn hàng, Chatbot), 30 kiểm tra viết theo tài liệu |
| `codegym-shop.postman_environment.json` | Biến `baseUrl` (http://localhost:3000), `email`, `password`, `token`, `orderId` |

## Dùng

1. Chạy API: `cd api && node server.js`.
2. Postman: Import cả hai tệp, chọn môi trường "CodeGym Shop - máy của tôi".
3. Chạy từng yêu cầu theo thứ tự, hoặc chạy cả bộ bằng Collection Runner. Yêu cầu "Đăng nhập đúng" tự lưu `token`, "Đặt hàng" tự lưu `orderId`.

Chạy bằng dòng lệnh (không cần mở Postman), với Newman:

```bash
npx newman run codegym-shop.postman_collection.json \
  -e codegym-shop.postman_environment.json
```

Kết quả chạy thật (22/12/2026, Newman 6):

- Bản có lỗi cài sẵn (`node server.js`): 16 yêu cầu, 30 kiểm tra, **11 kiểm tra đỏ**.
- Bản đã sửa (`FIXED=1 node server.js`): **30/30 xanh**.

Mỗi kiểm tra đỏ ở bản có lỗi là một chỗ API làm khác tài liệu. Đọc tên kiểm tra, mở phản hồi, viết báo lỗi theo mẫu của khoá. Muốn chạy lại từ đầu: gọi "Đặt lại dữ liệu" (POST /reset).
