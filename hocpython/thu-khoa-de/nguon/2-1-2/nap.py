"""Nạp vận đơn vào bảng thô.

uv run nap.py 2026-11-05
uv run nap.py 2026-11-01 2026-11-14
"""
import sys
from datetime import date, timedelta
from pathlib import Path

import duckdb

GOC = Path(__file__).resolve().parent
KHO = GOC / "kho.duckdb"

TAO_BANG = """
create schema if not exists tho;
create table if not exists tho.van_don (
    ma_van_don varchar,
    ma_buu_cuc varchar,
    trang_thai varchar,
    luc_xay_ra varchar,
    tien_thu_ho bigint,
    ngay_tep date,
    nap_luc timestamptz
);
"""
CHEN = """
insert into tho.van_don
select *, ?::date, now()
from read_csv(?, header = true, columns = {
    'ma_van_don': 'varchar',
    'ma_buu_cuc': 'varchar',
    'trang_thai': 'varchar',
    'luc_xay_ra': 'varchar',
    'tien_thu_ho': 'bigint'
})
"""


def nap(ngay):
    tep = GOC / f"du-lieu/van_don_{ngay}.csv"
    with duckdb.connect(str(KHO)) as kn:
        kn.execute(TAO_BANG)
        kn.execute(CHEN, [ngay, str(tep)])
        return kn.execute(
            "select count(*)"
            " from tho.van_don"
            " where ngay_tep = ?", [ngay]
        ).fetchone()[0]


def cac_ngay(tu, den=None):
    tu = date.fromisoformat(tu)
    if den:
        den = date.fromisoformat(den)
    else:
        den = tu
    so = (den - tu).days + 1
    return [str(tu + timedelta(days=i))
            for i in range(so)]


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    for ngay in cac_ngay(*sys.argv[1:]):
        print(ngay, nap(ngay), "dòng")
