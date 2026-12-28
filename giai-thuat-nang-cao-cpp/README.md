# Giải thuật nâng cao với C++: trang mô phỏng

Trang mô phỏng tương tác cho khoá "Giải thuật nâng cao với C++" trên CodeGym Learn (course 200). Mỗi trang là một tệp `index.html` tự chứa (CSS và JS nội tuyến, không gọi mạng), nhúng vào bài đọc bằng iframe.

Mã nguồn: mỗi nhóm trang dựng từ `_src-X/<slug>.html` + engine `_engine-X/` (X = A cho Module 1–3, B cho Module 4–6, C cho Module 7–8) bằng `python3 _engine-X/build.py _src-X/<slug>.html <module>/<slug>/index.html`. Sửa trong `_src-X`, rồi build lại; không sửa trực tiếp `index.html`.

| Trang | Dùng ở bài | Nội dung |
|---|---|---|
| [module-1-do-phuc-tap-mang/bang-do-phuc-tap/](module-1-do-phuc-tap-mang/bang-do-phuc-tap/) | 19183 Bài chấm tự động và đọc giới hạn để chọn độ phức tạp | Nhập n, xem số phép tính ước lượng của từng độ phức tạp và độ phức tạp nào chạy kịp 1 giây |
| [module-1-do-phuc-tap-mang/tien-to-2d/](module-1-do-phuc-tap-mang/tien-to-2d/) | 19186 Tiền tố hai chiều và mảng hiệu | Lưới 4 × 5, chọn hình chữ nhật, thấy bốn ô P cộng trừ ra tổng vùng |
| [module-1-do-phuc-tap-mang/hai-con-tro/](module-1-do-phuc-tap-mang/hai-con-tro/) | 19188 Hai con trỏ | Cửa sổ trượt tìm đoạn ngắn nhất có tổng ít nhất S, hai con trỏ chỉ tiến |
| [module-1-do-phuc-tap-mang/ngan-xep-don-dieu/](module-1-do-phuc-tap-mang/ngan-xep-don-dieu/) | 19190 Ngăn xếp đơn điệu và deque đơn điệu | Phần tử lớn hơn kế tiếp: đẩy, bật ngăn xếp từng bước và điền đáp án |
| [module-2-sap-xep-nhi-phan/quet-duong/](module-2-sap-xep-nhi-phan/quet-duong/) | 19197 Nén toạ độ và quét đường | Sự kiện bắt đầu/kết thúc của các khung giao, quét theo thời gian để tìm lúc nhiều đơn đồng thời nhất |
| [module-2-sap-xep-nhi-phan/nhi-phan-dap-an/](module-2-sap-xep-nhi-phan/nhi-phan-dap-an/) | 19199 Tìm kiếm nhị phân trên đáp án | Chia gói cho k xe: lo, hi, mid và check(mid) từng vòng |
| [module-3-quay-lui-bitmask/cay-quay-lui/](module-3-quay-lui-bitmask/cay-quay-lui/) | 19205 Khuôn quay lui: chọn, đệ quy, bỏ chọn | Cây quay lui chọn gói có tổng đúng W, bật tắt cắt nhánh và đếm nút |
| [module-3-quay-lui-bitmask/bitmask/](module-3-quay-lui-bitmask/bitmask/) | 19209 Bitmask: biểu diễn tập con bằng số nguyên | Bật tắt 6 bit, thấy mask, tập gói tương ứng và kết quả các phép bit |
| [module-7-do-thi-nang-cao/kahn/](module-7-do-thi-nang-cao/kahn/) | 19249 Sắp xếp tô pô | Kahn từng bước: bậc vào, hàng đợi (hoặc hàng đợi ưu tiên cho thứ tự nhỏ nhất), phát hiện chu trình |
| [module-7-do-thi-nang-cao/dijkstra-bellman-ford/](module-7-do-thi-nang-cao/dijkstra-bellman-ford/) | 19254 Bellman-Ford | Hai tab Dijkstra và Bellman-Ford trên đồ thị có cạnh âm; thấy Dijkstra chốt sai, Bellman-Ford phát hiện chu trình âm (`?algo=bf` mở thẳng tab Bellman-Ford) |
| [module-8-chuoi-phong-van/kmp/](module-8-chuoi-phong-van/kmp/) | 19261 KMP | Mảng pi, con trỏ nhật ký chỉ tiến, k lùi theo pi, đếm số phép so so với cách ngây thơ |
| [module-4-quy-hoach-dong-co-ban/cay-loi-goi-fib/](module-4-quy-hoach-dong-co-ban/cay-loi-goi-fib/) | 19214 Đệ quy có nhớ | Cây lời gọi fib(6) khi không nhớ (25 lời gọi) và có nhớ (11 lời gọi); `?memo=1` mở thẳng chế độ có nhớ |
| [module-4-quy-hoach-dong-co-ban/bang-dp-luoi/](module-4-quy-hoach-dong-co-ban/bang-dp-luoi/) | 19216 Quy hoạch động dạng bảng | Điền bảng đường đi ít phí nhất trên lưới từ ô trên và ô trái, rồi truy vết ngược từ ô cuối |
| [module-4-quy-hoach-dong-co-ban/lis-mang-duoi/](module-4-quy-hoach-dong-co-ban/lis-mang-duoi/) | 19221 Dãy con tăng dài nhất | Mảng đuôi và `lower_bound` từng phần tử, thấy vì sao mảng đuôi luôn tăng |
| [module-5-quy-hoach-dong-nang-cao/tsp-bitmask/](module-5-quy-hoach-dong-nang-cao/tsp-bitmask/) | 19228 Quy hoạch động bitmask | Chọn mask và điểm đang đứng để thấy các trạng thái chuyển tới; điền bảng `dp[mask][v]` theo mask tăng dần |
| [module-5-quy-hoach-dong-nang-cao/dp-tren-cay/](module-5-quy-hoach-dong-nang-cao/dp-tren-cay/) | 19230 Quy hoạch động trên cây | Chọn kho không kề nhau: điền `dp[v][0]`, `dp[v][1]` theo hậu thứ tự, đổi lợi nhuận để thấy đáp án đổi |
| [module-6-cau-truc-du-lieu-nang-cao/union-find/](module-6-cau-truc-du-lieu-nang-cao/union-find/) | 19239 Union-Find | Bấm `unite`, `find` trên 8 điểm; bật tắt hợp theo kích thước và nén đường; `?mau=1`, `?mau=2&find=1` mở kịch bản mẫu |
| [module-6-cau-truc-du-lieu-nang-cao/fenwick/](module-6-cau-truc-du-lieu-nang-cao/fenwick/) | 19241 Cây Fenwick | Các ô `t[i]` được `sum` (bỏ bit thấp nhất) và `add` (cộng bit thấp nhất) đi qua; `?sum=7`, `?add=3,10` |
| [module-6-cau-truc-du-lieu-nang-cao/cay-phan-doan/](module-6-cau-truc-du-lieu-nang-cao/cay-phan-doan/) | 19243 Cây phân đoạn | Chọn đoạn MIN/SUM, thấy nút nằm trọn, nút bị cắt, nút không giao và số nút ghé mỗi tầng; `?op=sum&l=3&r=5` |
