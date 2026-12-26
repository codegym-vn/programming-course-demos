import numpy as np

mot = np.array(
    [26, 28, 29, 29, 30, 30, 31, 31, 32, 34]
)
hai = np.array(
    [16, 18, 21, 25, 27, 29, 33, 38, 43, 50]
)
moc = [15, 20, 25, 30, 35, 40, 45, 50]

for ten, x in [("Một", mot), ("Hai", hai)]:
    print(f"Cửa hàng {ten}")
    dem, _ = np.histogram(x, bins=moc)
    for a, n in zip(moc, dem):
        print(f"  từ {a}: " + "o" * n)
    p25, p75 = np.percentile(x, [25, 75])
    print(f"  Trung bình: {x.mean():.1f}")
    print(f"  Lệch chuẩn: {x.std():.1f}")
    print(f"  P25-P75: {p25:.1f}-{p75:.1f}")
