-- Hỏi thẳng tệp CSV, chưa cần nạp vào đâu
from 'du-lieu/van_don_2026-11-05.csv'
limit 5;

select trang_thai, count(*) as so_dong
from 'du-lieu/van_don_2026-11-05.csv'
group by trang_thai
order by trang_thai;
