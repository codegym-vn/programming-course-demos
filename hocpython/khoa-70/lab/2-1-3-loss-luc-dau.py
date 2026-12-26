"""Lab 2.1.3: Vì sao loss lúc đầu phải gần 2,30

Bản chạy trên máy riêng, cùng nội dung với notebook.
Cần Python 3.11 trở lên. Cài thư viện (một dòng):

pip install torch torchvision scikit-learn --index-url https://download.pytorch.org/whl/cpu --extra-index-url https://pypi.org/simple

Chạy: python 2-1-3-loss-luc-dau.py
"""

# %% [markdown]
# # Vì sao loss lúc đầu phải gần 2,30?
#
# **Khoá Deep learning với PyTorch, bài 2.1.** Trước khi học, mô hình chỉ đoán mò. Vậy loss lúc đó đoán trước được, và bạn dùng nó để kiểm chương trình ngay từ giây đầu tiên.
#
# Cả notebook chạy xong trong vài giây trên CPU.

# %%
import platform

import torch

# Khoá này thiết kế cho CPU, không cần GPU.
thiet_bi = "cpu"

print("Python  ", platform.python_version())
print("PyTorch ", torch.__version__)
print("Thiết bị", thiet_bi)

# %% [markdown]
# ## 1. Kiểm lại phép tính của bài trước
#
# Ba điểm thô 2,0; 1,0; 0,1 và lớp đúng là lớp 0. Bài trước tính tay ra loss 0,417. `CrossEntropyLoss` có ra đúng số đó không?

# %%
from torch import nn

ham_loss = nn.CrossEntropyLoss()

diem = torch.tensor([[2.0, 1.0, 0.1]])
nhan = torch.tensor([0])
loss = ham_loss(diem, nhan)
print(f"PyTorch:  {loss.item():.3f}")

xac_suat = diem.softmax(dim=1)
tinh_tay = -xac_suat[0, 0].log()
print(f"Tính tay: {tinh_tay.item():.3f}")

# %% [markdown]
# Hai số bằng nhau. Ta đưa **điểm thô** vào `CrossEntropyLoss`, nó tự làm softmax bên trong.
#
# ## 2. Dữ liệu: chữ số viết tay
#
# 1.797 ảnh chữ số từ 0 tới 9. Mỗi ảnh là 64 số, độ đậm từ 0 tới 16. Ta chia cho 16 để các số nằm từ 0 tới 1.

# %%
from sklearn.datasets import load_digits

chu_so = load_digits()
X = torch.tensor(chu_so.data).float() / 16
y = torch.tensor(chu_so.target).long()
print("X:", tuple(X.shape))
print("y:", tuple(y.shape))

# %% [markdown]
# ## 3. Loss khi mô hình chưa học gì
#
# Mô hình ở đây chỉ là một phép nhân: 64 số của ảnh nhân với bảng `W`, ra 10 điểm thô. `W` lấy ngẫu nhiên, nên mô hình đoán mò. `do_lon` quyết định các số trong `W` to hay nhỏ.
#
# **Đoán trước:** loss khoảng bao nhiêu khi `do_lon` là 0,01? Khi `do_lon` là 1?

# %%
import math

print(f"ln(10) = {math.log(10):.2f}")

def loss_dau(do_lon, seed):
    torch.manual_seed(seed)
    W = torch.randn(64, 10) * do_lon
    diem = X @ W
    return ham_loss(diem, y).item()

ket_qua = []
for do_lon in (0.01, 0.1, 1.0):
    cac_loss = [
        loss_dau(do_lon, seed)
        for seed in range(5)
    ]
    thap, cao = min(cac_loss), max(cac_loss)
    ket_qua.append((do_lon, thap, cao))
    print(f"W cỡ {do_lon}: loss từ "
          f"{thap:.2f} tới {cao:.2f}")

# %% [markdown]
# Điểm thô gần 0 thì mười lớp được chia xác suất gần đều, mỗi lớp khoảng 1/10. Loss khi đó là -ln(1/10) = ln(10) = 2,30.
#
# Điểm thô to thì mô hình đoán mò mà lại rất chắc chắn. Đoán sai mà chắc chắn thì bị phạt nặng.

# %% [markdown]
# ## 4. Đổi số lớp, đổi mốc
#
# Bài toán có `K` lớp thì mốc là ln(K).

# %%
for so_lop in (2, 3, 10, 100):
    diem = torch.zeros(1, so_lop)
    loss = ham_loss(diem, torch.tensor([0]))
    print(f"{so_lop:3d} lớp: {loss:.2f}")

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
ghi_ket_qua("Lab 2.1.3: Loss lúc đầu", [
    "| cỡ của W | loss thấp nhất | loss cao nhất |",
    "|---|---|---|",
    *[f"| {d} | {t:.2f} | {c:.2f} |" for d, t, c in ket_qua],
    "",
    f"- Mốc ln(10): {math.log(10):.2f}",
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
# Ở mục 2, bỏ `/ 16` rồi chạy lại từ đó xuống. Loss ở dòng `W cỡ 0.1` đổi thế nào? Vì sao quên chia lại làm loss lúc đầu to lên?
