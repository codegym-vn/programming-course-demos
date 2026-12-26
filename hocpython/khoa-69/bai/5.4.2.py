import numpy as np

rng = np.random.default_rng(2027)
LAN = 10_000
n = 200 * np.arange(1, 11)

def chenh_10_lan_nhin():
    # Mỗi lần nhìn có thêm 200 khách/nhóm
    # Hai nhóm giống hệt: cùng tỉ lệ 10%
    co = (LAN, 10)
    a = rng.binomial(200, 0.1, co)
    b = rng.binomial(200, 0.1, co)
    a = a.cumsum(axis=1) / n
    b = b.cumsum(axis=1) / n
    return np.abs(b - a)

# Mốc của từng lần nhìn, ứng với mức 5%
moc = np.percentile(
    chenh_10_lan_nhin(), 95, axis=0)
vuot = chenh_10_lan_nhin() > moc
cuoi = vuot[:, -1].mean()
trom = vuot.any(axis=1).mean()
print(f"Chỉ nhìn lần cuối: {cuoi:.1%}")
print(f"Dừng khi thấy vượt: {trom:.1%}")
