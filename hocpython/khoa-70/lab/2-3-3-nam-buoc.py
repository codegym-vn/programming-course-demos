"""Lab 2.3.3: Năm bước của vòng huấn luyện trên chữ số viết tay

Bản chạy trên máy riêng, cùng nội dung với notebook.
Cần Python 3.11 trở lên. Cài thư viện (một dòng):

pip install torch torchvision scikit-learn --index-url https://download.pytorch.org/whl/cpu --extra-index-url https://pypi.org/simple

Chạy: python 2-3-3-nam-buoc.py
"""

# %% [markdown]
# # Năm bước của vòng huấn luyện
#
# **Khoá Deep learning với PyTorch, bài 2.3.** Một mạng nhỏ sẽ học đọc chữ số viết tay. Bạn đi qua từng bước một lần, rồi mới cho lặp lại hơn một nghìn lần.
#
# Câu hỏi của bài: **mạng thật sự học được, hay chỉ có con số đẹp?**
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
# ## 1. Dữ liệu
#
# Bộ chữ số có sẵn trong scikit-learn: 1.797 ảnh, mỗi ảnh 8 × 8 điểm, độ đậm từ 0 tới 16. Ta in một ảnh ra dạng số để biết mạng nhìn thấy gì.

# %%
from sklearn.datasets import load_digits

chu_so = load_digits()
print("Số ảnh, số điểm:", chu_so.data.shape)
print("Nhãn của ảnh đầu tiên:", chu_so.target[0])
for hang in chu_so.images[0]:
    print(" ".join(f"{int(diem):2d}" for diem in hang))

# %% [markdown]
# Nheo mắt lại, bạn sẽ thấy các số lớn vẽ thành số 0.
#
# Chia ba tập: **tập học** để chỉnh mạng, **tập thẩm định** để theo dõi, **tập kiểm tra** cất đi tới cuối bài. `stratify` giữ tỉ lệ mười chữ số giống nhau ở cả ba tập.

# %%
from sklearn.model_selection import (
    train_test_split,
)

X = torch.tensor(chu_so.data).float() / 16
y = torch.tensor(chu_so.target).long()

X_con, X_kt, y_con, y_kt = train_test_split(
    X, y, test_size=360,
    random_state=0, stratify=y)
X_hoc, X_td, y_hoc, y_td = train_test_split(
    X_con, y_con, test_size=300,
    random_state=0, stratify=y_con)
print(len(X_hoc), len(X_td), len(X_kt))

# %% [markdown]
# ## 2. Mạng và cách phát dữ liệu
#
# `DataLoader` phát mỗi lần 32 ảnh và trộn lại thứ tự ở mỗi epoch. Mạng nhận 64 số của một ảnh, trả về 10 điểm thô, mỗi chữ số một điểm.

# %%
from torch import nn
from torch.utils.data import (
    DataLoader, TensorDataset,
)

torch.manual_seed(0)
nap = DataLoader(
    TensorDataset(X_hoc, y_hoc),
    batch_size=32, shuffle=True)

def tao_mang():
    return nn.Sequential(
        nn.Linear(64, 64),
        nn.ReLU(),
        nn.Linear(64, 10),
    )

mang = tao_mang()
ham_loss = nn.CrossEntropyLoss()
toi_uu = torch.optim.AdamW(
    mang.parameters(), lr=0.001)
print("Số batch mỗi epoch:", len(nap))

# %% [markdown]
# ## 3. Đi chậm qua năm bước
#
# Lấy một batch và làm từng bước. **Đoán trước:** mạng chưa học gì, vậy loss khoảng bao nhiêu? Gợi ý: đoán mò mười chữ số thì loss gần ln(10) = 2,30.

# %%
anh, nhan = next(iter(nap))

# Bước 1: mạng đoán
diem = mang(anh)
print("Hình của điểm thô:", diem.shape)

# Bước 2: đo độ sai
loss = ham_loss(diem, nhan)
print(f"Loss lúc đầu: {loss.item():.2f}")

# Bước 3: xoá gradient cũ
toi_uu.zero_grad()
print("Gradient:", mang[0].weight.grad)

# Bước 4: tính gradient mới
loss.backward()
print("Hình gradient:",
      mang[0].weight.grad.shape)

# Bước 5: chỉnh tham số
truoc = mang[2].bias[0].item()
toi_uu.step()
sau = mang[2].bias[0].item()
print(f"Tham số: {truoc:.4f} -> {sau:.4f}")

moi = ham_loss(mang(anh), nhan)
print(f"Loss sau một lần: {moi.item():.2f}")

# %% [markdown]
# Đọc lại kết quả:
#
# - Sau bước 3 gradient là `None`: chưa có gì. Sau bước 4 nó có cùng hình với bảng tham số, mỗi tham số một độ dốc.
# - `backward()` chỉ **tính** độ dốc. Chỉ có `step()` mới **sửa** tham số.
# - Loss trên chính batch đó giảm một chút. Một lần chỉnh là quá ít, nên ta cần vòng lặp.

# %% [markdown]
# ## 4. Vòng huấn luyện đầy đủ
#
# Vẫn năm bước đó, nay nằm trong vòng lặp qua các batch. Hàm `do_dung` đo tỉ lệ đoán đúng. Hai dòng `eval()` và `no_grad()` trong hàm này sẽ được giải thích ở bài sau.

# %%
def mot_epoch(mang, toi_uu):
    mang.train()
    tong = 0.0
    for anh, nhan in nap:
        diem = mang(anh)
        loss = ham_loss(diem, nhan)
        toi_uu.zero_grad()
        loss.backward()
        toi_uu.step()
        tong += loss.item() * len(nhan)
    return tong / len(X_hoc)

def do_dung(mang, X, y):
    mang.eval()
    with torch.no_grad():
        doan = mang(X).argmax(dim=1)
    return (doan == y).float().mean().item()

# %% [markdown]
# Tạo mạng mới rồi cho học 30 epoch. `chay` nhận **seed**, con số quyết định các lựa chọn ngẫu nhiên: tham số ban đầu và thứ tự trộn ảnh.

# %%
XEM = (1, 2, 5, 10, 30)  # epoch cần in

def chay(seed, so_epoch=30, in_ra=False):
    torch.manual_seed(seed)
    mang = tao_mang()
    toi_uu = torch.optim.AdamW(
        mang.parameters(), lr=0.001)
    for epoch in range(1, so_epoch + 1):
        loss = mot_epoch(mang, toi_uu)
        if in_ra and epoch in XEM:
            dung = do_dung(mang, X_td, y_td)
            print(f"epoch {epoch:2d}  "
                  f"loss {loss:.3f}  "
                  f"thẩm định {dung:.3f}")
    return mang, loss

mang, loss = chay(seed=0, in_ra=True)

# %% [markdown]
# Loss giảm nhanh lúc đầu, chậm dần về sau. Tỉ lệ đúng trên tập thẩm định tăng theo: mạng đoán được cả ảnh chưa từng dùng để chỉnh tham số.

# %% [markdown]
# ## 5. Con số này có đáng tin không?
#
# Một lần chạy có thể gặp may. Ta chạy ba seed, rồi mới mở tập kiểm tra, **một lần, cho cả ba mạng, không chọn mạng tốt nhất**.
#
# Kèm hai mốc để so: luôn đoán chữ số có nhiều nhất trong tập học, và hồi quy logistic, một mô hình đơn giản hơn mạng nơ-ron.

# %%
from sklearn.linear_model import (
    LogisticRegression,
)

ket_qua = []
for seed in (0, 1, 2):
    mang, loss = chay(seed)
    td = do_dung(mang, X_td, y_td)
    kt = do_dung(mang, X_kt, y_kt)
    ket_qua.append((seed, loss, td, kt))
    print(f"seed {seed}  loss {loss:.3f}  "
          f"thẩm định {td:.3f}  "
          f"kiểm tra {kt:.3f}")

nhieu_nhat = y_hoc.mode().values
dung = y_kt == nhieu_nhat
moc_1 = dung.float().mean().item()
don_gian = LogisticRegression(max_iter=2000)
don_gian.fit(X_hoc.numpy(), y_hoc.numpy())
moc_2 = don_gian.score(
    X_kt.numpy(), y_kt.numpy())
print(f"Luôn đoán một số: {moc_1:.3f}")
print(f"Hồi quy logistic: {moc_2:.3f}")

# %% [markdown]
# Mạng hơn hẳn việc đoán bừa, nên nó học được thật. Nhưng nó **chỉ ngang** hồi quy logistic. Bộ ảnh này nhỏ và dễ, mô hình đơn giản đã đủ. Mạng nơ-ron đáng công hơn khi dữ liệu khó hơn, như ảnh ở chương 4.

# %% [markdown]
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
bang = [
    "| seed | loss cuối | thẩm định | kiểm tra |",
    "|---|---|---|---|",
]
for seed, loss, td, kt in ket_qua:
    bang.append(f"| {seed} | {loss:.3f} | {td:.3f} | {kt:.3f} |")
diem_kt = [kq[3] for kq in ket_qua]

ghi_ket_qua("Lab 2.3.3: Năm bước của vòng huấn luyện", [
    *bang,
    "",
    f"- Kiểm tra: từ {min(diem_kt):.3f} tới {max(diem_kt):.3f} qua {len(ket_qua)} seed",
    f"- Mốc luôn đoán một số: {moc_1:.3f}",
    f"- Mốc hồi quy logistic: {moc_2:.3f}",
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
# Trong hàm `mot_epoch`, đặt dấu `#` trước dòng `toi_uu.step()`. Chạy lại ô đó và ô ngay sau nó. Loss ở epoch 30 còn khoảng bao nhiêu? Vì sao mã không báo lỗi?
#
# Xong thì bỏ dấu `#` đi và chạy lại, để mạng học được như cũ.
