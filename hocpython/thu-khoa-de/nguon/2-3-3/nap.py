"""Nạp vận đơn vào bảng thô.
Chạy lại không nhân đôi,
nguồn sai thì dừng và giữ nguyên kho.

uv run nap.py 2026-11-05
uv run nap.py 2026-11-01 2026-11-14
"""
import csv
import sys
from datetime import date, timedelta
from pathlib import Path

import duckdb

GOC = Path(__file__).resolve().parent
KHO = GOC / "kho.duckdb"
COT = ["ma_van_don", "ma_buu_cuc",
       "trang_thai", "luc_xay_ra",
       "tien_thu_ho"]


class NguonSai(Exception):
    """Nguồn không như đã hẹn."""


LOI = (NguonSai, duckdb.Error)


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
create table if not exists tho.phieu_gui (
    tep varchar,
    so_dong bigint,
    tong_tien bigint,
    ngay_tep date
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


def kiem_luoc_do(tep):
    with open(tep, encoding="utf-8") as f:
        that = next(csv.reader(f), [])
    if that != COT:
        thieu = set(COT) - set(that)
        thua = set(that) - set(COT)
        raise NguonSai(
            f"{tep.name} đổi cột."
            f"\nThiếu: {sorted(thieu)}"
            f"\nThừa: {sorted(thua)}"
            f"\nNhận: {that}")


def nap_danh_muc(kn, ngay, phieu):
    kn.execute(
        "create or replace table"
        " tho.buu_cuc as from read_csv(?)",
        [str(GOC / "du-lieu/buu_cuc.csv")])
    kn.execute(
        "delete from tho.phieu_gui"
        " where ngay_tep = ?", [ngay])
    kn.execute(
        "insert into tho.phieu_gui"
        " select *, ?::date"
        " from read_csv(?)",
        [ngay, str(phieu)])


def doi_chieu(kn, ngay):
    that = kn.execute(
        "select count(*), sum(tien_thu_ho)"
        " from tho.van_don"
        " where ngay_tep = ?", [ngay]
    ).fetchone()
    khai = kn.execute(
        "select so_dong, tong_tien"
        " from tho.phieu_gui"
        " where tep = 'van_don'"
        " and ngay_tep = ?", [ngay]
    ).fetchone()
    if that != khai:
        raise NguonSai(
            f"lệch phiếu gửi: khai {khai},"
            f" nạp được {that} (dòng, tiền)")
    return that[0]


def nap(ngay):
    dl = GOC / "du-lieu"
    tep = dl / f"van_don_{ngay}.csv"
    phieu = dl / f"phieu_gui_{ngay}.csv"
    for t in (tep, phieu):
        if not t.exists():
            raise NguonSai(
                f"chưa có {t.name}")
    kiem_luoc_do(tep)
    with duckdb.connect(str(KHO)) as kn:
        kn.execute("begin")
        kn.execute(TAO_BANG)
        nap_danh_muc(kn, ngay, phieu)
        kn.execute(
            "delete from tho.van_don"
            " where ngay_tep = ?", [ngay])
        kn.execute(CHEN, [ngay, str(tep)])
        so = doi_chieu(kn, ngay)
        kn.execute("commit")
        return so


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
        try:
            print(ngay, nap(ngay), "dòng")
        except LOI as loi:
            print(ngay, "DỪNG:")
            dong = str(loi).splitlines()
            for d in dong[:4]:
                print("  ", d)
            sys.exit(1)
