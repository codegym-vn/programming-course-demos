-- Đơn tạo: ngày UTC và ngày Việt Nam
with don as (
    select
        (luc_utc at time zone 'UTC')::date
            as ngay_utc,
        (luc_utc at time zone
            'Asia/Ho_Chi_Minh')::date
            as ngay_vn
    from main_sach.stg_cap_nhat
    where trang_thai = 'tao'
)
select
    count(*) as so_don,
    count(*) filter (ngay_utc <> ngay_vn)
        as lech_ngay,
    count(*) filter (ngay_utc = '2026-11-06')
        as ngay_6_theo_utc,
    count(*) filter (ngay_vn = '2026-11-06')
        as ngay_6_theo_vn
from don;
