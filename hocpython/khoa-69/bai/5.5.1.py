import numpy as np

rng = np.random.default_rng(2027)
LAN, NHOM, n = 10_000, 20, 5_000

def chenh():
    # A và B giống hệt: cùng tỉ lệ 12%
    a = rng.binomial(n, 0.12, (LAN, NHOM))
    b = rng.binomial(n, 0.12, (LAN, NHOM))
    return np.abs(b - a) / n * 100

moc = np.percentile(chenh(), 95)
vuot = chenh() > moc
print(f"Một phép so: {vuot.mean():.1%}")

print("Số nhóm trúng ở 10 báo cáo đầu:")
print(vuot[:10].sum(axis=1))
co = vuot.any(axis=1).mean()
print(f"Trúng ít nhất một: {co:.0%}")
