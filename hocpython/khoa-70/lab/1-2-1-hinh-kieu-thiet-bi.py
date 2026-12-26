"""Lab 1.2.1: Tensor: hình, kiểu, thiết bị

Bản chạy trên máy riêng, cùng nội dung với notebook.
Cần Python 3.11 trở lên. Cài thư viện (một dòng):

pip install torch torchvision scikit-learn --index-url https://download.pytorch.org/whl/cpu --extra-index-url https://pypi.org/simple

Chạy: python 1-2-1-hinh-kieu-thiet-bi.py
"""

# %% [markdown]
# # Tensor: hình, kiểu, thiết bị
#
# **Khoá Deep learning với PyTorch, bài 1.2.** Gặp tensor nào, bạn cũng hỏi ba câu: hình gì, kiểu gì, nằm ở đâu. Cả notebook chạy xong trong vài giây.

# %%
import platform

import torch

# Khoá này thiết kế cho CPU, không cần GPU.
thiet_bi = "cpu"

print("Python  ", platform.python_version())
print("PyTorch ", torch.__version__)
print("Thiết bị", thiet_bi)

# %% [markdown]
# ## 1. Bốn đơn hàng trong một tensor
#
# Mỗi hàng là một đơn, có hai số: quãng đường (km) và khối lượng (kg).
#
# **Đoán trước:** hình của `don` là (4, 2) hay (2, 4)?

# %%
don = torch.tensor([[2.0, 1.0],
                    [5.0, 3.0],
                    [1.0, 2.0],
                    [7.0, 1.0]])
print("Hình    ", tuple(don.shape))
print("Kiểu    ", don.dtype)
print("Thiết bị", don.device)

print("Đơn đầu ", don[0].tolist())
print("Cột km  ", don[:, 0].tolist())

so_mon = torch.tensor([1, 3, 2, 1])
print("Hình    ", tuple(so_mon.shape))
print("Kiểu    ", so_mon.dtype)

# %% [markdown]
# Hình (4, 2): 4 đơn, mỗi đơn 2 số. Hình (4,) có một số duy nhất: một dãy 4 số, không phải bảng.
#
# Viết `2.0` thì PyTorch chọn kiểu số thực `float32`. Viết `1` thì nó chọn kiểu số nguyên `int64`.

# %% [markdown]
# ## 2. Sai kiểu thì báo lỗi gì?
#
# Phí mỗi đơn = 3 nghìn mỗi km + 5 nghìn mỗi kg. Ta cố tình đổi `don` sang số nguyên rồi nhân.

# %%
gia = torch.tensor([[3.0], [5.0]])

try:
    print(don.long() @ gia)
except RuntimeError as loi:
    print("Báo lỗi vì lệch kiểu")
    thong_bao = str(loi)

phi = don @ gia
print("Hình phí:", tuple(phi.shape))
print("Đơn đầu:", phi[0].item(), "nghìn")

# %%
print(thong_bao)

# %% [markdown]
# `long` là tên khác của `int64`, `float` là tên khác của `float32`. Đổi kiểu bằng `.float()` hoặc `.long()`.
#
# `.item()` lấy con số ra khỏi tensor một phần tử, để dùng như số Python bình thường.

# %% [markdown]
# ## 3. Đổi hình
#
# Ba phép này giữ nguyên các con số, chỉ xếp lại chỗ ngồi. **Đoán trước** từng hình.

# %%
print(tuple(don.reshape(8).shape))
print(tuple(don.reshape(2, -1).shape))

km = don[:, 0]
print(tuple(km.shape))
print(tuple(km.unsqueeze(1).shape))

xoay = don.permute(1, 0)
xep_lai = don.reshape(2, 4)
print(tuple(xoay.shape))
print(tuple(xep_lai.shape))
print("permute:", xoay[0].tolist())
print("reshape:", xep_lai[0].tolist())

# %% [markdown]
# `permute(1, 0)` và `reshape(2, 4)` cho **cùng một hình** nhưng số nằm khác chỗ. Hàng đầu của `xoay` là bốn quãng đường. Hàng đầu của `xep_lai` trộn km với kg.
#
# Đúng hình chưa có nghĩa là đúng dữ liệu. Hãy in thử một hàng.

# %% [markdown]
# ## 4. Tensor và mảng NumPy

# %%
import numpy as np

mang = np.array([2.0, 5.0, 1.0])
chung = torch.from_numpy(mang)
rieng = torch.tensor(mang).float()
print("chung:", chung.dtype)
print("rieng:", rieng.dtype)

mang[0] = 99
print("chung:", chung.tolist())
print("rieng:", rieng.tolist())

# %% [markdown]
# - NumPy mặc định dùng `float64`, còn PyTorch thường dùng `float32`. Lấy dữ liệu từ NumPy thì nhớ `.float()`.
# - `from_numpy` không chép dữ liệu: sửa mảng thì tensor đổi theo. `torch.tensor` thì chép ra một bản riêng.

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
ghi_ket_qua("Lab 1.2.1: Hình, kiểu, thiết bị", [
    f"- don: hình {tuple(don.shape)}, kiểu {don.dtype}, ở {don.device}",
    f"- so_mon: hình {tuple(so_mon.shape)}, kiểu {so_mon.dtype}",
    f"- phi: {[round(p, 1) for p in phi.squeeze(1).tolist()]} nghìn",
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
# Ở mục 1, bỏ mọi `.0` trong `don` (viết `2` thay cho `2.0`), rồi chạy lại ô đó và ô ngay sau. Kiểu của `don` là gì? Dòng `don @ gia` còn chạy được không?
