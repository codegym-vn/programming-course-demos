import pandas as pd
import thong_ke as tk

bang = pd.read_csv("gia-lap-da-lam-sach.csv")
THANG = ["HI", "HT", "DL", "HL"]

# Bảng 1: đặc điểm mẫu
b1 = bang["gioi"].value_counts().to_frame("n")
b1["phan_tram"] = 100 * b1["n"] / len(bang)

# Bảng 2: trung bình và độ lệch chuẩn
b2 = bang[THANG].agg(["mean", "std"]).T

# Bảng 3: so các năm học
b3 = tk.tukey(bang, "HT", "nam_hoc")
b3["p"] = b3["p"].map(tk.viet_p)

for so, b in enumerate([b1, b2, b3], 1):
    ten = f"ra/bang-{so}.html"
    b.to_html(ten, encoding="utf-8-sig",
              float_format=tk.viet_so)
    print("Đã xuất", ten)
b2
