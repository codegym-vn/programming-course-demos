"""Chặng 2: Dự báo khách vãng lai

Bản chạy trên máy riêng, cùng nội dung với notebook.
Cần Python 3.11 trở lên. Cài thư viện (một dòng):

pip install torch torchvision scikit-learn --index-url https://download.pytorch.org/whl/cpu --extra-index-url https://pypi.org/simple

Chạy: python du_bao.py
"""

# %% [markdown]
# # Chặng 2: Dự báo khách vãng lai
#
# **Khoá Deep learning với PyTorch, bài 3.5.** Đọc đề ở bài "Nộp chặng 2" trước khi làm.
#
# File này chỉ có phần nạp dữ liệu và phần ghi kết quả. Mỗi chỗ `VIỆC` là phần bạn viết. Được chép lại hàm từ các lab của chương 3, nhưng hãy hiểu từng dòng bạn chép.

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
# ## Dữ liệu
#
# Mỗi dòng là một giờ. Cột cần đoán là `casual`, số khách vãng lai. Dữ liệu từ kho UCI, tác giả Hadi Fanaee-T, giấy phép CC BY 4.0.

# %%
import csv

from torch import nn

noi = tai("xe-dap/xe_dap.csv", "e03de4ee4ef4")
with open(noi, encoding="utf-8") as f:
    dong = list(csv.DictReader(f))

print("Số dòng:", len(dong))
print("Các cột:", ", ".join(dong[0]))
print("Ngày đầu, ngày cuối:",
      dong[0]["dteday"], dong[-1]["dteday"])


def cot(ten):
    """Một cột trong file, thành tensor số thực."""
    return torch.tensor([float(d[ten]) for d in dong])


y = cot("casual")

# %% [markdown]
# ## VIỆC 1. Chia ba tập
#
# Tập kiểm tra gồm mọi dòng từ `KIEM_TRA_TU` trở đi. Bạn tự chọn mốc giữa tập học và tập thẩm định.

# %%
KIEM_TRA_TU = "2012-09-01"

# VIỆC 1: viết ở đây

# %% [markdown]
# ## VIỆC 2. Mốc so sánh
#
# Ít nhất một mốc đơn giản, đo trên đúng các tập dùng cho mạng.

# %%
# VIỆC 2: viết ở đây

# %% [markdown]
# ## VIỆC 3. Đặc trưng và chuẩn hoá

# %%
# VIỆC 3: viết ở đây

# %% [markdown]
# ## VIỆC 4. Mạng, vòng huấn luyện, dừng sớm

# %%
# VIỆC 4: viết ở đây

# %% [markdown]
# ## VIỆC 5. Chạy ít nhất ba seed, rồi mở tập kiểm tra một lần

# %%
CAC_SEED = (0, 1, 2)

# VIỆC 5: viết ở đây

# %% [markdown]
# ## Ghi kết quả
#
# Đưa bảng số của bạn vào danh sách dưới đây. Phần nhận xét thì viết thẳng vào `ket-qua.md` sau khi chạy xong. Lưu ý: chạy lại ô này sẽ ghi đè file cũ.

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
ghi_ket_qua("Chặng 2: Dự báo khách vãng lai", [
    "(chưa có kết quả)",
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
