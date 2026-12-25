# C++ đa luồng và lập trình hệ thống: trang mô phỏng

Trang mô phỏng tương tác cho khoá "C++ đa luồng và lập trình hệ thống" trên CodeGym Learn (course 198). Mỗi trang là một tệp `index.html` tự chứa (CSS và JS nội tuyến, không gọi mạng), nhúng vào bài đọc bằng iframe.

Mã nguồn: trang của agent C dựng từ `_src-C/` + `_engine-C/` theo cùng cách. Trang của agent A dựng từ `_src-A/<slug>.html` + engine `_engine-A/` bằng `python3 _engine-A/build.py _src-A/<slug>.html <module>/<slug>/index.html`.

| Trang | Dùng ở bài | Nội dung |
|---|---|---|
| [module-1-tien-trinh-luong/khong-gian-dia-chi/](module-1-tien-trinh-luong/khong-gian-dia-chi/) | Tiến trình và luồng: ai sở hữu bộ nhớ nào | Thêm luồng (stack mới, heap và biến toàn cục dùng chung), thêm tiến trình (bản sao riêng), tăng biến toàn cục |
| [module-2-std-thread/dong-thoi-gian-join/](module-2-std-thread/dong-thoi-gian-join/) | std::thread, join và detach | Dòng thời gian: main tạo 3 luồng rồi join từng luồng, thấy main đứng chờ |
| [module-3-mutex-deadlock/xen-ke-counter/](module-3-mutex-deadlock/xen-ke-counter/) | Race condition: khi counter++ không còn đúng | Học viên đóng vai bộ lập lịch, xen kẽ đọc-cộng-ghi của hai luồng và thấy cập nhật bị mất |
| [module-3-mutex-deadlock/deadlock-hai-mutex/](module-3-mutex-deadlock/deadlock-hai-mutex/) | Deadlock: hai luồng chờ nhau mãi mãi | Hai luồng, hai mutex, đồ thị chờ khép vòng; chuyển sang thứ tự khoá thống nhất |
| [module-7-posix/fork-wait/](module-7-posix/fork-wait/) | fork, wait và trạng thái thoát | Bấm từng dòng: tiến trình nhân đôi ở fork, biến x tách bản ở cha và con, cha chờ ở waitpid, con thành zombie rồi được dọn |
| [module-8-mang-may-chu/server-thread-pool/](module-8-mang-may-chu/server-thread-pool/) | Máy chủ đa luồng: mỗi kết nối một luồng hay thread pool | Thêm client vào server có 1–4 worker, kết nối dư nằm trong hàng đợi, ngắt client để giải phóng worker |
