"""Lab 3.3.4: Dropout và weight decay: thử thật

Bản chạy trên máy riêng, cùng nội dung với notebook.
Cần Python 3.11 trở lên. Cài thư viện (một dòng):

pip install torch torchvision scikit-learn --index-url https://download.pytorch.org/whl/cpu --extra-index-url https://pypi.org/simple

Chạy: python 3-3-4-dropout.py
"""

# %% [markdown]
# # Dropout và weight decay: thử thật
#
# **Khoá Deep learning với PyTorch, bài 3.3.** Hai cách chống quá khớp hay được khuyên dùng. Ta thử cả hai trên cùng một mạng, cùng ba seed.
#
# Cả notebook chạy khoảng nửa phút trên CPU, máy chậm có thể lâu hơn vài lần.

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
SO_EPOCH = 10 if NHANH else 60
print("Học, thẩm định:", len(hoc), len(td))

# %% [markdown]
# ## 2. Dừng sớm và giữ bản tốt nhất
#
# Mọi trường hợp đều dừng sớm: 8 epoch liền không khá hơn thì dừng, rồi nạp lại bản có loss thẩm định thấp nhất. `deepcopy` là để chép hẳn ra một bản riêng.

# %%
import copy

ham_loss = nn.MSELoss()

def hoc_dung_som(mang, toi_uu, kien_nhan=8):
    thap, giu, cho = float("inf"), None, 0
    for epoch in range(1, SO_EPOCH + 1):
        mot_epoch(mang, toi_uu)
        loss = do_loss(mang, X_td, Y_td)
        if loss < thap:
            thap, cho, tot = loss, 0, epoch
            giu = copy.deepcopy(
                mang.state_dict())
        else:
            cho += 1
            if cho >= kien_nhan:
                break
    mang.load_state_dict(giu)
    return tot

# %%
def do_loss(mang, X, Y):
    mang.eval()
    with torch.no_grad():
        return ham_loss(mang(X), Y).item()


def do_mang(mang, tap):
    """Sai số tuyệt đối trung bình, đơn vị lượt thuê."""
    mang.eval()
    with torch.no_grad():
        doan = mang(X[tap]).squeeze(1) * lech_y + tb_y
    return (doan - y[tap]).abs().mean().item()


def mot_epoch(mang, toi_uu):
    mang.train()
    for lo in torch.randperm(len(X_hoc)).split(128):
        loss = ham_loss(mang(X_hoc[lo]), Y_hoc[lo])
        toi_uu.zero_grad()
        loss.backward()
        toi_uu.step()

# %% [markdown]
# ## 3. Thử năm trường hợp
#
# - **Dropout** bỏ ngẫu nhiên một phần số ở lớp giữa, lúc học.
# - **Weight decay** kéo mọi trọng số về gần 0 thêm một chút ở mỗi bước. `AdamW` có sẵn, mặc định là 0,01.
#
# **Đoán trước:** cách nào làm sai số thẩm định thấp nhất?

# %%
def chay(seed, bo=0.0, keo=0.01):
    torch.manual_seed(seed)
    mang = nn.Sequential(
        nn.Linear(53, 256), nn.ReLU(),
        nn.Dropout(bo),
        nn.Linear(256, 256), nn.ReLU(),
        nn.Dropout(bo),
        nn.Linear(256, 1))
    toi_uu = torch.optim.AdamW(
        mang.parameters(), lr=0.001,
        weight_decay=keo)
    hoc_dung_som(mang, toi_uu)
    return (do_mang(mang, hoc),
            do_mang(mang, td))

CA = {
    "gốc": {},
    "dropout 0.1": {"bo": 0.1},
    "dropout 0.3": {"bo": 0.3},
    "weight decay 0.1": {"keo": 0.1},
    "weight decay 1": {"keo": 1.0},
}
ket_qua = {}
for ten, doi in CA.items():
    kq = [chay(s, **doi) for s in (0, 1, 2)]
    a, b = zip(*kq)
    ket_qua[ten] = (a, b)
    print(ten)
    print(f"  học {min(a):.1f}"
          f" tới {max(a):.1f}")
    print(f"  thẩm định {min(b):.1f}"
          f" tới {max(b):.1f}")

# %% [markdown]
# Không cách nào hơn hẳn bản gốc. Có thể vì dừng sớm đã chặn bớt quá khớp rồi. Hai mức mạnh, dropout 0,3 và weight decay 1, còn kém hơn một chút, và sai số trên tập học cũng cao hơn: dấu hiệu mạng bị kìm quá tay.
#
# Điều này đúng với **bộ dữ liệu này**. Bài khác, mạng khác, dữ liệu ít hơn thì kết quả có thể ngược lại. Muốn biết thì phải thử.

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
ghi_ket_qua("Lab 3.3.4: Dropout và weight decay", [
    f"- Số epoch tối đa: {SO_EPOCH}, ba seed",
    "",
    "| trường hợp | sai số học | sai số thẩm định |",
    "|---|---|---|",
    *[f"| {ten} | {min(a):.1f} tới {max(a):.1f} | {min(b):.1f} tới {max(b):.1f} |"
      for ten, (a, b) in ket_qua.items()],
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
# Thêm vào `CA` dòng `"dropout 0.5": {"bo": 0.5},` rồi chạy lại ô đó. Sai số trên tập học và tập thẩm định cùng tăng hay ngược chiều nhau? Mạng đang quá khớp hay đang học chưa đủ?
