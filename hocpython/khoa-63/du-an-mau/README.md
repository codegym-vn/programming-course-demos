# Phân tích & Kể chuyện Dữ liệu Kinh doanh (dự án mẫu khoá 63)

Từ kho dữ liệu bán hàng của Sao Việt đến một báo cáo HTML và một mô hình sao cho Power BI. Dữ liệu do chương trình mô phỏng, không có người thật.

## Chạy

Cần Python 3.11 trở lên. Thư mục `du-lieu` đặt trong thư mục dự án hoặc ngay cạnh nó.

```bash
pip install -r requirements.txt
python kiem_chung.py
```

`kiem_chung.py` chạy cả bốn bước rồi kiểm tra kết quả. Trên macOS và Linux, thay `python` bằng `python3` nếu cần.

| Tệp | Việc | Kết quả |
|---|---|---|
| `buoc1_sql_lam_sach.py` | Lọc đơn rác, chuẩn hoá ngày, doanh thu theo tháng | In ra màn hình |
| `buoc2_cohort_rfm.py` | Kênh, mã giảm giá, cohort, RFM, rủi ro hoàn | `ket-qua/*.csv` |
| `buoc3_plotly_story.py` | Báo cáo kể chuyện | `bao_cao_storytelling.html` |
| `buoc4_star_schema_pbi.py` | Mô hình sao và đặc tả DAX | `powerbi_model/*.csv`, `sao_viet_bi_spec.md` |

## Quy ước

- GMV: mọi đơn của khách thật, kể cả huỷ và hoàn.
- Doanh thu thuần: đơn `completed`, trừ tiền giảm giá. Không gồm phí ship.
- Lợi nhuận gộp: doanh thu thuần trừ giá vốn. Chưa trừ chi phí quảng cáo và vận chuyển.
- Tỷ lệ hoàn: đơn hoàn chia cho đơn đã giao (không tính đơn huỷ).

## Giới hạn

- Power BI Desktop chỉ có bản cài cho Windows. Các công thức DAX trong đặc tả chưa được chạy tự động: hãy so kết quả với số đối chiếu ghi kèm.
- Dữ liệu cho thấy mã giảm sâu đi cùng tỷ lệ hoàn cao, chưa chứng minh mã là nguyên nhân.
