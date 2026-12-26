"""Sống lại 14 đêm: mỗi đêm nạp một tệp rồi chạy dbt, giống lúc vận hành thật.

uv run lab/4-2-3-tung-dem.py       dùng số ngày nhìn lại ghi trong model
uv run lab/4-2-3-tung-dem.py 1     thử nhìn lại 1 ngày

Kho cũ bị xoá và làm lại từ đầu. Mất khoảng nửa phút.
"""
import os
import sys
from pathlib import Path

GOC = Path(__file__).resolve().parent.parent
os.chdir(GOC)
sys.path.insert(0, str(GOC))
sys.stdout.reconfigure(encoding="utf-8")

import duckdb
from dbt.cli.main import dbtRunner

import nap

nap.KHO.unlink(missing_ok=True)
them = ["--vars", "{nhin_lai: %d}" % int(sys.argv[1])] if len(sys.argv) > 1 else []
chay = dbtRunner()
for ngay in nap.cac_ngay("2026-11-01", "2026-11-14"):
    dong = nap.nap(ngay)
    kq = chay.invoke(["run", "--quiet", *them])
    if not kq.success:
        sys.exit(f"dbt run hỏng ở đêm {ngay}")
    print(ngay, f"nạp {dong} dòng, dbt run xong")
with duckdb.connect(str(nap.KHO)) as kn:
    co = kn.execute("select sum(don_giao) from main_bao_cao.bao_cao_ngay").fetchone()[0]
    du = kn.execute("select count(*) from main_sach.stg_cap_nhat"
                    " where trang_thai = 'da_giao'").fetchone()[0]
print(f"Báo cáo cộng dồn có {co} đơn giao, tính lại từ đầu có {du} đơn")
