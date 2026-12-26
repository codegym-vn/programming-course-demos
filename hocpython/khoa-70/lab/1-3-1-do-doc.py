"""Lab 1.3.1: Độ dốc chỉ đường, backward() tính giúp

Bản chạy trên máy riêng, cùng nội dung với notebook.
Cần Python 3.11 trở lên. Cài thư viện (một dòng):

pip install torch torchvision scikit-learn --index-url https://download.pytorch.org/whl/cpu --extra-index-url https://pypi.org/simple

Chạy: python 1-3-1-do-doc.py
"""

# %% [markdown]
# # Độ dốc chỉ đường, `backward()` tính giúp
#
# **Khoá Deep learning với PyTorch, bài 1.3.** Một đơn 4 km có phí 12 nghìn. Mỗi km giá bao nhiêu? Bạn nhẩm ra 3 ngay. Ở đây ta xem máy tự tìm ra số 3 bằng cách nào.

# %%
import platform

import torch

# Khoá này thiết kế cho CPU, không cần GPU.
thiet_bi = "cpu"

print("Python  ", platform.python_version())
print("PyTorch ", torch.__version__)
print("Thiết bị", thiet_bi)

# %% [markdown]
# ## 1. Nhích một chút rồi xem
#
# Ta đoán giá mỗi km là 2 nghìn. `loss` là bình phương của phần lệch. Nhích giá lên 0,001 rồi xem loss đổi bao nhiêu.
#
# **Đoán trước:** tăng giá thì loss tăng hay giảm?

# %%
km, phi = 4.0, 12.0

def tinh_loss(gia):
    return (gia * km - phi) ** 2

gia, nhich = 2.0, 0.001
truoc = tinh_loss(gia)
sau = tinh_loss(gia + nhich)
do_doc = (sau - truoc) / nhich
print(f"loss trước: {truoc:.4f}")
print(f"loss sau:   {sau:.4f}")
print(f"độ dốc:     {do_doc:.2f}")

# %% [markdown]
# Độ dốc âm: tăng giá thì loss giảm. Vậy nên tăng giá.
#
# ## 2. Để PyTorch tính

# %%
gia = torch.tensor(2.0, requires_grad=True)
loss = tinh_loss(gia)
loss.backward()
print("loss:  ", loss.item())
print("độ dốc:", gia.grad.item())

# %% [markdown]
# `requires_grad=True` dặn PyTorch: hãy nhớ mọi phép tính có dùng số này. `backward()` đi ngược lại các phép tính đó để ra độ dốc, rồi cất vào `gia.grad`.
#
# Cách nhích cho -31,98 vì 0,001 vẫn là một bước có độ dài. PyTorch cho đúng -32.
#
# ## 3. Đi từng bước

# %%
toc_do = 0.01
gia = torch.tensor(2.0, requires_grad=True)

for buoc in range(1, 11):
    loss = tinh_loss(gia)
    loss.backward()
    with torch.no_grad():
        gia -= toc_do * gia.grad
    gia.grad = None
    if buoc in (1, 2, 3, 10):
        print(f"bước {buoc:2d}  "
              f"loss {loss.item():6.3f}  "
              f"giá {gia.item():.3f}")

# %% [markdown]
# - Dấu trừ: đi **ngược** chiều độ dốc thì loss giảm.
# - `no_grad()`: việc chỉnh giá không phải một phần của phép đoán, nên dặn PyTorch đừng nhớ.
# - `gia.grad = None`: `backward()` **cộng thêm** vào `grad`, không ghi đè. Không xoá thì bước sau dùng lẫn độ dốc cũ.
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
ghi_ket_qua("Lab 1.3.1: Độ dốc", [
    f"- Độ dốc bằng cách nhích: {do_doc:.2f}",
    f"- Giá sau 10 bước, tốc độ học {toc_do}: {gia.item():.3f}",
    f"- Loss ở bước 10: {loss.item():.4f}",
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
# Ở mục 3, đổi `toc_do = 0.01` thành `toc_do = 0.07` rồi chạy lại ô đó. Giá có tiến về 3 không? Vì sao?
