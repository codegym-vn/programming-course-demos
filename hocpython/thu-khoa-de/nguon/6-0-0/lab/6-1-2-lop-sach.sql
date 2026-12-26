-- Lớp 2: bảng sạch. Số của tệp 10/11 rơi vào
-- ngày nào, tính riêng từng bưu cục?
select ma_buu_cuc,
    count(*) as so_dong,
    count(*) filter (ngay_vn > ngay_tep)
        as xay_ra_sau_khi_nhan
from main_sach.stg_cap_nhat
where ngay_tep = '2026-11-10'
group by ma_buu_cuc
order by ma_buu_cuc;
