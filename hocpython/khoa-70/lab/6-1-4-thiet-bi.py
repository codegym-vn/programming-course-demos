"""Lab 6.1.4: Chọn thiết bị, đo CPU và GPU

Bản chạy trên máy riêng, cùng nội dung với notebook.
Cần Python 3.11 trở lên. Cài thư viện (một dòng):

pip install torch torchvision scikit-learn --index-url https://download.pytorch.org/whl/cpu --extra-index-url https://pypi.org/simple

Chạy: python 6-1-4-thiet-bi.py
"""

# %% [markdown]
# # Chọn thiết bị, đo CPU và GPU
#
# **Khoá Deep learning với PyTorch, bài 6.1.** Cùng một đoạn mã chạy được trên CPU lẫn GPU. Máy bạn không có GPU thì notebook vẫn chạy trọn, chỉ có một cột số.
#
# Trên Colab, muốn thử GPU thì vào menu Runtime, chọn Change runtime type, chọn một GPU rồi chạy lại từ đầu. Khoá học không yêu cầu bước này.

# %%
import platform

import torch

# Khoá này thiết kế cho CPU, không cần GPU.
thiet_bi = "cpu"

print("Python  ", platform.python_version())
print("PyTorch ", torch.__version__)
print("Thiết bị", thiet_bi)

# %% [markdown]
# ## 1. Hỏi xem máy có gì

# %%
if torch.accelerator.is_available():
    gpu = torch.accelerator
    may = gpu.current_accelerator()
else:
    may = torch.device("cpu")
print("Thiết bị dùng được:", may.type)

# %% [markdown]
# `may.type` là `cuda` với GPU NVIDIA, `mps` với máy Mac chip Apple, `cpu` nếu không có GPU.
#
# ## 2. Đưa cả mạng và dữ liệu sang cùng một chỗ
#
# Quy tắc chỉ có một: **mạng và dữ liệu phải ở cùng thiết bị**. Có hai chỗ cần `.to(...)`: một lần cho mạng, và một lần cho mỗi batch.

# %%
import time
from torch import nn

def do_giay(tao_mang, anh, nhan, noi):
    torch.manual_seed(0)
    mang = tao_mang().to(noi)
    toi_uu = torch.optim.AdamW(
        mang.parameters(), lr=0.001)
    ham_loss = nn.CrossEntropyLoss()
    for lan in range(60):
        if lan == 10:     # bỏ 10 lần đầu
            cho(noi)
            bat_dau = time.perf_counter()
        a, b = anh.to(noi), nhan.to(noi)
        loss = ham_loss(mang(a), b)
        toi_uu.zero_grad()
        loss.backward()
        toi_uu.step()
    cho(noi)
    giay = time.perf_counter() - bat_dau
    return giay / 50 * 1000

def cho(noi):
    if noi.type != "cpu":
        torch.accelerator.synchronize()

# %% [markdown]
# GPU nhận việc rồi làm sau, nên phải gọi `synchronize()` để chờ nó làm xong. Quên bước này thì đồng hồ dừng sớm và GPU trông nhanh hơn thực tế.
#
# ## 3. Đo hai cỡ việc
#
# **Đoán trước:** GPU có nhanh hơn ở cả hai việc không?

# %%
def mang_nho():
    return nn.Sequential(
        nn.Linear(64, 64), nn.ReLU(),
        nn.Linear(64, 10))

def cnn_lon():
    return nn.Sequential(
        nn.Conv2d(3, 32, 3, padding=1),
        nn.ReLU(), nn.MaxPool2d(2),
        nn.Conv2d(32, 64, 3, padding=1),
        nn.ReLU(), nn.MaxPool2d(2),
        nn.AdaptiveAvgPool2d(4),
        nn.Flatten(), nn.Linear(1024, 10))

viec = {
    "mạng nhỏ, 32 mẫu":
        (mang_nho, torch.rand(32, 64)),
    "CNN, 64 ảnh 128x128":
        (cnn_lon,
         torch.rand(64, 3, 128, 128)),
}
cac_may = [torch.device("cpu")]
if may.type != "cpu":
    cac_may.append(may)
bang = []
for ten, (tao, anh) in viec.items():
    nhan = torch.randint(0, 10, (len(anh),))
    for noi in cac_may:
        ms = do_giay(tao, anh, nhan, noi)
        bang.append((ten, noi.type, ms))
        print(f"{ten}, {noi.type}:",
              f"{ms:.2f} ms")

# %% [markdown]
# Số ở đây là mili giây cho một lần chỉnh tham số. Máy đang bận việc khác thì số sẽ lệch, hãy chạy lại vài lần.
#
# ## 4. Quên chuyển dữ liệu
#
# Ô này chỉ báo lỗi khi máy có GPU.

# %%
if may.type == "cpu":
    print("Máy không có GPU: mạng và dữ liệu luôn cùng ở CPU.")
else:
    try:
        mang_nho().to(may)(torch.rand(1, 64))
    except RuntimeError as loi:
        print(str(loi)[:200])

# %% [markdown]
# ## 5. Lưu ở máy có GPU, nạp ở máy không có
#
# Tham số nằm trên GPU thì file cũng ghi nhớ chỗ đó. `map_location="cpu"` bảo PyTorch đưa mọi thứ về CPU khi nạp. Máy nào cũng nạp được, nên hãy luôn viết nó trong `du_doan.py`.

# %%
mang = mang_nho().to(may)
torch.save(mang.state_dict(), "thu.pt")

so = torch.load("thu.pt",
                map_location="cpu")
print("Nằm ở:", so["0.weight"].device)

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
ghi_ket_qua("Lab 6.1.4: Thiết bị", [
    f"- Thiết bị dùng được: {may.type}",
    "",
    "| việc | thiết bị | mili giây mỗi lần chỉnh |",
    "|---|---|---|",
    *[f"| {t} | {n} | {g:.2f} |" for t, n, g in bang],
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
# Đổi `torch.rand(32, 64)` thành `torch.rand(4096, 64)`. Số mẫu gấp 128 lần, thời gian trên CPU có gấp 128 lần không?
