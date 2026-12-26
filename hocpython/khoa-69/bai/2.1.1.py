import numpy as np

d = np.genfromtxt(
    "don_giao.csv", delimiter=",",
    names=True, dtype=None,
    encoding="utf-8",
)
gia = d["gia_tri"]
tb = gia.mean()
print("Số đơn:", gia.size)
print(f"Trung bình: {tb:.1f}")
print("Trung vị:", np.median(gia))
duoi = (gia < tb).mean()
print(f"Thấp hơn trung bình: {duoi:.1%}")
print("Đơn lớn nhất:", gia.max())

BO = 12
con = np.sort(gia)[:gia.size - BO]
print(f"Bỏ {BO} đơn lớn nhất:")
print(f"  Trung bình: {con.mean():.1f}")
print("  Trung vị:", np.median(con))
