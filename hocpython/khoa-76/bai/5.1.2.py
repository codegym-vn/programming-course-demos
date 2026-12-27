import pandas as pd
import statsmodels.formula.api as smf
import thong_ke as tk

bang = pd.read_csv("gia-lap-da-lam-sach.csv")

# C(...) báo cho máy: đây là nhóm, không phải số
mo_hinh = smf.ols(
    "HL ~ HI + HT + DL + C(gioi) + C(nam_hoc)",
    bang).fit()

print("Số phiếu dùng:", int(mo_hinh.nobs))
print("R bình phương:", round(mo_hinh.rsquared, 3))
print("Hiệu chỉnh:", round(mo_hinh.rsquared_adj, 3))
tk.bang_hoi_quy(mo_hinh)
