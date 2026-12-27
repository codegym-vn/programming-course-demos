import pandas as pd
import statsmodels.formula.api as smf
import thong_ke as tk

# Dữ liệu GIẢ LẬP, không phải người thật
bang = pd.read_csv("gia-lap-da-lam-sach.csv")
print("Số phiếu:", len(bang))

cau = ["HI1", "HI2", "HI3", "HI4"]
print("Alpha thang hữu ích:",
      round(tk.alpha(bang[cau]), 3))

nam = bang.loc[bang.gioi == "Nam", "HL"]
nu = bang.loc[bang.gioi == "Nữ", "HL"]
print("Nam và nữ:", tk.viet_p(tk.welch(nam, nu)["p"]))

mo_hinh = smf.ols("HL ~ HI + HT + DL", bang).fit()
print("R bình phương:", round(mo_hinh.rsquared, 3))
tk.bang_hoi_quy(mo_hinh)
