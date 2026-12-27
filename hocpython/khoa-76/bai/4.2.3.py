import matplotlib.pyplot as plt
import pandas as pd
from scipy import stats

bang = pd.read_csv("gia-lap-da-lam-sach.csv")
tom = bang.groupby("nam_hoc")["HT"].agg(
    ["mean", "sem", "count"])

# Nửa khoảng tin cậy 95%
t = stats.t.ppf(0.975, tom["count"] - 1)
nua = t * tom["sem"]

plt.errorbar(tom.index, tom["mean"], nua,
             fmt="o", capsize=5)
plt.xticks([1, 2, 3, 4])
plt.xlabel("Năm học")
plt.ylabel("Hỗ trợ, thang 1 tới 5")
plt.title("Trung bình và khoảng tin cậy 95%")
plt.show()
