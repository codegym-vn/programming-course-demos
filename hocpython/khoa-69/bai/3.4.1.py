import numpy as np
rng = np.random.default_rng(2027)
sao = [1, 2, 3, 4, 5]
# 7.000 khách còn dùng, 3.000 khách đã bỏ
con = rng.choice(
    sao, 7_000, p=[.02, .05, .13, .4, .4]
)
bo = rng.choice(
    sao, 3_000, p=[.25, .3, .25, .15, .05]
)
moi_khach = np.concatenate([con, bo])
print(f"Số thật: {moi_khach.mean():.2f}")

def hoi(nhom, n):
    m = rng.choice(nhom, n, replace=False)
    se = m.std(ddof=1) / np.sqrt(n)
    tb = m.mean()
    print(f"  {n}: {tb:.2f}, SE {se:.2f}")

print("Chỉ hỏi khách còn dùng:")
for n in [50, 500, 5_000]:
    hoi(con, n)
print("Bốc từ mọi khách:")
hoi(moi_khach, 200)
