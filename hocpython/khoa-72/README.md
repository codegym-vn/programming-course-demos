# Python cho người đã biết lập trình: dự án và khung bài nộp

Tệp thực hành của khoá "Python cho người đã biết lập trình" trên Học Python (hocpython.net). Cửa hàng, cổng thanh toán và mọi số liệu đều **hư cấu**.

## Cần gì

Windows 10 hoặc 11, macOS, Linux, và `uv`. Không cần cài Python trước, `uv` tự tải Python 3.14. Cài `uv` một lần, rồi **mở lại** cửa sổ lệnh.

Windows, trong PowerShell:

```powershell
powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
```

macOS, Linux:

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

Lệnh trong khoá giống nhau ở PowerShell và bash. Mỗi dòng là một lệnh. Lần đầu `uv` tải gói về nên cần mạng.

## Dự án doisoat theo chương

| Tải về | Dự án lúc | Có gì |
|---|---|---|
| [xong-chuong-1.zip](xong-chuong-1.zip) | xong chương 1 | Khung do `uv init` tạo |
| [xong-chuong-2.zip](xong-chuong-2.zip) | xong chương 2 | Phí bằng Decimal, ngày theo giờ Việt Nam |
| [xong-chuong-3.zip](xong-chuong-3.zip) | xong chương 3 | Đọc hai tệp từng dòng, gom theo mã, lỗi nói rõ dòng nào |
| [xong-chuong-4.zip](xong-chuong-4.zip) | xong chương 4 | `GiaoDich` là dataclass, nguồn dữ liệu theo Protocol, có ghi kiểu |

Bị lỡ một chương thì tải mốc của chương trước đó rồi làm tiếp. Giải nén vào một thư mục mới (Windows: bấm chuột phải, chọn **Extract All**, đừng mở thẳng trong tệp zip).

Trong thư mục `xong-chuong-1/doisoat`:

```
uv run doisoat
```

Trong thư mục `xong-chuong-2/doisoat`:

```
uv run doisoat
```

Trong thư mục `xong-chuong-3/doisoat`:

```
uv run doisoat du-lieu/don_hang.csv du-lieu/sao_ke.jsonl
uv run doisoat du-lieu/don_hang.csv du-lieu/sao_ke_hong.jsonl
```

Lệnh sau cố ý đưa tệp hỏng, để xem chương trình báo dòng nào.

Trong thư mục `xong-chuong-4/doisoat`:

```
uv run doisoat du-lieu/don_hang.csv du-lieu/sao_ke.jsonl 2026-12-01
```

## Đo thời gian chờ mạng (chương 6)

[dong-thoi.zip](dong-thoi.zip) có một cổng thanh toán giả chạy ngay trên máy bạn và hai chương trình đo. Trong thư mục `dong-thoi`:

```
uv run do_io.py
uv run do_cpu.py
```

## Khung bài nộp

| Bài | Tải về | Bắt đầu |
|---|---|---|
| Chặng 1: viết lại báo cáo cũ | [khung-chang-1.zip](khung-chang-1.zip) | Thư mục mới `chang-1` |
| Chặng 2: gói có kiểu và test | [khung-chang-2.zip](khung-chang-2.zip) | Thư mục mới `doisoat`, đã có sẵn mốc chương 4 |
| Đồ án | [khung-do-an.zip](khung-do-an.zip) | Giải nén đè lên `doisoat` của chặng 2 |

Mỗi khung có `HUONG-DAN.md`. Trước khi nộp, `uv run dong_goi.py` chọn đúng tệp, nén thành `bai-nop.zip` và báo nếu bài quá lớn.

## Hay gặp

| Thấy gì | Vì sao, làm gì |
|---|---|
| `uv` không được nhận ra | Chưa mở lại cửa sổ lệnh sau khi cài |
| `No solution found` hoặc `requires-python` | Đang ở nhầm thư mục, hoặc `uv` quá cũ. Chạy `uv self update`, hoặc `brew upgrade uv` nếu cài bằng Homebrew |
| Chữ tiếng Việt vỡ trong tệp tạo bằng dấu `>` trên Windows | Đừng dùng `>`. Dùng `uv run dong_goi.py ghi LỆNH` |
| `Address already in use` khi bật cổng giả | Cổng giả đang chạy ở cửa sổ khác. Tắt nó, hoặc thêm `--cong 8766` |
| `Failed to import the site module` trên Windows | Dự án đang dùng Python 3.11 trong thư mục có dấu tiếng Việt. Dùng Python 3.14: `uv python pin 3.14` |
| `ZoneInfoNotFoundError` trên Windows | Thiếu gói `tzdata`. Các mốc từ chương 2 đã khai báo sẵn |

Bản đã thử: Python 3.11.18 và 3.14.11, uv 0.14.0, pytest 9.2.0, ruff 0.17.8, mypy 2.5.0. Mã SHA256 của các tệp zip: [SHA256.txt](SHA256.txt).
