# SaoViet Booking SaaS API

Backend đặt lịch phòng họp và phiên tư vấn: FastAPI, SQLAlchemy, JWT, pytest, Docker.
Cần Python 3.11 trở lên. Nên tạo môi trường ảo trước khi cài.

## Chạy trên máy

```bash
pip install -r requirements-dev.txt
python -m app.seed
uvicorn app.main:app --reload
```

Mở <http://127.0.0.1:8000/docs>, bấm **Authorize** rồi đăng nhập bằng một tài khoản mẫu:

| Email | Mật khẩu | Vai trò |
|---|---|---|
| lan@saoviet.example | LanQuanTri2027 | admin |
| an@saoviet.example | AnDatLich2027 | member |

Lệnh thứ hai tạo `.env` với khoá ngẫu nhiên và nạp dữ liệu từ `../du-lieu`. Các tài khoản này chỉ để thử trên máy cá nhân.

## Kiểm thử

- `pytest` chạy bộ test, mỗi test một cơ sở dữ liệu trong bộ nhớ.
- `python kiem_chung.py` chạy 16 yêu cầu mẫu, thử tám người đặt cùng lúc, kiểm tra cấu hình đóng gói và `docker build` nếu máy có Docker.

## Chạy bằng Docker

```bash
docker build -t saoviet-booking .
docker run -p 8000:8000 --env-file .env -e DATABASE_URL=sqlite:////data/saoviet.db -v saoviet-data:/data saoviet-booking
```

Container bắt đầu với cơ sở dữ liệu trống. Đăng ký một tài khoản qua API, rồi nâng quyền quản trị:

```bash
docker exec <tên container> python -m app.make_admin ban@example.com
```

Khi triển khai, đặt `SECRET_KEY` và `DATABASE_URL` trong phần cấu hình của dịch vụ đám mây. Địa chỉ `postgres://...` dùng được ngay.

## Giới hạn đã biết

- Bảng được tạo bằng `create_all`. Khi cần đổi cấu trúc bảng đang có dữ liệu, hãy dùng Alembic.
- Chưa có giới hạn số lần đăng nhập, làm mới hay thu hồi token.
- Thời gian là giờ Việt Nam, không kèm múi giờ.
