"""Lab 4.1.1: Ô lọc trượt trên ảnh tìm ra cạnh

Bản chạy trên máy riêng, cùng nội dung với notebook.
Cần Python 3.11 trở lên. Cài thư viện (một dòng):

pip install torch torchvision scikit-learn --index-url https://download.pytorch.org/whl/cpu --extra-index-url https://pypi.org/simple

Chạy: python 4-1-1-o-loc.py
"""

# %% [markdown]
# # Ô lọc trượt trên ảnh tìm ra cạnh
#
# **Khoá Deep learning với PyTorch, bài 4.1.** Bạn sẽ cho một ô 3 × 3 trượt trên ảnh rất nhỏ, tính tay một ô kết quả, rồi thử hai ô lọc trên ảnh quần áo thật.
#
# Cả notebook chạy xong trong vài giây, chưa kể lúc tải 8 MB dữ liệu.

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
# ## 1. Một ảnh nhỏ có một cạnh dọc
#
# Số 0 là điểm tối, số 9 là điểm sáng. Cạnh dọc nằm giữa cột 3 và cột 4.
#
# **Đoán trước:** ô lọc `doc` lấy cột phải trừ cột trái. Đặt nó ở vùng toàn số 0 thì ra bao nhiêu?

# %%
from torch.nn import functional as F

anh = torch.tensor([
    [0, 0, 0, 9, 9, 9],
    [0, 0, 0, 9, 9, 9],
    [0, 0, 0, 9, 9, 9],
    [0, 0, 0, 9, 9, 9]]).float()
doc = torch.tensor([
    [-1, 0, 1],
    [-1, 0, 1],
    [-1, 0, 1]]).float()

# conv2d cần 4 chiều: số ảnh, kênh, cao, rộng
ra = F.conv2d(anh.view(1, 1, 4, 6),
              doc.view(1, 1, 3, 3))
print("hình ra:", tuple(ra.shape))
for hang in ra[0, 0]:
    print(hang.int().tolist())

# %% [markdown]
# Vùng phẳng cho số 0, chỗ có cạnh cho 27. Kết quả nhỏ hơn ảnh vì ô 3 × 3 phải nằm trọn trong ảnh.
#
# ## 2. Tính tay một ô

# %%
# Hàng 0 tới 2, cột 1 tới 3 của ảnh
manh = anh[0:3, 1:4]
print(manh.int().tolist())
tich = manh * doc
print(tich.int().tolist())
print("tổng:", int(tich.sum()))

# %% [markdown]
# ## 3. Đệm thêm viền để giữ nguyên cỡ
#
# `padding=1` thêm một vòng số 0 quanh ảnh.

# %%
co_dem = F.conv2d(anh.view(1, 1, 4, 6),
                  doc.view(1, 1, 3, 3),
                  padding=1)
print("hình ra:", tuple(co_dem.shape))
print(co_dem[0, 0, 1].int().tolist())

# %% [markdown]
# Cột cuối ra -27: chỗ ảnh gặp viền đệm số 0 cũng bị coi là một cạnh, từ sáng sang tối. Đệm giữ được cỡ ảnh, đổi lại có thể tạo cạnh giả ở mép.
#
# ## 4. Hai ô lọc trên ảnh quần áo thật
#
# Ô lọc `ngang` là `doc` xoay lại: nó tìm cạnh nằm ngang. Lab đo độ mạnh trung bình của mỗi ô lọc trên mọi ảnh của ba loại đồ.
#
# **Đoán trước:** ống quần dài, thẳng đứng. Ô lọc nào phản ứng mạnh hơn với quần?

# %%
import numpy as np

noi = tai("quan-ao/quan_ao.npz", "d5e62f7835b7")
goi = np.load(noi)
X = torch.tensor(goi["X"][:12000]).float() / 255
y = torch.tensor(goi["y"][:12000]).long()
X = X.unsqueeze(1)
print("ảnh:", tuple(X.shape))

# %%
ngang = doc.T
o_loc = torch.stack([doc, ngang])
o_loc = o_loc.unsqueeze(1)
print("ô lọc:", tuple(o_loc.shape))

ket_qua = []
for ten, so in [("quần", 1), ("dép", 5),
                ("giày thể thao", 7)]:
    ra = F.conv2d(X[y == so], o_loc)
    do_manh = ra.abs().mean(dim=(0, 2, 3))
    d, n = do_manh.tolist()
    ket_qua.append((ten, d, n))
    print(f"{ten:14s} dọc {d:.2f}"
          f"  ngang {n:.2f}")

# %% [markdown]
# Hai ô lọc tạo ra hai **kênh**: mỗi kênh là một bản đồ cho biết nét đó nằm ở đâu. Xem thử bằng mắt:

# %%
from PIL import Image


def ghep_hang(cac_o, phong=5):
    """Ghép các bản đồ 28 × 28 thành một hàng, phóng to cho dễ nhìn."""
    hang = torch.cat([o / o.max() * 255 for o in cac_o], dim=1)
    hang = hang.repeat_interleave(phong, 0).repeat_interleave(phong, 1)
    return hang.byte()


cac_hang = []
for so in (1, 5, 7):  # quần, dép, giày thể thao
    mot = X[y == so][:1]
    ra = F.conv2d(mot, o_loc, padding=1)[0].abs()
    cac_hang.append(ghep_hang([mot[0, 0], ra[0], ra[1]]))
hinh = Image.fromarray(torch.cat(cac_hang).numpy())
hinh.save("o-loc.png")
print("Trái: ảnh gốc. Giữa: cạnh dọc. Phải: cạnh ngang. Đã lưu o-loc.png")
hinh

# %% [markdown]
# Ở đây ta tự đặt chín con số cho ô lọc. Trong mạng tích chập, chín con số đó là tham số: mạng tự học ra chúng.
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
ghi_ket_qua("Lab 4.1.1: Ô lọc trượt trên ảnh", [
    "| loại | cạnh dọc | cạnh ngang |",
    "|---|---|---|",
    *[f"| {t} | {d:.2f} | {n:.2f} |" for t, d, n in ket_qua],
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
# Ở mục 1, đổi số 9 trong ảnh thành số 0 và số 0 thành số 9, rồi chạy lại. Số 27 đổi thành gì? Dấu của kết quả cho biết điều gì về cạnh?
