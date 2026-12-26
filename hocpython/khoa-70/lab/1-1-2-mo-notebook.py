"""Lab 1.1.2: Mở notebook, in phiên bản, ghi kết quả

Bản chạy trên máy riêng, cùng nội dung với notebook.
Cần Python 3.11 trở lên. Cài thư viện (một dòng):

pip install torch torchvision scikit-learn --index-url https://download.pytorch.org/whl/cpu --extra-index-url https://pypi.org/simple

Chạy: python 1-1-2-mo-notebook.py
"""

# %% [markdown]
# # Mở notebook, in phiên bản, ghi kết quả
#
# **Khoá Deep learning với PyTorch, bài 1.1.** Xong bài này, bạn biết chắc máy mình chạy được mọi lab của khoá, và có file `ket-qua.md` đầu tiên.
#
# Mỗi khung màu xám là một **ô mã**. Bấm vào ô rồi nhấn `Shift + Enter` để chạy. Hãy chạy lần lượt từ trên xuống, đừng bỏ ô nào.

# %% [markdown]
# ## 1. Máy đang dùng phiên bản nào?
#
# Lần đầu chạy có thể phải chờ khoảng nửa phút để khởi động. Colab có sẵn PyTorch, **không cần cài thêm gì**.

# %%
import platform

import torch

# Khoá này thiết kế cho CPU, không cần GPU.
thiet_bi = "cpu"

print("Python  ", platform.python_version())
print("PyTorch ", torch.__version__)
print("Thiết bị", thiet_bi)

# %% [markdown]
# Ba dòng trên cần có mặt trong mọi báo cáo. Cùng một đoạn mã, bản PyTorch khác hoặc máy khác có thể cho kết quả lệch nhau một chút.
#
# Phần sau dấu `+`, nếu có, cho biết gói dành cho loại máy nào. Ví dụ `+cpu` là gói chỉ dùng CPU.

# %% [markdown]
# ## 2. PyTorch có tính đúng không?
#
# Ta cho PyTorch làm một phép tính mà bạn nhẩm được. Bảng `gia` ghi giá trà và bánh ở hai quán, đơn vị nghìn đồng. `mua` là số lượng: 2 li trà, 3 cái bánh.
#
# **Đoán trước khi chạy:** mỗi quán hết bao nhiêu tiền?

# %%
gia = torch.tensor([[20.0, 15.0],
                    [25.0, 10.0]])
mua = torch.tensor([2.0, 3.0])

tien = gia @ mua
print(tien)

# %% [markdown]
# Quán một: 20 × 2 + 15 × 3 = 85. Quán hai: 25 × 2 + 10 × 3 = 80.
#
# Dấu `@` là phép nhân ma trận với vectơ. Mỗi lớp của mạng nơ-ron cũng làm phép tính này, chỉ là với bảng số lớn hơn nhiều.

# %% [markdown]
# ## 3. Ghi kết quả ra file
#
# Lab nào trong khoá cũng kết thúc bằng việc ghi `ket-qua.md`. Bộ chấm chỉ đọc chữ, không chạy mã của bạn, nên kết quả phải nằm trong file này.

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
mot, hai = tien.tolist()
ghi_ket_qua("Lab 1.1.2: Mở notebook", [
    f"- Quán một: {mot:.0f} nghìn",
    f"- Quán hai: {hai:.0f} nghìn",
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
# Đổi `mua` thành 1 li trà và 5 cái bánh. Đoán hai số tiền, rồi chạy lại **từ ô đó xuống dưới**. File `ket-qua.md` có đổi theo không?
#
# ## Khi gặp trục trặc
#
# - `NameError: name 'gia' is not defined`: bạn bỏ qua một ô phía trên. Chọn **Runtime → Run all** để chạy lại từ đầu.
# - `ModuleNotFoundError: No module named 'torch'`: lỗi này chỉ gặp trên máy riêng. Trong cửa sổ dòng lệnh, chạy `pip install torch torchvision scikit-learn --index-url https://download.pytorch.org/whl/cpu --extra-index-url https://pypi.org/simple`.
# - Để máy nghỉ lâu, Colab ngắt phiên và mất hết biến. Mã của bạn vẫn còn, chỉ cần chạy lại từ đầu.
