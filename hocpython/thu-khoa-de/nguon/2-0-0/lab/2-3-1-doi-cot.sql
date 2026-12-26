-- Đọc gộp hai ngày theo TÊN cột.
-- Cột bị đổi tên thành NULL, không báo lỗi.
select
    count(*) as so_dong,
    count(tien_thu_ho) as dong_co_tien,
    sum(tien_thu_ho) as tong_tien
from read_csv(
    ['du-lieu/van_don_2026-11-11.csv',
     'du-lieu/van_don_2026-11-12.csv'],
    union_by_name = true
);
