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
| 1 | m1/bien-va-kieu | 20438 | ví dụ: val/var, chuỗi mẫu, tổng tiền đơn |
| 1 | m1/ham | 20439 | ví dụ: formatVND, tinhGiamGia |
| 1 | m1/luyen-tap-bien-ham | 20440 | luyện tập 4 bài tự chấm |
| 1 | m1/when-vong-lap | 20441 | ví dụ: hangKhach bằng when |
| 1 | m1/an-toan-null | 20442 | ví dụ: ?. ?: let |
| 1 | m1/luyen-tap-when-null | 20443 | luyện tập 4 bài tự chấm |
| 2 | m2/data-class | 20446 | ví dụ: data class, copy, == |
| 2 | m2/luyen-tap-mo-hinh | 20448 | luyện tập 4 bài tự chấm |
| 2 | m2/collection-lambda | 20449 | ví dụ: lọc, sắp, nhóm 12 sản phẩm |
| 2 | m2/luyen-tap-danh-sach | 20451 | luyện tập 4 bài tự chấm |
| 2 | m2/coroutine-co-ban | 20452 | ví dụ: runBlocking, launch, delay |
| 2 | m2/async-song-song | 20453 | ví dụ: tuần tự so với async |
| 2 | m2/flow-dem-nguoc | 20454 | ví dụ: Flow đếm ngược, StateFlow |
