-- Các dòng gửi lặp
select ma_van_don, trang_thai,
    count(*) as so_lan
from van_don
group by ma_van_don, trang_thai
having count(*) > 1
order by so_lan desc, ma_van_don
limit 5;

-- Giữ dòng gửi sau cùng của mỗi trạng thái
with danh_so as (
    select *,
        row_number() over (
            partition by
                ma_van_don, trang_thai
            order by ngay_tep desc
        ) as thu_tu
    from van_don
)
select
    count(*) as so_dong,
    count(*) filter (thu_tu = 1) as giu_lai,
    count(*) filter (thu_tu > 1) as bo_di
from danh_so;
