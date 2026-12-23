"""Bước 4: xuất mô hình sao cho Power BI (bốn tệp CSV) và bản đặc tả kèm số đối chiếu.

Chạy:  python buoc4_star_schema_pbi.py
"""
import pandas as pd

from buoc1_sql_lam_sach import THU_MUC, mo_kho, tien
from buoc2_cohort_rfm import doc_don, rfm

DICH = THU_MUC / "powerbi_model"
DONG_HANG = """
SELECT t.ma_don, c.dong, t.ma_kh, c.ma_sp, t.ngay, t.trang_thai, c.so_luong, c.don_gia,
       s.gia_von, t.tong_tien, t.voucher_amount, t.shipping_fee
FROM don_that AS t
JOIN chi_tiet_don_hang AS c ON c.ma_don = t.ma_don
JOIN san_pham AS s ON s.ma_sp = c.ma_sp
ORDER BY t.ngay, t.ma_don, c.dong
"""
DAX = {
    "Net Revenue": """Net Revenue =
CALCULATE(
    SUM(fact_orders[thanh_tien]) - SUM(fact_orders[voucher_phan_bo]),
    fact_orders[trang_thai] = "completed"
)""",
    "Gross Margin %": """Gross Margin % =
VAR GiaVon =
    CALCULATE(
        SUMX(fact_orders, fact_orders[so_luong] * fact_orders[gia_von]),
        fact_orders[trang_thai] = "completed"
    )
RETURN
    DIVIDE([Net Revenue] - GiaVon, [Net Revenue])""",
    "Return Rate": """Return Rate =
DIVIDE(
    CALCULATE(DISTINCTCOUNT(fact_orders[ma_don]), fact_orders[trang_thai] = "returned"),
    CALCULATE(DISTINCTCOUNT(fact_orders[ma_don]), fact_orders[trang_thai] <> "cancelled")
)""",
    "MoM Growth %": """MoM Growth % =
VAR ThangNay = [Net Revenue]
VAR ThangTruoc = CALCULATE([Net Revenue], DATEADD(dim_calendar[ngay], -1, MONTH))
RETURN
    IF(NOT ISBLANK(ThangNay), DIVIDE(ThangNay - ThangTruoc, ThangTruoc))""",
    "Repeat Customers": """Repeat Customers =
COUNTROWS(
    FILTER(
        VALUES(fact_orders[ma_kh]),
        CALCULATE(DISTINCTCOUNT(fact_orders[ma_don]), fact_orders[trang_thai] = "completed") >= 2
    )
)""",
}


def phan_bo(khoan, trong_so):
    """Chia một số tiền nguyên theo tỷ trọng. Phần lẻ dồn vào dòng lớn nhất nên tổng không lệch."""
    tong = sum(trong_so)
    phan = [khoan * w // tong for w in trong_so]
    phan[trong_so.index(max(trong_so))] += khoan - sum(phan)
    return phan


def tao_mo_hinh():
    db = mo_kho()
    fact = pd.read_sql_query(DONG_HANG, db)
    khach = pd.read_sql_query(
        "SELECT ma_kh, kenh_thu_hut AS kenh, khu_vuc, ngay_dang_ky FROM khach_hang WHERE is_internal_test = 0", db)
    san_pham = pd.read_sql_query("SELECT ma_sp, ten_sp, nganh_hang FROM san_pham", db)
    khuc = rfm(doc_don(db))["phan_khuc"]
    db.close()

    fact["thanh_tien"] = fact["so_luong"] * fact["don_gia"]
    voucher, ship = [], []
    for _, don in fact.groupby("ma_don", sort=False):
        trong_so = don["thanh_tien"].tolist()
        voucher += phan_bo(int(don["voucher_amount"].iloc[0]), trong_so)
        ship += phan_bo(int(don["shipping_fee"].iloc[0]), trong_so)
    fact["voucher_phan_bo"], fact["ship_phan_bo"] = voucher, ship
    fact = fact[["ma_don", "dong", "ma_kh", "ma_sp", "ngay", "trang_thai", "so_luong", "don_gia",
                 "gia_von", "thanh_tien", "voucher_phan_bo", "ship_phan_bo"]]

    khach["phan_khuc"] = khach["ma_kh"].map(khuc).fillna("Chưa có đơn hoàn tất")

    ngay = pd.date_range("2026-01-01", "2026-12-31", freq="D")       # liên tục, trọn năm
    lich = pd.DataFrame({
        "ngay": ngay.strftime("%Y-%m-%d"), "nam": ngay.year, "quy": ngay.quarter,
        "thang_so": ngay.month, "thang": ngay.strftime("%Y-%m"), "thu_so": ngay.weekday + 1})
    return {"fact_orders": fact, "dim_customers": khach, "dim_products": san_pham, "dim_calendar": lich}


def do_luong(mh):
    """Tính năm chỉ số từ chính các bảng xuất ra, để đối chiếu với Power BI."""
    f = mh["fact_orders"]
    xong = f[f["trang_thai"].eq("completed")]
    thuan = int((xong["thanh_tien"] - xong["voucher_phan_bo"]).sum())
    von = int((xong["so_luong"] * xong["gia_von"]).sum())
    theo_thang = (xong["thanh_tien"] - xong["voucher_phan_bo"]).groupby(xong["ngay"].str[:7]).sum()
    return {
        "Net Revenue": thuan,
        "Gross Margin %": 100 * (thuan - von) / thuan,
        "Return Rate": 100 * f.loc[f["trang_thai"].eq("returned"), "ma_don"].nunique()
        / f.loc[f["trang_thai"].ne("cancelled"), "ma_don"].nunique(),
        "MoM Growth %": 100 * theo_thang.pct_change().loc["2026-05"],
        "Repeat Customers": int((xong.groupby("ma_kh")["ma_don"].nunique() >= 2).sum()),
    }


def viet_dac_ta(mh, so):
    pct = lambda x: f"{x:.1f}%".replace(".", ",")
    doi_chieu = {"Net Revenue": tien(so["Net Revenue"]) + " đồng", "Gross Margin %": pct(so["Gross Margin %"]),
                 "Return Rate": pct(so["Return Rate"]), "MoM Growth %": pct(so["MoM Growth %"]) + " (lọc tháng 2026-05)",
                 "Repeat Customers": str(so["Repeat Customers"])}
    dong = "\n".join(f"| `{t}.csv` | {tien(len(b))} | {g} |" for (t, b), g in zip(mh.items(), (
        "một mặt hàng trong một đơn", "một khách", "một sản phẩm", "một ngày")))
    dax = "\n\n".join(f"### {t}\n\n```dax\n{c}\n```\n\nSố đối chiếu: **{doi_chieu[t]}**" for t, c in DAX.items())
    return f"""# Đặc tả mô hình Power BI: Sao Việt

## Bốn bảng

| Tệp | Số dòng | Mỗi dòng là |
|---|---|---|
{dong}

Khi nạp, chọn File Origin là `65001: Unicode (UTF-8)`. Đặt kiểu Date cho hai cột `ngay`, kiểu Text cho mọi cột mã.

## Model View

| Bảng "một" | Bảng "nhiều" | Khoá | Kiểu | Chiều lọc |
|---|---|---|---|---|
| dim_customers | fact_orders | ma_kh | 1 → nhiều | Single |
| dim_products | fact_orders | ma_sp | 1 → nhiều | Single |
| dim_calendar | fact_orders | ngay | 1 → nhiều | Single |

Đánh dấu `dim_calendar` là bảng ngày (Mark as date table) với cột `ngay`.

## Lưu ý về cột

- `fact_orders` giữ cả đơn huỷ và đơn hoàn, phân biệt bằng `trang_thai`. Tài khoản nội bộ đã bị loại.
- `voucher_phan_bo` và `ship_phan_bo` là phần tiền của đơn chia về từng dòng hàng, nên cộng lại không bị nhân dòng.
- Đếm đơn bằng `DISTINCTCOUNT(fact_orders[ma_don])`, không đếm số dòng.
- `phan_khuc` là phân khúc RFM chốt ngày 01/07/2026, không đổi theo bộ lọc ngày.

## Năm measure

{dax}

Số đối chiếu do Python tính từ chính bốn tệp CSV, khi không đặt bộ lọc nào (trừ MoM Growth %). Các công thức DAX chưa được chạy tự động: hãy so kết quả trong Power BI với những số này.
"""


def main():
    mh = tao_mo_hinh()
    DICH.mkdir(exist_ok=True)
    for ten, bang in mh.items():
        bang.to_csv(DICH / f"{ten}.csv", index=False, encoding="utf-8-sig")
        print(f"{ten}.csv: {len(bang)} dòng")
    so = do_luong(mh)
    (THU_MUC / "sao_viet_bi_spec.md").write_text(viet_dac_ta(mh, so), encoding="utf-8")
    for ten, gia_tri in so.items():
        print(f"{ten}: {gia_tri:,.1f}")


if __name__ == "__main__":
    main()
