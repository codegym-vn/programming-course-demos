"""So CSV với Parquet trên cùng 5 triệu dòng. Cần khoảng 350 MB ổ đĩa, xong tự xoá."""
import shutil
import sys
import time
from pathlib import Path

import duckdb

sys.stdout.reconfigure(encoding="utf-8")
TAM = Path(__file__).resolve().parent.parent / "tam"
TAM.mkdir(exist_ok=True)
kn = duckdb.connect()
kn.execute("set threads = 2")
kn.execute("set memory_limit = '1GB'")
kn.execute("set preserve_insertion_order = false")
print("Đang sinh 5 triệu dòng...")
kn.execute(f"""copy (
    select 'BX' || lpad(i::varchar, 8, '0') as ma_van_don,
        ['HN1','HN2','DN1','SG1','SG2','CT1'][1 + i % 6] as ma_buu_cuc,
        ['tao','dang_giao','da_giao','hoan'][1 + (i * 7) % 4] as trang_thai,
        timestamp '2026-01-01' + to_seconds(i * 6) as luc_xay_ra,
        (50 + (i * 7919) % 850) * 1000 as tien_thu_ho
    from range(5000000) t(i)) to '{(TAM / 'lon.csv').as_posix()}'""")
kn.execute(f"""copy (from '{(TAM / 'lon.csv').as_posix()}')
    to '{(TAM / 'lon.parquet').as_posix()}'""")
for ten in ("lon.csv", "lon.parquet"):
    t = time.perf_counter()
    tong = kn.execute(f"select sum(tien_thu_ho) from '{(TAM / ten).as_posix()}'").fetchone()[0]
    giay = time.perf_counter() - t
    print(f"{ten:12} {(TAM / ten).stat().st_size / 1e6:6.0f} MB"
          f"  cộng một cột {giay:.3f} giây  tổng {tong:,}")
kn.close()
shutil.rmtree(TAM)
