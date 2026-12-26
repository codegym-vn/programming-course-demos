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
| 1.2.1 | Tensor: hình, kiểu, thiết bị | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/lab/1-2-1-hinh-kieu-thiet-bi.ipynb) | [1-2-1-hinh-kieu-thiet-bi.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/lab/1-2-1-hinh-kieu-thiet-bi.py) |
| 1.2.3 | Cái bẫy ghép hình không báo lỗi | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/lab/1-2-3-ghep-hinh.ipynb) | [1-2-3-ghep-hinh.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/lab/1-2-3-ghep-hinh.py) |
| 1.3.1 | Độ dốc chỉ đường, backward() tính giúp | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/lab/1-3-1-do-doc.ipynb) | [1-3-1-do-doc.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/lab/1-3-1-do-doc.py) |
| 1.4.1 | Dự đoán phí giao hàng: viết tay rồi dùng torch.optim | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/lab/1-4-1-phi-giao-hang.ipynb) | [1-4-1-phi-giao-hang.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/lab/1-4-1-phi-giao-hang.py) |
| 2.1.3 | Vì sao loss lúc đầu phải gần 2,30 | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/lab/2-1-3-loss-luc-dau.ipynb) | [2-1-3-loss-luc-dau.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/lab/2-1-3-loss-luc-dau.py) |
| 2.2.1 | Dựng mạng và vai trò của ReLU | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/lab/2-2-1-nn-module.ipynb) | [2-2-1-nn-module.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/lab/2-2-1-nn-module.py) |
| 2.3.3 | Năm bước của vòng huấn luyện trên chữ số viết tay | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/lab/2-3-3-nam-buoc.ipynb) | [2-3-3-nam-buoc.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/lab/2-3-3-nam-buoc.py) |
| 2.3.4 | eval() và no_grad() là hai việc khác nhau | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/lab/2-3-4-eval-no-grad.ipynb) | [2-3-4-eval-no-grad.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/lab/2-3-4-eval-no-grad.py) |
| 2.4.1 | Bốn phép kiểm trước khi tin một vòng huấn luyện | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/lab/2-4-1-quy-trinh.ipynb) | [2-4-1-quy-trinh.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/lab/2-4-1-quy-trinh.py) |
| 2.4.2 | AdamW che lỗi, SGD làm lộ lỗi | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/lab/2-4-2-adamw-che-loi.ipynb) | [2-4-2-adamw-che-loi.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/lab/2-4-2-adamw-che-loi.py) |
| 3.1.1 | Đoán đơn giản trước, mạng sau | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/lab/3-1-1-moc-so-sanh.ipynb) | [3-1-1-moc-so-sanh.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/lab/3-1-1-moc-so-sanh.py) |
| 3.2.3 | Hai kiểu rò rỉ làm kết quả đẹp giả | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/lab/3-2-3-ro-ri.ipynb) | [3-2-3-ro-ri.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/lab/3-2-3-ro-ri.py) |
| 3.3.1 | Khi mô hình học thuộc lòng | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/lab/3-3-1-qua-khop.ipynb) | [3-3-1-qua-khop.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/lab/3-3-1-qua-khop.py) |
| 3.3.4 | Dropout và weight decay: thử thật | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/lab/3-3-4-dropout.ipynb) | [3-3-4-dropout.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/lab/3-3-4-dropout.py) |
| 3.4.1 | Quét tốc độ học, chạy nhiều seed, ghi sổ | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/lab/3-4-1-nhieu-seed.ipynb) | [3-4-1-nhieu-seed.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/lab/3-4-1-nhieu-seed.py) |
| 4.1.1 | Ô lọc trượt trên ảnh tìm ra cạnh | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/lab/4-1-1-o-loc.ipynb) | [4-1-1-o-loc.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/lab/4-1-1-o-loc.py) |
| 4.2.1 | CNN nhận ra quần áo | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/lab/4-2-1-cnn-quan-ao.ipynb) | [4-2-1-cnn-quan-ao.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/lab/4-2-1-cnn-quan-ao.py) |
| 4.2.3 | Dịch ảnh hai điểm, và BatchNorm khi quên eval() | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/lab/4-2-3-dich-anh.ipynb) | [4-2-3-dich-anh.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/lab/4-2-3-dich-anh.py) |
| 4.3.1 | Ma trận nhầm lẫn và những ảnh bị đoán sai | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/lab/4-3-1-ma-tran.ipynb) | [4-3-1-ma-tran.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/lab/4-3-1-ma-tran.py) |
| 4.4.2 | Đóng băng mô hình, chỉ học lớp cuối | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/lab/4-4-2-dong-bang.ipynb) | [4-4-2-dong-bang.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/lab/4-4-2-dong-bang.py) |
| 4.4.3 | Tinh chỉnh hai epoch, và so ba cách | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/lab/4-4-3-tinh-chinh.ipynb) | [4-4-3-tinh-chinh.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/lab/4-4-3-tinh-chinh.py) |
| 5.1.1 | Bảng chữ của Truyện Kiều và bảng tra embedding | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/lab/5-1-1-bang-chu.ipynb) | [5-1-1-bang-chu.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/lab/5-1-1-bang-chu.py) |
| 5.2.3 | Bỏ mặt nạ thì loss gần 0, mà mạng không viết được | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/lab/5-2-3-mat-na.ipynb) | [5-2-3-mat-na.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/lab/5-2-3-mat-na.py) |
| 5.3.1 | Ghép một khối GPT | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/lab/5-3-1-khoi-gpt.ipynb) | [5-3-1-khoi-gpt.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/lab/5-3-1-khoi-gpt.py) |
| 5.3.3 | Huấn luyện mini GPT, so với mốc đếm chữ | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/lab/5-3-3-huan-luyen.ipynb) | [5-3-3-huan-luyen.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/lab/5-3-3-huan-luyen.py) |
| 5.4.2 | Cho mini GPT viết thơ và kiểm xem có chép nguyên văn không | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/lab/5-4-2-sinh-tho.ipynb) | [5-4-2-sinh-tho.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/lab/5-4-2-sinh-tho.py) |
| 6.1.1 | Lưu, nạp mô hình và kiểm kết quả trùng khớp | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/lab/6-1-1-luu-nap.ipynb) | [6-1-1-luu-nap.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/lab/6-1-1-luu-nap.py) |
| 6.1.2 | du_doan.py: dùng lại mô hình với đúng phép biến đổi | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/lab/6-1-2-du-doan.ipynb) | [6-1-2-du-doan.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/lab/6-1-2-du-doan.py) |
| 6.1.4 | Chọn thiết bị, đo CPU và GPU | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/lab/6-1-4-thiet-bi.ipynb) | [6-1-4-thiet-bi.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/lab/6-1-4-thiet-bi.py) |
<!-- het-bang-lab -->

Kết quả của bạn có thể lệch chút ít so với kết quả mẫu trong bài. Điều đó bình thường: bản PyTorch và loại máy khác nhau thì phép tính làm tròn khác nhau.

## File khung cho các chặng và đồ án

Đề bài nằm trong khoá học. Đây là phần khung, phần còn lại do bạn viết.

| Bài | Mở | Máy riêng |
|---|---|---|
| Chặng 1: Sửa chương trình huấn luyện bị hỏng | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/chang-1/huan_luyen.ipynb) | [huan_luyen.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/chang-1/huan_luyen.py) |
| Chặng 2: Dự báo lượt thuê xe đạp | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/chang-2/du_bao.ipynb) | [du_bao.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/chang-2/du_bao.py) |
| Chặng 3: Phân loại bệnh lá đậu | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/chang-3/phan_loai.ipynb) | [phan_loai.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/chang-3/phan_loai.py) |
| Đồ án, đề A: Ảnh rác | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/do-an/de-a-anh-rac.ipynb) | [de-a-anh-rac.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/do-an/de-a-anh-rac.py) |
| Đồ án, đề B: Bụi mịn | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/do-an/de-b-bui-min.ipynb) | [de-b-bui-min.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/do-an/de-b-bui-min.py) |
| Đồ án, đề C: Tin nhắn rác | [Colab](https://colab.research.google.com/github/codegym-vn/programming-course-demos/blob/main/hocpython/khoa-70/do-an/de-c-tin-nhan.ipynb) | [de-c-tin-nhan.py](https://codegym-vn.github.io/programming-course-demos/hocpython/khoa-70/do-an/de-c-tin-nhan.py) |

Mẫu phiếu mô hình cho đồ án: [phieu-mo-hinh-mau.md](do-an/phieu-mo-hinh-mau.md).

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
