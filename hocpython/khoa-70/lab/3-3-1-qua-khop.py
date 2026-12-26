"""Lab 3.3.1: Khi mô hình học thuộc lòng

Bản chạy trên máy riêng, cùng nội dung với notebook.
Cần Python 3.11 trở lên. Cài thư viện (một dòng):

pip install torch torchvision scikit-learn --index-url https://download.pytorch.org/whl/cpu --extra-index-url https://pypi.org/simple

Chạy: python 3-3-1-qua-khop.py
"""

# %% [markdown]
# # Khi mô hình học thuộc lòng
#
# **Khoá Deep learning với PyTorch, bài 3.3.** Một mạng rộng học lâu hơn mức cần thiết. Ta theo dõi hai đường loss để tìm lúc nên dừng.
#
# Cả notebook chạy dưới một phút trên CPU.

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
# Vẫn bộ thuê xe đạp của bài 3.1: mỗi dòng là một giờ, cột cần đoán là `cnt`, tổng lượt thuê. Dữ liệu từ kho UCI, tác giả Hadi Fanaee-T, giấy phép CC BY 4.0.

# %%
import csv

from torch import nn

noi = tai("xe-dap/xe_dap.csv", "e03de4ee4ef4")
with open(noi, encoding="utf-8") as f:
    dong = list(csv.DictReader(f))


def cot(ten):
    """Một cột trong file, thành tensor số thực."""
    return torch.tensor([float(d[ten]) for d in dong])


def mot_nong(ten, so_loai, bat_dau=0):
    """Cột có N loại thành N cột 0 và 1."""
    loai = cot(ten).long() - bat_dau
    return nn.functional.one_hot(loai, so_loai).float()


def tao_bang(cac_cot):
    """Ghép giờ, thứ, thời tiết, tháng và các cột số."""
    phan = [mot_nong("hr", 24), mot_nong("weekday", 7),
            mot_nong("weathersit", 4, 1), mot_nong("mnth", 12, 1)]
    phan += [cot(ten).unsqueeze(1) for ten in cac_cot]
    return torch.cat(phan, dim=1)


COT_SO = ["workingday", "holiday", "yr",
          "temp", "hum", "windspeed"]

def tu_ngay_den(dau, cuoi):
    """Số thứ tự các dòng có dau <= ngày < cuoi."""
    return torch.tensor([i for i, d in enumerate(dong)
                         if dau <= d["dteday"] < cuoi])


hoc = tu_ngay_den("2011-01-01", "2012-06-01")
td = tu_ngay_den("2012-06-01", "2012-09-01")

X, y = tao_bang(COT_SO), cot("cnt")

# Chuẩn hoá bằng số của tập học, dùng cho cả ba tập.
tb, lech = X[hoc].mean(dim=0), X[hoc].std(dim=0) + 1e-6
tb_y, lech_y = y[hoc].mean(), y[hoc].std()
X = (X - tb) / lech
# unsqueeze để đích có hình (n, 1), khớp với mạng.
Y = ((y - tb_y) / lech_y).unsqueeze(1)
X_hoc, Y_hoc = X[hoc], Y[hoc]
X_td, Y_td = X[td], Y[td]
SO_EPOCH = 15 if NHANH else 60
print("Học, thẩm định:", len(hoc), len(td))

# %% [markdown]
# ## 2. Mạng rộng, học 60 epoch
#
# Mạng có hai lớp giữa, mỗi lớp 256 nút, gấp bốn lần bài trước. Sau mỗi epoch, ta đo loss trên **cả hai** tập bằng cùng một hàm, ở chế độ `eval()`.

# %%
ham_loss = nn.MSELoss()

def tao_mang(rong=256):
    return nn.Sequential(
        nn.Linear(53, rong), nn.ReLU(),
        nn.Linear(rong, rong), nn.ReLU(),
        nn.Linear(rong, 1))

def do_loss(mang, X, Y):
    mang.eval()
    with torch.no_grad():
        return ham_loss(mang(X), Y).item()

def mot_epoch(mang, toi_uu):
    mang.train()
    n = len(X_hoc)
    for lo in torch.randperm(n).split(128):
        doan = mang(X_hoc[lo])
        loss = ham_loss(doan, Y_hoc[lo])
        toi_uu.zero_grad()
        loss.backward()
        toi_uu.step()

# %% [markdown]
# **Đoán trước:** từ epoch nào loss thẩm định thôi giảm?

# %%
XEM = (1, 2, 5, 10, 20, 30, 40, 50, 60)

def chay(seed, in_ra=False):
    torch.manual_seed(seed)
    mang = tao_mang()
    toi_uu = torch.optim.AdamW(
        mang.parameters(), lr=0.001)
    loss_hoc, loss_td = [], []
    for epoch in range(1, SO_EPOCH + 1):
        mot_epoch(mang, toi_uu)
        a = do_loss(mang, X_hoc, Y_hoc)
        b = do_loss(mang, X_td, Y_td)
        loss_hoc.append(a)
        loss_td.append(b)
        if in_ra and epoch in XEM:
            print(f"epoch {epoch:2d}  "
                  f"học {a:.3f}  "
                  f"thẩm định {b:.3f}")
    return loss_hoc, loss_td

loss_hoc, loss_td = chay(0, in_ra=True)

# %% [markdown]
# Loss học giảm mãi. Loss thẩm định giảm nhanh lúc đầu, rồi lên xuống quanh một mức. Từ đó trở đi, mạng chỉ khớp thêm với những giờ đã xem.
#
# ## 3. Epoch nào tốt nhất?
#
# Chạy ba seed, tìm epoch có loss thẩm định thấp nhất.

# %%
bang = []
for seed in (0, 1, 2):
    loss_hoc, loss_td = chay(seed)
    thap = min(loss_td)
    epoch = loss_td.index(thap) + 1
    luc_do = loss_hoc[epoch - 1]
    bang.append((
        seed, epoch, thap, loss_td[-1],
        luc_do, loss_hoc[-1]))
    print(f"seed {seed}, epoch {epoch}")
    print(f"  thẩm định {thap:.3f}, "
          f"cuối {loss_td[-1]:.3f}")
    print(f"  học {luc_do:.3f}, "
          f"cuối {loss_hoc[-1]:.3f}")

# %% [markdown]
# Epoch tốt nhất mỗi seed một khác, nên không thể chép một con số cố định từ bài khác. Phải theo dõi loss thẩm định và dừng khi nó thôi giảm. Bài sau bạn tự viết phép **dừng sớm** đó.

# %% [markdown]
# ## 4. Ghi kết quả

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
ghi_ket_qua("Lab 3.3.1: Khi mô hình học thuộc lòng", [
    f"- Số epoch: {SO_EPOCH}",
    "",
    "| seed | epoch tốt nhất | thẩm định, tốt nhất | thẩm định, cuối | học, lúc tốt nhất | học, cuối |",
    "|---|---|---|---|---|---|",
    *[f"| {s} | {e} | {a:.3f} | {b:.3f} | {c:.3f} | {d:.3f} |"
      for s, e, a, b, c, d in bang],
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
# Đổi `rong=256` thành `rong=8` trong `tao_mang`, rồi chạy lại từ ô đó. Loss học ở epoch 60 còn thấp như trước không? Loss thẩm định có tốt hơn không? Mạng này quá khớp hay học chưa đủ?
