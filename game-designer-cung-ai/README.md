# Làm Game Designer cùng AI – trang mô phỏng

Trang tương tác cho khoá "Làm Game Designer cùng AI" trên CodeGym Learn. Tình huống và số liệu trong các trang là giả định (studio ví dụ CodeGym Games, game gốc Shipper Phố Cổ).

| Module | Bài | Trang | Nội dung |
|---|---|---|---|
| Dùng chung | 1.2, 4.x, 5.x, 8.x | [prototype/shipper-pho-co](prototype/shipper-pho-co/) | Bản chơi thử Shipper Phố Cổ: 3 làn, đơn có đồng hồ, xăng, combo, sao, ca 90 giây; bảng Chỉnh số và tham số URL `?speed=4&order=20&fuel=100&coin=10&traffic=1&zone=1` |
| Module 1 | 1.1 Quy trình phát triển một game | [m1/quy-trinh-lam-game](m1/quy-trinh-lam-game/) | Bấm từng giai đoạn (concept → vận hành) xem sản phẩm của designer và vòng thiết kế → làm → thử → sửa |
| Module 1 | 1.2 Mổ xẻ một game bằng AI | [m1/mo-xe-game-ai](m1/mo-xe-game-ai/) | Chat-replay: AI lập khung phân tích ô ăn quan, nhớ sai một luật, cách phát hiện bằng chơi thật (lời AI là mô phỏng) |
| Module 2 | 2.1 Core gameplay loop và các vòng lặp lớn | [m2/ba-vong-lap](m2/ba-vong-lap/) | Ba vòng lặp lồng nhau của Shipper Phố Cổ, bấm từng bước xem người chơi làm gì và nhận gì |
| Module 2 | 2.1 Phản hồi và cảm giác tay | [m2/game-feel](m2/game-feel/) | Cùng một lần giao hàng: bản không phản hồi và bản có hiệu ứng, âm, rung |
| Module 2 | 2.2 Dùng AI phân tích core loop | [m2/ai-phan-tich-core-loop](m2/ai-phan-tich-core-loop/) | Chat-replay: AI trả danh sách tính năng, prompt sửa để ra vòng lặp có mũi tên và phần thưởng (lời AI là mô phỏng) |
| Module 3 | 3.1 Tìm ý tưởng cùng AI | [m3/cham-y-tuong](m3/cham-y-tuong/) | Chấm 5 ý tưởng theo Vui, Khác biệt, Làm được, Hợp người chơi; đổi hệ số, tự tô ý tưởng thắng; xoá để chấm ý tưởng của bạn |
| Module 3 | 3.2 Viết GDD cùng AI | [m3/viet-gdd-cung-ai](m3/viet-gdd-cung-ai/) | Chat-replay: AI viết mục Điều khiển mơ hồ, prompt kiểm, bản sửa có số (lời AI là mô phỏng) |
| Module 4 | 4.2 Đường cong độ khó và AI sinh biến thể màn | [m4/duong-cong-do-kho](m4/duong-cong-do-kho/) | Kéo độ khó 12 màn (3 mẫu: v1, AI tăng đều, răng cưa), cảnh báo bước quá dốc và chuỗi thiếu màn thở |
| Module 5 | 5.3 Tiến trình người chơi | [m5/tien-trinh](m5/tien-trinh/) | Đổi mốc sao 6 khu và số đơn/sao của 3 kiểu người chơi, xem số ca mở từng khu và cảnh báo tường tiến trình |
| Module 5 | 5.6 Cân bằng bằng mô phỏng và số liệu | [m5/can-bang-kinh-te](m5/can-bang-kinh-te/) | Chỉnh giá cấp 1, hệ số giá, xu mỗi đơn và 3 kiểu người chơi; xem ca xong từng cấp xe, cảnh báo, changelog cảnh báo khi đổi nhiều biến cùng lúc |
| Module 6 | 6.3 Hội thoại và nhánh rẽ | [m6/hoi-thoai](m6/hoi-thoai/) | Cây hội thoại bác Toàn (khách quen khó tính ở Hàng Mã): chọn câu của Na, xem biến toan_tin, da_xin_loi, nv_khach_quen thay đổi và 4 kết thúc |
| Module 7 | 7.1 Giao việc cho AI viết script C# | [m7/giao-viec-lanemover](m7/giao-viec-lanemover/) | Chat-replay: prompt giao việc LaneMover, AI trả bản sai luật, lỗi Console, prompt sửa (lời AI là mô phỏng) |
| Module 7 | 7.2 Thêm luật chơi | [m7/lap-he-thong](m7/lap-he-thong/) | Lắp dần 5 hệ thống vào prototype (OrderManager, FuelSystem, ObstacleSpawner, HudView, tổng kết ca), mỗi bước một câu hỏi kiểm |
| Module 8 | 8.1 Quan sát, phỏng vấn và khảo sát | [m8/bang-quan-sat](m8/bang-quan-sat/) | Xếp 9 ghi chú buổi chơi của cô Lan vào cột Hành vi, Lời nói, Ghi chú; xem bảng quan sát hoàn chỉnh |
| Module 8 | 8.1 Tổng hợp phản hồi cùng AI | [m8/tong-hop-playtest](m8/tong-hop-playtest/) | Chat-replay: AI tổng hợp 9 ghi chú playtest, có trích dẫn bịa và đếm dòng thay người (lời AI là mô phỏng) |
| Module 8 | 8.2 Đọc số với AI và ra quyết định | [m8/ti-le-thua](m8/ti-le-thua/) | Bảng tỉ lệ thua 6 khu phố: bấm khu bất thường, xem giả thuyết, cách kiểm, A/B; cảnh báo mẫu nhỏ và thiên lệch người sống sót |
| Module 8 | 8.2 Thiết kế kiếm tiền có đạo đức | [m8/cham-kiem-tien](m8/cham-kiem-tien/) | Chấm 6 đề xuất kiếm tiền theo 3 tiêu chí công bằng, minh bạch, phù hợp người chơi nhỏ tuổi; so với nhận xét của đội |
| Module 6 | 6.6 Trợ năng và kiểm tra giao diện | [m6/mu-mau](m6/mu-mau/) | HUD trước/sau: kéo mức xăng, bật mô phỏng mù màu đỏ–lục (SVG feColorMatrix) để thấy cảnh báo chỉ dùng màu bị mất, bản sửa có biểu tượng, số %, sọc |
