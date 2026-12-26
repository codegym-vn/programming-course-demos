"""Lab 5.2.3: Bỏ mặt nạ thì loss gần 0, mà mạng không viết được

Bản chạy trên máy riêng, cùng nội dung với notebook.
Cần Python 3.11 trở lên. Cài thư viện (một dòng):

pip install torch torchvision scikit-learn --index-url https://download.pytorch.org/whl/cpu --extra-index-url https://pypi.org/simple

Chạy: python 5-2-3-mat-na.py
"""

# %% [markdown]
# # Bỏ mặt nạ
#
# **Khoá Deep learning với PyTorch, bài 5.2.** Hai mạng giống hệt nhau, chỉ khác một dòng mặt nạ. Mạng nào loss thấp hơn? Mạng nào viết được?
#
# Trên máy soạn bài, cả notebook chạy khoảng 15 giây. Colab bản CPU cần khoảng 1 phút rưỡi.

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
# Học trên các dòng đầu. 400 dòng cuối để riêng: 200 dòng thẩm định, 200 dòng kiểm tra. Bài này chỉ dùng tập học và tập thẩm định.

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
# ## 2. Chú ý, viết bằng tay
#
# Đúng công thức ở bài trước: hỏi nhân khoá, chia căn, softmax, rồi trộn giá trị. Có mặt nạ thì điểm của các chữ đứng sau thành âm vô cùng.

# %%
import math
from torch import nn
from torch.nn import functional as F

class ChuY(nn.Module):
    def __init__(self, d, mat_na):
        super().__init__()
        self.mat_na = mat_na
        self.hoi = nn.Linear(d, d)
        self.khoa = nn.Linear(d, d)
        self.gia_tri = nn.Linear(d, d)

    def forward(self, x):
        n, d = x.shape[1], x.shape[2]
        h, k = self.hoi(x), self.khoa(x)
        diem = h @ k.transpose(1, 2)
        diem = diem / math.sqrt(d)
        if self.mat_na:
            sau = torch.ones(n, n).triu(1)
            diem = diem.masked_fill(
                sau == 1, -math.inf)
        ti_le = diem.softmax(dim=-1)
        return ti_le @ self.gia_tri(x)

# %% [markdown]
# `triu(1)` giữ phần phía trên đường chéo: hàng `i`, cột `j` với `j > i`. Đó là những chữ đứng sau.
#
# Mạng thử nghiệm có một lớp chú ý. Bảng `cho` cho mỗi **chỗ đứng** một dãy số, để mạng biết chữ nào trước, chữ nào sau. Bài 5.3 nói kĩ hơn.

# %%
class MangNho(nn.Module):
    def __init__(self, mat_na, d=64, dai=32):
        super().__init__()
        self.dai = dai
        self.chu = nn.Embedding(V, d)
        self.cho = nn.Embedding(dai, d)
        self.chu_y = ChuY(d, mat_na)
        self.ra = nn.Sequential(
            nn.LayerNorm(d),
            nn.Linear(d, 4 * d), nn.ReLU(),
            nn.Linear(4 * d, V))

    def forward(self, x):
        cho = torch.arange(x.shape[1])
        x = self.chu(x) + self.cho(cho)
        return self.ra(x + self.chu_y(x))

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

# %% [markdown]
# ## 3. Cho hai mạng học
#
# Mỗi mạng ba seed, cùng số bước, đo trên cùng tập thẩm định. **Đoán trước** mạng nào có loss thấp hơn.

# %%
SO_BUOC = 150 if NHANH else 600

def hoc_mang(mat_na, seed):
    torch.manual_seed(seed)
    mang = MangNho(mat_na)
    toi_uu = torch.optim.AdamW(
        mang.parameters(), lr=0.003)
    for buoc in range(SO_BUOC):
        vao, dich = lay_lo(hoc, 32, mang.dai)
        diem = mang(vao)
        loss = F.cross_entropy(
            diem.flatten(0, 1),
            dich.flatten())
        toi_uu.zero_grad()
        loss.backward()
        toi_uu.step()
    return mang

TEN = {True: "Có mặt nạ",
       False: "Bỏ mặt nạ"}
cac_mang = {}
for mat_na in (True, False):
    ds = [hoc_mang(mat_na, seed)
          for seed in range(3)]
    cac_mang[mat_na] = ds
    do = [do_loss(m, td) for m in ds]
    print(f"{TEN[mat_na]}: thẩm định "
          f"{min(do):.2f} tới {max(do):.2f}")

# %% [markdown]
# Loss gần 0 trên cả tập thẩm định. Dữ liệu chưa từng học mà đoán gần như chắc chắn: quá đẹp để tin.
#
# ## 4. Ba phép kiểm
#
# **Phép kiểm 1: cho viết.** Lúc viết, chữ kế tiếp chưa có, nên không còn gì để nhìn trộm.

# %%
def viet(mang, moi, so_chu):
    torch.manual_seed(1)
    mang.eval()
    x = ma_hoa(moi)[None]
    for _ in range(so_chu):
        with torch.no_grad():
            diem = mang(x[:, -mang.dai:])
        p = diem[:, -1].softmax(dim=-1)
        them = torch.multinomial(p, 1)
        x = torch.cat([x, them], dim=1)
    return giai_ma(x[0].tolist())

for mat_na in (True, False):
    print(TEN[mat_na].upper())
    print(viet(cac_mang[mat_na][0],
               "Trăm năm", 90))
    print()

# %% [markdown]
# Đếm cho khỏi cảm tính: bao nhiêu phần trăm số tiếng viết ra là tiếng có thật trong Truyện Kiều? Mỗi mạng viết 1.500 chữ.

# %%
def tach_tieng(s):
    for dau in ",.:;!?\"'()-–…“”‘’":
        s = s.replace(dau, " ")
    return s.lower().split()

tieng_that = set(tach_tieng(van))
ti_le_that = {}
for mat_na in (True, False):
    do = []
    for mang in cac_mang[mat_na]:
        # bỏ tiếng cuối vì có thể bị cắt giữa chừng
        ds = tach_tieng(viet(mang, "Trăm năm", 1500))[2:-1]
        do.append(sum(t in tieng_that for t in ds) / len(ds))
    ti_le_that[mat_na] = do
    print(f"{TEN[mat_na]}: tiếng có thật "
          f"{min(do):.2f} tới {max(do):.2f}")

# %% [markdown]
# **Phép kiểm 2: sửa chữ cuối.** Lấy một câu, đổi chữ cuối cùng. Điểm thô ở các chỗ đứng trước **không được** đổi. Đổi tức là chỗ đó có nhìn về phía sau.

# %%
goc = ma_hoa("Trăm năm trong cõi")[None]
sua = goc.clone()
sua[0, -1] = ma["g"]

for mat_na in (True, False):
    mang = cac_mang[mat_na][0].eval()
    with torch.no_grad():
        lech = (mang(goc) - mang(sua)).abs()
    doi = lech[0].amax(dim=1) > 1e-4
    print(f"{TEN[mat_na]}: đổi "
          f"{doi[:-1].sum()}/{len(doi) - 1} "
          f"chỗ đứng trước")

# %% [markdown]
# **Phép kiểm 3: loss theo chỗ đứng.** Chữ cuối đoạn không có gì phía sau để nhìn. Tách riêng loss của nó ra.

# %%
def loss_theo_cho(mang):
    n = (len(td) - 1) // mang.dai
    het = n * mang.dai
    vao = td[:het].view(n, -1)
    dich = td[1:het + 1].view(n, -1)
    with torch.no_grad():
        diem = mang(vao).transpose(1, 2)
    tung_cho = F.cross_entropy(
        diem, dich, reduction="none").mean(0)
    return (tung_cho[:-1].mean().item(),
            tung_cho[-1].item())

for mang in cac_mang[False]:
    truoc, cuoi = loss_theo_cho(mang)
    print(f"31 chỗ đầu {truoc:.3f}, "
          f"chỗ cuối {cuoi:.2f}")

# %% [markdown]
# Ở chỗ cuối, nơi duy nhất phải đoán thật, mạng bỏ mặt nạ đoán kém hẳn.
#
# ## 5. Ghi kết quả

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
khoang = lambda ds: f"{min(ds):.2f} tới {max(ds):.2f}"
ghi_ket_qua("Lab 5.2.3: Bỏ mặt nạ", [
    f"- NHANH: {NHANH}, số bước: {SO_BUOC}, 3 seed",
    "",
    "| Mạng | loss thẩm định | tiếng có thật |",
    "|---|---|---|",
    *[f"| {ten} | {khoang([do_loss(m, td) for m in cac_mang[mn]])} | {khoang(ti_le_that[mn])} |"
      for ten, mn in (("Có mặt nạ", True), ("Bỏ mặt nạ", False))],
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
# Trong `ChuY`, đổi `triu(1)` thành `triu(0)`. Mặt nạ lúc này che thêm cả chính chữ đang hỏi. Chạy lại ô đó, ô `MangNho` và ô huấn luyện. Loss thành gì? Gợi ý: chữ đầu tiên còn nhìn được ai?
