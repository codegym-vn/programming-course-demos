-- Lớp 1: báo cáo. SG1 ngày nào lạ?
select ngay_vn, don_giao, tien_thu
from main_bao_cao.bao_cao_ngay
where ma_buu_cuc = 'SG1'
  and ngay_vn >= '2026-11-07'
  and ngay_vn <= '2026-11-13'
order by ngay_vn;
