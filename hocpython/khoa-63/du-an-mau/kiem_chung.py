"""Chạy cả bốn bước rồi kiểm tra kết quả. Chỉ in ĐẠT khi mọi mục đều đúng.

Chạy:  python kiem_chung.py
"""
import csv
import re
import sys
from collections import defaultdict
from datetime import datetime

import pandas as pd

import buoc1_sql_lam_sach as b1
import buoc2_cohort_rfm as b2
import buoc3_plotly_story as b3
import buoc4_star_schema_pbi as b4

ket_qua = []


def kiem(ten, dung, chi_tiet=""):
    ket_qua.append(bool(dung))
    print(f"[{'ĐẠT' if dung else 'HỎNG'}] {ten}" + (f"  ({chi_tiet})" if chi_tiet else ""))


def doc_csv(ten):
    with open(b1.tim_kho().parent / f"{ten}.csv", encoding="utf-8-sig", newline="") as tep:
        return list(csv.DictReader(tep))


def ngay_chuan(chuoi):
    for dang in ("%Y-%m-%d", "%d/%m/%Y"):
        try:
            return datetime.strptime(chuoi, dang).strftime("%Y-%m-%d")
        except ValueError:
            pass
    raise ValueError(chuoi)


def main():
    for buoc in (b1, b2, b3, b4):
        print(f"\n--- {buoc.__name__}")
        buoc.main()
    print("\n--- Kiểm chứng")

    # Tính lại từ CSV bằng Python thuần, độc lập với SQL và pandas.
    noi_bo = {k["ma_kh"] for k in doc_csv("khach_hang") if k["is_internal_test"] == "1"}
    don_tho = doc_csv("don_hang")
    that = [d for d in don_tho if d["ma_kh"] not in noi_bo]
    xong = [d for d in that if d["trang_thai"] == "completed"]
    thang = defaultdict(int)
    for d in xong:
        thang[ngay_chuan(d["ngay_dat"])[:7]] += int(d["tong_tien"]) - int(d["voucher_amount"])
    tong_py = sum(thang.values())

    db = b1.mo_kho()
    tong_sql, so_sql = db.execute("SELECT SUM(doanh_thu_thuan), COUNT(*) FROM don_sach").fetchone()
    thang_sql = {t: thuan for t, _, _, thuan, _ in db.execute(b1.THEO_THANG)}
    kiem("Doanh thu thuần: SQL bằng Python", tong_sql == tong_py, b1.tien(tong_sql))
    kiem("Số đơn hợp lệ: SQL bằng Python", so_sql == len(xong), so_sql)
    kiem("Doanh thu từng tháng: SQL bằng Python", thang_sql == dict(thang), f"{len(thang)} tháng")
    kiem("Không còn đơn của tài khoản nội bộ", len(noi_bo) == 4 and not db.execute(
        "SELECT COUNT(*) FROM don_that WHERE ma_don LIKE 'TEST%'").fetchone()[0])
    kiem("Mọi ngày đều ở dạng YYYY-MM-DD", all(re.fullmatch(r"2026-0[1-6]-\d\d", n) for (n,) in db.execute(
        "SELECT ngay FROM don_that")))
    dong, don, theo_don, theo_hang = db.execute(b1.DOI_CHIEU).fetchone()
    kiem("Gộp trước khi nối: không nhân dòng", dong == don and theo_don == theo_hang)
    nhan = db.execute("SELECT SUM(s.tong_tien) FROM don_sach s JOIN chi_tiet_don_hang c ON c.ma_don = s.ma_don").fetchone()[0]
    kiem("Phép thử fan-out: nối thẳng thì tổng phình ra", nhan > theo_don, f"gấp {nhan / theo_don:.2f} lần")
    db.close()

    kq = b2.tat_ca()
    kiem("pandas bằng SQL", kq["don"]["thuan"].sum() == tong_sql)
    for ten in ("kenh", "thang", "ma_giam_gia"):
        kiem(f"Bảng {ten} cộng lại đúng tổng", kq[ten]["thuan"].sum() == tong_sql)
    dem, ty_le = kq["cohort_so_khach"], kq["cohort_ty_le"]
    khach_xong = {d["ma_kh"] for d in xong}
    kiem("Retention tháng 0 đều là 100%", (ty_le[0] == 100.0).all())
    kiem("Mọi tỷ lệ retention nằm trong 0 đến 100%", ty_le.stack().dropna().between(0, 100).all())
    kiem("Tổng khách các cohort bằng số khách có đơn hoàn tất", dem[0].sum() == len(khach_xong), len(khach_xong))
    kiem("Ô chưa tới kỳ quan sát để trống", ty_le.isna().sum().tolist() == [0, 1, 2, 3, 4, 5])

    r = kq["rfm"]
    kiem("RFM: mỗi khách đúng một phân khúc", len(r) == len(khach_xong) and r["phan_khuc"].notna().all())
    kiem("RFM: mua gần nhất được điểm R bằng 5", (r.loc[r["r"] == r["r"].min(), "diem_r"] == 5).all()
         and (r.loc[r["r"] == r["r"].max(), "diem_r"] == 1).all())
    kiem("RFM: khách bằng nhau thì cùng điểm", all(
        (r.groupby(c)[f"diem_{c}"].nunique() == 1).all() for c in "rfm"))
    kiem("RFM: tổng chi bằng doanh thu thuần", kq["phan_khuc"]["thuan"].sum() == tong_sql)
    kiem("Có nhóm rủi ro đủ mẫu và nhóm bị loại vì mẫu nhỏ", set(kq["rui_ro_hoan"]["du_mau"]) == {True, False})

    html = b3.TEP.read_text(encoding="utf-8")
    kiem("HTML: đủ khung trang và 5 biểu đồ", html.startswith("<!doctype html>") and html.rstrip().endswith("</html>")
         and html.count("<section>") == 5 and html.count("Plotly.newPlot(") >= 5)
    chuyen = b3.cau_chuyen(kq)
    kiem("HTML: mọi tiêu đề đều có số liệu", all(re.search(r"\d", t) and t in html for t, _, _ in chuyen))
    kiem("HTML: chỉ nạp thư viện một lần, mở được khi không có mạng",
         html.count("plotly.js v") <= 2 and not re.search(r"<script[^>]+src=", html))
    kiem("Biểu đồ cột chỉ có một cột màu nhấn, trục bắt đầu từ 0", all(
        list(f.data[0].marker.color).count(b3.NHAN) == 1 and f.layout.xaxis.range[0] == 0
        for _, _, f in chuyen if f.data[0].type == "bar"))

    mh = {t: pd.read_csv(b4.DICH / f"{t}.csv", encoding="utf-8-sig")
          for t in ("fact_orders", "dim_customers", "dim_products", "dim_calendar")}
    f = mh["fact_orders"]
    for bang, khoa in (("dim_customers", "ma_kh"), ("dim_products", "ma_sp"), ("dim_calendar", "ngay")):
        dim = mh[bang][khoa]
        mo_coi = set(f[khoa]) - set(dim)
        kiem(f"{bang}: khoá duy nhất, không có khoá mồ côi", dim.is_unique and dim.notna().all() and not mo_coi)
    lich = pd.to_datetime(mh["dim_calendar"]["ngay"])
    kiem("dim_calendar liên tục từng ngày", (lich.diff().dropna() == pd.Timedelta(days=1)).all(), f"{len(lich)} ngày")
    kiem("fact_orders: khoá (ma_don, dong) duy nhất", not f.duplicated(["ma_don", "dong"]).any(), f"{len(f)} dòng")
    kiem("Phân bổ voucher và phí ship không lệch một đồng",
         f["voucher_phan_bo"].sum() == sum(int(d["voucher_amount"]) for d in that)
         and f["ship_phan_bo"].sum() == sum(int(d["shipping_fee"]) for d in that))
    kiem("Net Revenue của mô hình sao bằng SQL", b4.do_luong(mh)["Net Revenue"] == tong_sql)
    dac_ta = (b1.THU_MUC / "sao_viet_bi_spec.md").read_text(encoding="utf-8")
    kiem("Đặc tả có đủ 5 measure và số đối chiếu", all(f"### {t}" in dac_ta for t in b4.DAX) and b1.tien(tong_sql) in dac_ta)

    print(f"\n{sum(ket_qua)}/{len(ket_qua)} mục đạt")
    sys.exit(0 if all(ket_qua) else 1)


if __name__ == "__main__":
    main()
