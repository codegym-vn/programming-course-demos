# React Native × AI (khoá 207 CodeGym Learn)

- `data/`: dữ liệu CodeGym Shop dùng chung (products.json 12 sản phẩm, categories.json, ảnh PNG `anh/sp1..12.png`).
- `_engine/`: RN Playground (react-native-web 0.22 + React 19 + sucrase, đóng gói sẵn trong `rn-runtime.js`). Trang dùng: `<div class="rnpg" data-title data-hint>` + `<script type="text/plain" id="rnpg-code">` + nạp `rn-runtime.js`, `rn-playground.js`, `rn-playground.css`. Thư viện dùng được trong code: react, react-native, react-native-safe-area-context (giả lập), expo-status-bar (rỗng), expo-image (ánh xạ sang Image), @expo/vector-icons (biểu tượng ký tự).
- `m1/xin-chao/`: trang mẫu.

## Trang mô phỏng

| Trang | Dùng ở bài | Nội dung |
|---|---|---|
| m1/xin-chao | mẫu engine | Màn hình chào có Image, Pressable, Alert |
