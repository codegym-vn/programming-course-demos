import numpy as np

# 12 tháng, mỗi tháng 250 triệu đồng
dong = [250_000_000] * 12
print("Tổng đúng:", sum(dong))

m = np.array(dong)
print("Kiểu số:", m.dtype)
print("NumPy cộng ra:", m.sum())

# Cách 1: ghi bằng nghìn đồng
nghin = np.array([250_000] * 12)
print("Nghìn đồng:", nghin.sum())

# Cách 2: chọn kiểu số rộng hơn
rong = np.array(dong, dtype=np.int64)
print("Kiểu int64:", rong.sum())
