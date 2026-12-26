"""Lab 4.2.3: Dịch ảnh hai điểm, và BatchNorm khi quên eval()

Bản chạy trên máy riêng, cùng nội dung với notebook.
Cần Python 3.11 trở lên. Cài thư viện (một dòng):

pip install torch torchvision scikit-learn --index-url https://download.pytorch.org/whl/cpu --extra-index-url https://pypi.org/simple

Chạy: python 4-2-3-dich-anh.py
"""

# %% [markdown]
# # Dịch ảnh hai điểm, và BatchNorm khi quên `eval()`
#
# **Khoá Deep learning với PyTorch, bài 4.2.** Hai phép thử trên các mạng đã học xong: đẩy ảnh sang phải vài điểm, và đo một mạng có BatchNorm mà quên `eval()`.
#
# Với 2 luồng CPU, máy soạn bài (Apple M4 Pro) chạy hết khoảng 40 giây. Colab bản CPU và máy yếu sẽ chậm hơn, có thể vài phút. Chậm quá thì đặt `NHANH = True`.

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
# ## 1. Dữ liệu và vòng huấn luyện, như lab trước

# %%
import numpy as np
from torch import nn
from torch.utils.data import DataLoader, TensorDataset

goi = np.load(tai("quan-ao/quan_ao.npz", "d5e62f7835b7"))
X = torch.tensor(goi["X"]).float().unsqueeze(1) / 255
y = torch.tensor(goi["y"]).long()
n = 3000 if NHANH else 12000
X_hoc, y_hoc = X[:n], y[:n]
X_td, y_td = X[12000:], y[12000:]
tb, lech = X_hoc.mean(), X_hoc.std()


def chuan_hoa(X):
    return (X - tb) / lech


nap = DataLoader(TensorDataset(chuan_hoa(X_hoc), y_hoc), batch_size=64, shuffle=True)
ham_loss = nn.CrossEntropyLoss()


def hoc(tao, seed, so_epoch=5):
    torch.manual_seed(seed)
    mang = tao()
    toi_uu = torch.optim.AdamW(mang.parameters(), lr=0.001)
    for epoch in range(so_epoch):
        mang.train()
        for anh, nhan in nap:
            loss = ham_loss(mang(anh), nhan)
            toi_uu.zero_grad()
            loss.backward()
            toi_uu.step()
    return mang


def do_dung(mang, X, y):
    mang.eval()
    with torch.no_grad():
        doan = mang(X).argmax(dim=1)
    return (doan == y).float().mean().item()


def mang_thuong():
    return nn.Sequential(
        nn.Flatten(), nn.Linear(784, 128), nn.ReLU(), nn.Linear(128, 10))


def cnn():
    return nn.Sequential(
        nn.Conv2d(1, 16, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),
        nn.Conv2d(16, 32, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),
        nn.Flatten(), nn.Linear(32 * 7 * 7, 10))


da_hoc = {"mạng thường": [hoc(mang_thuong, s) for s in (0, 1, 2)],
          "CNN": [hoc(cnn, s) for s in (0, 1, 2)]}
print("Đã học xong", sum(map(len, da_hoc.values())), "mạng")

# %% [markdown]
# ## 2. Đẩy ảnh sang phải
#
# Mắt người gần như không thấy khác. Các mạng chỉ từng học ảnh nằm giữa khung.
#
# **Đoán trước:** đẩy 2 điểm thì mỗi mạng còn đúng bao nhiêu?

# %%
def dich(X, k):
    moi = torch.zeros_like(X)
    moi[..., k:] = X[..., :28 - k]
    return moi

ket_qua = []
for ten, cac_mang in da_hoc.items():
    print(ten)
    for k in (0, 1, 2, 4):
        Z = chuan_hoa(dich(X_td, k))
        kq = [do_dung(m, Z, y_td)
              for m in cac_mang]
        ket_qua.append(
            (ten, k, min(kq), max(kq)))
        print(f"  dịch {k}: {min(kq):.3f}"
              f" tới {max(kq):.3f}")

# %% [markdown]
# CNN chịu được tốt hơn, nhưng vẫn mất điểm. Ô lọc dùng chung một bộ số ở mọi vị trí, còn lớp `Linear` cuối vẫn gắn mỗi vị trí với một trọng số riêng.
#
# ## 3. BatchNorm
#
# `nn.BatchNorm2d` đưa mỗi kênh về trung bình gần 0, độ lệch gần 1. Lúc học, nó dùng số của **batch đang xem**. Lúc đo, nó phải dùng số trung bình đã gom trong cả quá trình học. `eval()` là công tắc giữa hai kiểu đó.

# %%
def khoi(vao, ra):
    return [
        nn.Conv2d(vao, ra, 3, padding=1),
        nn.BatchNorm2d(ra),
        nn.ReLU(), nn.MaxPool2d(2)]

def cnn_bn():
    return nn.Sequential(
        *khoi(1, 16), *khoi(16, 32),
        nn.Flatten(),
        nn.Linear(32 * 7 * 7, 10))

cac_bn = [hoc(cnn_bn, s) for s in (0, 1, 2)]

# %% [markdown]
# Đo cùng mạng, cùng 2.000 ảnh, chia thành batch 100 ảnh. Lần thì để ảnh xáo trộn, lần thì xếp theo loại đồ.
#
# **Đoán trước:** thứ tự ảnh có nên làm tỉ lệ đúng thay đổi không?

# %%
import copy

def do_theo_batch(mang, thu_tu, che_do_hoc):
    mang = copy.deepcopy(mang)
    mang.train(che_do_hoc)
    X = chuan_hoa(X_td)[thu_tu]
    y = y_td[thu_tu]
    dung = 0
    with torch.no_grad():
        for a, b in zip(X.split(100),
                        y.split(100)):
            doan = mang(a).argmax(dim=1)
            dung += (doan == b).sum().item()
    return dung / len(y)

xao_tron = torch.arange(len(y_td))
theo_loai = y_td.argsort(stable=True)
bang = []
for ten, hoc_a in [("có eval", False),
                   ("quên eval", True)]:
    print(ten)
    for cach, tt in [
            ("xáo trộn", xao_tron),
            ("theo loại", theo_loai)]:
        kq = [do_theo_batch(m, tt, hoc_a)
              for m in cac_bn]
        bang.append(
            (ten, cach, min(kq), max(kq)))
        print(f"  {cach:9s} {min(kq):.3f}"
              f" tới {max(kq):.3f}")

# %% [markdown]
# Quên `eval()`, câu trả lời cho một ảnh phụ thuộc vào những ảnh đứng cùng batch. Có `eval()`, mỗi ảnh được xét độc lập.
#
# Hàm đo chép mạng bằng `deepcopy` vì ở chế độ học, chỉ cần đưa ảnh qua là BatchNorm đã sửa số trung bình của nó, kể cả khi có `no_grad()`.

# %%
thu = copy.deepcopy(cac_bn[0])
truoc = thu[1].running_mean.clone()
thu.train()
with torch.no_grad():
    thu(chuan_hoa(X_td[:100]))
sau = thu[1].running_mean
print("BatchNorm bị đổi:",
      not torch.equal(truoc, sau))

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
ghi_ket_qua("Lab 4.2.3: Dịch ảnh và BatchNorm", [
    f"- NHANH: {NHANH}, 5 epoch, seed 0, 1, 2, tập thẩm định",
    "",
    "| mạng | dịch mấy điểm | đúng |",
    "|---|---|---|",
    *[f"| {t} | {k} | {a:.3f} tới {b:.3f} |" for t, k, a, b in ket_qua],
    "",
    "| CNN có BatchNorm | thứ tự ảnh | đúng |",
    "|---|---|---|",
    *[f"| {t} | {c} | {a:.3f} tới {b:.3f} |" for t, c, a, b in bang],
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
# Trong `do_theo_batch`, đổi hai số `100` thành `10` rồi chạy lại ô đó. Hàng nào thay đổi, hàng nào đứng yên?
