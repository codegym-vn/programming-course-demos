-- Mỗi dòng là một lần đổi trạng thái
from van_don
where ma_van_don = 'BX001000'
order by luc_xay_ra;

-- Đếm dòng và đếm đơn không giống nhau
select
    count(*) as so_dong,
    count(distinct ma_van_don) as so_don
from van_don
where trang_thai = 'da_giao'
  and ngay_tep = '2026-11-10';
