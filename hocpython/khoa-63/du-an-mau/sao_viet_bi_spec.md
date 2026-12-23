# Đặc tả mô hình Power BI: Sao Việt

## Bốn bảng

| Tệp | Số dòng | Mỗi dòng là |
|---|---|---|
| `fact_orders.csv` | 2.440 | một mặt hàng trong một đơn |
| `dim_customers.csv` | 783 | một khách |
| `dim_products.csv` | 20 | một sản phẩm |
| `dim_calendar.csv` | 365 | một ngày |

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

### Net Revenue

```dax
Net Revenue =
CALCULATE(
    SUM(fact_orders[thanh_tien]) - SUM(fact_orders[voucher_phan_bo]),
    fact_orders[trang_thai] = "completed"
)
```

Số đối chiếu: **794.108.000 đồng**

### Gross Margin %

```dax
Gross Margin % =
VAR GiaVon =
    CALCULATE(
        SUMX(fact_orders, fact_orders[so_luong] * fact_orders[gia_von]),
        fact_orders[trang_thai] = "completed"
    )
RETURN
    DIVIDE([Net Revenue] - GiaVon, [Net Revenue])
```

Số đối chiếu: **33,3%**

### Return Rate

```dax
Return Rate =
DIVIDE(
    CALCULATE(DISTINCTCOUNT(fact_orders[ma_don]), fact_orders[trang_thai] = "returned"),
    CALCULATE(DISTINCTCOUNT(fact_orders[ma_don]), fact_orders[trang_thai] <> "cancelled")
)
```

Số đối chiếu: **12,8%**

### MoM Growth %

```dax
MoM Growth % =
VAR ThangNay = [Net Revenue]
VAR ThangTruoc = CALCULATE([Net Revenue], DATEADD(dim_calendar[ngay], -1, MONTH))
RETURN
    IF(NOT ISBLANK(ThangNay), DIVIDE(ThangNay - ThangTruoc, ThangTruoc))
```

Số đối chiếu: **-14,7% (lọc tháng 2026-05)**

### Repeat Customers

```dax
Repeat Customers =
COUNTROWS(
    FILTER(
        VALUES(fact_orders[ma_kh]),
        CALCULATE(DISTINCTCOUNT(fact_orders[ma_don]), fact_orders[trang_thai] = "completed") >= 2
    )
)
```

Số đối chiếu: **263**

Số đối chiếu do Python tính từ chính bốn tệp CSV, khi không đặt bộ lọc nào (trừ MoM Growth %). Các công thức DAX chưa được chạy tự động: hãy so kết quả trong Power BI với những số này.
