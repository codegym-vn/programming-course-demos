"""Lab 4.2.1: CNN nhận ra quần áo

Bản chạy trên máy riêng, cùng nội dung với notebook.
Cần Python 3.11 trở lên. Cài thư viện (một dòng):

pip install torch torchvision scikit-learn --index-url https://download.pytorch.org/whl/cpu --extra-index-url https://pypi.org/simple

Chạy: python 4-2-1-cnn-quan-ao.py
"""

# %% [markdown]
# # CNN nhận ra quần áo
#
# **Khoá Deep learning với PyTorch, bài 4.2.** Ba mạng cùng học một bộ ảnh, cùng số epoch: mạng một lớp, mạng thường hai lớp và mạng tích chập (CNN).
#
# Với 2 luồng CPU, máy soạn bài (Apple M4 Pro) chạy hết khoảng nửa phút. Colab bản CPU và máy yếu sẽ chậm hơn, có thể vài phút. Chậm quá thì đặt `NHANH = True`.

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
# ## 1. Dữ liệu
#
# Ảnh xám 28 × 28, mười loại đồ. 12.000 ảnh để học, 2.000 ảnh thẩm định, 4.000 ảnh kiểm tra. Chuẩn hoá bằng trung bình và độ lệch của **tập học**.

# %%
import numpy as np

noi = tai("quan-ao/quan_ao.npz",
          "d5e62f7835b7")
goi = np.load(noi)
X = torch.tensor(goi["X"]).float() / 255
y = torch.tensor(goi["y"]).long()
X = X.unsqueeze(1)  # thêm chiều kênh

n = 3000 if NHANH else 12000
X_hoc, y_hoc = X[:n], y[:n]
X_td, y_td = X[12000:], y[12000:]
tb, lech = X_hoc.mean(), X_hoc.std()
X_hoc = (X_hoc - tb) / lech
X_td = (X_td - tb) / lech
print("học:      ", tuple(X_hoc.shape))
print("thẩm định:", tuple(X_td.shape))

# %% [markdown]
# ## 2. Ba mạng
#
# Mạng một lớp chính là hồi quy logistic: nó là mốc so sánh của ta.

# %%
from torch import nn

def mot_lop():
    return nn.Sequential(
        nn.Flatten(), nn.Linear(784, 10))

def mang_thuong():
    return nn.Sequential(
        nn.Flatten(),
        nn.Linear(784, 128), nn.ReLU(),
        nn.Linear(128, 10))

def cnn():
    return nn.Sequential(
        nn.Conv2d(1, 16, 3, padding=1),
        nn.ReLU(), nn.MaxPool2d(2),
        nn.Conv2d(16, 32, 3, padding=1),
        nn.ReLU(), nn.MaxPool2d(2),
        nn.Flatten(),
        nn.Linear(32 * 7 * 7, 10))

CAC_MANG = {"một lớp": mot_lop,
            "mạng thường": mang_thuong,
            "CNN": cnn}
for ten, tao in CAC_MANG.items():
    so = sum(p.numel()
             for p in tao().parameters())
    print(f"{ten:12s} {so:7,d} tham số")

# %% [markdown]
# ## 3. Huấn luyện và đo
#
# Vẫn là năm bước của chương 2. Không dòng nào phải đổi khi chuyển sang CNN.

# %%
from torch.utils.data import (
    DataLoader, TensorDataset,
)

nap = DataLoader(
    TensorDataset(X_hoc, y_hoc),
    batch_size=64, shuffle=True)
ham_loss = nn.CrossEntropyLoss()

def mot_epoch(mang, toi_uu):
    mang.train()
    tong = 0.0
    for anh, nhan in nap:
        diem = mang(anh)
        loss = ham_loss(diem, nhan)
        toi_uu.zero_grad()
        loss.backward()
        toi_uu.step()
        tong += loss.item() * len(nhan)
    return tong / len(X_hoc)

def do_dung(mang, X, y):
    mang.eval()
    with torch.no_grad():
        doan = mang(X).argmax(dim=1)
    return (doan == y).float().mean().item()

# %% [markdown]
# ## 4. So trên tập thẩm định, ba seed
#
# **Đoán trước:** CNN ít tham số hơn mạng thường. Nó sẽ kém hơn, ngang hay hơn?

# %%
import time

SO_EPOCH = 5
da_hoc, ket_qua = {}, []
for ten, tao in CAC_MANG.items():
    bat_dau = time.perf_counter()
    kq = []
    for seed in (0, 1, 2):
        torch.manual_seed(seed)
        mang = tao()
        toi_uu = torch.optim.AdamW(
            mang.parameters(), lr=0.001)
        for epoch in range(SO_EPOCH):
            mot_epoch(mang, toi_uu)
        kq.append(do_dung(mang, X_td, y_td))
        da_hoc[ten, seed] = mang
    ket_qua.append((ten, min(kq), max(kq)))
    print(f"{ten:12s} {min(kq):.3f}"
          f" tới {max(kq):.3f}")
giay = time.perf_counter() - bat_dau

# %% [markdown]
# CNN tính nhiều hơn dù ít tham số hơn: mỗi ô lọc phải trượt qua mọi vị trí của ảnh.

# %%
print(f"Ba lần học CNN mất {giay:.0f} giây trên máy này")

# %% [markdown]
# ## 5. Mở tập kiểm tra, một lần
#
# Đã chốt số epoch và cả ba mạng. Từ đây không đổi gì theo con số này nữa.

# %%
X_kt = torch.tensor(goi["X_kiem_tra"])
X_kt = X_kt.float().unsqueeze(1) / 255
X_kt = (X_kt - tb) / lech
y_kt = torch.tensor(goi["y_kiem_tra"]).long()

cuoi = []
for ten in CAC_MANG:
    kq = [do_dung(da_hoc[ten, s], X_kt, y_kt)
          for s in (0, 1, 2)]
    cuoi.append((ten, min(kq), max(kq)))
    print(f"{ten:12s} {min(kq):.3f}"
          f" tới {max(kq):.3f}")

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
ghi_ket_qua("Lab 4.2.1: CNN trên ảnh quần áo", [
    f"- NHANH: {NHANH}, {SO_EPOCH} epoch, seed 0, 1, 2",
    "",
    "| mạng | thẩm định | kiểm tra |",
    "|---|---|---|",
    *[f"| {a[0]} | {a[1]:.3f} tới {a[2]:.3f} | {b[1]:.3f} tới {b[2]:.3f} |" for a, b in zip(ket_qua, cuoi)],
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
# Trong `cnn()`, đổi `16` thành `4` và `32` thành `8` ở mọi chỗ (nhớ cả lớp `Linear`). Mạng còn bao nhiêu tham số? Điểm thẩm định tụt nhiều hay ít?
