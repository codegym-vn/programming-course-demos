import pandas as pd
import thong_ke as tk

bang = pd.read_csv("gia-lap-da-lam-sach.csv")
nhom = [x for _, x in bang.groupby("nam_hoc").HT]

f = tk.anova(*nhom)
print("F =", round(f["F"], 2), "|", tk.viet_p(f["p"]),
      "| eta2 =", round(f["eta2"], 3))
w = tk.welch_anova(*nhom)
print("Welch F =", round(w["F"], 2), "|",
      tk.viet_p(w["p"]))

# Thử thêm welch=True: Games-Howell
tk.tukey(bang, "HT", "nam_hoc")
