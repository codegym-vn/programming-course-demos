# Làm slide 20 trang trong 15 phút bằng AI

Trang mô phỏng và tài nguyên của khoá trên CodeGym Learn (course 188).

Tình huống, tên người và số liệu trong các trang là giả định (CodeGym là công ty giả định đa ngành; mảng đào tạo có 4 kênh). Giao diện mô phỏng trung tính, không phải giao diện của Gamma, Canva, Google Slides, PowerPoint, ChatGPT hay Claude. Câu trả lời và bộ slide do AI tạo trong các trang là ví dụ do khoá viết.

Dựng trang: `python3 engine/build.py <engine> engine/data/<tệp>.json <thư mục đích>`. Engine dùng chung (agent A): `chat-replay`, `before-after`, `timer`, `base.css` (lớp `.sl` vẽ slide thu nhỏ). Engine riêng: `engine/a-*` (A), `engine/b-*` (B), `engine/c-*` (C). Số liệu chung: `tai-nguyen/so-lieu-quy-3.xlsx` và `bao-cao-quy-3-mang-dao-tao.docx`.

| Module | Bài | Trang | Nội dung |
|---|---|---|---|
| 1 | 1.1 Quy trình 15 phút (18569) | [dong-ho-15-phut](module-1-quy-trinh-15-phut/dong-ho-15-phut/) | Đồng hồ 15 phút chia 4 chặng 3 – 5 – 5 – 2: mỗi chặng có việc làm, câu lệnh mẫu, tiêu chí xong, lỗi hay gặp; ô ghi số phút thật (engine timer) |
| 1 | 1.1 Chọn công cụ dựng slide (18570) | [chon-cong-cu](module-1-quy-trinh-15-phut/chon-cong-cu/) | Trả lời 4 câu hỏi (mẫu công ty, cần .pptx, dữ liệu nội bộ, ngân sách), trang gợi ý đường làm và lý do (engine a-chon-cong-cu) |
| 1 | 1.2 Làm mẫu bộ 20 slide (18572) | [lam-mau-15-phut](module-1-quy-trinh-15-phut/lam-mau-15-phut/) | Dòng thời gian 15 phút của chị Trang, mỗi mốc một trạng thái bộ slide (dàn ý, slide thô, đã chỉnh, đã kiểm); bảng số phút lần 1–4 (engine a-dong-thoi-gian) |
| 2 | 2.1 Câu lệnh dàn ý (18576) | [dan-y-20-slide](module-2-dan-y-20-slide/dan-y-20-slide/) | Báo cáo quý bên trái, dàn ý 20 slide bên phải; bấm slide để tô câu nguồn, slide có [cần số liệu] (engine a-dan-y) |
| 2 | 2.1 Tiêu đề kết luận (18577) | [tieu-de-ket-luan](module-2-dan-y-20-slide/tieu-de-ket-luan/) | 6 slide tiêu đề chủ đề nhiều chữ và bản tiêu đề kết luận một ý; nút "Đọc dọc tiêu đề" (engine before-after) |
| 2 | 2.2 Bốn kiểu người nghe (18579) | [nguoi-nghe](module-2-dan-y-20-slide/nguoi-nghe/) | Cùng khoá online mới, 4 dàn ý cho ban giám đốc, khách hàng, lớp học, hội đồng; chú thích vì sao đổi (engine a-nguoi-nghe) |
| 3 | 3.1 Gamma (18582) | [dung-slide](module-3-dung/dung-slide/) | Mô phỏng trung tính "công cụ dựng slide": dàn ý 20 slide dán sẵn, chọn số slide (10/20), xử lý chữ (giữ nguyên / rút gọn / để AI viết thêm), chủ đề; slide hiện dần; nút "So với dàn ý gốc" tô slide bị đổi số (engine b-dung-slide) |
| 3 | 3.2 AI chat tạo .pptx (18586) | [pptx-chat](module-3-dung/pptx-chat/) | Anh Phúc gửi dàn ý 12 slide và tệp mẫu cho AI chat, nhận tệp .pptx, yêu cầu sửa một phần; xem trước 6 slide đầu và khung "Nhận xét" chỉ chỗ phải chỉnh tay (engine b-pptx-chat) |
| 4 | 4.1 Năm quy tắc chỉnh nhanh (18589) | [sua-slide](module-4-chinh/sua-slide/) | Một slide AI dựng có đủ lỗi xấu; bấm từng quy tắc (điểm nhấn, chữ, màu, khoảng trắng, căn lề) để sửa dần, so trước – sau (engine c-sua-slide) |
| 4 | 4.1 Biểu đồ từ số liệu (18590) | [chon-bieu-do](module-4-chinh/chon-bieu-do/) | 3 bảng số liệu quý 3, mỗi bảng vẽ bằng 5 loại biểu đồ (SVG) kèm nhận xét kể đúng hay gây hiểu sai thông điệp (engine c-chon-bieu-do) |
| 4 | 4.2 Đưa về mẫu công ty (18593) | [ve-mau](module-4-chinh/ve-mau/) | Thanh trượt chuyển 6 slide từ chủ đề công cụ AI sang mẫu CodeGym; đánh dấu 3 lỗi hay sót (chữ tràn, ảnh lệch, màu lạ) và nút sửa (engine c-ve-mau) |
| 5 | 5.1 Kiểm 2 phút (18596) | [bang-kiem](module-5-kiem/bang-kiem/) | Bảng kiểm 12 điểm (3 nhóm) bấm được, đồng hồ 2 phút, kết quả số điểm đạt và việc còn thiếu (engine c-bang-kiem) |
| 5 | 5.1 Ghi chú người nói (18597) | [ghi-chu](module-5-kiem/ghi-chu/) | Slide 8 và 14 của báo cáo quý kèm ghi chú người nói; nút hiện lần lượt 3 câu hỏi người nghe và gợi ý trả lời (engine c-ghi-chu) |
