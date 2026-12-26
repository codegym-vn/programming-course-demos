import numpy as np

rng = np.random.default_rng(2027)
mau = np.array(
    [22, 25, 27, 30, 31, 34, 41, 54]
)
print("Mẫu gốc:", mau)
print("Trung bình:", mau.mean())

print("Ba lần rút lại:")
for lan in range(3):
    lai = rng.choice(mau, size=mau.size)
    print(np.sort(lai), lai.mean())

# Mỗi dòng của bảng là một lần rút lại
n = mau.size
bang = rng.choice(mau, size=(10_000, n))
tb = bang.mean(axis=1)
print("Kích thước bảng:", bang.shape)
print("Số trung bình thu được:", tb.size)
print(f"Thấp nhất: {tb.min():.1f}")
print(f"Cao nhất: {tb.max():.1f}")
print(f"Độ lệch chuẩn: {tb.std():.2f}")
