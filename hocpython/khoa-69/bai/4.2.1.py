import numpy as np

d = np.genfromtxt(
    "don_giao.csv", delimiter=",",
    names=True, dtype=None,
    encoding="utf-8",
)
gia = d["gia_tri"]
rng = np.random.default_rng(2027)
n = gia.size
bang = rng.choice(gia, size=(10_000, n))
tb = bang.mean(axis=1)
tv = np.median(bang, axis=1)
p90 = np.percentile(bang, 90, axis=1)

def in_khoang(ten, so, kq):
    lo, hi = np.percentile(kq, [2.5, 97.5])
    print(f"{ten}: {so:.1f}")
    print(f"  95%: {lo:.1f} đến {hi:.1f}")

in_khoang("Trung bình", gia.mean(), tb)
in_khoang("Trung vị", np.median(gia), tv)
goc = np.percentile(gia, 90)
in_khoang("P90", goc, p90)
