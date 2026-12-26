import numpy as np

d = np.genfromtxt(
    "don_giao.csv", delimiter=",",
    names=True, dtype=None,
    encoding="utf-8",
)
rng = np.random.default_rng(2027)

def rut_tb(cot, n):
    bang = rng.choice(d[cot], (5_000, n))
    return bang.mean(axis=1)

for n in [25, 100, 400]:
    tb = rut_tb("phut_giao", n)
    print(f"SE, {n} đơn: {tb.std():.2f}")

for n in [10, 400]:
    tb = rut_tb("gia_tri", n)
    dem, moc = np.histogram(tb, bins=9)
    print(f"Giá trị đơn, mẫu {n} đơn:")
    for i in range(9):
        ve = "#" * int(dem[i] / 70)
        print(f"{moc[i]:4.0f} |{ve}")
