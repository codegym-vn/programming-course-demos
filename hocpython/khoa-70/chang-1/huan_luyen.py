"""Chặng 1: Huấn luyện mạng đọc chữ số

Bản chạy trên máy riêng, cùng nội dung với notebook.
Cần Python 3.11 trở lên. Cài thư viện (một dòng):

pip install torch torchvision scikit-learn --index-url https://download.pytorch.org/whl/cpu --extra-index-url https://pypi.org/simple

Chạy: python huan_luyen.py
"""

# %% [markdown]
# # Chặng 1: Huấn luyện mạng đọc chữ số
#
# **Khoá Deep learning với PyTorch, bài 2.5.** Chương trình này chạy từ đầu tới cuối, không báo lỗi. Đọc đề ở bài "Nộp chặng 1" trước khi sửa.
#
# Chạy hết khoảng vài giây trên CPU.

# %%
import os
import platform

import torch
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split
from torch import nn
from torch.utils.data import DataLoader, TensorDataset

# Đổi tên bản mỗi khi bạn sửa mã, để phân biệt
# các lần chạy trong ket-qua.md.
TEN_BAN = "ban đầu"
CAC_SEED = (0, 1, 2)
SO_EPOCH = 30

# %% [markdown]
# ## Dữ liệu

# %%
chu_so = load_digits()
X = torch.tensor(chu_so.data).float() / 16
y = torch.tensor(chu_so.target).long()

X_con, X_kt, y_con, y_kt = train_test_split(
    X, y, test_size=360, random_state=0, stratify=y)
X_hoc, X_td, y_hoc, y_td = train_test_split(
    X_con, y_con, test_size=300, random_state=0, stratify=y_con)

# Xếp tập học theo chữ số, từ 0 tới 9.
thu_tu = y_hoc.argsort(stable=True)
X_hoc, y_hoc = X_hoc[thu_tu], y_hoc[thu_tu]

nap = DataLoader(TensorDataset(X_hoc, y_hoc), batch_size=32)

# X_kt, y_kt: tập kiểm tra, chưa dùng tới.

# %% [markdown]
# ## Mạng

# %%
class Mang(nn.Module):
    def __init__(self):
        super().__init__()
        self.lop_1 = nn.Linear(64, 64)
        self.relu = nn.ReLU()
        self.bo_bot = nn.Dropout(0.3)
        self.lop_2 = nn.Linear(64, 10)
        self.dau_ra = nn.Softmax(dim=1)

    def forward(self, x):
        x = self.relu(self.lop_1(x))
        x = self.bo_bot(x)
        return self.dau_ra(self.lop_2(x))

# %% [markdown]
# ## Huấn luyện và đo

# %%
ham_loss = nn.CrossEntropyLoss()


def mot_epoch(mang, toi_uu):
    mang.train()
    toi_uu.zero_grad()
    tong = 0.0
    for anh, nhan in nap:
        diem = mang(anh)
        loss = ham_loss(diem, nhan)
        loss.backward()
        toi_uu.step()
        tong += loss.item() * len(nhan)
    return tong / len(X_hoc)


def do_dung(mang, X, y):
    with torch.no_grad():
        doan = mang(X).argmax(dim=1)
    return (doan == y).float().mean().item()


def chay(seed):
    torch.manual_seed(seed)
    mang = Mang()
    toi_uu = torch.optim.AdamW(mang.parameters(), lr=0.001)
    for epoch in range(1, SO_EPOCH + 1):
        loss = mot_epoch(mang, toi_uu)
        if epoch in (1, 10, 20, 30):
            print(f"  epoch {epoch:2d}  loss {loss:.3f}")
    return mang, loss

# %% [markdown]
# ## Chạy ba seed và ghi kết quả
#
# Mỗi lần chạy, chương trình **thêm** một đoạn vào cuối `ket-qua.md`, không xoá đoạn cũ.

# %%
dong = [
    f"## Bản: {TEN_BAN}",
    "",
    f"Python {platform.python_version()}, "
    f"PyTorch {torch.__version__}, CPU",
    "",
    "| seed | loss cuối | thẩm định |",
    "|---|---|---|",
]
for seed in CAC_SEED:
    print("seed", seed)
    mang, loss = chay(seed)
    dung = do_dung(mang, X_td, y_td)
    print(f"  thẩm định {dung:.3f}")
    dong.append(f"| {seed} | {loss:.3f} | {dung:.3f} |")

with open("ket-qua.md", "a", encoding="utf-8") as f:
    f.write("\n".join(dong) + "\n\n")
print("Đã ghi thêm vào", os.path.abspath("ket-qua.md"))
