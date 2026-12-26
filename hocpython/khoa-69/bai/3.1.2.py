import numpy as np

rng = np.random.default_rng(2027)

def mot_ngay():
    # Mỗi khách có 12% khả năng đặt món
    dat = rng.random(200) < 0.12
    return int(dat.sum())

print("Số đơn của năm ngày đầu:")
for i in range(5):
    print(mot_ngay())

print("Tỉ lệ ngày có từ 30 đơn:")
for so_ngay in [20, 200, 2_000, 20_000]:
    dem = 0
    for i in range(so_ngay):
        if mot_ngay() >= 30:
            dem += 1
    p = dem / so_ngay
    print(f"{so_ngay} ngày: {p:.1%}")
