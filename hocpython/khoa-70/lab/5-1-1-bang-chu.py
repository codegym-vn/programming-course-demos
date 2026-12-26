"""Lab 5.1.1: Bảng chữ của Truyện Kiều và bảng tra embedding

Bản chạy trên máy riêng, cùng nội dung với notebook.
Cần Python 3.11 trở lên. Cài thư viện (một dòng):

pip install torch torchvision scikit-learn --index-url https://download.pytorch.org/whl/cpu --extra-index-url https://pypi.org/simple

Chạy: python 5-1-1-bang-chu.py
"""

# %% [markdown]
# # Bảng chữ của Truyện Kiều
#
# **Khoá Deep learning với PyTorch, bài 5.1.** Mạng chỉ nhận số. Ta đổi từng chữ thành số, rồi cho mỗi chữ một dãy số học được.
#
# Trong chương này, **chữ** là một kí tự: chữ cái, dấu câu, dấu cách, dấu xuống dòng. Một cụm như "trăm" gọi là một **tiếng**.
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
# ## 1. Từ chữ thành số
#
# Truyện Kiều là tác phẩm thuộc phạm vi công cộng, văn bản lấy từ Wikisource tiếng Việt.

# %%
noi = tai("truyen-kieu/truyen_kieu.txt",
          "75cceb4768cc")
van = noi.read_text(encoding="utf-8")
print(van[:120])

# %%
bo_chu = sorted(set(van))
V = len(bo_chu)
ma = {c: i for i, c in enumerate(bo_chu)}

def ma_hoa(s):
    return [ma[c] for c in s]

def giai_ma(cac_so):
    return "".join(bo_chu[i] for i in cac_so)

print("Số chữ trong truyện:", len(van))
print("Bộ chữ:", V)
so = ma_hoa("Trăm năm")
print(so)
print(giai_ma(so))
print(giai_ma(ma_hoa(van)) == van)

# %% [markdown]
# Dòng cuối là phép kiểm: mã hoá cả truyện rồi giải mã phải ra đúng truyện cũ.
#
# ## 2. Một bẫy với tiếng Việt
#
# Unicode có hai cách viết chữ có dấu: một kí tự liền (NFC), hoặc chữ gốc kèm các dấu rời (NFD). Nhìn trên màn hình thì giống nhau.

# %%
import unicodedata

lien = "Kiều"
roi = unicodedata.normalize("NFD", lien)
print(lien, len(lien), "|", roi, len(roi))
print("Bằng nhau:", lien == roi)
la = [c for c in roi if c not in ma]
print("Kí tự ngoài bộ chữ:", len(la))

# %% [markdown]
# File của khoá đã đưa hết về NFC. Dữ liệu của bạn thì phải tự kiểm.
#
# ## 3. Embedding là một bảng tra
#
# Bảng có 132 hàng, mỗi chữ một hàng. Đưa số 27 vào thì nhận về hàng 27, không có phép tính nào khác.

# %%
from torch import nn

torch.manual_seed(0)
bang = nn.Embedding(V, 4)
so = torch.tensor(ma_hoa("Trăm năm"))
vec = bang(so)
print("Vào:", tuple(so.shape))
print("Ra: ", tuple(vec.shape))
hang = bang.weight[so[0]]
print("Đúng là một hàng của bảng:",
      torch.equal(vec[0], hang))
print("Số tham số:", bang.weight.numel())

# %% [markdown]
# ## 4. Bảng này học được
#
# Dựng mạng nhỏ nhất: tra bảng, rồi một lớp tuyến tính cho ra 132 điểm thô. Nhiệm vụ: nhìn một chữ, đoán chữ kế tiếp. Vì vậy **đích là chính văn bản đó, lệch đi một chữ**.
#
# Loss lúc đầu phải gần ln(132) = 4,88. Đây là mốc đã học ở chương 2.

# %%
import math
from torch.nn import functional as F

so = torch.tensor(ma_hoa(van))
so_hoc, so_td = so[:90000], so[90000:]

def loss_cua(mang, chuoi):
    vao, dich = chuoi[:-1], chuoi[1:]
    return F.cross_entropy(mang(vao), dich)

def hoc(seed):
    torch.manual_seed(seed)
    mang = nn.Sequential(
        nn.Embedding(V, 16),
        nn.Linear(16, V))
    toi_uu = torch.optim.AdamW(
        mang.parameters(), lr=0.01)
    dau = loss_cua(mang, so_td).item()
    for buoc in range(1500):
        i = torch.randint(89999, (512,))
        loss = F.cross_entropy(
            mang(so_hoc[i]), so_hoc[i + 1])
        toi_uu.zero_grad()
        loss.backward()
        toi_uu.step()
    cuoi = loss_cua(mang, so_td).item()
    return mang, dau, cuoi

print(f"ln({V}) = {math.log(V):.2f}")
ket_qua = []
for seed in (0, 1, 2):
    mang, dau, cuoi = hoc(seed)
    ket_qua.append((mang, dau, cuoi))
    print(f"seed {seed}: lúc đầu {dau:.2f}, "
          f"sau khi học {cuoi:.2f}")

# %% [markdown]
# ## 5. Bảng đã học được gì?
#
# Với vài chữ, tìm ba chữ có dãy số **cùng hướng** nhất trong bảng. Chỉ xét chữ xuất hiện từ 100 lần trở lên, vì chữ hiếm gần như chưa được học.

# %%
so_lan = torch.bincount(so_hoc, minlength=V)

def gan_nhat(mang, chu, k=3):
    W = F.normalize(mang[0].weight, dim=1)
    giong = W @ W[ma[chu]]
    giong[so_lan < 100] = -1
    giong[ma[chu]] = -1
    tim = giong.topk(k).indices.tolist()
    return " ".join(bo_chu[i] for i in tim)

for chu in "atn":
    print(chu, "gần:", " | ".join(
        gan_nhat(kq[0], chu)
        for kq in ket_qua))

# %% [markdown]
# Không ai nói với mạng rằng `n` và `N`, hay `a` và `à`, có họ với nhau. Nó xếp chúng gần nhau vì sau chúng thường là những chữ giống nhau. Cũng có những cặp khó giải thích: đừng đọc quá nhiều ý nghĩa vào bảng này.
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
ghi_ket_qua("Lab 5.1.1: Bảng chữ của Truyện Kiều", [
    f"- Bộ chữ: {V}, mốc ln({V}) = {math.log(V):.2f}",
    *[f"- seed {i}: loss lúc đầu {kq[1]:.2f}, sau khi học {kq[2]:.2f}"
      for i, kq in enumerate(ket_qua)],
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
# Thêm một ô mới, gọi `ma_hoa("wifi")`. Python báo `KeyError` ở chữ nào, và vì sao? Còn `ma_hoa("Python")` có lỗi không?
