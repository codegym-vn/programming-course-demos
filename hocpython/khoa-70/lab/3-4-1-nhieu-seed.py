"""Lab 3.4.1: Quét tốc độ học, chạy nhiều seed, ghi sổ

Bản chạy trên máy riêng, cùng nội dung với notebook.
Cần Python 3.11 trở lên. Cài thư viện (một dòng):

pip install torch torchvision scikit-learn --index-url https://download.pytorch.org/whl/cpu --extra-index-url https://pypi.org/simple

Chạy: python 3-4-1-nhieu-seed.py
"""

# %% [markdown]
# # Quét tốc độ học, chạy nhiều seed, ghi sổ
#
# **Khoá Deep learning với PyTorch, bài 3.4.** Bốn tốc độ học, ba seed mỗi loại, một cuốn sổ. Cuối bài ta mở tập kiểm tra, đúng một lần.
#
# Cả notebook chạy khoảng mười lăm giây trên CPU của máy đời mới, máy chậm có thể lâu hơn vài lần.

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
kt = tu_ngay_den("2012-09-01", "2013-01-01")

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
print("Học, thẩm định, kiểm tra:", len(hoc), len(td), len(kt))

# %% [markdown]
# ## 2. Dừng sớm và giữ bản tốt nhất
#
# Giống lab trước.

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
# ## 3. Quét tốc độ học
#
# Chỉ đổi **một** thứ là `lr`. Mỗi lần chạy ghi một dòng vào `so`: cấu hình, seed, epoch tốt nhất, sai số thẩm định. Các mạng cũng được giữ lại để cuối bài dùng.

# %%
def chay(seed, lr):
    torch.manual_seed(seed)
    mang = nn.Sequential(
        nn.Linear(53, 64), nn.ReLU(),
        nn.Linear(64, 64), nn.ReLU(),
        nn.Linear(64, 1))
    toi_uu = torch.optim.AdamW(
        mang.parameters(), lr=lr)
    epoch = hoc_dung_som(mang, toi_uu)
    return mang, epoch, do_mang(mang, td)

CAC_LR = (0.0001, 0.001, 0.003, 0.01)
so, da_hoc = [], {}
for lr in CAC_LR:
    diem = []
    for seed in (0, 1, 2):
        mang, epoch, sai = chay(seed, lr)
        so.append((lr, seed, epoch, sai))
        da_hoc[lr, seed] = mang
        diem.append(sai)
    print(f"lr {lr}:",
          [round(d, 1) for d in diem])

# %% [markdown]
# Nhìn riêng từng seed, thứ hạng của ba tốc độ sau thay đổi. Ba khoảng chồng nhau, nên **chưa kết luận** được tốc độ nào hơn. Riêng 0,0001 kém hơn ở cả ba seed. Xem thêm cột epoch: nó còn đang khá lên khi hết 60 epoch, tức là học quá chậm.

# %%
print("| lr | seed | epoch tốt nhất | thẩm định |")
print("|---|---|---|---|")
for lr, seed, epoch, sai in so:
    print(f"| {lr} | {seed} | {epoch} | {sai:.1f} |")

# %% [markdown]
# ## 4. Mở tập kiểm tra, một lần
#
# Ba tốc độ chưa phân thắng bại thì giữ 0,001, giá trị đã dùng từ đầu. Đo **cả ba mạng** đã học với tốc độ đó, không chọn mạng tốt nhất. Kèm hai mốc: trung bình theo giờ, và **cây tăng cường**, một mô hình ghép nhiều cây quyết định, rất mạnh với dữ liệu bảng.

# %%
from sklearn.ensemble import (
    HistGradientBoostingRegressor,
)

diem_kt = [do_mang(da_hoc[0.001, seed], kt)
           for seed in (0, 1, 2)]

nhom = cot("workingday") * 24 + cot("hr")
tb_nhom = torch.tensor([
    y[hoc][nhom[hoc] == k].mean()
    for k in range(48)])
doan = tb_nhom[nhom[kt].long()]
moc = (doan - y[kt]).abs().mean().item()

cay = HistGradientBoostingRegressor(
    random_state=0)
cay.fit(X[hoc].numpy(), y[hoc].numpy())
doan = torch.tensor(
    cay.predict(X[kt].numpy()))
sai_cay = (doan - y[kt]).abs().mean().item()

print(f"Trung bình theo giờ: {moc:.1f}")
print(f"Cây tăng cường: {sai_cay:.1f}")
print("Mạng, ba seed:",
      [round(d, 1) for d in diem_kt])

# %% [markdown]
# Mạng hơn cả hai mốc ở cả ba seed. Sai số kiểm tra cao hơn thẩm định. Có thể vì bốn tháng cuối năm khác mùa hè, có thể vì ta đã dùng tập thẩm định để dừng và để chọn. Con số đem báo cáo là con số **kiểm tra**.
#
# Từ đây, nếu quay lại chỉnh mạng cho sai số kiểm tra thấp xuống thì tập kiểm tra đã thành tập thẩm định thứ hai.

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
ghi_ket_qua("Lab 3.4.1: Sổ thử nghiệm", [
    f"- Số epoch tối đa: {SO_EPOCH}, kiên nhẫn 8",
    "",
    "| lr | seed | epoch tốt nhất | thẩm định |",
    "|---|---|---|---|",
    *[f"| {lr} | {seed} | {epoch} | {sai:.1f} |"
      for lr, seed, epoch, sai in so],
    "",
    "Kiểm tra, mở một lần:",
    "",
    f"- Trung bình theo giờ: {moc:.1f}",
    f"- Cây tăng cường: {sai_cay:.1f}",
    f"- Mạng, lr 0.001: từ {min(diem_kt):.1f} tới {max(diem_kt):.1f} qua {len(diem_kt)} seed",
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
# Đổi `CAC_LR` thành `(0.001, 0.1)` rồi chạy lại ô đó. Với `lr` 0,1, ba seed cho ba con số rất khác nhau. Nếu chỉ chạy đúng một seed gặp may, bạn có nhận ra tốc độ này hỏng không?
