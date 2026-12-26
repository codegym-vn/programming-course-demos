import numpy as np

d = np.genfromtxt(
    "don_giao.csv", delimiter=",",
    names=True, dtype=None,
    encoding="utf-8",
)
print("Số đơn:", d.size)

# Hai giá trị đầu của mỗi cột
for ten in d.dtype.names:
    print(ten, d[ten][:2])

phut = d["phut_giao"]
print(f"Phút giao TB: {phut.mean():.1f}")

ngoai = d["khu_vuc"] == "Ngoại ô"
print("Đơn ở Ngoại ô:", ngoai.sum())
