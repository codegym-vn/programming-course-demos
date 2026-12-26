import numpy as np

rng = np.random.default_rng(2027)
LAN = 10_000

def chenh(n, ti_a, ti_b):
    a = rng.binomial(n, ti_a, LAN) / n
    b = rng.binomial(n, ti_b, LAN) / n
    return np.abs(b - a)

for n in [300, 600, 1_200, 2_000]:
    # Thế giới 1: hai trang như nhau
    may_rui = chenh(n, 0.135, 0.135)
    moc = np.percentile(may_rui, 95)
    # Thế giới 2: B hơn thật 3 điểm
    that = chenh(n, 0.12, 0.15)
    ti_le = (that > moc).mean()
    print(f"n = {n}: phát hiện {ti_le:.0%}")
