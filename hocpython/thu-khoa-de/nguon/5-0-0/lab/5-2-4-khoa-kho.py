"""Hai chương trình cùng ghi một kho DuckDB thì chuyện gì xảy ra?

Chương trình này giữ kho để ghi, rồi gọi nap.py như một việc chạy song song.
"""
import subprocess
import sys
from pathlib import Path

import duckdb

GOC = Path(__file__).resolve().parent.parent
sys.stdout.reconfigure(encoding="utf-8")


def goi_nap():
    kq = subprocess.run([sys.executable, "nap.py", "2026-11-05"], cwd=GOC,
                        encoding="utf-8", errors="replace",
                        stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
    dong = [d for d in kq.stdout.splitlines() if d.strip()]
    print("   ", "\n    ".join(dong[-3:]))
    print("    mã thoát", kq.returncode)


print("1. Đang giữ kho, gọi nap.py:")
kn = duckdb.connect(str(GOC / "kho.duckdb"))
goi_nap()
kn.close()
print("2. Đã nhả kho, gọi lại nap.py:")
goi_nap()
