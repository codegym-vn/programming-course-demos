"""Lab 5.3.1: Ghép một khối GPT

Bản chạy trên máy riêng, cùng nội dung với notebook.
Cần Python 3.11 trở lên. Cài thư viện (một dòng):

pip install torch torchvision scikit-learn --index-url https://download.pytorch.org/whl/cpu --extra-index-url https://pypi.org/simple

Chạy: python 5-3-1-khoi-gpt.py
"""

# %% [markdown]
# # Ghép một khối GPT
#
# **Khoá Deep learning với PyTorch, bài 5.3.** Một khối gồm chú ý, mạng thường, nối tắt và chuẩn hoá. Ta ghép từng phần, kiểm từng phần, rồi bỏ bớt để xem phần nào thật sự cần.
#
# Trên máy soạn bài, cả notebook chạy khoảng nửa phút. Colab bản CPU cần khoảng 5 phút rưỡi.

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
# Vẫn Truyện Kiều, chia như bài trước. Bài này không dùng tập kiểm tra.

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
# ## 2. Chú ý nhiều đầu
#
# Một lần chú ý chỉ trộn theo một kiểu. Ta chia dãy số của mỗi chữ thành nhiều phần bằng nhau, mỗi phần là một **đầu** tự hỏi, tự tìm. Xong thì ghép lại.
#
# `F.scaled_dot_product_attention` của PyTorch làm đúng các bước bạn đã viết tay. `is_causal=True` là mặt nạ.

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

# %% [markdown]
# **Kiểm:** hàm có sẵn có ra đúng như công thức viết tay không?

# %%
torch.manual_seed(0)
hoi, khoa, gia_tri = [torch.randn(5, 8) for _ in range(3)]
diem = hoi @ khoa.T / 8 ** 0.5
diem[torch.ones(5, 5).triu(1) == 1] = -torch.inf
viet_tay = diem.softmax(dim=-1) @ gia_tri
co_san = F.scaled_dot_product_attention(
    hoi[None], khoa[None], gia_tri[None], is_causal=True)[0]
print("Khớp công thức viết tay:",
      torch.allclose(viet_tay, co_san, atol=1e-6))

# %% [markdown]
# ## 3. Khối
#
# Hai dòng `x = x + ...` là **nối tắt**: phần mới được cộng vào, phần cũ còn nguyên.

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
torch.manual_seed(0)
khoi = Khoi(d=96, so_dau=4).eval()
x = torch.randn(2, 10, 96)
print("Vào:", tuple(x.shape))
print("Ra: ", tuple(khoi(x).shape))

sua = x.clone()
sua[:, -1] += 1.0
lech = (khoi(x) - khoi(sua)).abs()
doi = lech.amax(dim=(0, 2)) > 1e-5
print("Chỗ bị đổi:", doi.int().tolist())

# %% [markdown]
# Hình vào bằng hình ra, nên xếp chồng bao nhiêu khối cũng được. Sửa chữ cuối thì chỉ chỗ cuối đổi: mặt nạ hoạt động.
#
# ## 4. Cả mô hình
#
# Chú ý chỉ cộng theo tỉ lệ, không biết chữ nào đứng trước. Vì vậy ngoài bảng `chu` còn có bảng `cho`: mỗi chỗ đứng một dãy số, cộng vào dãy số của chữ.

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

# %%
import math

torch.manual_seed(0)
mang = MiniGPT().eval()
so_ts = sum(p.numel()
            for p in mang.parameters())
print("Số tham số:", so_ts)

vao = td[:64][None]
dich = td[1:65]
with torch.no_grad():
    diem = mang(vao)
print("Điểm thô:", tuple(diem.shape))
loss = F.cross_entropy(diem[0], dich)
print(f"Loss lúc đầu {loss.item():.2f}, "
      f"ln({V}) = {math.log(V):.2f}")

# %% [markdown]
# ## 5. Bỏ bớt từng phần
#
# Cho ba bản học cùng số bước, mỗi bản ba seed: đủ phần, bỏ nối tắt, bỏ chuẩn hoá. Mạng ở đây nhỏ hơn (`d=64`) cho nhanh.
#
# Mốc để so: chỉ biết chữ nào hay gặp, không nhìn chữ nào phía trước.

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
class KhoiKhongTat(Khoi):
    def forward(self, x):
        a = self.bo(self.chu_y(self.chuan_1(x)))
        return self.bo(self.mang_thuong(self.chuan_2(a)))

def tao_ban(ban):
    mang = MiniGPT(d=64)
    if ban == "Bỏ nối tắt":
        mang.khoi = nn.Sequential(*[KhoiKhongTat(64, 4) for _ in range(3)])
    if ban == "Bỏ chuẩn hoá":
        for khoi in mang.khoi:
            khoi.chuan_1 = khoi.chuan_2 = nn.Identity()
        mang.chuan = nn.Identity()
    return mang

SO_BUOC = 100 if NHANH else 300

def hoc_ban(ban, seed):
    torch.manual_seed(seed)
    mang = tao_ban(ban)
    toi_uu = torch.optim.AdamW(mang.parameters(), lr=0.002)
    for buoc in range(SO_BUOC):
        mang.train()
        vao, dich = lay_lo(hoc, 32, mang.dai)
        loss = F.cross_entropy(mang(vao).flatten(0, 1), dich.flatten())
        toi_uu.zero_grad()
        loss.backward()
        toi_uu.step()
    return do_loss(mang, td)

so_lan = torch.bincount(hoc, minlength=V) + 1
tan_suat = so_lan / so_lan.sum()
moc = -tan_suat.log()[td].mean().item()
print(f"Mốc chỉ biết chữ hay gặp: {moc:.2f}")

bang = {}
for ban in ("Đủ phần", "Bỏ nối tắt", "Bỏ chuẩn hoá"):
    do = [hoc_ban(ban, seed) for seed in range(3)]
    bang[ban] = (min(do), max(do))
    print(f"{ban}: {min(do):.2f} tới {max(do):.2f}")

# %% [markdown]
# Bỏ nối tắt thì mạng chỉ học được chữ nào hay gặp. Còn chuẩn hoá thì chưa thấy có ích ở mạng ba khối này. Người ta giữ nó vì nó giúp các mạng sâu hơn học ổn định; lab này không kiểm được điều đó.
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
ghi_ket_qua("Lab 5.3.1: Ghép một khối GPT", [
    f"- NHANH: {NHANH}, số bước: {SO_BUOC}, 3 seed",
    f"- Số tham số bản đầy đủ (d=96): {so_ts}",
    f"- Mốc chỉ biết chữ hay gặp: {moc:.2f}",
    *[f"- {ban}: thẩm định {a:.2f} tới {b:.2f}" for ban, (a, b) in bang.items()],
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
# Ở mục 4, đổi `mang = MiniGPT()` thành `mang = MiniGPT(so_khoi=6)`. Số tham số có tăng đúng gấp đôi không? Vì sao?
