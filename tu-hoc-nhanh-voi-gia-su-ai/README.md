# Tự học bất cứ kỹ năng nào nhanh gấp đôi với gia sư AI – trang mô phỏng

Trang mô phỏng của khoá trên CodeGym Learn (course 181). Tình huống và số liệu trong các trang là giả định (Công ty CodeGym giả định). Thư mục `bo-tu-hoc/`: tài liệu tải về của khoá.

# Trang mô phỏng của agent A (Module 1–3)

Gốc mã: `/Users/tuananhcan/Downloads/programming-course-demos/tu-hoc-nhanh-voi-gia-su-ai/`
URL gốc: `https://codegym-vn.github.io/programming-course-demos/tu-hoc-nhanh-voi-gia-su-ai/`
Mỗi trang là một `index.html` tự chứa (CSS/JS nhúng, không tải tài nguyên ngoài), dựng từ `engine/data/<slug>.json` bằng `sh engine/rebuild-a.sh`. Đã thử Playwright ở 720px và 380px: không lỗi JS, không tràn ngang. Chèn vào bài theo `agent-A-embeds.json`.

| Trang | Dùng ở bài | Nội dung |
|---|---|---|
| `module-1-vi-sao-tu-hoc-cham/1-1-bat-dau/che-do-thuong-va-che-do-hoc/` (chat-replay so sánh, 680px) | 18317 | Hà hỏi "giải thích VLOOKUP": cột trái chế độ thường đưa giải thích dài, cột phải chế độ học hỏi trình độ, cho làm một bước. Câu trả lời AI tự viết, cần chạy thật để thay. |
| `module-1-vi-sao-tu-hoc-cham/1-1-bat-dau/dung-gia-su-rieng/` (assistant-builder, 900px) | 18318 | 6 ô của bản hướng dẫn Gia sư riêng, thanh đủ/thiếu, ghép bản hoàn chỉnh, nút Sao chép; nút ví dụ Minh và Hà. |
| `module-2-muc-tieu-ban-do-ke-hoach-30-ngay/2-1-lap-ke-hoach-hoc/moc-ngay-1/` (before-after baseline, 640px) | 18321 | Đồng hồ 2 chế độ (bài kiểm tra 20 phút / làm thử nhiệm vụ đích), lưu mốc ngày 1 vào trình duyệt (`tgs-baseline`), sao chép dòng cho Bảng theo dõi. Trang đo của B (18345) đọc lại mốc này. |
| `module-2-…/2-1-lap-ke-hoach-hoc/ban-do-ky-nang/` (skill-map, 940px) | 18322 | Bản đồ kỹ năng của Hà (Google Sheets) và Minh (tiếng Anh bán hàng): bấm đổi mức, trang xếp thứ tự học theo mức sao và kỹ năng cần trước. |
| `module-2-…/2-1-lap-ke-hoach-hoc/ke-hoach-30-ngay/` (weekly-planner, 1000px) | 18324 | Chọn tuần cho từng kỹ năng con, xem 30 ô ngày với ngày ôn/dự phòng/đo, chi tiết 4 bước buổi học, cảnh báo quá tải và sai thứ tự, sao chép kế hoạch. |
| `module-3-hieu-nhanh-cung-gia-su-ai/3-1-hieu-nhanh-va-hieu-dung/giai-thich-ba-muc/` (chat-replay, 620px) | 18327 | "Bảng tổng hợp" giải thích ở 3 tab: người mới, người biết chút, ví dụ nghề bán hàng. Cần chạy thật để thay. |
| `module-3-…/3-1-hieu-nhanh-va-hieu-dung/hoi-nguoc-sumifs/` (chat-replay, 620px) | 18328 | Hai tab: gia sư hỏi ngược 5 lượt để Hà tự viết SUMIFS (điều kiện ngày dùng DATE()) và gia sư đưa đáp án ngay; khung cuối so điều Hà mang về. Cần chạy thật để thay. |
| `module-3-…/3-1-hieu-nhanh-va-hieu-dung/gia-su-chieu-theo/` (chat-replay so sánh, 640px) | 18331 | Hà cố ý nói sai thứ tự đối số SUMIFS: gia sư chiều theo xác nhận sai, gia sư nói thẳng sửa lại và hỏi kiểm. Cần chạy thật để thay. |

Tất cả tên người, Công ty CodeGym và số liệu trong trang là giả định.

| Trang | Dùng ở bài | Nội dung |
|---|---|---|
| [module-4-nho-lau-va-luyen-thanh-phan-xa/4-1-nho-lau-va-luyen-tap/the-ghi-nho-cua-minh/](module-4-nho-lau-va-luyen-thanh-phan-xa/4-1-nho-lau-va-luyen-tap/the-ghi-nho-cua-minh/) | 18335 Ôn ngắt quãng | flashcard-sim: lật 10 thẻ tiếng Anh của Minh, chọn Nhớ/Quên, trang xếp lịch ôn 1–3–7–14–30 (tính từ ngày học, quên thì về mốc 1), dải 30 ngày đếm thẻ đến hạn, nút sang ngày ôn tiếp |
| [module-4-nho-lau-va-luyen-thanh-phan-xa/4-1-nho-lau-va-luyen-tap/vung-vua-ngoai-tam/](module-4-nho-lau-va-luyen-thanh-phan-xa/4-1-nho-lau-va-luyen-tap/vung-vua-ngoai-tam/) | 18336 Luyện có chủ đích | scorer: xếp 6 bài luyện (Hà, Minh, Nam, anh Sơn, cô Mai, bác Hoà) vào quá dễ / vừa ngoài tầm / quá khó theo tỉ lệ đúng, bấm Chấm; ô tính vùng cho bài luyện của học viên |
| [module-4-nho-lau-va-luyen-thanh-phan-xa/4-1-nho-lau-va-luyen-tap/cuoc-goi-luyen-noi/](module-4-nho-lau-va-luyen-thanh-phan-xa/4-1-nho-lau-va-luyen-tap/cuoc-goi-luyen-noi/) | 18337 Luyện nói bằng giọng nói | chat-replay (engine của A, khung note): bản ghi chữ cuộc gọi luyện nói của Minh với "anh Daniel", khung Nhận xét sau mỗi câu, tổng kết 3 lỗi |
| [module-5-hoc-qua-du-an-va-giu-nhip/5-1-du-an-va-giu-nhip/du-an-nho-cua-ha/](module-5-hoc-qua-du-an-va-giu-nhip/5-1-du-an-va-giu-nhip/du-an-nho-cua-ha/) | 18340 Dự án nhỏ từ tuần 2 | flow-steps: dự án "Báo cáo doanh thu tuần" của Hà qua 5 buổi 30 phút, mỗi bước bật sáng kỹ năng con trên bản đồ kỹ năng, bước 2 lộ kỹ năng còn thiếu; phần cốt lõi và phần gia sư giúp (`?buoc=N`) |
| [module-5-hoc-qua-du-an-va-giu-nhip/5-1-du-an-va-giu-nhip/thang-goi-y-3-nac/](module-5-hoc-qua-du-an-va-giu-nhip/5-1-du-an-va-giu-nhip/thang-goi-y-3-nac/) | 18342 Khi bị kẹt | step-reveal: bài COUNTIFS theo tháng của Hà, mở gợi ý nấc 1, 2, 3, ô thử công thức có kiểm tra mềm, đếm số nấc cần, bài tương tự không gợi ý |
| [module-5-hoc-qua-du-an-va-giu-nhip/5-1-du-an-va-giu-nhip/lich-30-ngay/](module-5-hoc-qua-du-an-va-giu-nhip/5-1-du-an-va-giu-nhip/lich-30-ngay/) | 18343 Giữ nhịp 30 ngày | habit-tracker: lịch 30 ô (học / 10 phút / bỏ lỡ), chuỗi ngày, cảnh báo bỏ hai ngày liền, lịch mẫu của Minh, nút tạo câu lệnh tổng kết tuần (lưu `tgs-habit` trên máy) |
| [module-6-do-ket-qua-va-dung-lai/6-1-do-ket-qua-va-dung-lai/so-sanh-ngay-1-ngay-30/](module-6-do-ket-qua-va-dung-lai/6-1-do-ket-qua-va-dung-lai/so-sanh-ngay-1-ngay-30/) | 18345 Có nhanh hơn thật không | before-after chế độ compare (engine của A): đọc mốc `tgs-baseline` lưu ở bài kiểm tra đầu vào, nhập kết quả lần đo, vẽ cột trước/sau, tính tỉ lệ thời gian; ví dụ của Hà 95 → 40 phút |

Engine B tạo: `engine/flashcard-sim`, `engine/scorer`, `engine/flow-steps`, `engine/step-reveal`, `engine/habit-tracker`; dữ liệu `engine/data/<slug>.json`; dựng lại bằng `engine/rebuild-b.sh`.
