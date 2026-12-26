import numpy as np

rng = np.random.default_rng(2027)
a = np.repeat([1, 0], [92, 708])
b = np.repeat([1, 0], [116, 684])
chenh = b.mean() - a.mean()
print(f"Chênh thật: {chenh * 100:.1f} điểm")

# Trộn chung rồi chia lại ngẫu nhiên
chung = np.concatenate([a, b])
LAN = 10_000
kq = np.zeros(LAN)
for i in range(LAN):
    xao = rng.permutation(chung)
    xa, xb = xao[:800], xao[800:]
    kq[i] = xb.mean() - xa.mean()

print("Năm lần xáo đầu, đơn vị điểm:")
print(np.round(kq[:5] * 100, 1))
dem = (np.abs(kq) >= abs(chenh)).sum()
print("Số lần chênh từ mức thật:", dem)
p = (dem + 1) / (LAN + 1)
print(f"p-value: {p:.3f}")
