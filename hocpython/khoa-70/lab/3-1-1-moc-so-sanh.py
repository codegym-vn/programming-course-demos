"""Lab 3.1.1: Đoán đơn giản trước, mạng sau

Bản chạy trên máy riêng, cùng nội dung với notebook.
Cần Python 3.11 trở lên. Cài thư viện (một dòng):

pip install torch torchvision scikit-learn --index-url https://download.pytorch.org/whl/cpu --extra-index-url https://pypi.org/simple

Chạy: python 3-1-1-moc-so-sanh.py
"""

# %% [markdown]
# # Đoán đơn giản trước, mạng sau
#
# **Khoá Deep learning với PyTorch, bài 3.1.** Bạn đoán số lượt thuê xe đạp của từng giờ. Trước khi dựng mạng, ta lập hai dự đoán rất đơn giản để có cái mà so.
#
# Câu hỏi của bài: **mạng sai khoảng 40 lượt mỗi giờ là tốt hay tệ?**
#
# Cả notebook chạy khoảng vài giây trên CPU.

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
# ## 1. Dữ liệu
#
# 17.379 dòng, mỗi dòng là một giờ trong hai năm 2011 và 2012, ở hệ thống xe đạp công cộng của Washington D.C. Dữ liệu từ kho UCI, tác giả Hadi Fanaee-T, giấy phép CC BY 4.0.

# %%
import csv

from torch import nn

noi = tai("xe-dap/xe_dap.csv", "e03de4ee4ef4")
with open(noi, encoding="utf-8") as f:
    dong = list(csv.DictReader(f))


def cot(ten):
    """Một cột trong file, thành tensor số thực."""
    return torch.tensor([float(d[ten]) for d in dong])


print("Số dòng:", len(dong))
for ten in ("dteday", "hr", "workingday", "weathersit",
            "temp", "casual", "registered", "cnt"):
    print(f"{ten:11s}", dong[0][ten], "|", dong[5000][ten])

# %% [markdown]
# `cnt` là số cần đoán: tổng lượt thuê trong giờ đó. `casual` là khách vãng lai, `registered` là khách đăng ký, `cnt` bằng tổng hai cột này.
#
# Ta chia theo thời gian: học tới hết tháng 5/2012, thẩm định là ba tháng hè, kiểm tra là bốn tháng cuối năm. Bài 3.2 giải thích vì sao. **Tập kiểm tra cất đi tới bài 3.4**, lab này không đụng tới.

# %%
def tu_ngay_den(dau, cuoi):
    """Số thứ tự các dòng có dau <= ngày < cuoi."""
    return torch.tensor([i for i, d in enumerate(dong)
                         if dau <= d["dteday"] < cuoi])


hoc = tu_ngay_den("2011-01-01", "2012-06-01")
td = tu_ngay_den("2012-06-01", "2012-09-01")
y = cot("cnt")
print("Học, thẩm định:", len(hoc), len(td))

# %% [markdown]
# ## 2. Nhìn dữ liệu trước
#
# Trung bình mỗi giờ trong tập học, tách ngày làm việc và ngày nghỉ. Mỗi dấu `#` là 20 lượt.

# %%
gio, lam_viec = cot("hr")[hoc], cot("workingday")[hoc]
for ten, loai in (("Ngày làm việc", 1), ("Ngày nghỉ", 0)):
    print(ten)
    for h in range(0, 24, 2):
        tb_gio = y[hoc][(gio == h) & (lam_viec == loai)].mean()
        print(f"{h:3d}h {tb_gio:4.0f} " + "#" * int(tb_gio / 20))

# %% [markdown]
# Ngày làm việc có hai đỉnh, lúc đi làm và lúc tan làm. Ngày nghỉ chỉ có một đỉnh, giữa trưa. Vậy một dự đoán đơn giản nên nhìn vào **giờ** và **ngày làm việc hay ngày nghỉ**.
#
# ## 3. Hai mốc so sánh
#
# - Mốc 1: luôn đoán một số, là trung bình của tập học.
# - Mốc 2: đoán trung bình của các giờ cùng nhóm. Có 48 nhóm: 24 giờ, mỗi giờ hai loại ngày.
#
# Hàm `sai_so` trả về **sai số tuyệt đối trung bình** (MAE): trung bình mỗi giờ đoán lệch bao nhiêu lượt.

# %%
def sai_so(doan, that):
    return (doan - that).abs().mean().item()

# Mốc 1: luôn đoán trung bình của tập học
moc_1 = sai_so(y[hoc].mean(), y[td])

# Mốc 2: trung bình theo giờ và loại ngày
nhom = cot("workingday") * 24 + cot("hr")
nhom = nhom.long()
tb_nhom = torch.zeros(48)
for k in range(48):
    cung = nhom[hoc] == k
    tb_nhom[k] = y[hoc][cung].mean()
moc_2 = sai_so(tb_nhom[nhom[td]], y[td])

print(f"Luôn đoán trung bình: {moc_1:.1f}")
print(f"Trung bình theo giờ: {moc_2:.1f}")

# %% [markdown]
# Mốc 2 chỉ là một bảng 48 số, không cần PyTorch. Mạng phải hơn nó mới đáng công.
#
# ## 4. Mạng nơ-ron
#
# Giờ, thứ, tháng và thời tiết là **loại**, không phải độ lớn: 23 giờ và 0 giờ thật ra sát nhau. Hàm `mot_nong` (one-hot) đổi mỗi loại thành một cột riêng, chỉ có 0 và 1. Cả bảng thành 53 cột.
#
# Mạng tính tốt hơn khi các số nhỏ và cùng cỡ, nên ta **chuẩn hoá**: trừ trung bình, chia độ lệch chuẩn. Bài 3.2 nói kĩ hơn.

# %%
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

X, y = tao_bang(COT_SO), cot("cnt")

# Chuẩn hoá bằng số của tập học, dùng cho cả ba tập.
tb, lech = X[hoc].mean(dim=0), X[hoc].std(dim=0) + 1e-6
tb_y, lech_y = y[hoc].mean(), y[hoc].std()
X = (X - tb) / lech
# unsqueeze để đích có hình (n, 1), khớp với mạng.
Y = ((y - tb_y) / lech_y).unsqueeze(1)
X_hoc, Y_hoc = X[hoc], Y[hoc]
X_td, Y_td = X[td], Y[td]
print("Hình của X_hoc:", tuple(X_hoc.shape))

# %% [markdown]
# Bài này đoán một **con số**, không đoán lớp, nên lớp cuối chỉ có một số ra và loss là `MSELoss`: trung bình của bình phương chỗ lệch. Đoán xong thì đổi về lượt thuê rồi mới đo.

# %%
def tao_mang():
    return nn.Sequential(
        nn.Linear(53, 64), nn.ReLU(),
        nn.Linear(64, 64), nn.ReLU(),
        nn.Linear(64, 1))

ham_loss = nn.MSELoss()

def mot_epoch(mang, toi_uu):
    mang.train()
    n = len(X_hoc)
    for lo in torch.randperm(n).split(128):
        doan = mang(X_hoc[lo])
        loss = ham_loss(doan, Y_hoc[lo])
        toi_uu.zero_grad()
        loss.backward()
        toi_uu.step()

def do_mang(mang, X, that):
    mang.eval()
    with torch.no_grad():
        doan = mang(X).squeeze(1)
    # đổi về đơn vị lượt thuê
    return sai_so(doan * lech_y + tb_y, that)

# %% [markdown]
# Chạy ba seed, mỗi lần 20 epoch. **Đoán trước:** mạng có hơn mốc theo giờ không, hơn nhiều hay ít?

# %%
def chay(seed, so_epoch=20):
    torch.manual_seed(seed)
    mang = tao_mang()
    toi_uu = torch.optim.AdamW(
        mang.parameters(), lr=0.001)
    for epoch in range(so_epoch):
        mot_epoch(mang, toi_uu)
    return do_mang(mang, X_td, y[td])

diem = [chay(seed) for seed in (0, 1, 2)]
print(f"Luôn đoán trung bình: {moc_1:.1f}")
print(f"Trung bình theo giờ: {moc_2:.1f}")
print("Mạng, ba seed:",
      [round(d, 1) for d in diem])
print("Lượt thuê trung bình:",
      round(y[td].mean().item(), 1))

# %% [markdown]
# Mạng sai ít hơn mốc theo giờ rất nhiều, ở cả ba seed. Nhờ có mốc, câu "sai khoảng 40 lượt" mới có nghĩa.
#
# Hai điều chưa biết: mô hình đơn giản khác, như cây quyết định, có làm được như mạng không; và mạng có giữ được mức này ở những tháng sau không. Bài 3.4 sẽ trả lời.

# %% [markdown]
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
ghi_ket_qua("Lab 3.1.1: Đoán đơn giản trước, mạng sau", [
    "Sai số tuyệt đối trung bình trên tập thẩm định, lượt mỗi giờ:",
    "",
    f"- Luôn đoán trung bình: {moc_1:.1f}",
    f"- Trung bình theo giờ và loại ngày: {moc_2:.1f}",
    f"- Mạng: từ {min(diem):.1f} tới {max(diem):.1f} qua {len(diem)} seed",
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
# Ở mốc 2, đổi `nhom = cot("workingday") * 24 + cot("hr")` thành `nhom = cot("hr")` rồi chạy lại ô đó. Mốc chỉ nhìn giờ, không biết ngày nghỉ. Sai số tăng thêm bao nhiêu?
