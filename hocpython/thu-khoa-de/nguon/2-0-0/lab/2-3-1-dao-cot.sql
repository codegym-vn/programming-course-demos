-- Nạp theo THỨ TỰ cột khi nguồn đảo hai cột
select ma_buu_cuc, count(*) as so_dong
from tho.van_don
where ngay_tep = '2026-11-12'
group by ma_buu_cuc
order by ma_buu_cuc;
