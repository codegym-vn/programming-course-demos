"""Lab 1.2.3: Cái bẫy ghép hình không báo lỗi

Bản chạy trên máy riêng, cùng nội dung với notebook.
Cần Python 3.11 trở lên. Cài thư viện (một dòng):

pip install torch torchvision scikit-learn --index-url https://download.pytorch.org/whl/cpu --extra-index-url https://pypi.org/simple

Chạy: python 1-2-3-ghep-hinh.py
"""

# %% [markdown]
# # Cái bẫy ghép hình không báo lỗi
#
# **Khoá Deep learning với PyTorch, bài 1.2.** Hai tensor lệch hình vẫn trừ được cho nhau, và kết quả sai mà Python im lặng. Cả notebook chạy xong trong vài giây.

# %%
import platform

import torch

# Khoá này thiết kế cho CPU, không cần GPU.
thiet_bi = "cpu"

print("Python  ", platform.python_version())
print("PyTorch ", torch.__version__)
print("Thiết bị", thiet_bi)

# %% [markdown]
# ## 1. Ba đơn hàng
#
# `doan` là phí ta đoán, `that` là phí thật, đơn vị nghìn đồng. Mỗi đơn chỉ lệch 1 nghìn hoặc không lệch.
#
# **Đoán trước:** `doan - that` có mấy số?

# %%
doan = torch.tensor([[10.0],
                     [20.0],
                     [30.0]])
that = torch.tensor([11.0, 19.0, 30.0])
print(tuple(doan.shape))
print(tuple(that.shape))

lech = doan - that
print(tuple(lech.shape))
for hang in lech.tolist():
    print(hang)

# %% [markdown]
# Ra chín số. PyTorch lấy **mỗi** số đoán trừ **mọi** số thật. Chỉ ba số trên đường chéo, -1, 1 và 0, là đúng cặp.
#
# ## 2. Năm mươi đơn hàng
#
# Dữ liệu tự sinh: phí = 3 nghìn mỗi km + 15 nghìn, cộng thêm chút lệch ngẫu nhiên. Ta đoán bằng đúng công thức đó, nên sai số phải nhỏ.

# %%
def tao_don(seed):
    torch.manual_seed(seed)
    km = torch.linspace(0, 10, 50)
    km = km.unsqueeze(1)
    phi = 3 * km + 15 + torch.randn(50, 1)
    return km, phi

def sai_so(doan, that):
    return ((doan - that) ** 2).mean().item()

km, phi = tao_don(seed=0)
doan = 3 * km + 15
phi_det = phi.squeeze(1)

print(tuple(phi.shape))
print(tuple(phi_det.shape))
tot = sai_so(doan, phi)
hong = sai_so(doan, phi_det)
print(f"Cùng hình: {tot:.2f}")
print(f"Lệch hình: {hong:.2f}")

# %%
dung, sai = [], []
for seed in range(5):
    km, phi = tao_don(seed)
    doan = 3 * km + 15
    dung.append(sai_so(doan, phi))
    sai.append(sai_so(doan, phi.squeeze(1)))
print(f"Cùng hình: {min(dung):.2f} tới {max(dung):.2f}")
print(f"Lệch hình: {min(sai):.0f} tới {max(sai):.0f}")

# %% [markdown]
# Cùng những con số ấy, cùng công thức ấy. Chỉ khác hình (50, 1) với (50,), sai số từ khoảng 1 nhảy lên khoảng 160.
#
# ## 3. Chặn bằng một dòng `assert`

# %%
def sai_so_an_toan(doan, that):
    assert doan.shape == that.shape, (
        f"lệch hình: {tuple(doan.shape)}"
        f" và {tuple(that.shape)}")
    return ((doan - that) ** 2).mean().item()

try:
    sai_so_an_toan(doan, phi.squeeze(1))
except AssertionError as loi:
    print(loi)

# %% [markdown]
# Hàm có sẵn `nn.MSELoss` cũng gặp bẫy này. Nó vẫn tính tiếp, chỉ in thêm một lời cảnh báo.
#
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
ghi_ket_qua("Lab 1.2.3: Bẫy ghép hình", [
    "| hình của phí thật | sai số thấp nhất | cao nhất |",
    "|---|---|---|",
    f"| (50, 1) | {min(dung):.2f} | {max(dung):.2f} |",
    f"| (50,) | {min(sai):.0f} | {max(sai):.0f} |",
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
# Ở mục 1, đổi `that` thành `torch.tensor([11.0, 19.0])`, chỉ còn hai số. `doan - that` có báo lỗi không? Kết quả có hình gì?
