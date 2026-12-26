-- Báo cáo cộng dồn phải bằng bản tính lại
-- từ đầu. Trả về dòng nào là lệch dòng đó.
with tinh_lai as (
    select
        ngay_vn,
        ma_buu_cuc,
        count(*) filter (
            trang_thai = 'da_giao')
            as don_giao,
        coalesce(sum(tien_thu_ho) filter (
            trang_thai = 'da_giao'), 0)
            as tien_thu
    from {{ ref('stg_cap_nhat') }}
    group by ngay_vn, ma_buu_cuc
)
select
    ngay_vn,
    ma_buu_cuc,
    b.don_giao as bao_cao,
    t.don_giao as tinh_lai
from tinh_lai t
full join {{ ref('bao_cao_ngay') }} b
    using (ngay_vn, ma_buu_cuc)
where b.don_giao is distinct from t.don_giao
   or b.tien_thu is distinct from t.tien_thu
