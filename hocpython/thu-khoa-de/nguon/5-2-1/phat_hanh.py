"""Ghi báo cáo một ngày ra bao-cao/NGAY.md.

uv run phat_hanh.py 2026-11-04

Chỉ gọi sau khi mọi kiểm tra đã qua.
"""
import sys
from pathlib import Path

import duckdb

GOC = Path(__file__).resolve().parent
KHO = GOC / "kho.duckdb"
NHIN_LAI = 3


def lay_so(ngay):
    with duckdb.connect(
            str(KHO), read_only=True) as kn:
        dong = kn.execute(
            "select ma_buu_cuc, don_tao,"
            " don_giao, tien_thu"
            " from main_bao_cao.bao_cao_ngay"
            " where ngay_vn = ? order by 1",
            [ngay]).fetchall()
        toi = kn.execute(
            "select max(ngay_tep)"
            " from tho.van_don"
        ).fetchone()[0]
    return dong, toi


def soan(ngay, dong, toi):
    don = sum(d[2] for d in dong)
    tien = sum(d[3] for d in dong)
    ra = [f"# Báo cáo {ngay}", "",
          f"Giao {don} đơn,"
          f" thu {tien:,} đồng.", "",
          f"Tính tới tệp ngày {toi}. Số"
          f" còn có thể đổi trong {NHIN_LAI}"
          " ngày tới vì có đơn báo muộn.",
          "",
          "| Bưu cục | Tạo | Giao | Tiền |",
          "|---|---|---|---|"]
    ra += [f"| {a} | {b} | {c} | {d:,} |"
           for a, b, c, d in dong]
    return "\n".join(ra) + "\n"


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    ngay = sys.argv[1]
    dong, toi = lay_so(ngay)
    if not dong:
        print(f"Không có số ngày {ngay}:"
              " không phát hành")
        sys.exit(1)
    tep = GOC / "bao-cao" / f"{ngay}.md"
    tep.parent.mkdir(exist_ok=True)
    tep.write_text(soan(ngay, dong, toi),
                   encoding="utf-8")
    print("Đã ghi", tep.name)
