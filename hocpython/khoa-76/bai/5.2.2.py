import matplotlib.pyplot as plt
import pandas as pd
import statsmodels.formula.api as smf
import thong_ke as tk

bang = pd.read_csv("gia-lap-da-lam-sach.csv")
mo_hinh = smf.ols(
    "HL ~ HI + HT + DL + C(gioi) + C(nam_hoc)",
    bang).fit()

for ten, so in tk.kiem_phan_du(mo_hinh).items():
    print(ten, "=", round(so, 3))
print(tk.vif(bang[["HI", "HT", "DL"]]).round(2))

plt.scatter(mo_hinh.fittedvalues, mo_hinh.resid, s=9)
plt.axhline(0, color="gray")
plt.xlabel("Giá trị dự báo")
plt.ylabel("Phần dư")
plt.show()
