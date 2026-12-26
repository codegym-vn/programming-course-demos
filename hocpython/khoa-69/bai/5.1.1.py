import numpy as np

rng = np.random.default_rng(2027)
# 1 là có đặt, 0 là không đặt
a = np.repeat([1, 0], [92, 708])
b = np.repeat([1, 0], [116, 684])
ti_a, ti_b = a.mean(), b.mean()
chenh = ti_b - ti_a
print(f"A: {ti_a:.1%}, B: {ti_b:.1%}")
print(f"Chênh: {chenh * 100:.1f} điểm")
print(f"So với A: tăng {chenh / ti_a:.0%}")

# Mỗi lần: rút lại cả hai nhóm rồi trừ
LAN = 10_000
lai_a = rng.choice(a, size=(LAN, a.size))
lai_b = rng.choice(b, size=(LAN, b.size))
tb_a = lai_a.mean(axis=1)
tb_b = lai_b.mean(axis=1)
kq = (tb_b - tb_a) * 100
lo, hi = np.percentile(kq, [2.5, 97.5])
print(f"95%: {lo:.1f} đến {hi:.1f} điểm")
