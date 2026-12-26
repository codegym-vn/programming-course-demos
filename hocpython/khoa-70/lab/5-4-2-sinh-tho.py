"""Lab 5.4.2: Cho mini GPT viết thơ và kiểm xem có chép nguyên văn không

Bản chạy trên máy riêng, cùng nội dung với notebook.
Cần Python 3.11 trở lên. Cài thư viện (một dòng):

pip install torch torchvision scikit-learn --index-url https://download.pytorch.org/whl/cpu --extra-index-url https://pypi.org/simple

Chạy: python 5-4-2-sinh-tho.py
"""

# %% [markdown]
# # Cho mini GPT viết thơ
#
# **Khoá Deep learning với PyTorch, bài 5.4.** Mô hình viết từng chữ. Sau đó ta đếm: bao nhiêu dòng đúng 6 hoặc 8 tiếng, bao nhiêu tiếng có thật, và máy có chép nguyên văn không.
#
# Trên máy soạn bài, cả notebook chạy khoảng một phút. Colab bản CPU cần khoảng 9 phút.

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
# ## 1. Dữ liệu và mô hình
#
# Phần này chép nguyên từ bài 5.3.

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
SEED = 0
SO_BUOC = 300 if NHANH else 1200

def huan_luyen(chuoi, so_buoc):
    torch.manual_seed(SEED)
    mang = MiniGPT()
    toi_uu = torch.optim.AdamW(mang.parameters(), lr=0.002)
    for buoc in range(so_buoc):
        mang.train()
        vao, dich = lay_lo(chuoi, 32, mang.dai)
        loss = F.cross_entropy(mang(vao).flatten(0, 1), dich.flatten())
        toi_uu.zero_grad()
        loss.backward()
        toi_uu.step()
    return mang

mang = huan_luyen(hoc, SO_BUOC)
print(f"Loss thẩm định: {do_loss(mang, td):.2f}")

# %% [markdown]
# ## 2. Viết từng chữ
#
# Mỗi vòng: đưa 64 chữ gần nhất vào, lấy điểm thô ở **chỗ cuối**, chia cho nhiệt độ, softmax, bốc một chữ, nối vào rồi lặp lại. Ta viết nhiều bài cùng lúc cho nhanh.

# %%
def viet(mang, moi, nhiet_do,
         so_chu=300, so_bai=10, seed=0):
    torch.manual_seed(seed)
    mang.eval()
    x = ma_hoa(moi).repeat(so_bai, 1)
    for _ in range(so_chu):
        with torch.no_grad():
            diem = mang(x[:, -mang.dai:])
        diem = diem[:, -1] / nhiet_do
        p = diem.softmax(dim=-1)
        them = torch.multinomial(p, 1)
        x = torch.cat([x, them], dim=1)
    return [giai_ma(b) for b in x.tolist()]

for nhiet_do in (0.2, 0.8, 1.5):
    bai = viet(mang, "Trăm năm", nhiet_do)[0]
    print(f"Nhiệt độ {nhiet_do}")
    print("\n".join(bai.split("\n")[:3]))
    print()

# %% [markdown]
# ## 3. Đếm thay vì cảm nhận
#
# - **6 hoặc 8 tiếng:** tỉ lệ dòng có đúng 6 hoặc 8 tiếng.
# - **Tiếng có thật:** tỉ lệ tiếng có mặt trong phần truyện đã học.
# - **Chép nguyên:** số dòng trùng hệt một dòng đã học.
# - **Chép dài nhất:** số tiếng liền nhau nhiều nhất trùng với một dòng đã học, bỏ qua dấu câu và hoa thường.
#
# Bỏ dòng đầu, vì có phần mồi, và dòng cuối, vì có thể bị cắt giữa chừng.

# %%
def tach_tieng(s):
    for dau in ",.:;!?\"'()-–…“”‘’":
        s = s.replace(dau, " ")
    return s.lower().split()

def cac_cum(tieng):
    n = len(tieng)
    return {tuple(tieng[i:j])
            for i in range(n)
            for j in range(i + 1, n + 1)}

def kiem_chep(cac_dong, nguon):
    dong_nguon = set(nguon)
    cum_nguon = set()
    for d in nguon:
        cum_nguon |= cac_cum(tach_tieng(d))
    nguyen = sum(d in dong_nguon
                 for d in cac_dong)
    dai = []
    for d in cac_dong:
        cum = cac_cum(tach_tieng(d))
        trung = [len(c)
                 for c in cum & cum_nguon]
        dai.append(max(trung, default=0))
    return nguyen, dai

# %% [markdown]
# **Kiểm cái kiểm trước.** Hàm đếm sai thì "không chép dòng nào" chẳng có nghĩa gì. Trộn ba dòng chép thật vào hai dòng bịa, hàm phải bắt được đúng ba.

# %%
nguon = dong[:-400]
mau_thu = nguon[:3] + [
    "Hôm nay trời nắng chang chang",
    "Trăm năm trong cõi mạng máy tính"]
nguyen, dai = kiem_chep(mau_thu, nguon)
print("Dòng chép nguyên:", nguyen)
print("Cụm trùng dài nhất:", dai)

# %% [markdown]
# Giờ đo bài máy viết. Đặt cạnh nó 200 dòng Kiều thật của tập thẩm định: thơ thật cũng có những cụm lặp lại, nên phải biết mức bình thường là bao nhiêu.

# %%
tieng_that = set(tach_tieng(ghep(nguon)))

def lay_dong(cac_bai):
    ra = []
    for b in cac_bai:
        ra += b.split("\n")[1:-1]
    return ra

def do_bai(ten, cac_dong, nguon=nguon):
    tieng = [tach_tieng(d) for d in cac_dong]
    dung = sum(len(t) in (6, 8) for t in tieng) / len(tieng)
    het = [t for d in tieng for t in d]
    that = sum(t in tieng_that for t in het) / len(het)
    nguyen, dai = kiem_chep(cac_dong, nguon)
    print(f"{ten}: {len(cac_dong)} dòng")
    print(f"  6 hoặc 8 tiếng {dung:.2f}, "
          f"tiếng có thật {that:.2f}")
    print(f"  chép nguyên {nguyen}, "
          f"chép dài nhất {max(dai)} tiếng")
    return ten, len(cac_dong), dung, that, nguyen, max(dai)

# %%
bang = [do_bai("Kiều thật", dong[-400:-200])]
for nhiet_do in (0.2, 0.8, 1.5):
    cac_bai = viet(mang, "\n", nhiet_do,
                   so_chu=600, so_bai=20)
    bang.append(do_bai(
        f"Nhiệt độ {nhiet_do}",
        lay_dong(cac_bai)))

# %% [markdown]
# ## 4. Khi nào thì máy chép?
#
# Cho một mạng mới học đi học lại đúng 100 dòng đầu. Đây là quá khớp ở mức nặng nhất. Phép kiểm có bắt được không?

# %%
it_dong = dong[:100]
hoc_it = ma_hoa(ghep(it_dong))
mang_thuoc = huan_luyen(hoc_it, SO_BUOC)
loss_hoc = do_loss(mang_thuoc, hoc_it)
loss_td = do_loss(mang_thuoc, td)
print(f"Loss trên 100 dòng: {loss_hoc:.2f}")
print(f"Loss thẩm định: {loss_td:.2f}")
cac_bai = viet(mang_thuoc, "\n", 0.8,
               so_chu=600, so_bai=20)
bang.append(do_bai(
    "Học 100 dòng",
    lay_dong(cac_bai), it_dong))

# %% [markdown]
# Cùng kiến trúc, cùng cách viết, nhưng mạng này chép. Vậy chép hay không là chuyện phải **đo**, không suy ra được từ tên mô hình.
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
ghi_ket_qua("Lab 5.4.2: Cho mini GPT viết thơ", [
    f"- NHANH: {NHANH}, seed: {SEED}, số bước: {SO_BUOC}",
    "",
    "| Bài | số dòng | 6 hoặc 8 tiếng | tiếng có thật | chép nguyên | chép dài nhất |",
    "|---|---|---|---|---|---|",
    *[f"| {t} | {n} | {a:.2f} | {b:.2f} | {c} | {d} |" for t, n, a, b, c, d in bang],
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
# Mồi bằng tên bạn hoặc một câu của bạn: `viet(mang, "Hôm nay", 0.8)[0]`. Nếu báo `KeyError` thì trong câu có chữ không nằm trong bộ chữ của Truyện Kiều.
