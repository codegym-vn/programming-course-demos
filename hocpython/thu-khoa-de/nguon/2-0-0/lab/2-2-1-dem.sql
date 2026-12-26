-- Đơn đã giao trong tệp ngày 10/11
select
    count(*) as so_dong,
    sum(tien_thu_ho) as tong_tien
from tho.van_don
where trang_thai = 'da_giao'
  and ngay_tep = '2026-11-10';
