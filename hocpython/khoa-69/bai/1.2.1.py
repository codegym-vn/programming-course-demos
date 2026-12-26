import numpy as np

# Giá 5 đơn, nghìn đồng
gia = [45, 60, 38, 95, 72]

# Cách cũ: danh sách và vòng lặp
moi = []
for g in gia:
    moi.append(g + 15)
print("Danh sách:", moi)

# Cách mới: mảng
m = np.array(gia)
print("Mảng:", m + 15)

# Mỗi đơn một mức phí giao
phi = np.array([15, 15, 20, 25, 10])
print("Cộng hai mảng:", m + phi)

print("Số đơn:", m.size)
print("Tổng:", m.sum())
print("Trung bình:", m.mean())
