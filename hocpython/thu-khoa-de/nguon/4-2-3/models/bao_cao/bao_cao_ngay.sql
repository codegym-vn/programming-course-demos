{{ config(
    materialized = 'incremental',
    incremental_strategy = 'delete+insert',
    unique_key = ['ngay_vn', 'ma_buu_cuc']
) }}
-- Mỗi dòng: một bưu cục, một ngày Việt Nam
select
    ngay_vn,
    ma_buu_cuc,
    count(*) filter (
        trang_thai = 'tao') as don_tao,
    count(*) filter (
        trang_thai = 'da_giao') as don_giao,
    coalesce(sum(tien_thu_ho) filter (
        trang_thai = 'da_giao'), 0)
        as tien_thu
from {{ ref('stg_cap_nhat') }}
{% if is_incremental() %}
where ngay_vn >= (
    select max(ngay_tep)
        - {{ var('nhin_lai', 3) }}
    from {{ ref('stg_cap_nhat') }}
)
{% endif %}
group by ngay_vn, ma_buu_cuc
