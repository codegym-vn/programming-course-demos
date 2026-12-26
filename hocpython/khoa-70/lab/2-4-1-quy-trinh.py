"""Lab 2.4.1: Bốn phép kiểm trước khi tin một vòng huấn luyện

Bản chạy trên máy riêng, cùng nội dung với notebook.
Cần Python 3.11 trở lên. Cài thư viện (một dòng):

pip install torch torchvision scikit-learn --index-url https://download.pytorch.org/whl/cpu --extra-index-url https://pypi.org/simple

Chạy: python 2-4-1-quy-trinh.py
"""

# %% [markdown]
# # Bốn phép kiểm trước khi tin một vòng huấn luyện
#
# **Khoá Deep learning với PyTorch, bài 2.4.** Bạn làm bốn phép kiểm trên một chương trình đúng để biết "bình thường" trông thế nào. Sau đó thử chúng trên hai chương trình có vấn đề.
#
# Cả notebook chạy xong trong vài giây trên CPU.

# %%
import platform

import torch

# Khoá này thiết kế cho CPU, không cần GPU.
thiet_bi = "cpu"

print("Python  ", platform.python_version())
print("PyTorch ", torch.__version__)
print("Thiết bị", thiet_bi)

# %% [markdown]
# ## Phép kiểm 1. Nhìn dữ liệu ngay trước khi vào mạng
#
# Xem hình, kiểu, khoảng giá trị, số ảnh mỗi lớp. Xem trên đúng tensor đưa vào mạng, không xem trên file gốc.

# %%
from sklearn.datasets import load_digits
from sklearn.model_selection import (
    train_test_split,
)

chu_so = load_digits()
X = torch.tensor(chu_so.data).float() / 16
y = torch.tensor(chu_so.target).long()
X_con, _, y_con, _ = train_test_split(
    X, y, test_size=360,
    random_state=0, stratify=y)
X_hoc, X_td, y_hoc, y_td = train_test_split(
    X_con, y_con, test_size=300,
    random_state=0, stratify=y_con)

def xem(ten, X, y):
    print(ten, tuple(X.shape), X.dtype)
    print("  giá trị từ", X.min().item(),
          "tới", X.max().item())
    print("  số ảnh mỗi lớp:")
    print(" ", *y.bincount().tolist())

xem("Tập học", X_hoc, y_hoc)
xem("Thẩm định", X_td, y_td)

# %% [markdown]
# Kiểu là số thực, giá trị từ 0 tới 1 ở cả hai tập, mười lớp có số ảnh gần bằng nhau. Nhìn thêm một ảnh cùng nhãn của nó, để chắc ảnh và nhãn còn đi đúng cặp:

# %%
def ve(anh, nhan):
    print("Nhãn:", nhan.item())
    for hang in anh.reshape(8, 8):
        print("".join(
            "#" if d > 0.5 else "."
            for d in hang))

ve(X_hoc[0], y_hoc[0])

# %% [markdown]
# ## Phép kiểm 2. Loss lúc đầu
#
# Mười lớp thì loss của mạng chưa học phải gần ln(10) = 2,30.

# %%
from torch import nn

ham_loss = nn.CrossEntropyLoss()

def tao_mang():
    return nn.Sequential(
        nn.Linear(64, 64),
        nn.ReLU(),
        nn.Linear(64, 10),
    )

def loss_luc_dau(tao_mang, X, y):
    cac_loss = []
    for seed in (0, 1, 2):
        torch.manual_seed(seed)
        mang = tao_mang()
        with torch.no_grad():
            loss = ham_loss(mang(X), y)
        cac_loss.append(
            round(loss.item(), 2))
    return cac_loss

print(loss_luc_dau(tao_mang, X_hoc, y_hoc))

# %% [markdown]
# ## Phép kiểm 3. Học thuộc một batch
#
# Cho mạng học đi học lại **đúng 32 ảnh**, 300 lần. Một vòng huấn luyện lành lặn phải thuộc lòng được 32 ảnh: loss gần 0, đúng cả 32. Không thuộc nổi 32 ảnh thì đừng mơ học được cả nghìn ảnh.

# %%
def hoc_thuoc(tao_mang, X, y, so_lan=300):
    torch.manual_seed(0)
    mang = tao_mang()
    toi_uu = torch.optim.AdamW(
        mang.parameters(), lr=0.001)
    anh, nhan = X[:32], y[:32]
    for lan in range(so_lan):
        loss = ham_loss(mang(anh), nhan)
        toi_uu.zero_grad()
        loss.backward()
        toi_uu.step()
    doan = mang(anh).argmax(dim=1)
    dung = (doan == nhan).sum().item()
    print(f"loss {loss.item():.3f}, "
          f"đúng {dung}/32")
    return loss.item(), dung

thuoc = hoc_thuoc(tao_mang, X_hoc, y_hoc)

# %% [markdown]
# ## Phép kiểm 4. Mỗi lần chỉ đổi một thứ
#
# Đổi ba thứ cùng lúc mà điểm tăng, bạn không biết thứ nào có ích. Vì vậy ta có một hàm chạy cố định, mỗi lần chỉ đổi đúng một tham số, và luôn chạy ba seed.
#
# `torch.randperm(n).split(32)` trộn các số thứ tự rồi cắt thành từng phần 32 số, cùng việc với `DataLoader` có `shuffle=True`.

# %%
def chay(tao_mang, X, y, seed):
    torch.manual_seed(seed)
    mang = tao_mang()
    toi_uu = torch.optim.AdamW(
        mang.parameters(), lr=0.001)
    for epoch in range(30):
        for lo in torch.randperm(
                len(X)).split(32):
            diem = mang(X[lo])
            loss = ham_loss(diem, y[lo])
            toi_uu.zero_grad()
            loss.backward()
            toi_uu.step()
    with torch.no_grad():
        doan = mang(X_td).argmax(dim=1)
    dung = (doan == y_td).float().mean()
    return round(dung.item(), 3)

def ba_seed(tao_mang, X, y):
    return [chay(tao_mang, X, y, s)
            for s in (0, 1, 2)]

goc = ba_seed(tao_mang, X_hoc, y_hoc)
print("Bản gốc:", goc)

# %% [markdown]
# ## Thử quy trình trên hai chương trình có vấn đề
#
# **Ca A.** Ai đó sửa mạng, thêm một ReLU sau lớp cuối. Mã vẫn chạy, loss lúc đầu vẫn đẹp.

# %%
def mang_a():
    return nn.Sequential(
        nn.Linear(64, 64),
        nn.ReLU(),
        nn.Linear(64, 10),
        nn.ReLU(),
    )

print(loss_luc_dau(mang_a, X_hoc, y_hoc))
thuoc_a = hoc_thuoc(mang_a, X_hoc, y_hoc)
ca_a = ba_seed(mang_a, X_hoc, y_hoc)
print("Thẩm định:", ca_a)

# %% [markdown]
# **Ca B.** Ảnh được trộn lại, nhưng quên trộn nhãn theo. Ảnh và nhãn lệch cặp.

# %%
torch.manual_seed(0)
tron = torch.randperm(len(X_hoc))
X_b = X_hoc[tron]      # quên y_hoc[tron]

print(loss_luc_dau(tao_mang, X_b, y_hoc))
thuoc_b = hoc_thuoc(tao_mang, X_b, y_hoc)
ca_b = ba_seed(tao_mang, X_b, y_hoc)
print("Thẩm định:", ca_b)
ve(X_b[0], y_hoc[0])

# %% [markdown]
# ## Ghi kết quả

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
khoang = lambda ds: f"{min(ds):.3f} tới {max(ds):.3f}"
ghi_ket_qua("Lab 2.4.1: Bốn phép kiểm", [
    "| chương trình | học thuộc 32 ảnh | thẩm định, 3 seed |",
    "|---|---|---|",
    f"| Bản gốc | loss {thuoc[0]:.3f}, đúng {thuoc[1]}/32 | {khoang(goc)} |",
    f"| Ca A | loss {thuoc_a[0]:.3f}, đúng {thuoc_a[1]}/32 | {khoang(ca_a)} |",
    f"| Ca B | loss {thuoc_b[0]:.3f}, đúng {thuoc_b[1]}/32 | {khoang(ca_b)} |",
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
# Trong `hoc_thuoc`, đổi `lr=0.001` thành `lr=0.00001` rồi chạy phép kiểm 3 trên bản gốc. Mạng còn thuộc được 32 ảnh không? Vậy phép kiểm này bắt được thêm loại vấn đề nào?
