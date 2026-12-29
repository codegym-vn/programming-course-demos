# BA nhanh gấp 3 với AI: trang tương tác

Trang nhúng cho khoá [BA nhanh gấp 3 với AI](https://learn.codegym.vn/course/215) trên CodeGym Learn. CodeGym Shop và mọi tình huống, số liệu, tên người là giả định. Mỗi trang là một tệp index.html tự chứa, dựng từ engine trong `engine/`.

Bộ dữ liệu của khoá: [bo-du-lieu/](bo-du-lieu/) (tải zip: `bo-du-lieu/bo-du-lieu-ba-cung-ai.zip`).

## Module 1–2

| Trang | Dùng ở bài | Nội dung |
|---|---|---|
| [che-du-lieu-truoc-khi-hoi-ai](module-1-ba-lam-viec-cung-ai/1-1-bat-dau/che-du-lieu-truoc-khi-hoi-ai/) | 20267 An toàn khi dùng AI | Engine `redactor`: che tên, SĐT, email, địa chỉ, mã đơn trong lượt [L08], email E04, bảng đơn hàng có tên; nút "Rà lại bằng mắt" chỉ chỗ máy sót |
| [cau-lenh-5-phan](module-1-ba-lam-viec-cung-ai/1-1-bat-dau/cau-lenh-5-phan/) | 20268 Câu lệnh cho BA | Engine `prompt-builder`: bật, tắt 5 phần (bối cảnh, nguồn, việc, định dạng, chỗ hỏi lại) cho 2 tình huống (email E02, luật nhận hàng trả [H17]–[H24]); thiếu phần hỏi lại thì ý bịa tô đỏ |
| [ho-so-du-an](module-1-ba-lam-viec-cung-ai/1-1-bat-dau/ho-so-du-an/) | 20269 Làm quen hồ sơ dự án | Engine `ho-so-du-an`: thư mục ảo đọc 3 bản ghi, 15 email, quy trình, 3 CSV (12 dòng đầu), mẫu; thư mục đáp án khoá; đếm tệp đã mở; ô ghi 3 điều chưa rõ (localStorage). Dữ liệu sinh từ `bo-du-lieu/` bằng script trong engine/ho-so-du-an |
| [luoi-anh-huong-quan-tam](module-2-khoi-goi-yeu-cau/2-1-chuan-bi-va-phong-van/luoi-anh-huong-quan-tam/) | 20271 Bản đồ các bên liên quan | Engine `grid`: xếp 8 thẻ các bên vào 4 ô (bấm hoặc kéo thả), kiểm với đáp án tham khảo, xem cách làm việc gợi ý và bên AI hay bỏ sót |
| [ban-ghi-ra-yeu-cau](module-2-khoi-goi-yeu-cau/2-2-tu-ban-ghi-va-email-ra-danh-sach-yeu-cau/ban-ghi-ra-yeu-cau/) | 20274 Từ bản ghi phỏng vấn ra danh sách yêu cầu | Engine `transcript-highlighter`: bản ghi chị Hằng [H01]–[H39] và 13 dòng AI trích; chọn Có nguồn / AI suy ra / Giải pháp lẫn vào, bấm dòng để tô câu gốc; dòng không nguồn hiện đỏ "AI suy ra" (?dong=N, ?dapan=1) |
| [go-15-email](module-2-khoi-goi-yeu-cau/2-2-tu-ban-ghi-va-email-ra-danh-sach-yeu-cau/go-15-email/) | 20275 Gỡ 15 email yêu cầu | Engine `email-sorter`: hộp thư 15 email (SĐT trong E04 đã che), đọc từng email, xếp vào 4 cột yêu cầu mới / làm rõ / phàn nàn / ngoài phạm vi, kiểm với đáp án; xem đáp án hiện 42 ý tách được, 3 ý trùng bị gạch, còn 39 (?doc=N, ?dapan=1) |

## Module 3–4

| Trang | Dùng ở bài | Nội dung |
|---|---|---|
| [quy-trinh-mermaid](module-3-mo-hinh-hoa/3-1-ve-va-kiem-mo-hinh/quy-trinh-mermaid/) | 20278 Quy trình đổi trả hiện tại và quy trình mới | Trình xem Mermaid: ô mã bên trái, sơ đồ bên phải vẽ lại ngay; 4 mẫu (quy trình hiện tại [B1]–[B10], quy trình mới, bản AI vẽ có lỗi, sơ đồ ca sử dụng), báo lỗi cú pháp, phóng to, tự kiểm 4 điểm |
| [bang-quyet-dinh-doi-tra](module-3-mo-hinh-hoa/3-1-ve-va-kiem-mo-hinh/bang-quyet-dinh-doi-tra/) | 20280 Sơ đồ trạng thái và bảng quyết định | Bảng quyết định: chọn hạng, loại hàng, số ngày, thấy kết quả và nguồn, ô chưa có luật hiện "Hỏi lại" (8/12); bật "Bản AI tự điền" thấy ô bịa; tab sơ đồ trạng thái 8 trạng thái, bấm từng mũi tên, 4 chuyển không hợp lệ |
| [cham-invest](module-4-viet-yeu-cau/4-1-tu-yeu-cau-ra-story-va-dac-ta/cham-invest/) | 20284 User story theo INVEST | Chấm 8 user story đổi trả theo 6 chữ INVEST, so với chấm mẫu (lý do từng chữ chưa đạt), xem cách viết lại; đếm số ô khớp |
| [ra-dac-ta-6-diem](module-4-viet-yeu-cau/4-1-tu-yeu-cau-ra-story-va-dac-ta/ra-dac-ta-6-diem/) | 20287 Ráp bản đặc tả rút gọn | Đặc tả nháp "Tích điểm và hạng" bên trái; bấm từng mục bảng kiểm 6 điểm thấy dòng đạt (xanh) và dòng cần sửa (vàng) kèm cách sửa; nút "Mọi chỗ cần sửa" (6 chỗ, khác đặc tả của hội thoại 20288) |

Engine (agent B): `engine/vendor/` (Mermaid 13.0.0, MIT), `engine/mermaid-preview/`, `engine/decision-table/`, `engine/invest-scorer/`, `engine/doc-review/`; mỗi engine có `template.html`, `base.css`, `build.py`, `data/*.json`. Dựng lại: `python3 engine/<engine>/build.py engine/<engine>/data/<ten>.json <thư mục trang>`.

## Module 5–6

| Trang | Dùng ở bài | Nội dung |
|---|---|---|
| [prototype-diem-thuong-doi-tra](module-5-xac-nhan-yeu-cau-bang-prototype-va-du-lieu/5-1-prototype-du-lieu-va-tich-hop/prototype-diem-thuong-doi-tra/) | 5.1 AI dựng prototype bấm được (20290) | Prototype 3 màn hình (Điểm của tôi, Gửi yêu cầu đổi trả, Theo dõi yêu cầu); luật hạn 7 ngày từ ngày nhận (giả định A1), ≥2 ảnh, lý do chọn sẵn chạy thật; chọn "hôm nay" giả lập; công tắc "Bản nháp đầu của AI" để so chỗ sai |
| [xep-uu-tien-moscow-rice](module-6-uu-tien-ban-giao-quan-ly-thay-doi-va-du-an-cuoi-khoa/6-1-uu-tien-truy-vet-va-ban-giao/xep-uu-tien-moscow-rice/) | 6.1 Xếp ưu tiên backlog (20295) | 13 mục backlog: chọn MoSCoW, sửa R-I-C-E thấy RICE và thứ hạng đổi, bảng 4 cột, nút "Cắt lát phát hành 1" (công sức ghi là giả định), so với đáp án tham khảo |
| [ma-tran-truy-vet-thay-doi](module-6-uu-tien-ban-giao-quan-ly-thay-doi-va-du-an-cuoi-khoa/6-1-uu-tien-truy-vet-va-ban-giao/ma-tran-truy-vet-thay-doi/) | 6.1 Ma trận truy vết và yêu cầu thay đổi (20296) | Ma trận mục tiêu – yêu cầu – story – tiêu chí – màn hình – test case; CR-01 "Vàng 15 ngày" chạy từng bước, ô bị ảnh hưởng sáng lên; phím mũi tên, `?buoc=N` |
| [vong-2-tuan-ba-cung-ai](module-6-uu-tien-ban-giao-quan-ly-thay-doi-va-du-an-cuoi-khoa/6-2-quy-trinh-ba-cung-ai-va-du-an-cuoi-khoa/vong-2-tuan-ba-cung-ai/) | 6.2 Đưa AI vào quy trình BA của nhóm (20299) | 20 việc BA xếp vào 10 ngày, phút làm tay / có AI sửa được (số gợi ý, phải tự đo), tổng phút tiết kiệm, xuất bảng; lưu trên trình duyệt |
