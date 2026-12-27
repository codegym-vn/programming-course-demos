"""Các hàm của em. Chép từng hàm đã làm trong khoá vào đây, để nguyên tên.

Chỉ chép hàm (từ dòng def tới hết hàm), không chép phần đọc đầu vào và in kết quả.
Hàm nào có AI viết giúp thì ghi chú thích ngay trên hàm đó: AI viết phần nào, em kiểm thế nào.

Lối tập dượt cần ít nhất: tach_tu, diem_trung, tim.
Dự án đo bằng tay: Chặng 2 chưa cần hàm nào; đồ án dùng so_cap và p_dong_xu, hoặc p_hoan_vi.
"""
import math
import random
import unicodedata
from datetime import date

# Chép hàm của em xuống dưới dòng này


# Hết phần của em. Chạy  python cong_cu.py  để thử nhanh các hàm.
if __name__ == "__main__":
    import sys
    sys.stdout.reconfigure(encoding="utf-8")
    co = globals()
    thu = {
        "chia_nhom": lambda f: sorted(f([("a", "8A"), ("b", "8A")], 1).values()) == ["A", "B"],
        "p_dong_xu": lambda f: abs(f(6, 0) - 0.03125) < 1e-9 and f(0, 0) == 1,
        "co_hoi_thay": lambda f: f(40, 0.3, 0, 50, 7) > 0.8,
        "soi_nhat_ki": lambda f: len(f([("2027-07-01", "đo", "", True)])) == 1,
        "tach_tu": lambda f: f("Sắt gỉ, vì sao?") == ["sắt", "gỉ", "vì", "sao"],
        "diem_trung": lambda f: f("cây cần nước", "Nước nuôi cây, cây lớn") == 2,
        "tim": lambda f: f("x", {"D2": "a", "D1": "bb"}, lambda c, d: len(d), 1) == ["D1"],
        "do_hiem": lambda f: abs(f({"1": "cá cá", "2": "rau"})["cá"] - math.log(2)) < 1e-9,
        "khong_dau": lambda f: f("Đường tới Huế") == "duong toi hue",
        "ti_le_dung": lambda f: f({"c1": "D1", "c2": "D2"}, {"c1": ["D1"], "c2": []}) == 0.5,
        "so_cap": lambda f: tuple(f([True, False, False], [False, True, True])) == (2, 1),
        "p_hoan_vi": lambda f: f([1, 2, 3, 4, 5], [11, 12, 13, 14, 15], 500, 1) < 0.05,
        "doi_chieu": lambda f: f({"a": (1, 2)}, {"a": [True]}) == ["a"],
    }
    for ten, kiem in thu.items():
        if ten not in co:
            print("chưa chép ", ten)
            continue
        try:
            print("ĐẠT       " if kiem(co[ten]) else "XEM LẠI   ", ten)
        except Exception as loi:
            print("XEM LẠI   ", ten, "báo lỗi", type(loi).__name__, loi)
