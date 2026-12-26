-- ::date tính theo múi giờ của phiên
select luc_utc::date as ngay,
    count(*) as don_tao
from main_sach.stg_cap_nhat
where trang_thai = 'tao'
  and luc_utc::date = '2026-11-05'
group by ngay;
