"""Lab 2.3.4: eval() và no_grad() là hai việc khác nhau

Bản chạy trên máy riêng, cùng nội dung với notebook.
Cần Python 3.11 trở lên. Cài thư viện (một dòng):

pip install torch torchvision scikit-learn --index-url https://download.pytorch.org/whl/cpu --extra-index-url https://pypi.org/simple

Chạy: python 2-3-4-eval-no-grad.py
"""

# %% [markdown]
# # `eval()` và `no_grad()` là hai việc khác nhau
#
# **Khoá Deep learning với PyTorch, bài 2.3.** Đo cùng một mạng, trên cùng dữ liệu, ba lần. Ra ba con số khác nhau. Bạn sẽ tìm ra vì sao, và biết dòng nào sửa được, dòng nào không.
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
# ## 1. Dropout làm gì
#
# **Dropout** là lớp cố ý bỏ ngẫu nhiên một phần các số lúc học, để mạng không dựa hẳn vào vài nút. Khi dùng mạng để đoán thì phải tắt việc bỏ này.

# %%
from torch import nn

torch.manual_seed(0)
bo_bot = nn.Dropout(0.5)
x = torch.ones(6)

bo_bot.train()
print("train, lần 1:", bo_bot(x).tolist())
print("train, lần 2:", bo_bot(x).tolist())
bo_bot.eval()
print("eval:        ", bo_bot(x).tolist())

# %% [markdown]
# Lúc học, khoảng một nửa số thành 0, số còn lại nhân 2 để tổng không hụt đi. Lúc `eval()`, mọi số giữ nguyên.
#
# ## 2. Cho một mạng có dropout học
#
# Dữ liệu và vòng huấn luyện giống lab trước. Mạng chỉ thêm một lớp dropout.

# %%
from sklearn.datasets import load_digits
from sklearn.model_selection import (
    train_test_split,
)
from torch.utils.data import (
    DataLoader, TensorDataset,
)

chu_so = load_digits()
X = torch.tensor(chu_so.data).float() / 16
y = torch.tensor(chu_so.target).long()
X_con, _, y_con, _ = train_test_split(
    X, y, test_size=360,
    random_state=0, stratify=y)
X_hoc, X_td, y_hoc, y_td = train_test_split(
    X_con, y_con, test_size=300,
    random_state=0, stratify=y_con)

def hoc(seed):
    torch.manual_seed(seed)
    mang = nn.Sequential(
        nn.Linear(64, 64), nn.ReLU(),
        nn.Dropout(0.5),
        nn.Linear(64, 10))
    nap = DataLoader(
        TensorDataset(X_hoc, y_hoc),
        batch_size=32, shuffle=True)
    toi_uu = torch.optim.AdamW(
        mang.parameters(), lr=0.001)
    ham_loss = nn.CrossEntropyLoss()
    mang.train()
    for epoch in range(30):
        for anh, nhan in nap:
            loss = ham_loss(mang(anh), nhan)
            toi_uu.zero_grad()
            loss.backward()
            toi_uu.step()
    return mang

mang = hoc(seed=0)

# %% [markdown]
# Lab này không đụng tới tập kiểm tra (hai chỗ ghi `_`), vì ta chỉ đang tìm hiểu cách đo.
#
# ## 3. Đo ba lần, bốn cách
#
# **Đoán trước:** trong bốn cách, cách nào cho ba số giống nhau?

# %%
def ti_le_dung(mang):
    doan = mang(X_td).argmax(dim=1)
    dung = (doan == y_td).float().mean()
    return round(dung.item(), 3)

def do_ba_lan(mang):
    return [ti_le_dung(mang)
            for lan in range(3)]

mang.train()
print("train:          ", do_ba_lan(mang))
with torch.no_grad():
    print("train, no_grad: ",
          do_ba_lan(mang))

mang.eval()
print("eval:           ", do_ba_lan(mang))
with torch.no_grad():
    print("eval, no_grad:  ",
          do_ba_lan(mang))

# %% [markdown]
# Chỉ `eval()` làm con số đứng yên. `no_grad()` không đụng tới dropout. Vậy `no_grad()` để làm gì?

# %%
diem = mang(X_td)
print("Không no_grad:", diem.requires_grad)
with torch.no_grad():
    diem = mang(X_td)
print("Có no_grad:   ", diem.requires_grad)

# %% [markdown]
# Không có `no_grad()`, PyTorch ghi lại đường đi của phép tính để chờ `backward()`. Lúc đo ta không cần `backward()`, nên ghi lại chỉ tốn bộ nhớ.
#
# ## 4. Có phải chỉ là gặp may với một seed?

# %%
ket_qua = []
for seed in (0, 1, 2):
    mang = hoc(seed)
    with torch.no_grad():
        mang.train()
        ba_lan = do_ba_lan(mang)
        mang.eval()
        dung = ti_le_dung(mang)
    ket_qua.append((seed, ba_lan, dung))
    print(f"seed {seed}")
    print("  quên eval:", ba_lan)
    print("  có eval:  ", dung)

# %% [markdown]
# Ở cả ba seed, quên `eval()` làm mạng trông kém hơn thực tế.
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
ghi_ket_qua("Lab 2.3.4: eval() và no_grad()", [
    "| seed | quên eval, ba lần đo | có eval |",
    "|---|---|---|",
    *[f"| {s} | {'; '.join(f'{b:.3f}' for b in ba)} | {d:.3f} |" for s, ba, d in ket_qua],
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
# Đổi `nn.Dropout(0.5)` trong hàm `hoc` thành `nn.Dropout(0.0)` rồi chạy lại từ ô đó. Ba lần đo khi quên `eval()` còn khác nhau không? Vì sao vẫn nên viết `eval()`?
