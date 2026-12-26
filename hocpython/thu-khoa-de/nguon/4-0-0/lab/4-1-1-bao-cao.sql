-- Báo cáo ngày 05/11 theo bưu cục
select *
from main_bao_cao.bao_cao_ngay
where ngay_vn = '2026-11-05'
order by ma_buu_cuc;

select
    count(*) as so_dong,
    sum(don_giao) as don_giao,
    sum(tien_thu) as tien_thu
from main_bao_cao.bao_cao_ngay;
