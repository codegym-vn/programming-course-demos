-- Tổng tiền bốn tệp gần nhất
select ngay_tep, count(*) as so_dong,
    sum(tien_thu_ho) as tong_tien
from tho.van_don
where ngay_tep >= '2026-11-09'
  and ngay_tep <= '2026-11-12'
group by ngay_tep
order by ngay_tep;
