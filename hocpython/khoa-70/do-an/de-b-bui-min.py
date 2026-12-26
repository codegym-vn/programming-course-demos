"""Đồ án, đề B: Dự báo bụi mịn sau 24 giờ

Bản chạy trên máy riêng, cùng nội dung với notebook.
Cần Python 3.11 trở lên. Cài thư viện (một dòng):

pip install torch torchvision scikit-learn --index-url https://download.pytorch.org/whl/cpu --extra-index-url https://pypi.org/simple

Chạy: python de-b-bui-min.py
"""

# %% [markdown]
# # Đồ án, đề B: Dự báo bụi mịn sau 24 giờ
#
# **Khoá Deep learning với PyTorch, bài 6.2.** Khung này chỉ nạp dữ liệu giúp bạn. Mọi quyết định còn lại là của bạn: chia dữ liệu, mốc so sánh, mạng, cách đo, kết luận.
#
# Nộp file này với tên `huan_luyen.py`, cùng `du_doan.py`, `ket-qua.md` và `phieu-mo-hinh.md`.

# %%
import platform

import torch

# Khoá này thiết kế cho CPU, không cần GPU.
thiet_bi = "cpu"

print("Python  ", platform.python_version())
print("PyTorch ", torch.__version__)
print("Thiết bị", thiet_bi)

# %%
import hashlib
import time
from http.client import HTTPException
from pathlib import Path
from urllib.request import urlopen

GOC = ("https://codegym-vn.github.io/programming-course-demos"
       "/hocpython/khoa-70/du-lieu/")


def tai(ten, ma):
    """Tải file dữ liệu của khoá, trả về chỗ lưu.

    `ma` là 12 kí tự đầu của mã sha256: file tải thiếu hoặc
    hỏng sẽ ra mã khác. File đúng mã rồi thì không tải lại.
    """
    noi_luu = Path("du-lieu") / Path(ten).name
    noi_luu.parent.mkdir(exist_ok=True)

    def dung_ma():
        if not noi_luu.exists():
            return False
        noi_dung = noi_luu.read_bytes()
        return hashlib.sha256(noi_dung).hexdigest().startswith(ma)

    for lan in range(1, 4):
        if dung_ma():
            mb = noi_luu.stat().st_size / 1e6
            print(f"Đã có {noi_luu.name}, {mb:.2f} MB")
            return noi_luu
        try:
            with urlopen(GOC + ten, timeout=60) as nguon:
                noi_luu.write_bytes(nguon.read())
        except (OSError, HTTPException) as loi:
            print(f"Lần {lan} chưa tải được: {loi}")
            time.sleep(lan)
    if dung_ma():
        return noi_luu
    raise RuntimeError(
        f"Chưa tải được {ten}. Mở {GOC + ten} bằng trình duyệt, "
        f"tải về rồi chép vào thư mục {noi_luu.parent.resolve()}"
    )

# %% [markdown]
# ## Nạp dữ liệu
#
# 43.824 dòng, mỗi dòng một giờ, liền nhau từ 01/01/2010 tới 31/12/2014. Ô `NA` đổi thành `nan`. Nguồn, tác giả và giấy phép: `GHI-CONG.txt` trong thư mục `du-lieu/bui-min/` của khoá.

# %%
import csv

import numpy as np

with open(tai("bui-min/bui_min.csv", "4127f868775e"), encoding="utf-8") as f:
    dong = list(csv.DictReader(f))


def cot(ten):
    """Lấy một cột số, ô NA thành nan."""
    return np.array([float("nan") if d[ten] == "NA" else float(d[ten]) for d in dong])


bui = cot("pm2.5")
print(len(dong), "dòng, các cột:", list(dong[0]))

# %% [markdown]
# Bạn có: `bui` là nồng độ bụi mịn theo giờ, và hàm `cot` để lấy cột khác, ví dụ `cot("TEMP")`. Việc của mô hình: đứng ở giờ `t`, đoán `bui[t + 24]`.
#
# ## 1. Nhìn dữ liệu

# %%
# TODO: khoảng giá trị từng cột, số ô nan, vẽ vài tuần của cột bụi.

# %% [markdown]
# ## 2. Chia ba tập

# %%
# TODO

# %% [markdown]
# ## 3. Mốc so sánh

# %%
# TODO

# %% [markdown]
# ## 4. Mạng, vòng huấn luyện, cách đo

# %%
# TODO

# %% [markdown]
# ## 5. Thử nghiệm: ít nhất hai cách, mỗi cách ba seed, so trên tập thẩm định

# %%
# TODO

# %% [markdown]
# ## 6. Tập kiểm tra: mở một lần, sau khi đã chọn xong

# %%
# TODO

# %% [markdown]
# ## 7. Những ca bị đoán sai

# %%
# TODO

# %% [markdown]
# ## 8. Lưu mô hình cho `du_doan.py`

# %%
# TODO

# %% [markdown]
# ## 9. Ghi kết quả

# %%
def ghi_ket_qua(ten_bai, cac_dong):
    """Ghi ket-qua.md rồi in lại để bạn xem."""
    dong = [
        f"# {ten_bai}",
        "",
        f"- Python {platform.python_version()}",
        f"- PyTorch {torch.__version__}",
        f"- Thiết bị: {thiet_bi}",
        "",
        *cac_dong,
    ]
    van_ban = "\n".join(dong) + "\n"
    with open("ket-qua.md", "w", encoding="utf-8") as f:
        f.write(van_ban)
    print(van_ban)

# %%
ghi_ket_qua("Đồ án đề B: Dự báo bụi mịn sau 24 giờ", [
    "TODO: bảng kết quả từng seed của bạn",
])

# %% [markdown]
# **Lấy file về máy.** Trên Colab, ô dưới đây tải `ket-qua.md` về máy bạn. Chạy trên máy riêng thì file đã nằm sẵn trong thư mục bạn đang chạy.

# %%
import sys

if "google.colab" in sys.modules:
    from google.colab import files

    files.download("ket-qua.md")
else:
    print("File ket-qua.md nằm ở thư mục đang chạy.")
