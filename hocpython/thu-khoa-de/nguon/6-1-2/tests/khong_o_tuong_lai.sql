-- Không việc nào xảy ra sau ngày nhận tệp
select khoa, luc_utc, ngay_vn, ngay_tep
from {{ ref('stg_cap_nhat') }}
where ngay_vn > ngay_tep
