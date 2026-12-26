"""Lab 5.3.3: Huấn luyện mini GPT, so với mốc đếm chữ

Bản chạy trên máy riêng, cùng nội dung với notebook.
Cần Python 3.11 trở lên. Cài thư viện (một dòng):

pip install torch torchvision scikit-learn --index-url https://download.pytorch.org/whl/cpu --extra-index-url https://pypi.org/simple

Chạy: python 5-3-3-huan-luyen.py
"""

# %% [markdown]
# # Huấn luyện mini GPT trên Truyện Kiều
#
# **Khoá Deep learning với PyTorch, bài 5.3.** Mô hình 367.332 tham số học trong 1.200 bước, ba seed. Câu hỏi của bài: **nó hơn việc đếm chữ bao nhiêu?**
#
# Trên máy soạn bài, cả notebook chạy hơn một phút. Colab bản CPU cần khoảng 10 phút. Muốn xem nhanh thì đặt `NHANH = True`.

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
# Học trên các dòng đầu, 200 dòng để thẩm định. 200 dòng cuối là tập kiểm tra, chỉ mở một lần ở cuối bài.

# %%
noi = tai("truyen-kieu/truyen_kieu.txt",
          "75cceb4768cc")
dong = noi.read_text(encoding="utf-8").splitlines()

def ghep(cac_dong):
    return "\n".join(cac_dong) + "\n"

van = ghep(dong)
bo_chu = sorted(set(van))
V = len(bo_chu)
ma = {c: i for i, c in enumerate(bo_chu)}

def ma_hoa(s):
    return torch.tensor([ma[c] for c in s])

def giai_ma(cac_so):
    return "".join(bo_chu[i] for i in cac_so)

hoc = ma_hoa(ghep(dong[:-400]))
td = ma_hoa(ghep(dong[-400:-200]))
kt = ma_hoa(ghep(dong[-200:]))
print("Bộ chữ:", V)
print("Số chữ học, thẩm định, kiểm tra:",
      len(hoc), len(td), len(kt))

# %% [markdown]
# ## 2. Hai mốc không cần mạng
#
# **Mốc cặp chữ:** đếm xem sau mỗi chữ thường là chữ gì.

# %%
def moc_cap_chu(chuoi):
    dem = torch.ones(V, V)
    for a, b in zip(hoc[:-1], hoc[1:]):
        dem[a, b] += 1
    p = dem / dem.sum(dim=1, keepdim=True)
    dung = p[chuoi[:-1], chuoi[1:]]
    return -dung.log().mean().item()

moc_2 = moc_cap_chu(td)
print(f"Mốc cặp chữ: {moc_2:.2f}")

# %% [markdown]
# **Mốc bốn chữ:** nhìn ba chữ liền trước rồi đếm. Gặp cụm lạ thì lùi về hai chữ, một chữ. Đây là cách làm có từ trước mạng nơ-ron, và là đối thủ đáng gờm hơn nhiều.

# %%
import math
from collections import Counter, defaultdict

dem_sau = defaultdict(Counter)
chuoi_hoc = hoc.tolist()
for i, chu in enumerate(chuoi_hoc):
    for k in range(4):
        if i >= k:
            dem_sau[tuple(chuoi_hoc[i - k:i])][chu] += 1

def moc_bon_chu(chuoi):
    chuoi = chuoi.tolist()
    tong = 0.0
    for i in range(1, len(chuoi)):
        p = 1 / V
        for k in range(min(i, 3) + 1):
            dem = dem_sau.get(tuple(chuoi[i - k:i]))
            if dem:
                # cụm càng quen thì càng tin số đếm của nó
                n, loai = dem.total(), len(dem)
                p = (dem[chuoi[i]] + loai * p) / (n + loai)
        tong -= math.log(p)
    return tong / (len(chuoi) - 1)

moc_4 = moc_bon_chu(td)
print(f"Mốc bốn chữ: {moc_4:.2f}")

# %% [markdown]
# ## 3. Mô hình
#
# Chép nguyên từ bài trước.

# %%
from torch import nn
from torch.nn import functional as F

# %%
class ChuY(nn.Module):
    def __init__(self, d, so_dau):
        super().__init__()
        self.so_dau = so_dau
        self.hkg = nn.Linear(d, 3 * d)
        self.gop = nn.Linear(d, d)

    def forward(self, x):
        b, n, d = x.shape
        co = (b, n, self.so_dau, -1)
        ba = self.hkg(x).chunk(3, dim=-1)
        hoi, khoa, gia_tri = [
            z.view(co).transpose(1, 2)
            for z in ba]
        ra = F.scaled_dot_product_attention(
            hoi, khoa, gia_tri,
            is_causal=True)
        ra = ra.transpose(1, 2)
        return self.gop(ra.reshape(b, n, d))

# %%
class Khoi(nn.Module):
    def __init__(self, d, so_dau):
        super().__init__()
        self.chuan_1 = nn.LayerNorm(d)
        self.chu_y = ChuY(d, so_dau)
        self.chuan_2 = nn.LayerNorm(d)
        self.mang_thuong = nn.Sequential(
            nn.Linear(d, 4 * d), nn.ReLU(),
            nn.Linear(4 * d, d))
        self.bo = nn.Dropout(0.1)

    def forward(self, x):
        a = self.chu_y(self.chuan_1(x))
        x = x + self.bo(a)
        m = self.mang_thuong(self.chuan_2(x))
        return x + self.bo(m)

# %%
class MiniGPT(nn.Module):
    def __init__(self, d=96, so_dau=4,
                 so_khoi=3, dai=64):
        super().__init__()
        self.dai = dai
        self.chu = nn.Embedding(V, d)
        self.cho = nn.Embedding(dai, d)
        self.khoi = nn.Sequential(*[
            Khoi(d, so_dau)
            for _ in range(so_khoi)])
        self.chuan = nn.LayerNorm(d)
        self.ra = nn.Linear(d, V)

    def forward(self, x):
        cho = torch.arange(x.shape[1])
        x = self.chu(x) + self.cho(cho)
        x = self.khoi(x)
        return self.ra(self.chuan(x))

# %% [markdown]
# ## 4. Huấn luyện
#
# Vẫn năm bước quen thuộc. Khác ở chỗ không đi theo epoch: mỗi bước lấy ngẫu nhiên 32 đoạn, mỗi đoạn 64 chữ, nên ta đếm bằng **bước**.

# %%
def lay_lo(chuoi, so_doan, dai):
    """Lấy ngẫu nhiên các đoạn, đích lệch một chữ."""
    dau = torch.randint(len(chuoi) - dai, (so_doan, 1))
    doan = chuoi[dau + torch.arange(dai + 1)]
    return doan[:, :-1], doan[:, 1:]

def do_loss(mang, chuoi):
    """Loss trên mọi đoạn liền nhau, không lấy ngẫu nhiên."""
    mang.eval()
    dai = mang.dai
    n = (len(chuoi) - 1) // dai
    vao = chuoi[:n * dai].view(n, dai)
    dich = chuoi[1:n * dai + 1].view(n, dai)
    with torch.no_grad():
        diem = mang(vao)
    return F.cross_entropy(
        diem.flatten(0, 1), dich.flatten()).item()

# %%
SO_BUOC = 300 if NHANH else 1200

def huan_luyen(seed):
    torch.manual_seed(seed)
    mang = MiniGPT()
    toi_uu = torch.optim.AdamW(
        mang.parameters(), lr=0.002)
    lich = [(0, do_loss(mang, hoc_do),
             do_loss(mang, td))]
    for buoc in range(1, SO_BUOC + 1):
        mang.train()
        vao, dich = lay_lo(hoc, 32, mang.dai)
        diem = mang(vao)
        loss = F.cross_entropy(
            diem.flatten(0, 1),
            dich.flatten())
        toi_uu.zero_grad()
        loss.backward()
        toi_uu.step()
        if buoc % (SO_BUOC // 6) == 0:
            lich.append((
                buoc, do_loss(mang, hoc_do),
                do_loss(mang, td)))
    return mang, lich

# %% [markdown]
# `hoc_do` là một phần của tập học, để đo loss tập học cùng cách với tập thẩm định.

# %%
import time

hoc_do = hoc[:20000]
ket_qua = []
for seed in (0, 1, 2):
    dau = time.time()
    mang, lich = huan_luyen(seed)
    ket_qua.append((mang, lich))
    print(f"seed {seed}: thẩm định "
          f"{lich[-1][2]:.2f}")
giay = time.time() - dau
print(f"Seed cuối mất {giay:.0f} giây")

# %%
print("bước   học    thẩm định")
for buoc, a, b in ket_qua[0][1]:
    print(f"{buoc:4d}   {a:.2f}   {b:.2f}")

# %% [markdown]
# ## 5. Mở tập kiểm tra, một lần
#
# Số bước và các mốc đã chốt trên tập thẩm định. Giờ đo cả ba mạng và hai mốc trên 200 dòng cuối.

# %%
diem_kt = [do_loss(mang, kt)
           for mang, _ in ket_qua]
print(f"Đoán mò:     {math.log(V):.2f}")
print(f"Mốc cặp chữ: {moc_cap_chu(kt):.2f}")
print(f"Mốc bốn chữ: {moc_bon_chu(kt):.2f}")
print(f"Mini GPT:    {min(diem_kt):.2f}"
      f" tới {max(diem_kt):.2f}")

# %% [markdown]
# Mini GPT bỏ xa mốc cặp chữ, nhưng chỉ nhỉnh hơn mốc bốn chữ. Nói thật cả hai điều.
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
ghi_ket_qua("Lab 5.3.3: Huấn luyện mini GPT", [
    f"- NHANH: {NHANH}, số bước: {SO_BUOC}, số seed: {len(ket_qua)}",
    "",
    "| Cách đoán | thẩm định | kiểm tra |",
    "|---|---|---|",
    f"| Đoán mò | {math.log(V):.2f} | {math.log(V):.2f} |",
    f"| Mốc cặp chữ | {moc_2:.2f} | {moc_cap_chu(kt):.2f} |",
    f"| Mốc bốn chữ | {moc_4:.2f} | {moc_bon_chu(kt):.2f} |",
    f"| Mini GPT | {min(l[-1][2] for _, l in ket_qua):.2f} tới {max(l[-1][2] for _, l in ket_qua):.2f} "
    f"| {min(diem_kt):.2f} tới {max(diem_kt):.2f} |",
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
# Đổi `seed in (0, 1, 2)` thành `seed in (0,)` cho nhanh, và `lr=0.002` thành `lr=0.0002`. Sau 1.200 bước, mini GPT còn hơn mốc bốn chữ không?
