"""Lab 2.2.1: Dựng mạng và vai trò của ReLU

Bản chạy trên máy riêng, cùng nội dung với notebook.
Cần Python 3.11 trở lên. Cài thư viện (một dòng):

pip install torch torchvision scikit-learn --index-url https://download.pytorch.org/whl/cpu --extra-index-url https://pypi.org/simple

Chạy: python 2-2-1-nn-module.py
"""

# %% [markdown]
# # Dựng mạng và vai trò của ReLU
#
# **Khoá Deep learning với PyTorch, bài 2.2.** Một quán giao hàng trong bán kính 3 km. Mạng phải tự tìm ra quy tắc đó từ 1.000 địa chỉ. Bạn sẽ thấy: ghép thêm lớp mà thiếu ReLU thì mạng không khá hơn chút nào.
#
# Dữ liệu do khoá tự sinh. Cả notebook chạy xong trong vài giây trên CPU.

# %%
import platform

import torch

# Khoá này thiết kế cho CPU, không cần GPU.
thiet_bi = "cpu"

print("Python  ", platform.python_version())
print("PyTorch ", torch.__version__)
print("Thiết bị", thiet_bi)

# %% [markdown]
# ## 1. Dữ liệu
#
# Mỗi địa chỉ có hai số: cách quán bao nhiêu km về phía đông, bao nhiêu km về phía bắc. Nhãn là 1 nếu quán giao tới, 0 nếu không.

# %%
def sinh_du_lieu(so_diem, seed):
    torch.manual_seed(seed)
    # hai toạ độ, từ -3.8 tới 3.8 km
    X = torch.rand(so_diem, 2) * 7.6 - 3.8
    cach_quan = (X ** 2).sum(dim=1).sqrt()
    y = (cach_quan < 3).long()
    return X, y

X_hoc, y_hoc = sinh_du_lieu(1000, seed=1)
X_td, y_td = sinh_du_lieu(1000, seed=2)
ti_le = y_td.float().mean().item()
print("Hình của X:", tuple(X_hoc.shape))
print("Hình của y:", tuple(y_hoc.shape))
print(f"Tỉ lệ giao được: {ti_le:.3f}")

# %% [markdown]
# Khoảng một nửa địa chỉ giao được. Đoán mò cũng đúng cỡ một nửa, đó là mốc để so.
#
# ## 2. Dựng mạng bằng lớp `nn.Module`

# %%
from torch import nn

class Mang(nn.Module):
    def __init__(self):
        super().__init__()
        self.lop_1 = nn.Linear(2, 32)
        self.relu = nn.ReLU()
        self.lop_2 = nn.Linear(32, 2)

    def forward(self, x):
        x = self.lop_1(x)
        x = self.relu(x)
        return self.lop_2(x)

mang = Mang()
diem = mang(X_hoc)
print("Điểm thô:", tuple(diem.shape))
for ten, ts in mang.named_parameters():
    print(ten, tuple(ts.shape))

# %% [markdown]
# `mang(X_hoc)` tự gọi `forward`. Mạng trả 2 điểm thô cho mỗi địa chỉ: điểm của lớp 0 và điểm của lớp 1.
#
# ReLU không có tham số nào. Nó chỉ đổi số âm thành 0:

# %%
x = torch.tensor([-2.0, -0.5, 0.0, 3.0])
print(nn.ReLU()(x))

# %% [markdown]
# **Khi hai lớp không khớp.** Số ra của lớp trước phải bằng số vào của lớp sau. Ghép sai thì lúc tạo mạng chưa báo gì, tới lúc đưa dữ liệu vào mới có lỗi:

# %%
mang_sai = nn.Sequential(
    nn.Linear(2, 32),
    nn.ReLU(),
    nn.Linear(16, 2),
)
try:
    mang_sai(X_hoc)
except RuntimeError as loi:
    print(loi)

# %% [markdown]
# Đọc hai cặp số: dữ liệu đang tới là 1000 × 32, còn lớp nhận nó cần 16 số vào, trả 2 số ra. Hai số ở giữa, 32 và 16, phải bằng nhau.

# %% [markdown]
# ## 3. Hai lớp không ReLU thì gộp được thành một
#
# `nn.Sequential` ghép các lớp nối tiếp, không cần viết class. Ta ghép hai lớp tuyến tính liền nhau, rồi tính **một** bảng trọng số thay cho cả hai.

# %%
torch.manual_seed(0)
hai_lop = nn.Sequential(
    nn.Linear(2, 32),
    nn.Linear(32, 2),
)
W1, b1 = hai_lop[0].weight, hai_lop[0].bias
W2, b2 = hai_lop[1].weight, hai_lop[1].bias

W = W2 @ W1          # một bảng duy nhất
b = W2 @ b1 + b2
mot_lop = X_hoc @ W.T + b

lech = (hai_lop(X_hoc) - mot_lop).abs()
print("Hình của W:", tuple(W.shape))
print("Lệch dưới 0.0001:",
      lech.max().item() < 1e-4)

# %% [markdown]
# Hai lớp liền nhau cho đúng kết quả của một lớp 2 × 2. Thêm mười lớp nữa cũng vậy. Mạng chỉ vẽ được **một đường thẳng** để chia hai nhóm.
#
# ## 4. Cho ba mạng học
#
# Vòng lặp giống bài 1.4: cả tập học đi qua mạng 500 lần. Ta so ba mạng, mỗi mạng ba seed.

# %%
CAC_MANG = {
    "một lớp": lambda: nn.Sequential(
        nn.Linear(2, 2)),
    "hai lớp, không ReLU":
        lambda: nn.Sequential(
            nn.Linear(2, 32),
            nn.Linear(32, 2)),
    "hai lớp, có ReLU":
        lambda: nn.Sequential(
            nn.Linear(2, 32),
            nn.ReLU(),
            nn.Linear(32, 2)),
}
ham_loss = nn.CrossEntropyLoss()

def hoc(tao_mang, seed):
    torch.manual_seed(seed)
    mang = tao_mang()
    toi_uu = torch.optim.AdamW(
        mang.parameters(), lr=0.01)
    for lan in range(500):
        loss = ham_loss(mang(X_hoc), y_hoc)
        toi_uu.zero_grad()
        loss.backward()
        toi_uu.step()
    with torch.no_grad():
        doan = mang(X_td).argmax(dim=1)
    dung = (doan == y_td).float().mean()
    return dung.item()

ket_qua = []
for ten, tao_mang in CAC_MANG.items():
    dung = [hoc(tao_mang, seed)
            for seed in (0, 1, 2)]
    thap, cao = min(dung), max(dung)
    ket_qua.append((ten, thap, cao))
    print(f"{ten}: đúng từ "
          f"{thap:.3f} tới {cao:.3f}")

# %% [markdown]
# Không có ReLU, thêm lớp cũng chỉ quanh mức đoán mò: không đường thẳng nào tách được vùng tròn quanh quán. Có ReLU, mạng ghép nhiều đoạn thẳng thành một đường gấp khúc ôm lấy vòng tròn.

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
ghi_ket_qua("Lab 2.2.1: Dựng mạng và vai trò của ReLU", [
    "| mạng | đúng thấp nhất | đúng cao nhất |",
    "|---|---|---|",
    *[f"| {t} | {a:.3f} | {b:.3f} |" for t, a, b in ket_qua],
    "",
    f"- Tỉ lệ giao được trong tập thẩm định: {ti_le:.3f}",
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
# Trong mạng "hai lớp, có ReLU", đổi cả hai số `32` thành `2`, rồi chạy lại ô đó. Hai nút ở giữa có đủ để ôm lấy một vòng tròn không?
