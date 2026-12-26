"""Lab 3.2.3: Hai kiểu rò rỉ làm kết quả đẹp giả

Bản chạy trên máy riêng, cùng nội dung với notebook.
Cần Python 3.11 trở lên. Cài thư viện (một dòng):

pip install torch torchvision scikit-learn --index-url https://download.pytorch.org/whl/cpu --extra-index-url https://pypi.org/simple

Chạy: python 3-2-3-ro-ri.py
"""

# %% [markdown]
# # Hai kiểu rò rỉ làm kết quả đẹp giả
#
# **Khoá Deep learning với PyTorch, bài 3.2.** Cùng một mạng, cùng dữ liệu. Ta cố ý làm sai hai kiểu, rồi xem con số đẹp lên bao nhiêu.
#
# Cả notebook chạy khoảng mười giây trên CPU của máy đời mới, máy chậm có thể lâu hơn vài lần.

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
y = cot("cnt")
SO_EPOCH = 5 if NHANH else 20
print("Học, thẩm định:", len(hoc), len(td))

# %% [markdown]
# Lab này không dùng tới tập kiểm tra.
#
# ## 2. Một hàm chạy cho mọi thí nghiệm
#
# `chay(X, hoc, cac_tap, seed)` cho mạng học trên các dòng `hoc`, rồi trả về sai số trên từng tập trong `cac_tap`, tính bằng lượt thuê. Trung bình và độ lệch chuẩn chỉ lấy từ `hoc`.

# %%
ham_loss = nn.MSELoss()


def chay(X, hoc, cac_tap, seed):
    tb, lech = X[hoc].mean(dim=0), X[hoc].std(dim=0) + 1e-6
    tb_y, lech_y = y[hoc].mean(), y[hoc].std()
    Z = (X - tb) / lech
    Y = ((y - tb_y) / lech_y).unsqueeze(1)

    torch.manual_seed(seed)
    mang = nn.Sequential(
        nn.Linear(X.shape[1], 64), nn.ReLU(),
        nn.Linear(64, 64), nn.ReLU(),
        nn.Linear(64, 1))
    toi_uu = torch.optim.AdamW(mang.parameters(), lr=0.001)
    for epoch in range(SO_EPOCH):
        mang.train()
        for lo in hoc[torch.randperm(len(hoc))].split(128):
            loss = ham_loss(mang(Z[lo]), Y[lo])
            toi_uu.zero_grad()
            loss.backward()
            toi_uu.step()

    mang.eval()
    ket_qua = []
    with torch.no_grad():
        for tap in cac_tap:
            doan = mang(Z[tap]).squeeze(1) * lech_y + tb_y
            ket_qua.append((doan - y[tap]).abs().mean().item())
    return ket_qua


def khoang(cac_so):
    return f"{min(cac_so):.1f} tới {max(cac_so):.1f}"

# %% [markdown]
# ## 3. Kiểu 1: cột chứa sẵn đáp án
#
# `cnt = casual + registered`. Đưa hai cột này vào bảng thì mạng chỉ cần cộng lại. **Đoán trước:** sai số còn bao nhiêu?

# %%
THEM = {
    "không rò rỉ": [],
    "có hai cột cấm":
        ["casual", "registered"],
}
cot_cam = {}
for ten, them in THEM.items():
    X = tao_bang(COT_SO + them)
    diem = [chay(X, hoc, [td], seed)[0]
            for seed in (0, 1, 2)]
    cot_cam[ten] = diem
    print(f"{ten}: {khoang(diem)}")

# %% [markdown]
# Sai số tụt xuống vài lượt. Nhưng lúc cần dự báo cho ngày mai thì chưa ai biết mai có bao nhiêu khách vãng lai và khách đăng ký. Mô hình này không dùng được.
#
# ## 4. Kiểu 2: chia ngẫu nhiên dữ liệu theo thời gian
#
# Giả sử hôm nay là 01/06/2012. Ta chỉ có dữ liệu quá khứ, và muốn biết mô hình sẽ sai bao nhiêu trong ba tháng tới. Ta giữ lại 20% quá khứ để tự chấm, theo hai cách:
#
# - bốc ngẫu nhiên 20% số giờ;
# - lấy 20% cuối cùng.
#
# Rồi so điểm tự chấm với điểm thật trong ba tháng hè.

# %%
X = tao_bang(COT_SO)
n = len(hoc)
dau = int(n * 0.8)  # 80% để học

ngau_nhien, theo_tg = [], []
for seed in (0, 1, 2):
    torch.manual_seed(seed)
    tron = hoc[torch.randperm(n)]
    ngau_nhien.append(chay(
        X, tron[:dau],
        [tron[dau:], td], seed))
    theo_tg.append(chay(
        X, hoc[:dau],
        [hoc[dau:], td], seed))

for ten, kq in (
        ("Chia ngẫu nhiên", ngau_nhien),
        ("Chia theo thời gian", theo_tg)):
    tu_cham, that = zip(*kq)
    print(ten)
    print("  tự chấm:", khoang(tu_cham))
    print("  ba tháng sau:", khoang(that))

# %% [markdown]
# Chia ngẫu nhiên thì điểm tự chấm rất đẹp, nhưng ba tháng sau sai hơn hẳn. Lí do: với mỗi giờ được giữ lại để chấm, mạng đã học các giờ sát bên, cùng ngày, cùng tháng. Khi dự báo thật, không có giờ nào của tháng tới để mà học.
#
# Chia theo thời gian cho con số xấu hơn nhưng gần sự thật hơn. Nó cũng chưa trúng: mùa hè đông khách hơn mùa xuân, nên sai số thật còn cao hơn nữa.
#
# Một chi tiết cần nói thẳng: mạng học theo cách ngẫu nhiên đoán ba tháng hè **không kém** cách kia, vì nó được học cả những tuần gần nhất. Cái sai của chia ngẫu nhiên nằm ở **điểm tự chấm**, không nằm ở mạng. Vì vậy, chọn xong mô hình thì người ta thường cho học lại trên toàn bộ dữ liệu đã có.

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
bang = ["| cách làm | tự chấm | ba tháng hè |", "|---|---|---|"]
for ten, kq in (("chia ngẫu nhiên", ngau_nhien),
                ("chia theo thời gian", theo_tg)):
    tu_cham, that = zip(*kq)
    bang.append(f"| {ten} | {khoang(tu_cham)} | {khoang(that)} |")

ghi_ket_qua("Lab 3.2.3: Hai kiểu rò rỉ", [
    f"- Số epoch: {SO_EPOCH}",
    *[f"- Thẩm định, {ten}: {khoang(d)}" for ten, d in cot_cam.items()],
    "",
    *bang,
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
# Thêm vào `THEM` dòng `"chỉ registered": ["registered"],` rồi chạy lại ô đó. Chỉ còn một cột cấm, sai số có trở lại mức không rò rỉ không?
