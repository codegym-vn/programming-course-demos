# React Native × AI (khoá 207 CodeGym Learn)

- `data/`: dữ liệu CodeGym Shop dùng chung (products.json 12 sản phẩm, categories.json, ảnh PNG `anh/sp1..12.png`).
- `engine/`: RN Playground (react-native-web 0.22 + React 19 + sucrase, đóng gói sẵn trong `rn-runtime.js`). Trang dùng: `<div class="rnpg" data-title data-hint>` + `<script type="text/plain" id="rnpg-code">` + nạp `rn-runtime.js`, `rn-playground.js`, `rn-playground.css`. Thư viện dùng được trong code: react, react-native, react-native-safe-area-context (giả lập), expo-status-bar (rỗng), expo-image (ánh xạ sang Image), @expo/vector-icons (biểu tượng ký tự).
- `m1/xin-chao/`: trang mẫu.

## Trang mô phỏng

| Trang | Dùng ở bài | Nội dung |
|---|---|---|
| m1/xin-chao | mẫu engine | Màn hình chào có Image, Pressable, Alert |
| m1/man-hinh-chao | 19720 (1.2 View, Text và component đầu tiên) | Màn hình chào CodeGym Shop: lời chào theo giờ, component TheThongTin nhận props |
| m2/stylesheet | 19726 (2.1 StyleSheet) | Thẻ sản phẩm dùng StyleSheet.create, mảng style khi hết hàng |
| m2/flexbox | 19727 (2.1 Flexbox trên màn hình điện thoại) | Bố cục thanh trên, hàng nút, vùng nội dung flex: 1, thanh dưới |
| m2/hinh-anh | 19729 (2.2 Hiển thị hình ảnh) | Image với resizeMode cover/contain/stretch trong khung cố định |
| m2/the-san-pham | 19733 (2.3 Dựng thẻ sản phẩm CodeGym Shop) | `TheSanPham({ sanPham })`: giá VNĐ, nhãn Hết hàng/Chỉ còn N, numberOfLines |
| m3/ao-hoa-danh-sach | 19736 (3.1 ScrollView và FlatList) | Trang tự chứa (không phải RN): so ScrollView và FlatList với 1.000 sản phẩm, đếm số thẻ đang vẽ. Nhúng cao 620 |
| m3/luoi-san-pham | 19737 (3.1 FlatList nâng cao) | FlatList numColumns, lọc theo từ khoá, ListEmptyComponent |
| m3/pressable | 19739 (3.2 Pressable: chạm, giữ và phản hồi) | Chạm, giữ lâu, pressed style, Alert mô phỏng, Console |
| m3/man-hinh-san-pham | 19743 (3.3 Ghép màn hình Sản phẩm) | Màn hình Sản phẩm đầy đủ: ô tìm bỏ dấu, chip danh mục, trạng thái trống |
| m4/ngan-xep-man-hinh | 19746 (4.1 Điều hướng dựa trên tệp) | Mô hình đơn giản hoá ngăn xếp màn hình: nút push /san-pham/3, push /gio-hang, replace, back, dismissAll; kịch bản đặt hàng Bước tiếp/Chạy hết/Lùi lại/Làm lại (?buoc=N), cột Ngăn xếp và Lịch sử lệnh. Tự chứa, nhúng cao 600 |
| m7/chat | 19777 (7.2 Giao diện chat) | Màn hình chat tab Tư vấn: FlatList inverted, bong bóng theo vai, chỉ báo "Đang trả lời...", câu hỏi gợi ý; trả lời giả lập theo từ khoá |
| m7/goi-y | 19782 (7.3 Thẻ gợi ý và chatbot an toàn) | Thẻ sản phẩm gợi ý dưới câu trả lời, lọc id không tồn tại và hết hàng, nút Thêm vào giỏ |
| demo-app | 19789 (8.3 Giới thiệu dự án cuối khoá) | Khung điện thoại 380×720 nhúng `demo-app/app/`: bản Expo web export của app CodeGym Shop hoàn chỉnh (chatbot giả lập). Build với baseUrl `/programming-course-demos/react-native-ai/demo-app/app`, rồi chạy `fix_pages.py` đổi `_expo`→`xpo`, `assets/node_modules`→`assets/nm` vì GitHub Pages (Jekyll) bỏ qua thư mục bắt đầu bằng `_` và `node_modules`. Nhúng cao 760 |
