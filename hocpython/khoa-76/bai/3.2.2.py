import pandas as pd
import thong_ke as tk

bang = pd.read_csv("gia-lap-da-lam-sach.csv")
cau = [t + str(i) for t in ("HI", "HT", "DL")
       for i in range(1, 5)]
doc_lap = bang[cau]

print("KMO:", round(tk.kmo(doc_lap), 3))
b = tk.bartlett(doc_lap)
print("Bartlett:", round(b["chi2"], 1),
      "| df", b["df"], "|", tk.viet_p(b["p"]))

# Trị riêng thật so với dữ liệu ngẫu nhiên
tk.so_ngau_nhien(doc_lap)
