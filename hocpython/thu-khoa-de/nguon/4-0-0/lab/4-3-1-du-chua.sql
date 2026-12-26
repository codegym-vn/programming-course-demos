-- Mới chưa chắc đã đủ: thiếu tệp ngày nào?
select ngay::date as ngay_thieu
from generate_series(
    timestamp '2026-11-01',
    timestamp '2026-11-14',
    interval 1 day) t(ngay)
where ngay::date not in (
    select ngay_tep from tho.van_don)
order by ngay_thieu;
