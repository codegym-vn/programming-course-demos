"""Lab 6.1.2: du_doan.py: dùng lại mô hình với đúng phép biến đổi

Bản chạy trên máy riêng, cùng nội dung với notebook.
Cần Python 3.11 trở lên. Cài thư viện (một dòng):

pip install torch torchvision scikit-learn --index-url https://download.pytorch.org/whl/cpu --extra-index-url https://pypi.org/simple

Chạy: python 6-1-2-du-doan.py
"""

# %% [markdown]
# # `du_doan.py`: dùng lại mô hình với đúng phép biến đổi
#
# **Khoá Deep learning với PyTorch, bài 6.1.** Bạn huấn luyện một CNN nhỏ trên ảnh quần áo, đóng gói nó cùng mọi thứ cần để dùng lại, rồi viết một chương trình riêng nhận file ảnh và trả lời. Cuối cùng, bạn thử làm sai phép biến đổi để xem điểm tụt bao nhiêu.
#
# Cả notebook mất khoảng nửa phút tới vài phút trên CPU, tuỳ máy.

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
# ## 1. Dữ liệu và mạng
#
# Giống chương 4: ảnh xám 28 × 28, mười loại. Trung bình và độ lệch chỉ tính từ tập học.

# %%
import numpy as np
from torch import nn

goi = np.load(tai("quan-ao/quan_ao.npz", "d5e62f7835b7"))
X_goc = torch.tensor(goi["X"])
y = torch.tensor(goi["y"]).long()
X_moi = torch.tensor(goi["X_kiem_tra"])      # ảnh "mới", số nguyên 0 tới 255
y_moi = torch.tensor(goi["y_kiem_tra"]).long()
LOP = ["áo phông", "quần dài", "áo len", "váy liền", "áo khoác",
       "dép", "áo sơ mi", "giày", "túi", "bốt"]

n = 2000 if NHANH else 12000
X_hoc = X_goc[:n].float().unsqueeze(1) / 255
y_hoc = y[:n]
trung_binh = X_hoc.mean().item()
do_lech = X_hoc.std().item()
print(f"trung bình {trung_binh:.4f}, độ lệch {do_lech:.4f}")


def tao_mang():
    return nn.Sequential(
        nn.Conv2d(1, 16, 3, padding=1),
        nn.ReLU(), nn.MaxPool2d(2),
        nn.Conv2d(16, 32, 3, padding=1),
        nn.ReLU(), nn.MaxPool2d(2),
        nn.Flatten(), nn.Linear(1568, 10))


def hoc(seed, so_epoch=4):
    torch.manual_seed(seed)
    mang = tao_mang()
    ham_loss = nn.CrossEntropyLoss()
    toi_uu = torch.optim.AdamW(mang.parameters(), lr=0.001)
    X = (X_hoc - trung_binh) / do_lech
    mang.train()
    for epoch in range(so_epoch):
        for lo in torch.randperm(n).split(64):
            loss = ham_loss(mang(X[lo]), y_hoc[lo])
            toi_uu.zero_grad()
            loss.backward()
            toi_uu.step()
    return mang.eval()


cac_mang = [hoc(seed) for seed in (0, 1, 2)]
mang = cac_mang[0]

# %% [markdown]
# ## 2. Đóng gói đủ thứ để dùng lại
#
# Chỉ có `state_dict` thì chưa đủ. Người dùng lại còn phải biết trừ số nào, chia số nào, và lớp số 3 tên là gì.

# %%
torch.save({
    "trong_so": mang.state_dict(),
    "trung_binh": trung_binh,
    "do_lech": do_lech,
    "lop": LOP,
}, "quan_ao.pt")

# %% [markdown]
# ## 3. Viết `du_doan.py`
#
# Ô dưới đây ghi một file chương trình ra đĩa. File này không biết gì về notebook của bạn: nó chỉ có mã của chính nó và `quan_ao.pt`.

# %%
MA = '''
import sys
import numpy as np
import torch
from PIL import Image
from torch import nn

goi = torch.load("quan_ao.pt",
                 map_location="cpu")
mang = nn.Sequential(
    nn.Conv2d(1, 16, 3, padding=1),
    nn.ReLU(), nn.MaxPool2d(2),
    nn.Conv2d(16, 32, 3, padding=1),
    nn.ReLU(), nn.MaxPool2d(2),
    nn.Flatten(), nn.Linear(1568, 10))
mang.load_state_dict(goi["trong_so"])
mang.eval()

def bien_doi(duong_dan):
    anh = Image.open(duong_dan)
    anh = anh.convert("L").resize((28, 28))
    x = torch.tensor(np.array(anh)).float()
    x = x / 255
    x = x - goi["trung_binh"]
    x = x / goi["do_lech"]
    return x.reshape(1, 1, 28, 28)

for duong_dan in sys.argv[1:]:
    with torch.no_grad():
        diem = mang(bien_doi(duong_dan))
    p, lop = diem.softmax(dim=1).max(dim=1)
    print(duong_dan, goi["lop"][lop.item()],
          f"{p.item():.2f}")
'''
with open("du_doan.py", "w",
          encoding="utf-8") as f:
    f.write(MA.strip() + "\n")

# %% [markdown]
# ## 4. Chạy nó như một người lạ
#
# Ta lưu ba ảnh mạng chưa học thành file PNG, rồi gọi `du_doan.py` trong một tiến trình Python **mới**. Tiến trình mới không thấy biến nào của notebook, nên thiếu gì sẽ lộ ra ngay.

# %%
import subprocess
import sys
from PIL import Image

ten = []
for i in range(3):
    Image.fromarray(
        X_moi[i].numpy()).save(f"anh{i}.png")
    ten.append(f"anh{i}.png")

ra = subprocess.run(
    [sys.executable, "du_doan.py", *ten],
    capture_output=True, text=True,
    encoding="utf-8")
print(ra.stdout.strip() or ra.stderr)
print("Nhãn thật:",
      [LOP[k] for k in y_moi[:3].tolist()])

# %% [markdown]
# So thêm một bước: xác suất do `du_doan.py` in ra có trùng với xác suất tính ngay trong notebook không?

# %%
with torch.no_grad():
    x = (X_moi[:3].float().unsqueeze(1) / 255 - trung_binh) / do_lech
    p = mang(x).softmax(dim=1).max(dim=1).values
trong_file = [dong.split()[-1] for dong in ra.stdout.splitlines()]
khop = trong_file == [f"{v:.2f}" for v in p.tolist()]
print("Xác suất trong notebook:", [f"{v:.2f}" for v in p.tolist()])
print("Khớp:", khop)

# %% [markdown]
# ## 5. Làm sai phép biến đổi thì sao
#
# Cùng một mạng, cùng 4.000 ảnh mới. Chỉ khác cách biến đổi trước khi đưa vào mạng. **Đoán trước:** cách sai nào hại nhất? Có cách nào báo lỗi không?

# %%
def do(mang, x):
    with torch.no_grad():
        doan = mang(x).argmax(dim=1)
    dung = (doan == y_moi).float()
    return dung.mean().item()

anh = X_moi.float().unsqueeze(1)
tb, dl = trung_binh, do_lech
cach = {
    "đúng như lúc học": (anh/255 - tb) / dl,
    "quên trừ và chia": anh / 255,
    "quên chia 255": (anh - tb) / dl,
    "ảnh nền trắng":
        ((255 - anh)/255 - tb) / dl,
}
bang = {}
for ten_cach, x in cach.items():
    d = [do(m, x) for m in cac_mang]
    bang[ten_cach] = (min(d), max(d))
    print(f"{ten_cach:17}",
          f"{min(d):.3f} tới {max(d):.3f}")

# %% [markdown]
# Không cách nào báo lỗi. Ảnh trong bộ này là đồ vật sáng trên nền đen. Ảnh bạn chụp thường ngược lại, nên muốn dùng mô hình này phải đảo màu trước.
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
ghi_ket_qua("Lab 6.1.2: Dùng lại mô hình", [
    f"- NHANH: {NHANH}",
    f"- `du_doan.py` khớp với notebook: {'có' if khop else 'không'}",
    "",
    "| phép biến đổi | tỉ lệ đúng trên ảnh mới, 3 seed |",
    "|---|---|",
    *[f"| {k} | {a:.3f} tới {b:.3f} |" for k, (a, b) in bang.items()],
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
# Trong `MA`, xoá hai dòng trừ trung bình và chia độ lệch, rồi chạy lại từ ô đó tới ô so xác suất. Ba câu trả lời còn đúng không? Có thông báo lỗi nào không?
