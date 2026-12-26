import numpy as np

d = np.genfromtxt(
    "don_giao.csv", delimiter=",",
    names=True, dtype=None,
    encoding="utf-8",
)
phut = d["phut_giao"]
rng = np.random.default_rng(2027)

# 10.000 mẫu, mỗi mẫu 8 đơn
bang = rng.choice(phut, size=(10_000, 8))
tb = bang.mean(axis=1)
print("Ba trung bình đầu:", tb[:3])
print(f"Độ lệch chuẩn: {phut.std():.2f}")
print(f"Của trung bình: {tb.std():.2f}")

# Ngoài đời: chỉ có một mẫu 8 đơn
mau = np.array(
    [22, 25, 27, 30, 31, 34, 41, 54]
)
s = mau.std(ddof=1)
se = s / np.sqrt(mau.size)
print(f"Một mẫu: {s:.2f}, SE {se:.2f}")
