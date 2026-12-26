import numpy as np

d = np.genfromtxt(
    "don_giao.csv", delimiter=",",
    names=True, dtype=None,
    encoding="utf-8",
)
km, phut = d["km"], d["phut_giao"]
ngoai = d["khu_vuc"] == "Ngoại ô"
xa = km[ngoai].mean()
gan = km[~ngoai].mean()
print(f"km: {xa:.1f} và {gan:.1f}")

def so(ten, chon):
    a = phut[chon & ngoai]
    b = phut[chon & ~ngoai]
    chenh = a.mean() - b.mean()
    print(ten, f"chênh {chenh:.1f} phút,",
          f"{a.size} và {b.size} đơn")

so("Mọi đơn:", km > 0)
for thap in [2, 4, 6]:
    trong = (km >= thap) & (km < thap + 2)
    so(f"{thap}-{thap + 2} km:", trong)
