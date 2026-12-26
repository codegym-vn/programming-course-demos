"""Bước 2: sức khoẻ kênh, cohort retention, phân khúc RFM và tệp rủi ro hoàn đơn.

Chạy:  python buoc2_cohort_rfm.py      (kết quả CSV nằm trong ket-qua/)
"""
import pandas as pd

from buoc1_sql_lam_sach import THU_MUC, mo_kho, tien

NGAY_CHOT = "2026-07-01"        # ngay sau ngày cuối cùng của dữ liệu
MAU_TOI_THIEU = 30              # nhóm ít đơn hơn thì chưa kết luận

DON = """
WITH von AS (
    SELECT c.ma_don, SUM(c.so_luong * s.gia_von) AS gia_von
    FROM chi_tiet_don_hang AS c
    JOIN san_pham AS s ON s.ma_sp = c.ma_sp
    GROUP BY c.ma_don
)
SELECT t.*, von.gia_von
FROM don_that AS t
JOIN von ON von.ma_don = t.ma_don
"""

DON_NGANH = """
SELECT DISTINCT t.ma_don, t.kenh, t.trang_thai, s.nganh_hang
FROM don_that AS t
JOIN chi_tiet_don_hang AS c ON c.ma_don = t.ma_don
JOIN san_pham AS s ON s.ma_sp = c.ma_sp
"""


def doc_don(db):
    """Mỗi dòng là một đơn của khách thật. Đơn huỷ và đơn hoàn có doanh thu thuần bằng 0."""
    don = pd.read_sql_query(DON, db)
    don["thang"] = don["ngay"].str[:7]
    xong = don["trang_thai"].eq("completed")
    don["thuan"] = (don["tong_tien"] - don["voucher_amount"]).where(xong, 0)
    don["loi_nhuan"] = (don["thuan"] - don["gia_von"]).where(xong, 0)
    return don


def bang_suc_khoe(don, cot):
    """Chỉ số theo một cột bất kỳ: kênh, tháng, mã giảm giá."""
    kq = don.groupby(cot).agg(
        so_don=("ma_don", "size"),
        gmv=("tong_tien", "sum"),
        thuan=("thuan", "sum"),
        loi_nhuan=("loi_nhuan", "sum"),
        so_huy=("trang_thai", lambda s: int(s.eq("cancelled").sum())),
        so_hoan=("trang_thai", lambda s: int(s.eq("returned").sum())),
    )
    kq["bien_pct"] = (100 * kq["loi_nhuan"] / kq["thuan"]).round(1)
    # Mẫu số là các đơn đã giao: đơn huỷ chưa tới tay khách nên không thể hoàn.
    kq["hoan_pct"] = (100 * kq["so_hoan"] / (kq["so_don"] - kq["so_huy"])).round(1)
    return kq


def cohort(don):
    """Trả về (số khách, tỷ lệ %). Ô chưa tới kỳ quan sát là NaN, khác với 0%."""
    xong = don[don["trang_thai"].eq("completed")].copy()
    ky = pd.PeriodIndex(xong["thang"], freq="M")
    xong["so_thang"] = ky.year * 12 + ky.month
    dau = xong.groupby("ma_kh")["so_thang"].transform("min")
    xong["month_index"] = xong["so_thang"] - dau
    xong["cohort_month"] = xong.groupby("ma_kh")["thang"].transform("min")
    dem = xong.pivot_table(index="cohort_month", columns="month_index",
                           values="ma_kh", aggfunc="nunique", fill_value=0)
    cuoi = xong["so_thang"].max()
    dau_nhom = xong.groupby("cohort_month")["so_thang"].min()
    for co in dem.index:
        for i in dem.columns:
            if dau_nhom[co] + i > cuoi:
                dem.loc[co, i] = float("nan")
    return dem, dem.div(dem[0], axis=0).mul(100).round(1)


def cham_diem(cot, nho_la_tot=False):
    """Điểm 1 đến 5 theo tỷ lệ khách kém hơn. Hai khách bằng nhau luôn cùng điểm."""
    hang = cot.rank(method="min", ascending=not nho_la_tot)
    return (1 + 5 * (hang - 1) // len(cot)).astype(int)


def ten_phan_khuc(r, f, m):
    if r >= 4 and f >= 4 and m >= 4:
        return "VIP"
    if r <= 2 and (f >= 4 or m >= 4):
        return "Có nguy cơ rời bỏ"
    if f >= 4:
        return "Trung thành"
    if r >= 4:
        return "Khách mới"
    if r <= 2:
        return "Ngủ đông"
    return "Cần nuôi dưỡng"


def rfm(don):
    xong = don[don["trang_thai"].eq("completed")]
    kq = xong.groupby("ma_kh").agg(
        kenh=("kenh", "first"),
        lan_cuoi=("ngay", "max"),
        f=("ma_don", "nunique"),
        m=("thuan", "sum"),
    )
    kq["r"] = (pd.Timestamp(NGAY_CHOT) - pd.to_datetime(kq["lan_cuoi"])).dt.days
    kq["diem_r"] = cham_diem(kq["r"], nho_la_tot=True)
    kq["diem_f"] = cham_diem(kq["f"])
    kq["diem_m"] = cham_diem(kq["m"])
    kq["phan_khuc"] = [ten_phan_khuc(*x) for x in zip(kq["diem_r"], kq["diem_f"], kq["diem_m"])]
    return kq


def bang_phan_khuc(bang_rfm):
    kq = bang_rfm.groupby("phan_khuc").agg(
        so_khach=("m", "size"), r_tb=("r", "mean"), f_tb=("f", "mean"), thuan=("m", "sum"))
    kq["ty_trong_pct"] = (100 * kq["thuan"] / kq["thuan"].sum()).round(1)
    return kq.round({"r_tb": 1, "f_tb": 2}).sort_values("thuan", ascending=False)


def rui_ro_hoan(db):
    """Tỷ lệ hoàn theo kênh và ngành hàng. Đơn có nhiều ngành được tính ở mỗi ngành một lần."""
    d = pd.read_sql_query(DON_NGANH, db)
    d = d[d["trang_thai"].ne("cancelled")]
    kq = d.groupby(["kenh", "nganh_hang"]).agg(
        da_giao=("ma_don", "size"),
        so_hoan=("trang_thai", lambda s: int(s.eq("returned").sum()))).reset_index()
    kq["hoan_pct"] = (100 * kq["so_hoan"] / kq["da_giao"]).round(1)
    kq["du_mau"] = kq["da_giao"] >= MAU_TOI_THIEU
    return kq.sort_values(["hoan_pct", "da_giao"], ascending=False)


def tat_ca():
    db = mo_kho()
    don = doc_don(db)
    dem, ty_le = cohort(don)
    bang_rfm = rfm(don)
    don_ma = don.assign(ma_voucher=don["ma_voucher"].fillna("Không mã"))
    kq = {
        "don": don,
        "thang": bang_suc_khoe(don, "thang"),
        "kenh": bang_suc_khoe(don, "kenh"),
        "ma_giam_gia": bang_suc_khoe(don_ma, "ma_voucher"),
        "cohort_so_khach": dem,
        "cohort_ty_le": ty_le,
        "rfm": bang_rfm,
        "phan_khuc": bang_phan_khuc(bang_rfm),
        "rui_ro_hoan": rui_ro_hoan(db),
    }
    db.close()
    return kq


def main():
    ket_qua = THU_MUC / "ket-qua"
    ket_qua.mkdir(exist_ok=True)
    kq = tat_ca()
    for ten, bang in kq.items():
        if ten != "don":
            bang.to_csv(ket_qua / f"{ten}.csv", encoding="utf-8-sig", index=ten != "rui_ro_hoan")
            if ten != "rfm":
                print(f"\n== {ten}\n{bang.to_string()}")
    print(f"\nTổng doanh thu thuần: {tien(kq['don']['thuan'].sum())} đồng. Đã ghi vào ket-qua/")


if __name__ == "__main__":
    main()
