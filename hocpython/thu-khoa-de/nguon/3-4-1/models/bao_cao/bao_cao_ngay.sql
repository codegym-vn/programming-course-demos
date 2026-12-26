-- Mỗi dòng: một bưu cục, một ngày Việt Nam
select
    ngay_vn,
    ma_buu_cuc,
    count(*) filter (
        trang_thai = 'tao') as don_tao,
    count(*) filter (
        trang_thai = 'da_giao') as don_giao
from {{ ref('stg_cap_nhat') }}
group by ngay_vn, ma_buu_cuc
