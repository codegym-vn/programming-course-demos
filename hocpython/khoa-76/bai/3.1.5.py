import pandas as pd
import thong_ke as tk

# Phiếu đã làm sạch, CHƯA đảo câu nào
bang = pd.read_csv("gia-lap-chua-dao.csv")
hi = bang[["HI1", "HI2", "HI3", "HI4"]].copy()

print("Alpha:", round(tk.alpha(hi), 3))
print(tk.bang_muc(hi).round(3))

# Cách 1: bỏ câu HI4
bo = hi.drop(columns="HI4")
print("Bỏ HI4:", round(tk.alpha(bo), 3))

# Cách 2: đảo câu HI4
hi["HI4"] = 6 - hi["HI4"]
print("Đảo HI4:", round(tk.alpha(hi), 3))
tk.bang_muc(hi)
