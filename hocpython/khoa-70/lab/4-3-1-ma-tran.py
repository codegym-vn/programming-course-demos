"""Lab 4.3.1: Ma trận nhầm lẫn và những ảnh bị đoán sai

Bản chạy trên máy riêng, cùng nội dung với notebook.
Cần Python 3.11 trở lên. Cài thư viện (một dòng):

pip install torch torchvision scikit-learn --index-url https://download.pytorch.org/whl/cpu --extra-index-url https://pypi.org/simple

Chạy: python 4-3-1-ma-tran.py
"""

# %% [markdown]
# # Ma trận nhầm lẫn và những ảnh bị đoán sai
#
# **Khoá Deep learning với PyTorch, bài 4.3.** Mạng đúng gần 87% nhìn chung. Bạn sẽ tìm xem nó hỏng ở loại đồ nào, rồi mở chính những ảnh đó ra xem.
#
# Với 2 luồng CPU, máy soạn bài (Apple M4 Pro) chạy hết khoảng 20 giây. Colab bản CPU và máy yếu sẽ chậm hơn, có thể vài phút. Chậm quá thì đặt `NHANH = True`.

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
# ## 1. Dữ liệu và CNN, như lab 4.2.1

# %%
import numpy as np
from torch import nn
from torch.utils.data import DataLoader, TensorDataset

goi = np.load(tai("quan-ao/quan_ao.npz", "d5e62f7835b7"))
X = torch.tensor(goi["X"]).float().unsqueeze(1) / 255
y = torch.tensor(goi["y"]).long()
n = 3000 if NHANH else 12000
tb, lech = X[:n].mean(), X[:n].std()
X = (X - tb) / lech
X_hoc, y_hoc = X[:n], y[:n]
X_td, y_td = X[12000:], y[12000:]

nap = DataLoader(TensorDataset(X_hoc, y_hoc), batch_size=64, shuffle=True)
ham_loss = nn.CrossEntropyLoss()


def hoc(seed, so_epoch=5):
    torch.manual_seed(seed)
    mang = nn.Sequential(
        nn.Conv2d(1, 16, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),
        nn.Conv2d(16, 32, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),
        nn.Flatten(), nn.Linear(32 * 7 * 7, 10))
    toi_uu = torch.optim.AdamW(mang.parameters(), lr=0.001)
    for epoch in range(so_epoch):
        mang.train()
        for anh, nhan in nap:
            loss = ham_loss(mang(anh), nhan)
            toi_uu.zero_grad()
            loss.backward()
            toi_uu.step()
    mang.eval()
    return mang


cac_mang = [hoc(seed) for seed in (0, 1, 2)]

# %% [markdown]
# ## 2. Ma trận nhầm lẫn
#
# Quy ước của khoá: **hàng là nhãn thật, cột là mạng đoán**. Lab dùng tập thẩm định, 2.000 ảnh. Tập kiểm tra vẫn đóng.

# %%
TEN = ["áo phông", "quần", "áo len", "váy",
       "áo khoác", "dép", "áo sơ mi",
       "giày", "túi", "bốt"]

def ma_tran(mang, X, y, so_lop=10):
    with torch.no_grad():
        doan = mang(X).argmax(dim=1)
    M = torch.zeros(so_lop, so_lop).long()
    for that, d in zip(y, doan):
        M[that, d] += 1
    return M

M = ma_tran(cac_mang[0], X_td, y_td)
dung = M.diag().sum() / M.sum()
print(f"đúng chung: {dung:.3f}")
for hang in M.tolist():
    print("".join(f"{o:4d}" for o in hang))

# %% [markdown]
# Đường chéo là số ảnh đoán đúng. Mọi số nằm ngoài đường chéo là nhầm.
#
# ## 3. Từng loại đồ, qua ba seed
#
# - **Recall:** trong những ảnh **thật sự** là loại này, mạng nhận ra bao nhiêu phần. Chia theo hàng.
# - **Precision:** trong những ảnh mạng **nói** là loại này, bao nhiêu phần đúng. Chia theo cột.
#
# **Đoán trước:** loại đồ nào khó nhất?

# %%
cac_M = [ma_tran(m, X_td, y_td)
         for m in cac_mang]
R = torch.stack([M.diag() / M.sum(dim=1)
                 for M in cac_M])
P = torch.stack([M.diag() / M.sum(dim=0)
                 for M in cac_M])
print(f"{'loại đồ':9s} {'recall':>11s}"
      f" {'precision':>13s}")
for k, ten in enumerate(TEN):
    r, p = R[:, k], P[:, k]
    print(f"{ten:9s}",
          f"{r.min():.2f} - {r.max():.2f}",
          f" {p.min():.2f} - {p.max():.2f}")

# %% [markdown]
# ## 4. Áo sơ mi bị đoán thành gì?

# %%
loai = 6
hang = torch.stack([M[loai] for M in cac_M])
print("nhãn thật:", TEN[loai])
print("số ảnh:", int(hang[0].sum()))
print("đoán thành  ba seed")
tong = hang.sum(dim=0)
for k in tong.argsort(descending=True)[:5]:
    print(f"  {TEN[k]:9s}",
          hang[:, k].tolist())

# %% [markdown]
# ## 5. Mở chính những ảnh đó ra xem
#
# Mười áo sơ mi mà mạng tin chắc là áo phông nhất, xếp hai hàng. Con số in ra là xác suất mạng dành cho "áo phông".

# %%
from PIL import Image

with torch.no_grad():
    xs = cac_mang[0](X_td).softmax(dim=1)
doan = xs.argmax(dim=1)
sai = ((y_td == 6) & (doan == 0)).nonzero().flatten()
print("áo sơ mi bị đoán thành áo phông:", len(sai), "ảnh")
sai = sai[xs[sai, 0].argsort(descending=True)][:10]
for i in sai.tolist():
    print(f"  ảnh số {i:4d}: {xs[i, 0]:.2f}")

goc = (X_td * lech + tb) * 255  # đưa về khoảng 0 tới 255 để vẽ
o = [goc[i, 0] for i in sai.tolist()]
o += [torch.zeros(28, 28)] * (10 - len(o))
hinh = torch.cat([torch.cat(o[:5], dim=1), torch.cat(o[5:], dim=1)])
hinh = hinh.round().clamp(0, 255).byte()
hinh = hinh.repeat_interleave(5, 0).repeat_interleave(5, 1)
hinh = Image.fromarray(hinh.numpy())
hinh.save("anh-sai.png")
print("Đã lưu anh-sai.png")
hinh

# %% [markdown]
# Nhìn từng ảnh rồi tự hỏi: ở cỡ 28 × 28, bạn có thấy hàng cúc hay cổ áo không? Lí do bạn nghĩ ra là **giả thuyết**. Muốn chắc, phải thử: ví dụ dùng ảnh nét hơn rồi đo lại.
#
# ## 6. Ghi kết quả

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
ghi_ket_qua("Lab 4.3.1: Ma trận nhầm lẫn", [
    f"- NHANH: {NHANH}, 5 epoch, seed 0, 1, 2, tập thẩm định 2.000 ảnh",
    f"- Đúng chung: {'; '.join(f'{(M.diag().sum() / M.sum()).item():.3f}' for M in cac_M)}",
    "",
    "| loại | recall | precision |",
    "|---|---|---|",
    *[f"| {t} | {R[:, k].min():.2f} tới {R[:, k].max():.2f} | {P[:, k].min():.2f} tới {P[:, k].max():.2f} |"
      for k, t in enumerate(TEN)],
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
# Ở mục 4, đổi `loai = 6` thành `loai = 9` để xem hàng của bốt. Loại này bị nhầm với gì? Đổi tiếp thành 4, áo khoác.
