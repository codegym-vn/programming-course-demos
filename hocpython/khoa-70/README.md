# Deep learning với PyTorch: lab và dữ liệu

Lab và dữ liệu của khoá "Deep learning với PyTorch" trên Học Python (hocpython.net).

## Chạy lab

- **Trên Colab:** bấm link Colab trong bảng. Cần tài khoản Google. Không cần cài gì, không cần bật GPU.
- **Trên máy riêng:** cần Python 3.11 trở lên. Tải file `.py`, đặt mỗi lab trong một thư mục riêng (lab nào cũng ghi ra file `ket-qua.md`), rồi chạy trong cửa sổ dòng lệnh:

```
pip install torch torchvision scikit-learn --index-url https://download.pytorch.org/whl/cpu --extra-index-url https://pypi.org/simple
python 1-1-2-mo-notebook.py
```

Máy Mac dùng chip Intel không có gói cài PyTorch mới, hãy dùng Colab.

<!-- bang-lab -->
| Bài | Lab | Mở | Máy riêng |
|---|---|---|---|
| 1.1.2 | Mở notebook, in phiên bản, ghi kết quả | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/lab/1-1-2-mo-notebook.ipynb) | [1-1-2-mo-notebook.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/lab/1-1-2-mo-notebook.py) |
| 2.1.3 | Vì sao loss lúc đầu phải gần 2,30 | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/lab/2-1-3-loss-luc-dau.ipynb) | [2-1-3-loss-luc-dau.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/lab/2-1-3-loss-luc-dau.py) |
| 2.2.1 | Dựng mạng và vai trò của ReLU | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/lab/2-2-1-nn-module.ipynb) | [2-2-1-nn-module.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/lab/2-2-1-nn-module.py) |
| 2.3.3 | Năm bước của vòng huấn luyện trên chữ số viết tay | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/lab/2-3-3-nam-buoc.ipynb) | [2-3-3-nam-buoc.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/lab/2-3-3-nam-buoc.py) |
| 2.3.4 | eval() và no_grad() là hai việc khác nhau | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/lab/2-3-4-eval-no-grad.ipynb) | [2-3-4-eval-no-grad.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/lab/2-3-4-eval-no-grad.py) |
| 2.4.1 | Bốn phép kiểm trước khi tin một vòng huấn luyện | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/lab/2-4-1-quy-trinh.ipynb) | [2-4-1-quy-trinh.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/lab/2-4-1-quy-trinh.py) |
| 2.4.2 | AdamW che lỗi, SGD làm lộ lỗi | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/lab/2-4-2-adamw-che-loi.ipynb) | [2-4-2-adamw-che-loi.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/lab/2-4-2-adamw-che-loi.py) |
<!-- het-bang-lab -->

Kết quả của bạn có thể lệch chút ít so với kết quả mẫu trong bài. Điều đó bình thường: bản PyTorch và loại máy khác nhau thì phép tính làm tròn khác nhau.

## Dữ liệu

Mỗi thư mục có file `GHI-CONG.txt` ghi nguồn, tác giả, giấy phép và thay đổi của khoá học. Các bộ ảnh có thêm nguyên văn giấy phép MIT ở `LICENSE.txt`.

| Bộ | File | Cỡ | Giấy phép |
|---|---|---|---|
| Ảnh quần áo | [quan_ao.npz](du-lieu/quan-ao/quan_ao.npz) ([ghi công](du-lieu/quan-ao/GHI-CONG.txt)) | 7,95 MB | MIT |
| Ảnh lá đậu | [la_dau.zip](du-lieu/la-dau/la_dau.zip) ([ghi công](du-lieu/la-dau/GHI-CONG.txt)) | 13,79 MB | MIT |
| Ảnh rác | [anh_rac.zip](du-lieu/anh-rac/anh_rac.zip) ([ghi công](du-lieu/anh-rac/GHI-CONG.txt)) | 12,41 MB | MIT |
| Truyện Kiều | [truyen_kieu.txt](du-lieu/truyen-kieu/truyen_kieu.txt) ([ghi công](du-lieu/truyen-kieu/GHI-CONG.txt)) | 0,14 MB | Phạm vi công cộng |
| Lượt thuê xe đạp | [xe_dap.csv](du-lieu/xe-dap/xe_dap.csv) ([ghi công](du-lieu/xe-dap/GHI-CONG.txt)) | 1,16 MB | CC BY 4.0 |
| Bụi mịn Bắc Kinh | [bui_min.csv](du-lieu/bui-min/bui_min.csv) ([ghi công](du-lieu/bui-min/GHI-CONG.txt)) | 2,01 MB | CC BY 4.0 |
| Tin nhắn rác, tiếng Anh | [tin_nhan.txt](du-lieu/tin-nhan/tin_nhan.txt) ([ghi công](du-lieu/tin-nhan/GHI-CONG.txt)) | 0,48 MB | CC BY 4.0 |

Bộ chữ số viết tay ở chương 2 có sẵn trong scikit-learn, không phải tải.

Mã sha256 của từng file: [SHA256.txt](du-lieu/SHA256.txt).
