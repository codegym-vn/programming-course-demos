"""Lab 1.4.1: Dự đoán phí giao hàng: viết tay rồi dùng torch.optim

Bản chạy trên máy riêng, cùng nội dung với notebook.
Cần Python 3.11 trở lên. Cài thư viện (một dòng):

pip install torch torchvision scikit-learn --index-url https://download.pytorch.org/whl/cpu --extra-index-url https://pypi.org/simple

Chạy: python 1-4-1-phi-giao-hang.py
"""

# %% [markdown]
# # Dự đoán phí giao hàng
#
# **Khoá Deep learning với PyTorch, bài 1.4.** Từ 50 đơn cũ, máy tự tìm ra giá mỗi km và phí mở đơn. Ta viết tay trước, rồi thay bằng công cụ của PyTorch. Cả notebook chạy xong trong vài giây.

# %%
import platform

import torch

# Khoá này thiết kế cho CPU, không cần GPU.
thiet_bi = "cpu"

print("Python  ", platform.python_version())
print("PyTorch ", torch.__version__)
print("Thiết bị", thiet_bi)

# %% [markdown]
# ## 1. Năm mươi đơn cũ
#
# Dữ liệu tự sinh: phí = 3 nghìn mỗi km + 15 nghìn, cộng chút lệch ngẫu nhiên. Vì tự sinh nên ta biết đáp án là 3 và 15, và kiểm được máy học đúng hay sai. Máy thì chỉ được thấy `km` và `phi`.

# %%
def tao_don(seed):
    torch.manual_seed(seed)
    km = torch.linspace(0, 10, 50)
    km = km.unsqueeze(1)
    phi = 3 * km + 15 + torch.randn(50, 1)
    return km, phi

def tinh_loss(doan, that):
    assert doan.shape == that.shape
    return ((doan - that) ** 2).mean()

km, phi = tao_don(seed=0)
trung_binh = phi.mean()
moc = tinh_loss(
    trung_binh.expand(50, 1), phi)
print(f"Phí trung bình: {trung_binh:.1f}")
print(f"Loss của mốc:   {moc:.1f}")

# %% [markdown]
# **Mốc** là cách đoán đơn giản nhất: đơn nào cũng đoán bằng phí trung bình. Máy học xong mà không hơn mốc này thì chưa học được gì.
#
# ## 2. Viết tay

# %%
def hoc_tay(km, phi, toc_do, so_buoc=1000):
    a = torch.zeros(1, requires_grad=True)
    b = torch.zeros(1, requires_grad=True)
    cac_loss = []
    for buoc in range(so_buoc):
        doan = a * km + b
        loss = tinh_loss(doan, phi)
        loss.backward()
        with torch.no_grad():
            a -= toc_do * a.grad
            b -= toc_do * b.grad
        a.grad = None
        b.grad = None
        cac_loss.append(loss.item())
    return a.item(), b.item(), cac_loss

a, b, cac_loss = hoc_tay(km, phi, 0.02)
for buoc in (1, 10, 100, 1000):
    print(f"bước {buoc:4d}  "
          f"loss {cac_loss[buoc - 1]:6.2f}")
print(f"giá mỗi km {a:.2f}, mở đơn {b:.2f}")

# %% [markdown]
# ## 3. Để `torch.optim` chỉnh số
#
# `SGD` là cách chỉnh bạn vừa viết tay: lấy số cũ trừ đi tốc độ học nhân độ dốc. `lr` là tốc độ học (learning rate).

# %%
def hoc_optim(km, phi, toc_do, so_buoc=1000):
    a = torch.zeros(1, requires_grad=True)
    b = torch.zeros(1, requires_grad=True)
    toi_uu = torch.optim.SGD(
        [a, b], lr=toc_do)
    for buoc in range(so_buoc):
        doan = a * km + b
        loss = tinh_loss(doan, phi)
        toi_uu.zero_grad()
        loss.backward()
        toi_uu.step()
    return a.item(), b.item(), loss.item()

a, b, loss = hoc_optim(km, phi, 0.02)
print(f"giá mỗi km {a:.2f}, mở đơn {b:.2f}")
print(f"loss {loss:.2f}")
print(f"đơn 7 km: {a * 7 + b:.1f} nghìn")

# %% [markdown]
# ## 4. Con số này có đáng tin không?
#
# Ta lặp lại với năm bộ đơn khác nhau. Mỗi lần, đo cả trên 50 đơn **mới** mà máy chưa thấy lúc học.

# %%
gia, mo_don, don_moi = [], [], []
for seed in range(5):
    km, phi = tao_don(seed)
    a, b, _ = hoc_optim(km, phi, 0.02)
    km_moi, phi_moi = tao_don(seed + 100)
    loss = tinh_loss(a * km_moi + b, phi_moi)
    gia.append(a)
    mo_don.append(b)
    don_moi.append(loss.item())

for ten, so in (("giá mỗi km", gia),
                ("mở đơn", mo_don),
                ("loss, đơn mới", don_moi)):
    print(f"{ten}: {min(so):.2f}"
          f" tới {max(so):.2f}")

# %% [markdown]
# ## 5. Tốc độ học
#
# Vẫn 50 đơn đầu tiên, vẫn 1.000 bước. Chỉ đổi tốc độ học.

# %%
km, phi = tao_don(seed=0)
bang = []
for toc_do in (0.001, 0.02, 0.035):
    _, _, ls = hoc_tay(km, phi, toc_do)
    so = [ls[i] for i in (0, 1, 9, 999)]
    bang.append((toc_do, so))
    print(f"tốc độ học {toc_do}")
    print("  ", *[f"{x:.0f}" for x in so])

# %% [markdown]
# Bốn cột là loss ở bước 1, 2, 10 và 1.000. `nan` nghĩa là "không phải một số": các con số lớn tới mức máy không ghi nổi nữa.
#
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
ghi_ket_qua("Lab 1.4.1: Dự đoán phí giao hàng", [
    f"- Mốc đoán trung bình: loss {moc:.1f}",
    f"- Giá mỗi km, 5 seed: {min(gia):.2f} tới {max(gia):.2f}",
    f"- Phí mở đơn, 5 seed: {min(mo_don):.2f} tới {max(mo_don):.2f}",
    f"- Loss trên đơn mới, 5 seed: {min(don_moi):.2f} tới {max(don_moi):.2f}",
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
# Ở mục 1, xoá dòng `assert` rồi thêm dòng `phi = phi.squeeze(1)` ngay sau `km, phi = tao_don(seed=0)`. Chạy lại ô đó và ô ở mục 2. Máy tìm ra giá mỗi km là bao nhiêu? Loss cuối có gần mốc không?
