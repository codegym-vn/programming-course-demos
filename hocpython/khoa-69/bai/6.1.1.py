import numpy as np

d = np.genfromtxt(
    "don_giao.csv", delimiter=",",
    names=True, dtype=None,
    encoding="utf-8",
)
km, phut = d["km"], d["phut_giao"]
print("km và phút giao:")
print(np.corrcoef(km, phut).round(2))

def r(x, y):
    return np.corrcoef(x, y)[0, 1]

r_sao = r(phut, d["so_sao"])
r_tien = r(phut, d["gia_tri"])
print(f"phút và số sao: {r_sao:.2f}")
print(f"phút và giá trị: {r_tien:.2f}")
# Năm quán: km tới trung tâm, đơn mỗi giờ
xa = np.array([1, 2, 3, 4, 20])
don = np.array([5, 3, 4, 2, 30])
r_bon = r(xa[:4], don[:4])
print(f"Bốn quán đầu: {r_bon:.2f}")
print(f"Cả năm quán: {r(xa, don):.2f}")
