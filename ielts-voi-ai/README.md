# Tự luyện IELTS Speaking và Writing với giám khảo AI: 30 ngày nhắm 6.5, mỗi ngày 30 phút

Trang mô phỏng và tài nguyên của khoá trên CodeGym Learn (course 186).

Tình huống, tên người và số liệu trong các trang là giả định (CodeGym là công ty giả định). Band trong các trang là **ước lượng** để luyện, không phải điểm thi. Đề luyện và câu trả lời mẫu do khoá tự soạn, không lấy từ đề thi thật. Giao diện mô phỏng trung tính, không phải giao diện của Gemini, ChatGPT hay đơn vị tổ chức thi.

Dựng trang: `python3 engine/build.py <engine> engine/data/<tệp>.json <thư mục đích>`. Engine dùng chung (agent A): `chat-replay`, `before-after`, `timer`, `base.css`. Engine thêm của agent B, C đặt ở `engine/b-*`, `engine/c-*`.

| Module | Bài | Trang | Nội dung |
|---|---|---|---|
| 1 | 1.1 Giám khảo chấm theo 4 tiêu chí nào (18494) | [band-ladder](module-1-band-va-giam-khao-ai/band-ladder/) | Cùng câu hỏi Part 3, ba câu trả lời ở mức 5.5, 6.5, 7.0; bấm từng tiêu chí để tô chỗ khác nhau; máy tính overall từ 4 kỹ năng |
| 1 | 1.1 Band AI chấm tin được đến đâu (18495) | [cham-3-lan](module-1-band-va-giam-khao-ai/cham-3-lan/) | Bài Task 2 của anh Tuấn chấm 3 lần ra 6.0, 6.5, 6.0; bấm để xem chỗ lệch và trung vị |
| 1 | 1.2 Cài giám khảo AI (18497) | [cai-giam-khao-ai](module-1-band-va-giam-khao-ai/cai-giam-khao-ai/) | Linh hỏi AI thường và giám khảo đã cài bộ hướng dẫn 6 phần: bảng 4 tiêu chí có câu trích, từ chối viết lại (engine chat-replay) |
| 1 | 1.2 Bài đo đầu vào 45 phút (18498) | [bai-do-dau-vao](module-1-band-va-giam-khao-ai/bai-do-dau-vao/) | Đồng hồ bài đo: Part 1, Part 2 (1 phút chuẩn bị + 2 phút nói), Part 3, Task 2 40 phút, đề D1 của khoá (engine timer) |
| 2 | 2.1 Gemini Live làm giám khảo hỏi thi (18502) | [live-sim](module-2-speaking-voi-giam-khao-ai/live-sim/) | Buổi luyện Part 1 bằng giọng của Linh (bản ghi chữ) và lúc dán bản ghi cho giám khảo AI chấm (engine chat-replay) |
| 2 | 2.1 Part 1: trả lời 2–3 câu (18503) | [part1-truoc-sau](module-2-speaking-voi-giam-khao-ai/part1-truoc-sau/) | Ba câu Part 1 của anh Tuấn: trả lời cụt hoặc học thuộc và trả lời theo khung, bấm xem nhận xét, nút Nghe (engine before-after) |
| 2 | 2.2 Part 2: 1 phút ghi chú, nói 2 phút (18505) | [cue-card](module-2-speaking-voi-giam-khao-ai/cue-card/) | Thẻ đề C-06, đồng hồ 1 phút ghi chú 4 dòng rồi 2 phút nói, hết giờ hiện bài nói mẫu theo 4 dòng ghi chú (engine timer) |
| 2 | 2.3 Trôi chảy và phát âm (18509) | [am-cuoi](module-2-speaking-voi-giam-khao-ai/am-cuoi/) | 8 cặp từ dễ nhầm vì mất âm cuối, cách đọc mô tả bằng chữ, câu luyện, nút Nghe; bảng 8 lỗi phát âm |
| 2 | 2.3 Từ vựng và ngữ pháp khi nói (18510) | [nang-cap-cau-noi](module-2-speaking-voi-giam-khao-ai/nang-cap-cau-noi/) | Anh Tuấn nhờ AI nâng cấp 3 câu Part 3; khung Nhận xét chỉ câu nâng quá đà và cách yêu cầu làm lại (engine chat-replay) |
| 3 | 3.1 Đọc đề Task 2 và lập dàn ý (18513) | [dan-y](module-3-writing/dan-y/) | Đề 2 do khoá soạn: tô từ khoá và phần giới hạn, chọn dạng đề, dàn ý 4 đoạn, giám khảo AI phản biện dàn ý lạc đề (engine b-dan-y) |
| 3 | 3.1 Vòng chấm – viết lại (18514) | [vong-cham](module-3-writing/vong-cham/) | Bài Task 2 của Linh qua 2 vòng: lỗi tô theo 4 tiêu chí, bản viết lại, bảng so điểm ước lượng 5.5 → 6.0 (engine b-vong-cham) |
| 3 | 3.1 Mạch lạc và vốn từ (18515) | [mach-lac](module-3-writing/mach-lac/) | Đoạn thân bài nhồi từ nối và đoạn liên kết bằng ý; tô từ nối và chuỗi tham chiếu (engine before-after của A) |
| 3 | 3.2 Task 1: tổng quan trước (18517) | [task1-chart](module-3-writing/task1-chart/) | Biểu đồ đường giả định T1-1: tổng quan, nhóm số liệu, bài mẫu khoảng 170 từ (engine b-task1) |
| 4 | 4.1 Reading: True/False/Not Given (18523) | [tfng](module-4-reading-listening/tfng/) | Đoạn văn do khoá viết, 4 nhận định, kiểm để thấy câu trích làm bằng chứng (engine b-tfng) |
| 4 | 4.2 Kho từ vựng (18525) | [the-tu](module-4-reading-listening/the-tu/) | 6 thẻ từ của Linh lật được, nút nhớ / chưa nhớ đổi ngày ôn theo 1–3–7–14 (engine b-the-tu) |
| 4 | 4.2 Ngày 15: đo giữa chặng (18526) | [band-chart](module-4-reading-listening/band-chart/) | Cột 4 tiêu chí Writing và Speaking của Linh ngày 1 và ngày 15, bấm để xem nhận xét và chỉnh lịch (engine b-band-chart) |
| 5 | 5.1 Thi thử đủ Speaking và Writing ngày 28 (18529) | [lich-thi-thu](module-5-thi-thu/lich-thi-thu/) | Dòng thời gian buổi thi thử 6 mốc (chuẩn bị, Task 1, Task 2, nghỉ, Speaking, lưu bài); bấm mỗi mốc xem việc cần làm, lỗi hay gặp, mẹo (engine c-mock-day) |
