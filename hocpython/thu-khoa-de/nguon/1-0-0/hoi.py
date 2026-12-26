"""Hỏi SQL trên kho.duckdb hoặc thẳng trên tệp CSV.

uv run hoi.py "select count(*) from 'du-lieu/van_don_2026-11-05.csv'"
uv run hoi.py lab/1-3-1-dem.sql
uv run hoi.py lab/1-2-1-luu-kho.sql --ghi

Mặc định chỉ đọc kho. Thêm --ghi khi câu lệnh tạo hay sửa bảng.
Giờ có múi giờ được hiện theo UTC; đổi bằng --mui-gio Asia/Ho_Chi_Minh.
"""
import argparse
import sys
from pathlib import Path

import duckdb

GOC = Path(__file__).resolve().parent
KHO = GOC / "kho.duckdb"


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    p = argparse.ArgumentParser(description="Hỏi SQL trên kho Bến Xanh")
    p.add_argument("sql", help="câu SQL, hoặc đường dẫn tệp .sql")
    p.add_argument("--ghi", action="store_true", help="cho phép ghi vào kho")
    p.add_argument("--mui-gio", default="UTC")
    p.add_argument("--csv", action="store_true", help="in kết quả dạng CSV")
    a = p.parse_args()
    sql = a.sql
    if sql.lower().endswith(".sql"):
        sql = Path(sql).read_text(encoding="utf-8")
    try:
        if a.ghi or KHO.exists():
            kn = duckdb.connect(str(KHO), read_only=not a.ghi)
        else:
            print("Chưa có kho.duckdb, chỉ hỏi được trên tệp.")
            kn = duckdb.connect()
        kn.execute(f"set timezone = '{a.mui_gio}'")
        for cau in kn.extract_statements(sql):
            kq = kn.sql(cau)
            if kq is None:
                print("Đã chạy xong một lệnh.")
            elif a.csv:
                print(",".join(kq.columns))
                for d in kq.fetchall():
                    print(",".join("" if x is None else str(x) for x in d))
            else:
                kq.show(max_width=200)
    except duckdb.Error as loi:
        print("LỖI:", loi)
        sys.exit(1)


if __name__ == "__main__":
    main()
