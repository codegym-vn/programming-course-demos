"""Chặng 3: Phân loại bệnh lá đậu

Bản chạy trên máy riêng, cùng nội dung với notebook.
Cần Python 3.11 trở lên. Cài thư viện (một dòng):

pip install torch torchvision scikit-learn --index-url https://download.pytorch.org/whl/cpu --extra-index-url https://pypi.org/simple

Chạy: python phan_loai.py
"""

# %% [markdown]
# # Chặng 3: Phân loại bệnh lá đậu
#
# **Khoá Deep learning với PyTorch, bài 4.5.** Đây là phần khung: đọc ảnh, xem ảnh và ghi kết quả đã viết sẵn. Phần chuẩn hoá, mạng, huấn luyện và đo là của bạn. Đọc đề ở bài "Nộp chặng 3" trước khi làm.

# %%
import platform

import torch

# Khoá này thiết kế cho CPU, không cần GPU.
thiet_bi = "cpu"

print("Python  ", platform.python_version())
print("PyTorch ", torch.__version__)
print("Thiết bị", thiet_bi)

# %%
# Máy chậm thì đổi thành True: ít dữ liệu hơn, chạy
# nhanh hơn, nhưng kết quả sẽ kém kết quả mẫu.
NHANH = False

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
# ## 1. Đọc ảnh (viết sẵn)
#
# `doc_anh` trả về ảnh, nhãn và **tên file** của từng ảnh. Tên file dùng để bạn chỉ ra ảnh nào bị đoán sai.

# %%
import io
import zipfile

import numpy as np
from PIL import Image

LOP = ["angular_leaf_spot", "bean_rust", "healthy"]
noi = tai("la-dau/la_dau.zip", "730f5509b8f2")


def doc_anh(tap):
    """tap là hoc, tham_dinh hoặc kiem_tra. Giá trị điểm ảnh từ 0 tới 1."""
    X, y, ten_anh = [], [], []
    with zipfile.ZipFile(noi) as z:
        for ten in sorted(z.namelist()):
            if ten.startswith(tap + "/"):
                anh = Image.open(io.BytesIO(z.read(ten))).convert("RGB")
                X.append(np.asarray(anh))
                y.append(LOP.index(ten.split("/")[1]))
                ten_anh.append(ten.split("/")[-1])
    X = torch.tensor(np.stack(X)).permute(0, 3, 1, 2)
    return X.float() / 255, torch.tensor(y), ten_anh


X_hoc, y_hoc, ten_hoc = doc_anh("hoc")
X_td, y_td, ten_td = doc_anh("tham_dinh")
if NHANH:
    X_hoc, y_hoc, ten_hoc = X_hoc[::4], y_hoc[::4], ten_hoc[::4]
print("học      ", tuple(X_hoc.shape), y_hoc.bincount().tolist())
print("thẩm định", tuple(X_td.shape), y_td.bincount().tolist())

# Tập kiểm tra: chỉ gọi doc_anh("kiem_tra") khi đã chọn xong cách làm.

# %% [markdown]
# ## 2. Xem ảnh (viết sẵn)
#
# Đưa ảnh **chưa chuẩn hoá** vào đây. Ảnh ghép được lưu ra file để bạn mở lên nhìn cho rõ.

# %%
def ghep_anh(X, chi_so, ten_file, moi_hang=4, phong=2):
    """Ghép các ảnh có số thứ tự trong chi_so thành một ảnh lớn."""
    o = [X[i] for i in chi_so]
    while len(o) % moi_hang:
        o.append(torch.zeros_like(o[0]))
    hang = [torch.cat(o[i:i + moi_hang], dim=2)
            for i in range(0, len(o), moi_hang)]
    lon = (torch.cat(hang, dim=1) * 255).round().byte()
    lon = lon.repeat_interleave(phong, 1).repeat_interleave(phong, 2)
    hinh = Image.fromarray(lon.permute(1, 2, 0).numpy())
    hinh.save(ten_file)
    print("Đã lưu", ten_file)
    return hinh


vai_anh = [0, 1, 50, 51, 100, 101]
for i in vai_anh:
    print(i, ten_td[i], LOP[y_td[i]])
ghep_anh(X_td, vai_anh, "vai-anh.png", moi_hang=2)

# %% [markdown]
# ## 3. Chuẩn hoá (phần của bạn)

# %%
# TODO

# %% [markdown]
# ## 4. Hai cách làm (phần của bạn)

# %%
# TODO

# %% [markdown]
# ## 5. So trên tập thẩm định, ba seed (phần của bạn)

# %%
# TODO

# %% [markdown]
# ## 6. Ma trận nhầm lẫn và ảnh bị đoán sai (phần của bạn)

# %%
# TODO

# %% [markdown]
# ## 7. Đo tập kiểm tra, một lần (phần của bạn)

# %%
# TODO

# %% [markdown]
# ## 8. Ghi kết quả (viết sẵn)
#
# Thêm các dòng của bạn vào danh sách. Phần tả ảnh sai và kết luận thì viết thêm bằng tay vào `ket-qua.md`.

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
ghi_ket_qua("Chặng 3: Phân loại bệnh lá đậu", [
    f"- NHANH: {NHANH}",
    f"- Học {len(X_hoc)} ảnh, thẩm định {len(X_td)} ảnh",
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
