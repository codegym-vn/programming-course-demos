import numpy as np

rng = np.random.default_rng(2027)

def rut_bang(so_ngay, so_ca):
    # 1 là bé trai, 0 là bé gái
    return rng.choice(
        [0, 1], size=(so_ngay, so_ca)
    )

nho = rut_bang(365, 15)
print("Kích thước bảng:", nho.shape)
print("Ngày đầu tiên:")
print(nho[0])
ti_le = nho.mean(axis=1)
print("Ba tỉ lệ đầu:", ti_le[:3].round(2))
print("Số tỉ lệ:", ti_le.size)

print("Số ngày trên 60% bé trai:")
print("  15 ca:", (ti_le > 0.6).sum())
lon = rut_bang(365, 45)
ti_le = lon.mean(axis=1)
print("  45 ca:", (ti_le > 0.6).sum())
