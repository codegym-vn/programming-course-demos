import numpy as np

khach = np.array(
    ["An", "Bình", "Chi", "Dũng",
     "Giang", "Hoa", "Khánh", "Lan"]
)

rng = np.random.default_rng(2027)
print("Rút 5, không hoàn lại:")
print(rng.choice(khach, 5, replace=False))
print("Rút 5, có hoàn lại:")
print(rng.choice(khach, 5))

# Tạo lại bộ sinh với cùng seed
rng = np.random.default_rng(2027)
print("Làm lại từ đầu, cùng seed:")
print(rng.choice(khach, 5, replace=False))

rng = np.random.default_rng(1)
print("Seed khác:")
print(rng.choice(khach, 5, replace=False))
