# Kết quả truy vấn (chạy thật bằng sqlite3)

CodeGym (giả định) – tài liệu học tập. Tên người, số liệu là giả định.

Cách chạy lại: nạp 3 tệp CSV vào SQLite (bảng `khach_hang`, `don_hang`, `yeu_cau_doi_tra`), hoặc chạy `sqlite3 shop.db < sql-playground-mini.sql` cho bản rút gọn. Lệnh nạp CSV bằng sqlite3:

```text
sqlite3 shop.db
.mode csv
.import --skip 1 khach-hang.csv khach_hang
.import --skip 1 don-hang-6-thang.csv don_hang
.import --skip 1 yeu-cau-doi-tra.csv yeu_cau_doi_tra
```

Lưu ý: nạp kiểu này thì mọi cột là chữ; tạo bảng trước bằng phần CREATE TABLE ở đầu `sql-playground-mini.sql` rồi mới `.import` để cột tiền là số. `total_vnd` là tiền hàng theo giá niêm yết, `discount_vnd` là tiền giảm; khách thực trả = `total_vnd - discount_vnd`. Dữ liệu không có ngày khách nhận hàng, chỉ có ngày đặt.

## Trên bộ đầy đủ (3 tệp CSV)

### TV1. Đếm số khách, số đơn, doanh thu thực trả

```sql
SELECT COUNT(DISTINCT customer_id) AS so_khach,
       COUNT(*) AS so_don,
       SUM(total_vnd - discount_vnd) AS doanh_thu_thuc_tra
FROM don_hang;
```

Kết quả:

```text
so_khach  so_don  doanh_thu_thuc_tra
--------  ------  ------------------
120       462     381251000
```

### TV2. Phân bố khách theo số đơn trong 6 tháng

```sql
SELECT so_don, COUNT(*) AS so_khach
FROM (SELECT customer_id, COUNT(*) AS so_don
      FROM don_hang GROUP BY customer_id)
GROUP BY so_don ORDER BY so_don;
```

Kết quả:

```text
so_don  so_khach
------  --------
1       59      
2       10      
3       6       
4       11      
5       3       
6       3       
7       6       
8       4       
9       3       
10      3       
11      3       
12      1       
13      2       
14      4       
15      2
```

### TV3. Tỉ lệ khách mua từ 2 lần trở lên (giả định của anh Quang)

```sql
SELECT COUNT(*) AS tong_khach,
       SUM(so_don >= 2) AS khach_mua_lai,
       ROUND(100.0 * SUM(so_don >= 2) / COUNT(*), 1) AS ty_le_pct
FROM (SELECT customer_id, COUNT(*) AS so_don
      FROM don_hang GROUP BY customer_id);
```

Kết quả:

```text
tong_khach  khach_mua_lai  ty_le_pct
----------  -------------  ---------
120         61             50.8
```

### TV4. Số yêu cầu đổi trả theo lý do (giả định của chị Hằng)

```sql
SELECT reason, COUNT(*) AS so_yeu_cau,
       ROUND(100.0 * COUNT(*) /
         (SELECT COUNT(*) FROM yeu_cau_doi_tra), 1) AS ty_le_pct
FROM yeu_cau_doi_tra
GROUP BY reason
ORDER BY so_yeu_cau DESC, reason;
```

Kết quả:

```text
reason             so_yeu_cau  ty_le_pct
-----------------  ----------  ---------
giao nhầm          24          33.3     
hàng lỗi           18          25.0     
sai size           11          15.3     
không còn nhu cầu  10          13.9     
giao trễ           9           12.5
```

### TV5. Lý do đổi trả theo danh mục hàng

```sql
SELECT d.category, r.reason, COUNT(*) AS so_yeu_cau
FROM yeu_cau_doi_tra r
JOIN don_hang d ON d.order_id = r.order_id
GROUP BY d.category, r.reason
ORDER BY d.category, so_yeu_cau DESC, r.reason;
```

Kết quả:

```text
category         reason             so_yeu_cau
---------------  -----------------  ----------
Khoá học online  không còn nhu cầu  5         
Sách             giao nhầm          8         
Sách             hàng lỗi           4         
Sách             giao trễ           3         
Sách             không còn nhu cầu  1         
Thiết bị nhỏ     hàng lỗi           6         
Thiết bị nhỏ     giao nhầm          2         
Thiết bị nhỏ     giao trễ           2         
Văn phòng phẩm   giao nhầm          7         
Văn phòng phẩm   hàng lỗi           5         
Văn phòng phẩm   giao trễ           4         
Văn phòng phẩm   không còn nhu cầu  1         
Đồng phục        sai size           11        
Đồng phục        giao nhầm          7         
Đồng phục        hàng lỗi           3         
Đồng phục        không còn nhu cầu  3
```

### TV6. Tỉ lệ đơn có yêu cầu đổi trả theo danh mục

```sql
SELECT d.category, COUNT(*) AS so_don,
       COUNT(r.return_id) AS co_doi_tra,
       ROUND(100.0 * COUNT(r.return_id) / COUNT(*), 1) AS ty_le_pct
FROM don_hang d
LEFT JOIN yeu_cau_doi_tra r ON r.order_id = d.order_id
GROUP BY d.category
ORDER BY ty_le_pct DESC;
```

Kết quả:

```text
category         so_don  co_doi_tra  ty_le_pct
---------------  ------  ----------  ---------
Đồng phục        101     24          23.8     
Văn phòng phẩm   103     17          16.5     
Thiết bị nhỏ     73      10          13.7     
Sách             118     16          13.6     
Khoá học online  67      5           7.5
```

### TV7. Số ngày từ đặt hàng đến khi gửi yêu cầu (hạn 7 hay 30 ngày)

```sql
SELECT CASE
         WHEN julianday(r.request_date) - julianday(d.order_date) <= 7
           THEN '1-7 ngày'
         WHEN julianday(r.request_date) - julianday(d.order_date) <= 14
           THEN '8-14 ngày'
         ELSE '15-30 ngày' END AS khoang,
       COUNT(*) AS so_yeu_cau
FROM yeu_cau_doi_tra r
JOIN don_hang d ON d.order_id = r.order_id
GROUP BY khoang ORDER BY khoang;
```

Kết quả:

```text
khoang      so_yeu_cau
----------  ----------
1-7 ngày    54        
15-30 ngày  7         
8-14 ngày   11
```

### TV8. Trạng thái yêu cầu và tổng tiền đã hoàn

```sql
SELECT status, COUNT(*) AS so_yeu_cau,
       SUM(refund_vnd) AS tong_hoan_vnd
FROM yeu_cau_doi_tra
GROUP BY status ORDER BY so_yeu_cau DESC, status;
```

Kết quả:

```text
status        so_yeu_cau  tong_hoan_vnd
------------  ----------  -------------
Đã hoàn tiền  39          34998000     
Đã đổi hàng   14          0            
Đang xử lý    13          0            
Từ chối       6           0
```

### TV9. Khách có đơn đầu bị đổi trả có quay lại ít hơn không

```sql
WITH dau AS (
  SELECT customer_id, MIN(order_id) AS don_dau
  FROM don_hang GROUP BY customer_id
), dem AS (
  SELECT customer_id, COUNT(*) AS so_don
  FROM don_hang GROUP BY customer_id
)
SELECT CASE WHEN r.return_id IS NULL
         THEN 'Đơn đầu không đổi trả'
         ELSE 'Đơn đầu có đổi trả' END AS nhom,
       COUNT(*) AS so_khach,
       SUM(dem.so_don >= 2) AS mua_lai,
       ROUND(100.0 * SUM(dem.so_don >= 2) / COUNT(*), 1) AS ty_le_pct
FROM dau
JOIN dem ON dem.customer_id = dau.customer_id
LEFT JOIN yeu_cau_doi_tra r ON r.order_id = dau.don_dau
GROUP BY nhom;
```

Kết quả:

```text
nhom                   so_khach  mua_lai  ty_le_pct
---------------------  --------  -------  ---------
Đơn đầu có đổi trả     30        11       36.7     
Đơn đầu không đổi trả  90        50       55.6
```

### TV10. Đơn có giảm giá: tích điểm trước hay sau giảm giá chênh bao nhiêu

```sql
SELECT COUNT(*) AS so_don_co_giam,
       SUM(total_vnd) / 10000 AS diem_neu_tinh_truoc_giam,
       SUM(total_vnd - discount_vnd) / 10000 AS diem_neu_tinh_sau_giam
FROM don_hang
WHERE discount_vnd > 0;
```

Kết quả:

```text
so_don_co_giam  diem_neu_tinh_truoc_giam  diem_neu_tinh_sau_giam
--------------  ------------------------  ----------------------
144             11284                     9853
```

### TV11. Hạng thành viên nếu áp ngưỡng anh Quang nêu (chi tiêu 6 tháng)

```sql
SELECT CASE
         WHEN chi_tieu >= 10000000 THEN 'Vàng'
         WHEN chi_tieu >= 3000000 THEN 'Bạc'
         ELSE 'Đồng' END AS hang,
       COUNT(*) AS so_khach
FROM (SELECT customer_id,
             SUM(total_vnd - discount_vnd) AS chi_tieu
      FROM don_hang GROUP BY customer_id)
GROUP BY hang ORDER BY so_khach DESC;
```

Kết quả:

```text
hang  so_khach
----  --------
Đồng  77      
Bạc   34      
Vàng  9
```

## Trên bản rút gọn sql-playground-mini.sql

Cùng xu hướng, số nhỏ hơn. Dùng cho khối truy vấn SQL trong bài 20292.

### TV3 (mini). Tỉ lệ khách mua từ 2 lần trở lên (giả định của anh Quang)

```text
tong_khach  khach_mua_lai  ty_le_pct
----------  -------------  ---------
60          33             55.0
```

### TV4 (mini). Số yêu cầu đổi trả theo lý do (giả định của chị Hằng)

```text
reason             so_yeu_cau  ty_le_pct
-----------------  ----------  ---------
giao nhầm          13          34.2     
hàng lỗi           7           18.4     
không còn nhu cầu  7           18.4     
sai size           7           18.4     
giao trễ           4           10.5
```

### TV9 (mini). Khách có đơn đầu bị đổi trả có quay lại ít hơn không

```text
nhom                   so_khach  mua_lai  ty_le_pct
---------------------  --------  -------  ---------
Đơn đầu có đổi trả     12        4        33.3     
Đơn đầu không đổi trả  48        29       60.4
```
