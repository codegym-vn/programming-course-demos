-- Bản đầu: đếm dòng theo ngày của tệp
select
    ngay_tep,
    ma_buu_cuc,
    count(*) as so_dong
from {{ ref('stg_cap_nhat') }}
group by ngay_tep, ma_buu_cuc
