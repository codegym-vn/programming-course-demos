# Bến Xanh

Đường ống dữ liệu của một hãng giao hàng. Hãng này **hư cấu**, mọi số liệu do `sinh_du_lieu.py` sinh ra.

Mở terminal (Mac, Linux) hoặc PowerShell (Windows) ngay trong thư mục này. Lệnh giống nhau trên mọi máy:

```
uv run sinh_du_lieu.py
uv run hoi.py "select 1 + 1 as hai"
uv run bx.py ghi sinh_du_lieu.py
```

Lần đầu `uv` tự tải Python 3.12 và thư viện vào thư mục `.venv`. Muốn làm lại từ đầu: xoá `.venv` và `kho.duckdb`.

| Tệp | Việc |
|---|---|
| `sinh_du_lieu.py` | Sinh dữ liệu vào `du-lieu/`, chạy lại luôn ra cùng số |
| `hoi.py` | Hỏi SQL trên kho hoặc trên tệp CSV |
| `bx.py` | Lệnh phụ: ghi kết quả vào `ket-qua.md`, cài và gọi Airflow |
| `dong_goi.py` | Chọn đúng tệp để nén bài nộp |
| `lab/` | Câu SQL và đoạn mã dùng trong bài học |

Dữ liệu mỗi đêm trong `du-lieu/`: `van_don_NGAY.csv` (cập nhật vận đơn), `nop_tien_NGAY.csv` (tiền thu hộ bưu cục nộp về), `phieu_gui_NGAY.csv` (bên gửi khai số dòng, tổng tiền). Cột giờ ghi theo UTC.
