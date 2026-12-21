# Giáo viên bớt 10 giờ giấy tờ mỗi tuần với Gemini: trang mô phỏng

Trang mô phỏng nhúng vào khoá học GV10 trên CodeGym Learn. Tình huống và số liệu là giả định; học sinh chỉ xuất hiện bằng mã hoặc tên giả, câu trả lời của AI trong các trang hội thoại là soạn sẵn để minh hoạ.

## Danh sách trang

| Trang | Dùng ở bài | Nội dung |
|---|---|---|
| [module-1-do-10-gio-cua-ban-va-chuan-bi/1-1-bat-dau/do-gio-truoc/](module-1-do-10-gio-cua-ban-va-chuan-bi/1-1-bat-dau/do-gio-truoc/) | 17740 Đo giờ giấy tờ của bạn trước khi bắt đầu | Nhập giờ cho 8 nhóm việc giấy tờ, xem tổng và biểu đồ, lưu mốc "trước" trên trình duyệt |
| [module-1-do-10-gio-cua-ban-va-chuan-bi/1-1-bat-dau/an-danh-bang-diem/](module-1-do-10-gio-cua-ban-va-chuan-bi/1-1-bat-dau/an-danh-bang-diem/) | 17741 Mở Gemini đúng tài khoản và ẩn danh dữ liệu học sinh | Bảng 10 em lớp 8A: thay tên bằng mã, gửi AI, điền lại tên |
| [module-1-do-10-gio-cua-ban-va-chuan-bi/1-1-bat-dau/cau-lenh-5-phan/](module-1-do-10-gio-cua-ban-va-chuan-bi/1-1-bat-dau/cau-lenh-5-phan/) | 17742 Câu lệnh 5 phần cho giáo viên | Bật tắt 5 phần của câu lệnh cho 4 cấp học, xem kết quả mẫu đổi theo |
| [module-2-soan-bai-trong-30-phut/2-1-ke-hoach-bai-day-theo-mau-truong/tien-trinh-tu-yccd/](module-2-soan-bai-trong-30-phut/2-1-ke-hoach-bai-day-theo-mau-truong/tien-trinh-tu-yccd/) | 17745 Từ yêu cầu cần đạt đến tiến trình bài dạy | Hội thoại: cô Phương đi từ yêu cầu cần đạt tới tiến trình 2 tiết qua 2 lượt sửa |
| [module-2-soan-bai-trong-30-phut/2-1-ke-hoach-bai-day-theo-mau-truong/phieu-va-tro-choi-ghep-the/](module-2-soan-bai-trong-30-phut/2-1-ke-hoach-bai-day-theo-mau-truong/phieu-va-tro-choi-ghep-the/) | 17747 Phiếu học tập, trò chơi khởi động, câu hỏi thảo luận | Hội thoại: thầy Hùng soạn phiếu và trò chơi ghép thẻ Tiếng Việt lớp 3 |
| [module-2-soan-bai-trong-30-phut/2-2-tro-ly-soan-bai-cua-rieng-ban/tao-tro-ly-soan-bai/](module-2-soan-bai-trong-30-phut/2-2-tro-ly-soan-bai-cua-rieng-ban/tao-tro-ly-soan-bai/) | 17748 Dựng "Trợ lý soạn bài" | Từng bước tạo trợ lý: Gem (tài khoản trường) và skill (tài khoản cá nhân) |
| [module-3-ra-de-trong-20-phut/3-1-de-theo-ma-tran/ma-tran-de-kiem-tra/](module-3-ra-de-trong-20-phut/3-1-de-theo-ma-tran/ma-tran-de-kiem-tra/) | 17752 Ma trận và bản đặc tả | Bảng ma trận Toán 8 tự cộng số câu, điểm và tỉ lệ Biết/Hiểu/Vận dụng |
| [module-3-ra-de-trong-20-phut/3-1-de-theo-ma-tran/cau-hoi-theo-o-dac-ta/](module-3-ra-de-trong-20-phut/3-1-de-theo-ma-tran/cau-hoi-theo-o-dac-ta/) | 17753 Sinh câu hỏi theo từng ô đặc tả | Hội thoại: cô Phương sinh câu hỏi có nhãn ô và đáp án |
| [module-3-ra-de-trong-20-phut/3-2-nhan-de-ngan-hang-cau-hoi-cham-nhap/bon-ma-de/](module-3-ra-de-trong-20-phut/3-2-nhan-de-ngan-hang-cau-hoi-cham-nhap/bon-ma-de/) | 17755 Bốn mã đề, đề bù, đề cho em cần hỗ trợ | Hội thoại: trộn 4 mã đề, sửa bảng đáp án theo mã |
| [module-3-ra-de-trong-20-phut/3-2-nhan-de-ngan-hang-cau-hoi-cham-nhap/cham-nhap-tu-luan/](module-3-ra-de-trong-20-phut/3-2-nhan-de-ngan-hang-cau-hoi-cham-nhap/cham-nhap-tu-luan/) | 17757 AI chấm nháp bài tự luận | Hội thoại: cô Quỳnh chấm nháp bài nghị luận ẩn danh rồi tự quyết điểm |

## Engine

Mỗi trang dựng từ một engine trong `_engine/` và một tệp dữ liệu:

```bash
python3 _engine/build.py <engine> _engine/<engine>/data/<tep>.json <thư mục trang>
```

| Engine | Dùng cho | Tham số URL |
|---|---|---|
| `time-calculator` | Đo giờ trước/sau. Dữ liệu `"mode": "truoc"` hoặc `"sau"`. Chế độ "sau" đọc mốc "trước" đã lưu (localStorage `gv10-moc-truoc`), lưu số "sau" vào `gv10-moc-sau`; chưa có mốc trước thì cột Trước thành ô nhập. Mẫu chế độ sau: `data/vi-du-che-do-sau.json` | `?che-do=sau`, `?vd=1` (điền số ví dụ) |
| `anonymizer` | Ẩn danh bảng dữ liệu 4 bước | `?buoc=1..4` |
| `assistant-builder` | Ghép câu lệnh nhiều phần theo tình huống | `?vd=N`, `?tat=3,5` |
| `step-reveal` | Từng bước thao tác trong một cửa sổ giả lập, nhiều biến thể | `?vd=N`, `?buoc=N` |
| `matrix-builder` | Ma trận đề tự cộng | `?trong=1` (bảng trống) |
| `chat-replay` | Phát lại hội thoại có nhận xét | |

Trang mô phỏng chỉ để minh hoạ; tên nút, gói miễn phí và hạn mức có thể thay đổi; kiểm trên trang của nhà cung cấp.
