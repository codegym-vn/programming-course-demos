import numpy as np

d = np.genfromtxt(
    "don_giao.csv", delimiter=",",
    names=True, dtype=None,
    encoding="utf-8",
)
phut = d["phut_giao"]
that = phut.mean()
print(f"Số thật: {that:.1f}")

rng = np.random.default_rng(2027)
trung = 0
for i in range(100):
    m = rng.choice(phut, 50, replace=False)
    bang = rng.choice(m, size=(2_000, 50))
    tb = bang.mean(axis=1)
    lo, hi = np.percentile(tb, [2.5, 97.5])
    if lo <= that <= hi:
        trung += 1
    else:
        print(f"Trượt {lo:.1f}-{hi:.1f}")
print(f"Trúng {trung} trên 100 khoảng")
