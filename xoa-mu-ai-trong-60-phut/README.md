# Xoá mù AI trong 60 phút: các trang mô phỏng

Tình huống và số liệu trong các trang là giả định (công ty ví dụ là CodeGym). Giao diện vẽ trung tính, không dùng logo hay giao diện thật của ChatGPT, Gemini. Câu trả lời của AI trong các trang là soạn sẵn để minh hoạ.

| Trang | Dùng ở bài | Nội dung |
|---|---|---|
| module-2-.../2-2-.../doc-huong-dan-tieng-anh | 17441 | Chị Thảo chụp tờ hướng dẫn máy lọc nước tiếng Anh, AI giải thích và viết nhãn dán (chat-replay, câu trả lời soạn sẵn) |
| module-3-.../3-1-.../phan-loai-thong-tin | 17446 | Xếp 10 mẩu thông tin vào "Dán được / Che rồi dán / Không bao giờ", có giải thích và bảng tổng kết |
| module-3-.../3-1-.../cuoc-goi-gia-giong | 17447 | Cuộc gọi giả giọng "con cấp cứu cần chuyển tiền": chọn từng bước, 4 dấu hiệu sáng lên, 3 kết cục |
| module-4-.../4-1-.../chon-khoa-hoc-tiep | 17451 | Chọn nghề và việc muốn làm, gợi ý 1–3 khoá đã xuất bản trên CodeGym Learn kèm link |
| module-1-.../1-1-.../gui-cau-hoi-dau-tien | 17435 | Điện thoại mô phỏng (engine phone-sim): mở ứng dụng, gõ câu hỏi, sao chép, bấm micro nói, gửi ảnh, trò chuyện mới, xoá cuộc trò chuyện; 14 bước |
| module-2-.../2-1-.../cau-lenh-4-phan | 17437 | Ghép câu lệnh 4 phần cho 3 tình huống (chị Thảo, cô Lan, anh Tuấn): bật/tắt từng phần, câu trả lời mẫu đổi theo, chỉ ra phần thiếu |
| module-2-.../2-1-.../noi-tiep-3-luot | 17438 | Anh Tuấn sửa tin nhắn báo nghỉ qua 3 lượt nói tiếp, có đếm chữ (chat-replay, câu trả lời soạn sẵn) |
| module-2-.../2-2-.../tin-nhan-doi-gio-hop | 17439 | Chị Thảo soạn tin nhắn đổi giờ họp: câu lệnh 4 phần, một lượt nói tiếp, bước đọc lại (chat-replay, câu trả lời soạn sẵn) |

## Engine dùng chung (`_engine/`)

- `_engine/phone-sim/`: khung điện thoại bấm từng bước. `python3 build.py data/<ten>.json <thư mục trang>` sinh `index.html` tự chứa. Màn hình `home` hoặc `chat`; mỗi bước có `cap`, `hl` (app, input, send, mic, plus, copy, new, menu), `msgs`, `input`, `attach`, `overlay` (attach, listen, drawer), `toast`. `?buoc=N` mở thẳng bước N.
- `_engine/chat-replay/`: hội thoại chạy lại từng lượt, `==tô sáng==`, khung Nhận xét, tuỳ chọn đếm chữ. `python3 build.py data/<ten>.json <thư mục trang>`.
