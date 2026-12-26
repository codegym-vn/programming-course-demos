-- Tiền trung bình một đơn của tệp mới nhất
-- phải nằm trong khoảng 1/3 tới 3 lần mức
-- thường. Trả về dòng nào là có chuyện.
with theo_tep as (
    select ngay_tep, avg(tien_thu_ho) as tb
    from {{ ref('stg_cap_nhat') }}
    group by ngay_tep
), moi_nhat as (
    select max(ngay_tep) as ngay
    from theo_tep
), muc as (
    select median(tb) as thuong
    from theo_tep, moi_nhat
    where ngay_tep < ngay
)
select ngay_tep, tb, thuong
from theo_tep, moi_nhat, muc
where ngay_tep = ngay
  and tb not between
      thuong / 3 and thuong * 3
