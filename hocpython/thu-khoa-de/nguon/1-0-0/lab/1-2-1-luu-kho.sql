-- Chạy với --ghi. Gộp 14 tệp vào một bảng,
-- lấy ngày từ 14 kí tự cuối của tên tệp.
create or replace table van_don as
select
    * exclude (filename),
    filename[-14:-5]::date as ngay_tep
from read_csv(
    'du-lieu/van_don_*.csv',
    filename = true
);

select count(*) as so_dong,
    count(distinct ma_van_don) as so_don,
    count(distinct ngay_tep) as so_tep
from van_don;
