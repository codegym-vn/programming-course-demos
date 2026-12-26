import numpy as np

d = np.genfromtxt(
    "don_giao.csv", delimiter=",",
    names=True, dtype=None,
    encoding="utf-8",
)
km, phut = d["km"], d["phut_giao"]
he_so, dau = np.polyfit(km, phut, 1)
print(f"phút = {dau:.1f} + {he_so:.2f} x km")
print(f"Đơn 4 km: {dau + he_so * 4:.1f} phút")
print("km từ", km.min(), "đến", km.max())

# Rút lại theo cặp: km đi cùng phút
rng = np.random.default_rng(2027)
n = km.size
kq = np.zeros(5_000)
for lan in range(5_000):
    i = rng.integers(0, n, n)
    dg = np.polyfit(km[i], phut[i], 1)
    kq[lan] = dg[0]
lo, hi = np.percentile(kq, [2.5, 97.5])
print(f"95%: {lo:.2f} đến {hi:.2f} phút/km")
