import numpy as np

d = np.genfromtxt(
    "don_giao.csv", delimiter=",",
    names=True, dtype=None,
    encoding="utf-8",
)
phut = d["phut_giao"]

for n in [5, 20, 100, 1200]:
    x = phut[:n]
    a = x.std(ddof=0)   # chia cho n
    b = x.std(ddof=1)   # chia cho n - 1
    thap = 1 - a / b
    print(f"{n} đơn đầu tiên")
    print(f"  chia n:     {a:.2f}")
    print(f"  chia n - 1: {b:.2f}")
    print(f"  thấp hơn {thap:.1%}")
