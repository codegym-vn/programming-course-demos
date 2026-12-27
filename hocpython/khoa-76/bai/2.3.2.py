import numpy as np

# Dữ liệu GIẢ LẬP, điểm trung bình đặt là 3,4
rng = np.random.default_rng(2027)
n = 200_000
diem = rng.normal(3.4, 0.8, n)

# Người kém hài lòng hay bỏ trống hơn
kha_nang = np.where(diem < 3, 0.5, 0.1)
bo_trong = rng.random(n) < kha_nang
con = diem[~bo_trong]

print("Mọi người:", round(diem.mean(), 2))
print("Chỉ phiếu đủ:", round(con.mean(), 2))
print("Tỉ lệ bỏ trống:", round(bo_trong.mean(), 2))
