# Số các lab

<!-- lab -->
| Lab | Số | Giá trị |
|---|---|---|
| 1.1.2 | vận đơn, phiếu nộp tiền | `4142, 3316` |
| 1.2.1 | tệp 05/11 theo trạng thái | `da_giao,297 dang_giao,332 hoan,32 tao,335` |
| 1.2.1 | dòng, đơn, tệp trong kho | `12074,4142,14` |
| 1.2.2 | CSV, Parquet (MB) | `243, 57` |
| 1.3.1 | đã giao trong tệp 10/11: dòng, đơn | `273,268` |
| 1.3.3 | dòng, giữ lại, bỏ đi | `12074,11938,136` |
| 2.1.2 | số dòng tệp 10/11 | `2026-11-10 905 dòng` |
| 2.2.1 | nạp nối thêm một lần: dòng đã giao, tiền | `273,130561000` |
| 2.2.1 | nạp nối thêm hai lần: dòng đã giao, tiền | `546,261122000` |
| 2.2.2 | xoá rồi chèn, chạy ba lần | `273,130561000` |
| 2.2.2 | sau lần nạp hỏng giữa chừng | `273,130561000` |
| 2.3.1 | gộp hai ngày, chưa đổi cột | `1750,1750,835134000` |
| 2.3.1 | gộp hai ngày, đã đổi cột | `1750,895,427093000` |
| 2.3.1 | đảo cột, bản nạp cũ: mã bưu cục trong kho | `da_giao,257 dang_giao,278 hoan,23 tao,297` |
| 2.3.3 | bảng thô 14 tệp: dòng, tiền | `12074,5760572000` |
| 2.3.3 | lệch phiếu ngày 12/11 | `lệch phiếu gửi: khai (855, 408041000), nạp được (835, 399566000) (dòng, tiền)` |
| 3.1.2 | dbt run đầu tiên | `PASS=1 WARN=0 ERROR=0 SKIP=0` |
| 3.1.3 | dbt run hai model | `PASS=2 WARN=0 ERROR=0 SKIP=0` |
| 3.2.1 | dòng thô, dòng sạch | `12074,11938` |
| 3.2.3 | loại bảng | `main_bao_cao,bao_cao_ngay,BASE TABLE main_sach,stg_cap_nhat,VIEW` |
| 3.3.1 | dbt build, dữ liệu tốt | `PASS=7 WARN=0 ERROR=0 SKIP=0` |
| 3.3.1 | dbt build, bưu cục lạ | `PASS=6 WARN=0 ERROR=1 SKIP=0 FAIL 10 relationships` |
| 3.3.3 | tiền tệp 11/11 và 12/11 | `2026-11-11,895,427093000 2026-11-12,855,408041` |
| 3.3.3 | chưa có kiểm tra bất thường | `PASS=7 WARN=0 ERROR=0 SKIP=0` |
| 3.3.3 | có kiểm tra bất thường | `PASS=6 WARN=0 ERROR=1 SKIP=1` |
| 3.3.3 | đã sửa tệp | `PASS=8 WARN=0 ERROR=0 SKIP=0` |
| 3.4.1 | đơn tạo, lệch ngày, 06/11 theo UTC, theo VN | `4142,1184,275,275` |
| 3.4.3 | ::date, phiên Asia/Ho_Chi_Minh | `2026-11-05,329` |
| 3.4.3 | ::date, phiên UTC | `2026-11-05,316` |
| 3.4.3 | dbt build kèm unit test | `PASS=9 WARN=0 ERROR=0 SKIP=0` |
| 4.1.1 | dbt build | `PASS=11 WARN=0 ERROR=0 SKIP=0` |
| 4.1.1 | SG1 ngày 05/11 | `2026-11-05,SG1,49,46,22731000` |
| 4.1.1 | dòng, đơn giao, tiền thu | `84,3452,1654337000` |
| 4.1.2 | cộng dồn: dòng, đơn giao, tiền thu | `84,3452,1654337000` |
| 4.2.1 | đơn giao 05/11 nhìn từ bốn sáng | `284 284 286 288` |
| 4.2.1 | tới muộn 0, 1, 2, 3 ngày | `3369 28 23 32` |
| 4.2.3 | nhìn lại 0 ngày: có, đủ, dòng lệch | `3369, 3452, 50` |
| 4.2.3 | nhìn lại 1 ngày: có, đủ, dòng lệch | `3397, 3452, 37` |
| 4.2.3 | nhìn lại 2 ngày: có, đủ, dòng lệch | `3420, 3452, 25` |
| 4.2.3 | nhìn lại 3 ngày: có, đủ, dòng lệch | `3452, 3452, 0` |
| 4.3.1 | độ mới đạt mà thiếu tệp ngày | `2026-11-09` |
| 5.2.1 | dbt build trong DAG | `PASS=12 WARN=0 ERROR=0 SKIP=0` |
| 5.2.1 | báo cáo 04/11 | `Giao 253 đơn, thu 116,109,000 đồng.` |
| 5.2.2 | tệp sai đơn vị | `PASS=7 WARN=0 ERROR=1 SKIP=4` |
| 5.2.2 | báo cáo 05/11 sau khi sửa | `Giao 284 đơn, thu 138,372,000 đồng.` |
| 5.3.1 | ds của lượt 06:00 ngày 05/11 | `2026-11-04` |
| 5.3.1 | ds của lượt 08:00 ngày 05/11 | `2026-11-05` |
| 5.3.3 | sau khi chạy bù 06, 07, 08/11: đơn giao, tiền | `1808,869570000` |
| 6.1.2 | dbt build khi SG1 lệch giờ | `PASS=12 WARN=0 ERROR=0 SKIP=0` |
| 6.1.2 | báo cáo SG1 đúng | `2026-11-09,46,22744000 2026-11-10,46,22714000 2026-11-11,45,21796000` |
| 6.1.2 | báo cáo SG1 sai | `2026-11-09,46,22744000 2026-11-10,30,15092000 2026-11-11,61,29418000` |
| 6.1.2 | lớp sạch, dòng ở tương lai | `CT1,169,0 DN1,151,0 HN1,131,0 HN2,148,0 SG1,147,46 SG2,145,0` |
| 6.1.2 | sau khi thêm kiểm tra | `PASS=8 WARN=0 ERROR=1 SKIP=4 FAIL 46 khong_o_tuong_lai` |
| 6.1.2 | sau khi sửa và chạy bù | `PASS=13 WARN=0 ERROR=0 SKIP=0` |
<!-- lab -->
