import pandas as pd
import thong_ke as tk

bang = pd.read_csv("gia-lap-da-lam-sach.csv")
nam = bang.loc[bang.gioi == "Nam", "HL"]
nu = bang.loc[bang.gioi == "Nữ", "HL"]
print("Trung bình:", round(nam.mean(), 2),
      "và", round(nu.mean(), 2))

w = tk.welch(nam, nu)
for ten, gia_tri in w.items():
    print(ten, "=", round(gia_tri, 3))

d = tk.cohen_d(nam, nu)
print("d =", round(d["d"], 2), "từ",
      round(d["thap"], 2), "tới", round(d["cao"], 2))
