# Tệp thực hành: Python cho kế toán

Mọi tên công ty, mã số thuế, số tiền trong các gói đều bịa. Hoá đơn mẫu chỉ có hoá đơn GTGT và đã rút gọn, tệp thật nhiều thẻ hơn. Bảng cấu hình chỉ để học, không phải lời tư vấn thuế. Hoá đơn mô phỏng dựng theo bảng định dạng và mô tả của các hãng, chưa so với tệp thật.

| Gói | Dùng ở |
|---|---|
| [khung-chang-1.zip](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-73/khung-chang-1.zip) | Bài cài máy và Chặng 1 |
| [tep-la.zip](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-73/tep-la.zip) | Làm thêm sau Chặng 1, không chấm: 20 tệp hoá đơn mô phỏng |
| [khung-chang-2.zip](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-73/khung-chang-2.zip) | Chặng 2 |
| [khung-do-an.zip](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-73/khung-do-an.zip) | Đồ án |

Các gói đều giải nén ra thư mục `khoa-so`. Gói sau giải nén đè lên thư mục cũ, bài của bạn còn nguyên. Riêng đồ án: khi đã sửa `cau_hinh` thì đừng giải nén lại, vì sẽ mất phần sửa.

## Cài máy (Windows)

1. Cài Python:
   - Mở [python.org/downloads](https://www.python.org/downloads/). Dưới nút lớn có dòng chữ nhỏ **Or get the standalone installer for Python 3...** Bấm vào số phiên bản ở dòng đó. Nút lớn tải một công cụ khác, khoá này không dùng.
   - Mở tệp vừa tải. Ở cửa sổ đầu tiên, tick ô **Add python.exe to PATH**, rồi mới bấm **Install Now**.
2. Cài VS Code và extension **Python** của Microsoft.
3. Tải `khung-chang-1.zip`. Bấm chuột phải, chọn **Extract All**. Đừng mở tệp ngay trong cửa sổ .zip.
4. Trong VS Code chọn File, Open Folder, mở thư mục `khoa-so`.
5. Mở Terminal, New Terminal rồi gõ:

```
python -m pip install openpyxl
python kiem_tra_may.py
```

Dòng cuối là `Máy đã sẵn sàng.` thì học tiếp được. Trên macOS gõ `python3` thay cho `python`.

## Khi gặp lỗi

| Bạn thấy | Làm gì |
|---|---|
| `python` không được nhận ra, hoặc mở Microsoft Store | Thử `py kiem_tra_may.py`. Được thì dùng `py` thay cho `python`; không thì cài lại Python, nhớ tick ô PATH |
| Đã cài openpyxl mà vẫn báo thiếu | Máy có hai bản Python. Trong VS Code bấm Ctrl+Shift+P, gõ **Python: Select Interpreter**, chọn bản vừa cài, mở Terminal mới rồi cài lại openpyxl |
| `externally-managed-environment` (macOS, Linux) | Gõ `python3 -m venv .venv`, rồi `source .venv/bin/activate`, rồi cài lại |
| pip báo lỗi kết nối, lỗi SSL | Mạng công ty chặn. Thử mạng khác hoặc hỏi bộ phận IT, đừng tắt kiểm tra bảo mật |
| `can't open file` | Terminal đang ở thư mục khác. Mở lại đúng thư mục `khoa-so` |
| `Không ghi được ... đang mở trong Excel` | Đóng tệp đó trong Excel rồi chạy lại |
| Số tiền hay mã số thuế trong CSV bị đổi sau khi mở bằng Excel | Giải nén lại gói để lấy bản gốc. Muốn xem CSV thì mở bằng VS Code |
