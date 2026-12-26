# C++ đa luồng và lập trình hệ thống: trang mô phỏng

Trang mô phỏng tương tác cho khoá "C++ đa luồng và lập trình hệ thống" trên CodeGym Learn (course 198). Mỗi trang là một tệp `index.html` tự chứa (CSS và JS nội tuyến, không gọi mạng), nhúng vào bài đọc bằng iframe.

Mã nguồn: trang của agent C dựng từ `_src-C/` + `_engine-C/` theo cùng cách; trang của agent B dựng từ `_src-B/<slug>.html` + `_engine-B/` (`python3 _engine-B/build.py _src-B/<slug>.html <module>/<slug>/index.html`). Trang của agent A dựng từ `_src-A/<slug>.html` + engine `_engine-A/` bằng `python3 _engine-A/build.py _src-A/<slug>.html <module>/<slug>/index.html`.

| Trang | Dùng ở bài | Nội dung |
|---|---|---|
| [module-1-tien-trinh-luong/khong-gian-dia-chi/](module-1-tien-trinh-luong/khong-gian-dia-chi/) | Tiến trình và luồng: ai sở hữu bộ nhớ nào | Thêm luồng (stack mới, heap và biến toàn cục dùng chung), thêm tiến trình (bản sao riêng), tăng biến toàn cục |
| [module-2-std-thread/dong-thoi-gian-join/](module-2-std-thread/dong-thoi-gian-join/) | std::thread, join và detach | Dòng thời gian: main tạo 3 luồng rồi join từng luồng, thấy main đứng chờ |
| [module-3-mutex-deadlock/xen-ke-counter/](module-3-mutex-deadlock/xen-ke-counter/) | Race condition: khi counter++ không còn đúng | Học viên đóng vai bộ lập lịch, xen kẽ đọc-cộng-ghi của hai luồng và thấy cập nhật bị mất |
| [module-3-mutex-deadlock/deadlock-hai-mutex/](module-3-mutex-deadlock/deadlock-hai-mutex/) | Deadlock: hai luồng chờ nhau mãi mãi | Hai luồng, hai mutex, đồ thị chờ khép vòng; chuyển sang thứ tự khoá thống nhất |
| [module-4-dong-bo-phoi-hop/cv-wait-notify/](module-4-dong-bo-phoi-hop/cv-wait-notify/) | condition_variable: chờ đến khi điều kiện đúng | Bấm từng bước hai kịch bản (worker chạy trước, main chạy trước): wait mở mutex khi ngủ, notify, predicate chống mất tín hiệu |
| [module-4-dong-bo-phoi-hop/producer-consumer/](module-4-dong-bo-phoi-hop/producer-consumer/) | Mô hình producer-consumer với hàng đợi có giới hạn | Chỉnh tốc độ producer, consumer và sức chứa; thấy hàng đầy (áp lực ngược), hàng rỗng, close() rồi consumer thoát |
| [module-5-async-thread-pool/thread-pool/](module-5-async-thread-pool/thread-pool/) | Thread pool: tái sử dụng luồng cho nhiều tác vụ | submit tác vụ total_ms(n) vào pool 3 worker, future chuyển sẵn sàng hoặc mang ngoại lệ; "Huỷ pool" làm hết việc rồi dừng |
| [module-6-atomic-memory-model/cas-loop/](module-6-atomic-memory-model/cas-loop/) | compare_exchange và vòng lặp CAS | Hai luồng cập nhật max_ms: một CAS thất bại, cur được nạp giá trị mới, thử lại và thành công |
| [module-6-atomic-memory-model/release-acquire/](module-6-atomic-memory-model/release-acquire/) | acquire, release và relaxed | Bật release/acquire hoặc relaxed, chạy nhiều lần: mô hình cho thấy relaxed có thể thấy cờ trước dữ liệu |
| [module-7-posix/fork-wait/](module-7-posix/fork-wait/) | fork, wait và trạng thái thoát | Bấm từng dòng: tiến trình nhân đôi ở fork, biến x tách bản ở cha và con, cha chờ ở waitpid, con thành zombie rồi được dọn |
| [module-8-mang-may-chu/server-thread-pool/](module-8-mang-may-chu/server-thread-pool/) | Máy chủ đa luồng: mỗi kết nối một luồng hay thread pool | Thêm client vào server có 1–4 worker, kết nối dư nằm trong hàng đợi, ngắt client để giải phóng worker |
