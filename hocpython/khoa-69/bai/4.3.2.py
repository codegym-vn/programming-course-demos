import numpy as np

rng = np.random.default_rng(2027)
# Dữ liệu lệch mạnh, ta biết trước số thật
that = 100 * np.exp(0.5)
print(f"Trung bình thật: {that:.1f}")

HAI_DAU = [2.5, 97.5]

def ti_le(n):
    trung = 0
    for i in range(1_000):
        m = rng.lognormal(np.log(100), 1, n)
        bang = rng.choice(m, size=(500, n))
        tb = bang.mean(axis=1)
        lo, hi = np.percentile(tb, HAI_DAU)
        if lo <= that <= hi:
            trung += 1
    return trung / 1_000

for n in [10, 30, 100]:
    print(f"n = {n}: trúng {ti_le(n):.1%}")
