import numpy as np

phut = np.array([22, 45, 31, 50, 28, 36])
khu = np.array(
    ["Đông", "Đông", "Tây",
     "Đông", "Tây", "Tây"]
)

tre = phut > 35
print(tre)
print("Các đơn trễ:", phut[tre])
print("Số đơn trễ:", tre.sum())
print(f"Tỉ lệ trễ: {tre.mean():.0%}")

dong = khu == "Đông"
ca_hai = tre & dong
print("Trễ và ở Đông:", ca_hai.sum())
ti_le = tre[dong].mean()
print(f"Tỉ lệ trễ ở Đông: {ti_le:.0%}")
