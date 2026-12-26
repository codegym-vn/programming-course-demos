"""Lab 2.4.2: AdamW che lỗi, SGD làm lộ lỗi

Bản chạy trên máy riêng, cùng nội dung với notebook.
Cần Python 3.11 trở lên. Cài thư viện (một dòng):

pip install torch torchvision scikit-learn --index-url https://download.pytorch.org/whl/cpu --extra-index-url https://pypi.org/simple

Chạy: python 2-4-2-adamw-che-loi.py
"""

# %% [markdown]
# # AdamW che lỗi, SGD làm lộ lỗi
#
# **Khoá Deep learning với PyTorch, bài 2.4.** Ta cố ý cài hai lỗi quen thuộc vào vòng huấn luyện, rồi cho học bằng hai bộ tối ưu. Cùng một lỗi, một bên điểm vẫn đẹp, một bên hỏng hẳn.
#
# Cả notebook chạy khoảng mười giây trên CPU của máy đời mới, máy chậm có thể lâu hơn vài lần.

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

# %% [markdown]
# ## 1. Dữ liệu và mạng
#
# Giống các lab trước. Không dùng tới tập kiểm tra.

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

SO_EPOCH = 8 if NHANH else 30

# %% [markdown]
# ## 2. Một vòng huấn luyện, hai công tắc lỗi
#
# - `quen_xoa=True`: bỏ dòng `zero_grad()`, gradient của các batch cộng dồn mãi.
# - `softmax_thua=True`: tự làm softmax rồi mới đưa vào `CrossEntropyLoss`, vậy là softmax hai lần.
#
# `torch.randperm(n).split(32)` trộn số thứ tự các ảnh rồi cắt thành từng batch 32 ảnh, cùng việc với `DataLoader` có `shuffle=True`.

# %%
ham_loss = nn.CrossEntropyLoss()

def chay(bo_toi_uu, seed, quen_xoa=False,
         softmax_thua=False):
    torch.manual_seed(seed)
    mang = nn.Sequential(
        nn.Linear(64, 64), nn.ReLU(),
        nn.Linear(64, 10))
    if bo_toi_uu == "AdamW":
        toi_uu = torch.optim.AdamW(
            mang.parameters(), lr=0.001)
    else:
        toi_uu = torch.optim.SGD(
            mang.parameters(), lr=0.1)
    for epoch in range(SO_EPOCH):
        tong = 0.0
        for lo in torch.randperm(
                len(X_hoc)).split(32):
            diem = mang(X_hoc[lo])
            if softmax_thua:
                diem = diem.softmax(dim=1)
            loss = ham_loss(diem, y_hoc[lo])
            if not quen_xoa:
                toi_uu.zero_grad()
            loss.backward()
            toi_uu.step()
            tong += loss.item() * len(lo)
    with torch.no_grad():
        doan = mang(X_td).argmax(dim=1)
    dung = (doan == y_td).float().mean()
    return tong / len(X_hoc), dung.item()

# %% [markdown]
# ## 3. Chạy sáu trường hợp, mỗi trường hợp ba seed
#
# **Đoán trước:** trường hợp nào có điểm thẩm định tụt mạnh nhất?

# %%
CA = {
    "đúng": {},
    "quên zero_grad": {"quen_xoa": True},
    "softmax hai lần":
        {"softmax_thua": True},
}
ket_qua = []
for bo in ("AdamW", "SGD"):
    print(bo)
    for ten, loi in CA.items():
        kq = [chay(bo, s, **loi)
              for s in (0, 1, 2)]
        cac_loss = [k[0] for k in kq]
        cac_dung = [k[1] for k in kq]
        ket_qua.append(
            (bo, ten, cac_loss, cac_dung))
        print(f"  {ten}")
        print(f"    loss {min(cac_loss):.2f}"
              f" tới {max(cac_loss):.2f}, "
              f"đúng {min(cac_dung):.3f}"
              f" tới {max(cac_dung):.3f}")

# %% [markdown]
# ## 4. Vì sao softmax hai lần làm loss kẹt?
#
# Giả sử mạng đoán hoàn hảo: xác suất lớp đúng là 1, chín lớp kia là 0. Đưa bộ xác suất đó vào `CrossEntropyLoss` thì nó softmax thêm lần nữa:

# %%
hoan_hao = torch.zeros(1, 10)
hoan_hao[0, 3] = 1.0
san = ham_loss(hoan_hao, torch.tensor([3]))
print(f"Loss thấp nhất có thể: {san:.2f}")

# %% [markdown]
# Đoán hoàn hảo mà loss vẫn 1,46. Vì vậy, bài toán mười lớp mà loss giảm rồi kẹt quanh 1,5 thì hãy tìm softmax thừa trước tiên.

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
ghi_ket_qua("Lab 2.4.2: AdamW che lỗi, SGD làm lộ lỗi", [
    f"- Số epoch: {SO_EPOCH}",
    "",
    "| bộ tối ưu | trường hợp | loss cuối | thẩm định |",
    "|---|---|---|---|",
    *[f"| {b} | {t} | {min(l):.2f} tới {max(l):.2f} | {min(d):.3f} tới {max(d):.3f} |"
      for b, t, l, d in ket_qua],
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
# Thêm vào `CA` một trường hợp có **cả hai** lỗi: `"cả hai lỗi": {"quen_xoa": True, "softmax_thua": True}`. Chạy lại. Với AdamW, điểm có đủ thấp để bạn nghi ngờ không?
