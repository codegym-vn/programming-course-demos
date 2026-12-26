import numpy as np
rng = np.random.default_rng(2027)
LAN = 10_000

def so_sanh(n, dat_a, dat_b):
    chenh = (dat_b - dat_a) / n
    tong = dat_a + dat_b
    # Xáo nhãn: bao nhiêu đơn rơi vào B?
    xb = rng.hypergeometric(
        tong, 2 * n - tong, n, LAN)
    kq = (xb - (tong - xb)) / n
    dem = (np.abs(kq) >= abs(chenh)).sum()
    p = (dem + 1) / (LAN + 1)
    # Bootstrap từng nhóm
    lb = rng.binomial(n, dat_b / n, LAN) / n
    la = rng.binomial(n, dat_a / n, LAN) / n
    kq = (lb - la) * 100
    lo, hi = np.percentile(kq, [2.5, 97.5])
    print(f"Mỗi nhóm {n} khách")
    print(f"  Chênh {chenh * 100:.1f} điểm")
    print(f"  95%: {lo:.2f} đến {hi:.2f}")
    print(f"  p = {p:.4f}")
so_sanh(500_000, 60_000, 61_000)
so_sanh(200, 24, 34)
