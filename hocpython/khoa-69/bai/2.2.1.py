import numpy as np

d = np.genfromtxt(
    "don_giao.csv", delimiter=",",
    names=True, dtype=None,
    encoding="utf-8",
)
phut = d["phut_giao"]
print(f"Trung bình: {phut.mean():.1f} phút")

for p in [50, 90, 95]:
    v = np.percentile(phut, p)
    print(f"P{p}: {v:.1f} phút")

print("Nếu hứa giao trong:")
for hen in [30, 35, 40, 45]:
    dung = (phut <= hen).mean()
    print(f"  {hen} phút: kịp {dung:.1%}")
