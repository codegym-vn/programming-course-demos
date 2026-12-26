-- Đơn giao ngày 05/11, nhìn từ bốn buổi sáng
with giao as (
    select ma_van_don, ngay_tep
    from tho.van_don
    where trang_thai = 'da_giao'
      and (luc_xay_ra::timestamptz
          at time zone 'Asia/Ho_Chi_Minh'
          )::date
          = '2026-11-05'
)
select
    nhan.ngay + 1 as sang_ngay,
    count(distinct ma_van_don) as don_giao
from giao
join (select distinct ngay_tep as ngay
      from tho.van_don
      where ngay_tep >= '2026-11-05'
        and ngay_tep <= '2026-11-08') nhan
  on giao.ngay_tep <= nhan.ngay
group by nhan.ngay
order by nhan.ngay;
