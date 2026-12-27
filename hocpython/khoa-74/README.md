# Tệp thực hành: Dự báo doanh thu và tồn kho với Python

Tạp hoá Góc Phố là cửa hàng giả lập. Mọi số bán, giá, thời gian giao đều do máy sinh. Chi phí giữ hàng 0,5% giá vốn mỗi tuần là số giả định.

| Gói | Dùng ở |
|---|---|
| [khung-chang-1.zip](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-74/khung-chang-1.zip) | Bài cài máy và Chặng 1 |
| [khung-chang-2.zip](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-74/khung-chang-2.zip) | Chặng 2 |
| [khung-do-an.zip](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-74/khung-do-an.zip) | Đồ án |

Cả ba gói đều giải nén ra thư mục `cua-hang`. Thêm gói sau vào thư mục đang có thì làm như sau:

1. Giải nén gói ra chỗ khác, ví dụ Downloads.
2. Mở thư mục `cua-hang` vừa giải nén, chọn **tất cả tệp bên trong**, chép vào thư mục `cua-hang` cũ, đồng ý thay tệp trùng tên.

Đừng kéo cả thư mục đè lên: trên macOS làm vậy sẽ mất bài cũ. Cũng đừng chép lại **cùng một gói** khi đã viết bài, vì bản trống sẽ đè lên bài đã viết.

## Cài máy (Windows)

1. Cài Python:
   - Mở [python.org/downloads](https://www.python.org/downloads/). Dưới nút lớn có dòng chữ nhỏ **Or get the standalone installer for Python 3...** Bấm vào số phiên bản ở dòng đó. Nút lớn tải một công cụ khác, khoá này không dùng.
   - Mở tệp vừa tải. Ở cửa sổ đầu tiên, tick ô **Add python.exe to PATH**, rồi mới bấm **Install Now**.
2. Cài VS Code và extension **Python** của Microsoft.
3. Tải `khung-chang-1.zip`. Bấm chuột phải, chọn **Extract All**. Đừng mở tệp ngay trong cửa sổ .zip.
4. Trong VS Code chọn File, Open Folder, mở thư mục `cua-hang`.
5. Mở Terminal, New Terminal rồi gõ:

```
python kiem_tra_may.py
```

Dòng cuối là `Máy đã sẵn sàng.` thì học tiếp được. Trên macOS gõ `python3` thay cho `python`. Khoá này không cần cài thêm thư viện nào.

## Khi gặp lỗi

| Bạn thấy | Làm gì |
|---|---|
| `python` không được nhận ra, hoặc mở Microsoft Store | Thử `py kiem_tra_may.py`. Được thì dùng `py` thay cho `python`; không thì cài lại Python, nhớ tick ô PATH |
| Máy có hai bản Python, chạy nhầm bản cũ | Trong VS Code bấm Ctrl+Shift+P, gõ **Python: Select Interpreter**, chọn bản vừa cài, rồi mở Terminal mới |
| `can't open file` | Terminal đang ở thư mục khác. Mở lại đúng thư mục `cua-hang` |
| `Chưa có hàm ...` hoặc `còn thiếu ... hàm` | Chép hàm đó từ bài code vào `cong_cu.py`. Xem còn thiếu gì: `python ghep.py` |
| `Không ghi được ... đang mở trong Excel` | Đóng tệp đó trong Excel rồi chạy lại |
| `không còn như bản phát` | Excel đã đổi tệp dữ liệu khi lưu. Mở lại gói .zip, chỉ chép thư mục `du_lieu` vào `cua-hang`. Đừng chép các tệp .py, vì bản trống sẽ đè lên bài của bạn. Muốn xem CSV thì mở bằng VS Code |
