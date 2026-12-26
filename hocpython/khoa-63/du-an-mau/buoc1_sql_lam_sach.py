"""Bước 1: làm sạch kho dữ liệu bằng SQL và tính doanh thu thuần theo tháng.

Chạy:  python buoc1_sql_lam_sach.py
"""
import sqlite3
from pathlib import Path

THU_MUC = Path(__file__).resolve().parent

# Mọi đơn của khách thật, đủ trạng thái, ngày đã về YYYY-MM-DD.
TAO_DON_THAT = """
CREATE TEMP TABLE don_that AS
SELECT d.ma_don, d.ma_kh, k.kenh_thu_hut AS kenh, k.khu_vuc,
       CASE WHEN d.ngay_dat LIKE '__/__/____'
            THEN substr(d.ngay_dat, 7, 4) || '-' || substr(d.ngay_dat, 4, 2)
                 || '-' || substr(d.ngay_dat, 1, 2)
            ELSE d.ngay_dat END AS ngay,
       d.trang_thai, d.tong_tien, d.ma_voucher, d.voucher_amount, d.shipping_fee
FROM don_hang AS d
JOIN khach_hang AS k ON k.ma_kh = d.ma_kh
WHERE k.is_internal_test = 0
"""

# Chỉ đơn mang tiền về.
TAO_DON_SACH = """
CREATE TEMP TABLE don_sach AS
SELECT *, tong_tien - voucher_amount AS doanh_thu_thuan
FROM don_that
WHERE trang_thai = 'completed'
"""

THEO_THANG = """
WITH gmv AS (
    SELECT substr(ngay, 1, 7) AS thang, SUM(tong_tien) AS gmv
    FROM don_that
    GROUP BY thang
),
thuan AS (
    SELECT substr(ngay, 1, 7) AS thang, COUNT(*) AS so_don,
           SUM(doanh_thu_thuan) AS thuan
    FROM don_sach
    GROUP BY thang
)
SELECT g.thang, g.gmv, t.so_don, t.thuan,
       LAG(t.thuan) OVER (ORDER BY g.thang) AS thuan_truoc
FROM gmv AS g
JOIN thuan AS t ON t.thang = g.thang
ORDER BY g.thang
"""

# Gộp bảng chi tiết về một dòng mỗi đơn TRƯỚC khi nối, để không nhân dòng.
DOI_CHIEU = """
WITH hang AS (
    SELECT ma_don, SUM(so_luong * don_gia) AS tien
    FROM chi_tiet_don_hang
    GROUP BY ma_don
)
SELECT COUNT(*), COUNT(DISTINCT s.ma_don), SUM(s.tong_tien), SUM(h.tien)
FROM don_sach AS s
JOIN hang AS h ON h.ma_don = s.ma_don
"""


def tim_kho():
    for thu_muc in (THU_MUC / "du-lieu", THU_MUC.parent / "du-lieu"):
        kho = thu_muc / "ecommerce_saoviet.db"
        if kho.exists():
            return kho
    raise SystemExit("Không tìm thấy du-lieu/ecommerce_saoviet.db. Hãy đặt thư mục du-lieu cạnh các tệp này.")


def mo_kho():
    """Mở kho dữ liệu chỉ để đọc, kèm hai bảng tạm don_that và don_sach."""
    db = sqlite3.connect(f"{tim_kho().as_uri()}?mode=ro", uri=True)
    db.execute(TAO_DON_THAT)
    db.execute(TAO_DON_SACH)
    return db


def tien(so):
    return f"{so:,.0f}".replace(",", ".")


def main():
    db = mo_kho()
    so_don, tong = db.execute("SELECT COUNT(*), SUM(doanh_thu_thuan) FROM don_sach").fetchone()
    print(f"Đơn hợp lệ: {tien(so_don)} | Doanh thu thuần: {tien(tong)} đồng")
    for thang, gmv, so, thuan, truoc in db.execute(THEO_THANG):
        tang = "-" if truoc is None else f"{100 * (thuan - truoc) / truoc:+.1f}%"
        print(f"{thang} | GMV {tien(gmv)} | {so} đơn | thuần {tien(thuan)} | {tang}")
    dong, don, theo_don, theo_hang = db.execute(DOI_CHIEU).fetchone()
    print(f"Đối chiếu: {dong} dòng / {don} đơn | {tien(theo_don)} = {tien(theo_hang)}")
    db.close()


if __name__ == "__main__":
    main()
