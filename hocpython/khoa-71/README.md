# Nhập môn Data Engineering: dự án, khung bài nộp, dữ liệu

Tệp thực hành của khoá "Nhập môn Data Engineering" trên Học Python (hocpython.net). Bến Xanh là hãng giao hàng **hư cấu**, mọi số liệu do chương trình sinh ra.

## Cần gì

| | |
|---|---|
| Máy | Windows 10 hoặc 11, macOS, Linux. Còn trống khoảng 2 GB ổ đĩa |
| Phần mềm | `uv`. Không cần cài Python trước, `uv` tự tải Python 3.12 |
| Chạy Airflow (chương 5, một phần đồ án) | macOS, Linux, hoặc Ubuntu trong WSL2 trên Windows |

Cài `uv` (làm một lần), rồi **mở lại** cửa sổ lệnh:

```powershell
# Windows, trong PowerShell
powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
```

```bash
# macOS, Linux, Ubuntu trong WSL2
curl -LsSf https://astral.sh/uv/install.sh | sh
```

## Dự án Bến Xanh theo chương

Dự án lớn dần theo khoá. **Đầu mỗi chương, tải mốc của chương đó** và làm trong thư mục mới, tách khỏi thư mục cũ. Mốc có sẵn tệp cần cho chương và bản hoàn chỉnh của các chương trước, nên bị lỡ hay làm rối chương trước cũng không sao.

| Bắt đầu chương | Tải về | Đã có sẵn |
|---|---|---|
| 1 | [moc-chuong-1.zip](moc-chuong-1.zip) | Bộ sinh dữ liệu, công cụ hỏi SQL |
| 2 | [moc-chuong-2.zip](moc-chuong-2.zip) | Thêm `gay_loi.py` để tự làm hỏng dữ liệu |
| 3 | [moc-chuong-3.zip](moc-chuong-3.zip) | Bộ nạp vận đơn chạy lại được |
| 4 | [moc-chuong-4.zip](moc-chuong-4.zip) | Dự án dbt có kiểm tra |
| 5 | [moc-chuong-5.zip](moc-chuong-5.zip) | Báo cáo cộng dồn có nhìn lại |
| 6 | [moc-chuong-6.zip](moc-chuong-6.zip) | DAG Airflow và bước phát hành |

Giải nén (Windows: bấm chuột phải, chọn **Extract All**, đừng mở thẳng trong tệp zip), mở cửa sổ lệnh trong thư mục `ben-xanh`, rồi chạy:

```
uv run sinh_du_lieu.py
uv run bx.py may
```

Lệnh giống nhau trong PowerShell và bash. Lần chạy đầu `uv` tải thư viện, cần mạng.

## Khung bài nộp

Giải nén **đè lên** thư mục `ben-xanh`. Khi máy hỏi có thay `README.md` không, chọn có.

| Bài | Tải về |
|---|---|
| Chặng 1: bộ nạp tiền thu hộ | [khung-chang-1.zip](khung-chang-1.zip) |
| Chặng 2: tỉ lệ hoàn theo tỉnh | [khung-chang-2.zip](khung-chang-2.zip) |
| Chặng 3: đường ống sáng | [khung-chang-3.zip](khung-chang-3.zip) |
| Đồ án, đứng riêng thành thư mục `do-an` | [khung-do-an.zip](do-an/khung-do-an.zip) |

Trước khi nộp:

```
uv run bx.py ghi nap.py 2026-11-05
uv run dong_goi.py
```

Dòng đầu chạy một lệnh và chép kết quả vào `ket-qua.md`. Dòng sau chọn đúng tệp, nén thành `bai-nop.zip` và báo nếu bài quá lớn. `ket-qua.md` quá dài thì nó tự tách thành `ket-qua-1.md`, `ket-qua-2.md` trong bản nén.

## Dữ liệu đồ án

Giải nén vào trong thư mục `do-an`, sẽ có thư mục `do-an/du-lieu`.

| Đề | Tải về | Cỡ | Nguồn và giấy phép |
|---|---|---|---|
| A. Mưa ở bốn thành phố | [de-a-mua-du-lieu.zip](do-an/de-a-mua-du-lieu.zip) | 0,1 MB | NASA POWER, CC BY 4.0 ([ghi công](do-an/GHI-CONG-de-a-mua.txt)) |
| B. Doanh thu cửa hàng ở Anh | [de-b-cua-hang-du-lieu.zip](do-an/de-b-cua-hang-du-lieu.zip) | 2,1 MB | Online Retail II, Daqing Chen, UCI, CC BY 4.0 ([ghi công](do-an/GHI-CONG-de-b-cua-hang.txt)) |

Mỗi ngày có tệp dữ liệu và một phiếu gửi. Hãy kiểm từng tệp trước khi tin.

## Airflow (chương 5)

```
uv run bx.py cai-airflow
uv run bx.py airflow dags test ben_xanh 2026-11-05T06:00:00+07:00
```

Airflow nằm trong môi trường riêng `.venv-airflow`, không lẫn với dbt. Trên Windows, làm hai lệnh này **bên trong Ubuntu của WSL2**, và đặt dự án ở thư mục nhà của Ubuntu (`~/ben-xanh`), không đặt ở `/mnt/c`:

1. Trong PowerShell, tại thư mục dự án: `uv run dong_goi.py --mang-di`
2. Trong Ubuntu: cài `uv`, chép `mang-di.zip` sang, giải nén, chạy `uv run sinh_du_lieu.py` rồi hai lệnh trên.

## Phiên bản

| Gói | Bản | Ghi ở |
|---|---|---|
| Python | 3.12 | `pyproject.toml` |
| DuckDB | 2.0.1 | `pyproject.toml`, `uv.lock` |
| dbt-core, dbt-duckdb | 1.12.8, 1.12.0 | `pyproject.toml`, `uv.lock` |
| Apache Airflow | 3.4.1 | `yeu-cau-airflow.txt`, kèm tệp ràng buộc chính thức |

Gói tên `dbt` (không có `-core`) là sản phẩm khác, đừng cài nhầm. Không dùng được `uv` thì tự tạo môi trường Python 3.12 và cài theo [yeu-cau-dbt.txt](yeu-cau-dbt.txt) và [yeu-cau-airflow.txt](yeu-cau-airflow.txt).

## Hay gặp

| Thấy gì | Vì sao, làm gì |
|---|---|
| `uv` không được nhận ra | Chưa mở lại cửa sổ lệnh sau khi cài |
| `Could not set lock on file` hoặc `being used by another process` | Chương trình khác đang mở `kho.duckdb`. Đóng nó rồi chạy lại |
| `Chưa có kho.duckdb` | Bạn chưa nạp dữ liệu |
| Chữ tiếng Việt vỡ trong tệp tạo bằng dấu `>` trên Windows | Đừng dùng `>`. Dùng `uv run bx.py ghi LỆNH`, kết quả vào `ket-qua.md` đúng tiếng Việt |
| Cài dbt báo lỗi tải từ `github.com` | Một gói đi kèm dbt tải thêm khoảng 140 MB từ GitHub. Đổi mạng rồi chạy lại |
| Chữ tiếng Việt vỡ khi xem tệp trong PowerShell cũ | Dùng `Get-Content ket-qua.md -Encoding utf8`, hoặc mở bằng VS Code |
| Muốn làm lại từ đầu | Xoá `kho.duckdb`, chạy `uv run sinh_du_lieu.py` rồi nạp lại |

Mã sha256 của các tệp zip: [SHA256.txt](SHA256.txt).
