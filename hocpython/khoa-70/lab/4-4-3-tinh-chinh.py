"""Lab 4.4.3: Tinh chỉnh hai epoch, và so ba cách

Bản chạy trên máy riêng, cùng nội dung với notebook.
Cần Python 3.11 trở lên. Cài thư viện (một dòng):

pip install torch torchvision scikit-learn --index-url https://download.pytorch.org/whl/cpu --extra-index-url https://pypi.org/simple

Chạy: python 4-4-3-tinh-chinh.py
"""

# %% [markdown]
# # Tinh chỉnh hai epoch, và so ba cách
#
# **Khoá Deep learning với PyTorch, bài 4.4.** Ba cách cùng học ảnh lá đậu: CNN tự dựng học từ đầu, ResNet18 đóng băng, và ResNet18 tinh chỉnh cả mạng.
#
# **Lab này nặng.** Với 2 luồng CPU, máy soạn bài (Apple M4 Pro) chạy hết 5 tới 13 phút, tuỳ bản PyTorch và lúc máy bận. Colab bản CPU cần khoảng 40 phút, máy yếu cũng có thể lâu như vậy. Không muốn chờ thì đặt `NHANH = True`: một seed, ít ảnh, chỉ để xem mã chạy, trên Colab mất khoảng 4 phút.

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
# ## 1. Dữ liệu, như lab trước
#
# Vẫn chỉ dùng tập học và tập thẩm định. Tập kiểm tra để dành cho chặng 3.

# %%
import io
import time
import zipfile

import numpy as np
from PIL import Image
from torch import nn
from torchvision import models

LOP = ["angular_leaf_spot", "bean_rust", "healthy"]
noi = tai("la-dau/la_dau.zip", "730f5509b8f2")


def doc_anh(tap):
    X, y = [], []
    with zipfile.ZipFile(noi) as z:
        for ten in sorted(z.namelist()):
            if ten.startswith(tap + "/"):
                anh = Image.open(io.BytesIO(z.read(ten))).convert("RGB")
                X.append(np.asarray(anh))
                y.append(LOP.index(ten.split("/")[1]))
    X = torch.tensor(np.stack(X)).permute(0, 3, 1, 2)
    return X.float() / 255, torch.tensor(y)


X_hoc, y_hoc = doc_anh("hoc")
X_td, y_td = doc_anh("tham_dinh")
if NHANH:
    X_hoc, y_hoc = X_hoc[::4], y_hoc[::4]
CAC_SEED = (0,) if NHANH else (0, 1, 2)

ts = models.ResNet18_Weights.DEFAULT
bien_doi = ts.transforms()
tb = torch.tensor(bien_doi.mean).view(3, 1, 1)
lech = torch.tensor(bien_doi.std).view(3, 1, 1)
X_hoc = (X_hoc - tb) / lech
X_td = (X_td - tb) / lech
print("học", len(X_hoc), "ảnh, thẩm định", len(X_td), "ảnh")

# %% [markdown]
# Cả ba cách dùng chung phép chuẩn hoá này, để chỉ có cách học là khác nhau.
#
# ## 2. Hai mạng

# %%
def khoi(vao, ra):
    return [
        nn.Conv2d(vao, ra, 3, padding=1),
        nn.BatchNorm2d(ra),
        nn.ReLU(), nn.MaxPool2d(2)]

def tu_dung():
    return nn.Sequential(
        *khoi(3, 16), *khoi(16, 32),
        *khoi(32, 64),
        nn.AdaptiveAvgPool2d(4),
        nn.Flatten(), nn.Dropout(0.3),
        nn.Linear(64 * 4 * 4, 3))

def resnet():
    mang = models.resnet18(
        weights=ts, progress=False)
    mang.fc = nn.Linear(512, 3)
    return mang

for ten, tao in [("tự dựng", tu_dung),
                 ("ResNet18", resnet)]:
    so = sum(p.numel()
             for p in tao().parameters())
    print(f"{ten:9s} {so:10,d} tham số")

# %% [markdown]
# `AdaptiveAvgPool2d(4)` thu mọi bản đồ về 4 × 4, nên lớp cuối không phụ thuộc cỡ ảnh.
#
# ## 3. Hàm huấn luyện
#
# Một nửa số batch được lật ngang: lá lật ngang vẫn là lá bệnh đó. Tập thẩm định thì không lật.

# %%
ham_loss = nn.CrossEntropyLoss()

def hoc(mang, so_epoch, lr):
    toi_uu = torch.optim.AdamW(
        mang.parameters(), lr=lr)
    for epoch in range(so_epoch):
        mang.train()
        for i in torch.randperm(
                len(X_hoc)).split(32):
            anh, nhan = X_hoc[i], y_hoc[i]
            if torch.rand(1) < 0.5:
                anh = anh.flip(3)
            loss = ham_loss(mang(anh), nhan)
            toi_uu.zero_grad()
            loss.backward()
            toi_uu.step()
    return mang

def doan_nhan(mang, X):
    mang.eval()
    with torch.no_grad():
        return torch.cat(
            [mang(phan).argmax(dim=1)
             for phan in X.split(64)])

def do_dung(mang, X, y):
    dung = doan_nhan(mang, X) == y
    return dung.float().mean().item()

# %% [markdown]
# ## 4. Đóng băng: đặc trưng lấy một lần, như lab trước

# %%
goc = models.resnet18(weights=ts, progress=False)
goc.fc = nn.Identity()
goc.eval()
with torch.no_grad():
    D_hoc = torch.cat([goc(p) for p in X_hoc.split(64)])
    D_td = torch.cat([goc(p) for p in X_td.split(64)])


def dong_bang(seed, so_epoch=60):
    torch.manual_seed(seed)
    lop_cuoi = nn.Linear(512, 3)
    toi_uu = torch.optim.AdamW(lop_cuoi.parameters(), lr=0.001)
    for epoch in range(so_epoch):
        for i in torch.randperm(len(D_hoc)).split(32):
            loss = ham_loss(lop_cuoi(D_hoc[i]), y_hoc[i])
            toi_uu.zero_grad()
            loss.backward()
            toi_uu.step()
    return do_dung(lop_cuoi, D_td, y_td)

# %% [markdown]
# ## 5. So ba cách trên cùng tập thẩm định
#
# Tinh chỉnh dùng tốc độ học 0,0001, nhỏ hơn mười lần: ta chỉ muốn sửa nhẹ những gì mô hình đã học.
#
# **Đoán trước:** cách nào thắng, và khoảng kết quả của ba cách có chồng nhau không?

# %%
def cach_tu_dung(seed):
    torch.manual_seed(seed)
    mang = hoc(tu_dung(), 10, 0.001)
    return do_dung(mang, X_td, y_td)

def cach_tinh_chinh(seed, lr=0.0001):
    torch.manual_seed(seed)
    mang = hoc(resnet(), 2, lr)
    return do_dung(mang, X_td, y_td)

CACH = {"tự dựng": cach_tu_dung,
        "đóng băng": dong_bang,
        "tinh chỉnh": cach_tinh_chinh}
bang, giay = [], {}
for ten, cach in CACH.items():
    bat_dau = time.perf_counter()
    kq = [cach(s) for s in CAC_SEED]
    giay[ten] = time.perf_counter() - bat_dau
    bang.append((ten, min(kq), max(kq)))
    print(f"{ten:10s} {min(kq):.3f}"
          f" tới {max(kq):.3f}")

# %%
for ten, g in giay.items():
    print(f"{ten}: {g / len(CAC_SEED):.1f} giây mỗi lần học trên máy này")

# %% [markdown]
# ## 6. Tốc độ học quá lớn thì sao?
#
# Cũng hai epoch, cũng ResNet18, chỉ đổi tốc độ học từ 0,0001 lên 0,01.
#
# **Đoán trước:** nó sẽ đứng ở đâu so với ba cách trên?

# %%
lon = [cach_tinh_chinh(s, lr=0.01)
       for s in CAC_SEED]
print(f"lr 0.01: {min(lon):.3f}"
      f" tới {max(lon):.3f}")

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
ghi_ket_qua("Lab 4.4.3: So ba cách trên ảnh lá đậu", [
    f"- NHANH: {NHANH}, seed {', '.join(map(str, CAC_SEED))}",
    "- Tập thẩm định 133 ảnh, chưa mở tập kiểm tra",
    "",
    "| cách | thẩm định |",
    "|---|---|",
    *[f"| {t} | {a:.3f} tới {b:.3f} |" for t, a, b in bang],
    f"| tinh chỉnh, tốc độ học 0,01 | {min(lon):.3f} tới {max(lon):.3f} |",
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

# %% [markdown]
# ## Thử ngay
#
# Trong `cach_tinh_chinh`, đổi `resnet()` thành `models.resnet18(num_classes=3)`: cùng kiến trúc, nhưng không dùng trọng số có sẵn. Hai epoch còn đạt bao nhiêu?
