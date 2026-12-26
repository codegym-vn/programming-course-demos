-- Lớp 3: bảng thô, đúng như tệp gửi tới
select ma_van_don, trang_thai, luc_xay_ra,
    ngay_tep
from tho.van_don
where ngay_tep = '2026-11-10'
  and ma_buu_cuc = 'SG1'
order by luc_xay_ra desc
limit 5;
