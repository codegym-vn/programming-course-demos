import statistics
import numpy as np

phut = [21, 24, 27, 30, 34, 39, 45, 58]

print("statistics:")
print(statistics.quantiles(phut, n=4))
print("NumPy:")
print(np.percentile(phut, [25, 50, 75]))

print("NumPy, đổi method:")
for ten in ["linear", "weibull"]:
    q = np.quantile(
        phut, [0.25, 0.5, 0.75], method=ten
    )
    print(ten, q)
