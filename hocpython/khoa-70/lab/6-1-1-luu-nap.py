"""Lab 6.1.1: Lưu, nạp mô hình và kiểm kết quả trùng khớp

Bản chạy trên máy riêng, cùng nội dung với notebook.
Cần Python 3.11 trở lên. Cài thư viện (một dòng):

pip install torch torchvision scikit-learn --index-url https://download.pytorch.org/whl/cpu --extra-index-url https://pypi.org/simple

Chạy: python 6-1-1-luu-nap.py
"""

# %% [markdown]
# # Lưu, nạp mô hình và kiểm kết quả trùng khớp
#
# **Khoá Deep learning với PyTorch, bài 6.1.** Tắt notebook là mất mạng vừa học. Bạn sẽ lưu nó ra file, nạp vào một mạng mới tinh, rồi chứng minh hai mạng cho ra đúng cùng một kết quả. Sau đó bạn xem vì sao không nên mở file mô hình lạ.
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
# ## 1. Cho một mạng học
#
# Dữ liệu và vòng huấn luyện giống chương 2.

# %%
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split
from torch import nn

chu_so = load_digits()
X = torch.tensor(chu_so.data).float() / 16
y = torch.tensor(chu_so.target).long()
X_con, _, y_con, _ = train_test_split(
    X, y, test_size=360, random_state=0, stratify=y)
X_hoc, X_td, y_hoc, y_td = train_test_split(
    X_con, y_con, test_size=300, random_state=0, stratify=y_con)


def tao_mang():
    return nn.Sequential(
        nn.Linear(64, 64), nn.ReLU(),
        nn.Dropout(0.3),
        nn.Linear(64, 10))


def hoc(seed):
    torch.manual_seed(seed)
    mang = tao_mang()
    ham_loss = nn.CrossEntropyLoss()
    toi_uu = torch.optim.AdamW(mang.parameters(), lr=0.001)
    for epoch in range(30):
        mang.train()
        for lo in torch.randperm(len(X_hoc)).split(32):
            loss = ham_loss(mang(X_hoc[lo]), y_hoc[lo])
            toi_uu.zero_grad()
            loss.backward()
            toi_uu.step()
    return mang


mang = hoc(seed=0)

# %% [markdown]
# ## 2. Bên trong `state_dict` có gì
#
# `state_dict()` trả về một từ điển: tên lớp và các con số của lớp đó. Không có mã, không có hình dáng của mạng.

# %%
for ten, so in mang.state_dict().items():
    print(ten, tuple(so.shape))

# %% [markdown]
# Lớp ReLU và Dropout không có mặt, vì chúng không có con số nào để học.
#
# ## 3. Lưu, nạp, rồi so
#
# **Đoán trước:** mạng mới, trước khi nạp, đúng khoảng bao nhiêu phần trăm?

# %%
def do_dung(mang):
    mang.eval()
    with torch.no_grad():
        diem = mang(X_td)
    dung = diem.argmax(dim=1) == y_td
    return diem, dung.float().mean().item()

torch.save(mang.state_dict(), "mang.pt")

mang_moi = tao_mang()
_, truoc = do_dung(mang_moi)
mang_moi.load_state_dict(
    torch.load("mang.pt"))
diem_moi, sau = do_dung(mang_moi)
diem_cu, goc = do_dung(mang)

print(f"mạng gốc:       {goc:.3f}")
print(f"mới, chưa nạp:  {truoc:.3f}")
print(f"mới, đã nạp:    {sau:.3f}")
print("trùng từng số: ",
      torch.equal(diem_cu, diem_moi))

# %% [markdown]
# `torch.equal` so từng con số trong 300 × 10 điểm thô. Chặt hơn nhiều so với việc so hai tỉ lệ đúng.
#
# ## 4. Khuôn mạng phải khớp với file
#
# File chỉ có số. Dựng một mạng khác cỡ rồi nạp thì PyTorch báo ngay:

# %%
khac = nn.Sequential(
    nn.Linear(64, 32), nn.ReLU(),
    nn.Dropout(0.3), nn.Linear(32, 10))
try:
    khac.load_state_dict(
        torch.load("mang.pt"))
except RuntimeError as loi:
    dong = str(loi).splitlines()[1]
    print(dong.split(":")[0].strip())

# %% [markdown]
# ## 5. Vì sao không mở file mô hình lạ
#
# Cách lưu cũ là lưu cả mạng: `torch.save(mang, ...)`. File kiểu đó khi mở có thể **chạy mã** nằm bên trong. File dưới đây do ta tự tạo, mã bên trong chỉ in một câu.

# %%
class FileLa:
    def __reduce__(self):
        return print, ("MÃ LẠ VỪA CHẠY!",)

torch.save(FileLa(), "la.pt")

print("Mở kiểu cũ:")
torch.load("la.pt", weights_only=False)

print("Mở kiểu mặc định:")
try:
    torch.load("la.pt")
except Exception as loi:
    print(str(loi)[:24])

# %% [markdown]
# Mã lạ ở đây chỉ in chữ. Trong file của kẻ xấu, nó có thể xoá file hay gửi mật khẩu đi. Từ bản 2.6, `torch.load` mặc định dùng `weights_only=True`: chỉ nhận số, chữ và từ điển đơn giản.
#
# Lưu cả mạng rồi mở theo kiểu mặc định cũng bị chặn, với cùng thông báo:

# %%
torch.save(mang, "ca-mang.pt")
try:
    torch.load("ca-mang.pt")
except Exception as loi:
    print(type(loi).__name__ + ":", str(loi)[:24])

# %% [markdown]
# Gặp thông báo này thì đừng vội thêm `weights_only=False` cho qua. Hãy hỏi: file này từ đâu ra, và có bản chỉ gồm `state_dict` không?
#
# ## 6. Có đúng với seed khác không?

# %%
ket_qua = []
for seed in (0, 1, 2):
    m = hoc(seed)
    torch.save(m.state_dict(), "thu.pt")
    m2 = tao_mang()
    m2.load_state_dict(torch.load("thu.pt"))
    (d1, t1), (d2, t2) = do_dung(m), do_dung(m2)
    ket_qua.append((seed, t1, t2, torch.equal(d1, d2)))
    print(ket_qua[-1])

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
ghi_ket_qua("Lab 6.1.1: Lưu và nạp mô hình", [
    "| seed | trước khi lưu | sau khi nạp | trùng từng số |",
    "|---|---|---|---|",
    *[f"| {s} | {a:.3f} | {b:.3f} | {'có' if c else 'không'} |" for s, a, b, c in ket_qua],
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
# Trong hàm `do_dung`, bỏ dòng `mang.eval()` rồi tạo lại mạng mới, nạp và so. Hai mạng còn trùng từng số không? File lưu có sai không?
