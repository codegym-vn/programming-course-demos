import pandas as pd
import thong_ke as tk

bang = pd.read_csv("gia-lap-da-lam-sach.csv")
cau = [t + str(i) for t in ("HI", "HT", "DL")
       for i in range(1, 5)]

tai, _ = tk.efa(bang[cau], 3, "varimax")
print("Varimax")
print(tai.round(2))

tai, tuong_quan = tk.efa(bang[cau], 3, "oblimin")
print("\nOblimin")
print(tai.round(2))
print("\nTương quan giữa các nhân tố")
tuong_quan
