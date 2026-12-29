# Kotlin Lab: trang chạy Kotlin thật cho khoá "Làm app Android thời AI với Kotlin"

Kotlin chạy trên máy chủ chính thức api.kotlinlang.org (Kotlin 2.5.0, CORS mở), nhúng vào bài đọc CodeGym Learn bằng khối embed.

## Engine (`engine/`)
- `vi-du.html`: mẫu trang ví dụ. Widget Kotlin Playground (`unpkg.com/kotlin-playground@1`). Mỗi đoạn code là một `<div class="kl-code" data-version="2.5.0" theme="idea">` chứa code có `fun main()`. Ký tự `<` trong code viết `&lt;`. Học viên sửa rồi bấm nút ▶ xanh ở góc phải khung code.
- `luyen-tap.html`: mẫu trang luyện tập tự chấm. `KotlinLab.khoiTao({ bai: [ { tieuDe, de (HTML), khoiDau, goiY, tests: [ { goi: 'bieuThucKotlin', mongDoi: 'output println chạy thật' } ] } ] })`. Nút **▶ Kiểm tra** ghép code học viên + `fun main()` ẩn in từng `goi`, so với `mongDoi`. Code khởi đầu KHÔNG có `fun main()`.
- Trang thật đặt ở `m<N>/<slug>/index.html`, tham chiếu `../../engine/...`. Mẫu chạy được: `m0/mau-vi-du/`, `m0/mau-luyen-tap/`.
- Kiểm: chạy `python3 -m http.server <cổng>` ở thư mục gốc repo (không mở file://, sẽ lỗi CORS).

## Trang

| Module | Trang | Hoạt động | Ghi chú |
|---|---|---|---|
| 0 | m0/mau-vi-du, m0/mau-luyen-tap | (mẫu) | engine |
