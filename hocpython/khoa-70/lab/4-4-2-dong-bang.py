"""Lab 4.4.2: Đóng băng mô hình, chỉ học lớp cuối

Bản chạy trên máy riêng, cùng nội dung với notebook.
Cần Python 3.11 trở lên. Cài thư viện (một dòng):

pip install torch torchvision scikit-learn --index-url https://download.pytorch.org/whl/cpu --extra-index-url https://pypi.org/simple

Chạy: python 4-4-2-dong-bang.py
"""

# %% [markdown]
# # Đóng băng mô hình, chỉ học lớp cuối
#
# **Khoá Deep learning với PyTorch, bài 4.4.** Bạn dùng một mô hình đã học từ 1,2 triệu ảnh để đổi mỗi ảnh lá đậu thành 512 con số, rồi chỉ huấn luyện một lớp nhỏ trên các con số đó.
#
# Lab tải 14 MB ảnh lá đậu và khoảng 55 MB trọng số từ trang của PyTorch. Với 2 luồng CPU, máy soạn bài (Apple M4 Pro) chạy hết khoảng 20 giây, chưa kể lúc tải. Colab bản CPU và máy yếu sẽ chậm hơn, có thể vài phút. Chậm quá thì đặt `NHANH = True`.
#
# **Trọng số có thể có điều khoản riêng.** Đọc lại bài "Dùng lại một mô hình đã học" trước khi đưa chúng vào sản phẩm.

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
# ## 1. Ảnh lá đậu
#
# Ba lớp: đốm góc lá, gỉ sắt, khoẻ. Tác giả đã chia sẵn ba tập. Lab này chỉ dùng tập học và tập thẩm định. **Tập kiểm tra để dành cho chặng 3.**

# %%
import io
import zipfile
import numpy as np
from PIL import Image

LOP = ["angular_leaf_spot", "bean_rust",
       "healthy"]
noi = tai("la-dau/la_dau.zip",
          "730f5509b8f2")

def doc_anh(tap):
    X, y = [], []
    with zipfile.ZipFile(noi) as z:
        for ten in sorted(z.namelist()):
            if not ten.startswith(tap + "/"):
                continue
            tho = io.BytesIO(z.read(ten))
            anh = Image.open(tho)
            anh = anh.convert("RGB")
            X.append(np.asarray(anh))
            y.append(LOP.index(
                ten.split("/")[1]))
    X = torch.tensor(np.stack(X))
    X = X.permute(0, 3, 1, 2)
    return X.float() / 255, torch.tensor(y)

X_hoc, y_hoc = doc_anh("hoc")
X_td, y_td = doc_anh("tham_dinh")
if NHANH:
    X_hoc, y_hoc = X_hoc[::4], y_hoc[::4]
print("học:      ", tuple(X_hoc.shape))
print("thẩm định:", tuple(X_td.shape))
print("mỗi lớp:  ", y_td.bincount().tolist())

# %% [markdown]
# Ba lớp gần bằng nhau, nên luôn đoán một lớp chỉ đúng khoảng một phần ba.
#
# ## 2. Tải mô hình, thay lớp cuối
#
# `weights=` chọn bộ trọng số. Mỗi bộ đi kèm **đúng** cách chuẩn hoá đã dùng lúc nó học. Ta lấy số từ đó, không tự đặt.

# %%
from torch import nn
from torchvision import models

ts = models.ResNet18_Weights.DEFAULT
goc = models.resnet18(weights=ts,
                      progress=False)
print("lớp cuối cũ:", goc.fc)

bien_doi = ts.transforms()
tb = torch.tensor(bien_doi.mean)
lech = torch.tensor(bien_doi.std)
print("trung bình:", bien_doi.mean)
print("độ lệch:   ", bien_doi.std)

def chuan_hoa(X):
    return ((X - tb.view(3, 1, 1))
            / lech.view(3, 1, 1))

# %% [markdown]
# `ts.transforms()` còn phóng ảnh lên 224 × 224. Lab giữ 160 × 160 cho nhanh: ResNet18 nhận được nhiều cỡ ảnh, nhưng màu thì phải chuẩn hoá đúng.
#
# ## 3. Lấy đặc trưng một lần
#
# Bỏ lớp cuối đi, phần còn lại đổi mỗi ảnh thành 512 số. Phần đó không học nữa, nên chỉ cần tính **một lần**.

# %%
import time

def lay_dac_trung(mang, X):
    mang.eval()
    with torch.no_grad():
        return torch.cat(
            [mang(chuan_hoa(phan))
             for phan in X.split(64)])

goc.fc = nn.Identity()  # bỏ lớp cuối
bat_dau = time.perf_counter()
D_hoc = lay_dac_trung(goc, X_hoc)
D_td = lay_dac_trung(goc, X_td)
giay_dt = time.perf_counter() - bat_dau
print("đặc trưng:", tuple(D_hoc.shape))

# %%
print(f"Lấy đặc trưng mất {giay_dt:.1f} giây trên máy này")

# %% [markdown]
# ## 4. Chỉ học lớp cuối

# %%
ham_loss = nn.CrossEntropyLoss()

def hoc_lop_cuoi(D, y, seed, so_epoch=60):
    torch.manual_seed(seed)
    lop_cuoi = nn.Linear(D.shape[1], 3)
    toi_uu = torch.optim.AdamW(
        lop_cuoi.parameters(), lr=0.001)
    for epoch in range(so_epoch):
        for i in torch.randperm(
                len(D)).split(32):
            loss = ham_loss(
                lop_cuoi(D[i]), y[i])
            toi_uu.zero_grad()
            loss.backward()
            toi_uu.step()
    return lop_cuoi

def do_dung(mang, D, y):
    mang.eval()
    with torch.no_grad():
        doan = mang(D).argmax(dim=1)
    return (doan == y).float().mean().item()

so = sum(p.numel() for p in
         nn.Linear(512, 3).parameters())
print("tham số phải học:", so)
kq = []
bat_dau = time.perf_counter()
for seed in (0, 1, 2):
    cuoi = hoc_lop_cuoi(D_hoc, y_hoc, seed)
    kq.append(do_dung(cuoi, D_td, y_td))
giay = time.perf_counter() - bat_dau
print("thẩm định:",
      [round(k, 3) for k in kq])

# %%
print(f"Ba lần học lớp cuối mất {giay:.1f} giây trên máy này")

# %% [markdown]
# Tập thẩm định chỉ có 133 ảnh, mỗi ảnh đáng 0,75 điểm phần trăm. Vì vậy hai seed lệch nhau vài phần trăm thật ra chỉ khác nhau vài ảnh.
#
# ## 5. Đổi mô hình gốc
#
# MobileNetV3 nhỏ chỉ có khoảng 0,9 triệu tham số trong phần lấy đặc trưng, so với 11 triệu của ResNet18.

# %%
bo = models.MobileNet_V3_Small_Weights
ts2 = bo.DEFAULT
nho = models.mobilenet_v3_small(
    weights=ts2, progress=False)
nho.classifier = nn.Identity()
# Hai bộ trọng số chuẩn hoá giống nhau?
print(ts2.transforms().mean == bien_doi.mean,
      ts2.transforms().std == bien_doi.std)

E_hoc = lay_dac_trung(nho, X_hoc)
E_td = lay_dac_trung(nho, X_td)
print("đặc trưng:", tuple(E_hoc.shape))
kq2 = [do_dung(hoc_lop_cuoi(E_hoc, y_hoc, s),
               E_td, y_td)
       for s in (0, 1, 2)]
print("thẩm định:",
      [round(k, 3) for k in kq2])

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
ghi_ket_qua("Lab 4.4.2: Đóng băng, chỉ học lớp cuối", [
    f"- NHANH: {NHANH}, 60 epoch cho lớp cuối, seed 0, 1, 2",
    "- Tập thẩm định 133 ảnh, chưa mở tập kiểm tra",
    "",
    "| mô hình gốc | thẩm định |",
    "|---|---|",
    f"| ResNet18 | {min(kq):.3f} tới {max(kq):.3f} |",
    f"| MobileNetV3 nhỏ | {min(kq2):.3f} tới {max(kq2):.3f} |",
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
# Trong `lay_dac_trung`, đổi `mang(chuan_hoa(phan))` thành `mang(phan)` rồi chạy lại từ ô đó. Quên chuẩn hoá có làm điểm tụt rõ không? Nếu không, bạn phát hiện lỗi này bằng cách nào?
