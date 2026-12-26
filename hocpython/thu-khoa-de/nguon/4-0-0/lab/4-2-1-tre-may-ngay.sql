-- Đơn đã giao tới muộn mấy ngày?
select
    ngay_tep - (luc_xay_ra::timestamptz
        at time zone 'Asia/Ho_Chi_Minh'
    )::date as tre,
    count(distinct ma_van_don) as so_don
from tho.van_don
where trang_thai = 'da_giao'
group by tre
order by tre;
