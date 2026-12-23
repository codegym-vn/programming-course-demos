# Không tin AI mù quáng: kiểm chứng câu trả lời của AI trong 2 phút

Trang mô phỏng cho khoá học trên CodeGym Learn (https://learn.codegym.vn/course/182). Tình huống, tên người và số liệu trong các trang là giả định (Công ty CodeGym giả định); câu trả lời "AI" do người soạn viết, có lỗi cài sẵn để luyện kiểm chứng.

| Trang | Dùng ở bài | Nội dung |
|---|---|---|
| [module-1-vi-sao-ai-tra-loi-troi-chay-ma-van-sai/1-1-ai-sai-the-nao/hoi-ba-lan-ba-con-so/](module-1-vi-sao-ai-tra-loi-troi-chay-ma-van-sai/1-1-ai-sai-the-nao/hoi-ba-lan-ba-con-so/) | 18352 | chat-replay: cùng một câu hỏi, 3 cuộc trò chuyện mới ra 3 con số; khung Nhận xét |
| [module-1-vi-sao-ai-tra-loi-troi-chay-ma-van-sai/1-1-ai-sai-the-nao/bai-do-dau-khoa/](module-1-vi-sao-ai-tra-loi-troi-chay-ma-van-sai/1-1-ai-sai-the-nao/bai-do-dau-khoa/) | 18353 | verdict-timer: 10 thẻ Tin / Cần kiểm / Không tin, bấm giờ, lưu kết quả `kcai-do-dau-khoa` |
| [module-2-quy-trinh-kiem-chung-2-phut/2-1-bon-buoc-trong-2-phut/gach-khang-dinh/](module-2-quy-trinh-kiem-chung-2-phut/2-1-bon-buoc-trong-2-phut/gach-khang-dinh/) | 18356 | claim-highlighter: bấm câu để đánh dấu khẳng định và khẳng định then chốt, chấm theo đáp án (`?dap-an=1`) |
| [module-2-quy-trinh-kiem-chung-2-phut/2-2-luyen-den-khi-du-2-phut/bam-gio-tung-buoc/](module-2-quy-trinh-kiem-chung-2-phut/2-2-luyen-den-khi-du-2-phut/bam-gio-tung-buoc/) | 18360 | step-timer: 3 tình huống (báo giá, bài đăng, lịch nghỉ), 4 bước có đồng hồ riêng, lời giải mẫu (`?tab=N`) |
| [module-3-de-ai-kiem-ai/3-1-ai-lam-thay-phan-kiem/cau-lenh-tu-khai/](module-3-de-ai-kiem-ai/3-1-ai-lam-thay-phan-kiem/cau-lenh-tu-khai/) | 18362 | chat-replay 2 tab: trước và sau câu lệnh tự khai, bảng khẳng định hiện từng dòng |
| [module-3-de-ai-kiem-ai/3-1-ai-lam-thay-phan-kiem/ai-thu-hai-phan-bien/](module-3-de-ai-kiem-ai/3-1-ai-lam-thay-phan-kiem/ai-thu-hai-phan-bien/) | 18364 | compare-two: AI A / AI B, 3 tình huống (khác nhau, hỏi gài vs phản biện, hai AI cùng sai), nút phản biện |
| [module-3-de-ai-kiem-ai/3-1-ai-lam-thay-phan-kiem/tro-ly-nguoi-soat/](module-3-de-ai-kiem-ai/3-1-ai-lam-thay-phan-kiem/tro-ly-nguoi-soat/) | 18365 | assistant-builder: chọn nghề, loại việc, nguồn tin cậy, việc mức đỏ; ghép bản hướng dẫn Người soát, nút Sao chép |
| [kiem-phep-tinh](module-4-kiem-tung-loai-cau-tra-loi/4-1-so-phep-tinh-va-tom-tat/kiem-phep-tinh/) | 18368 Phép tính, phần trăm và bảng tính | Bảng báo giá AI tính có 2 ô sai; học viên nhập ước lượng, trang tô ô lệch, giải thích ước lượng và tính ngược (engine-b calc-check) |
| [kiem-trich-dan](module-4-kiem-tung-loai-cau-tra-loi/4-2-nguon-quy-dinh-nguoi-va-anh/kiem-trich-dan/) | 18370 Trích dẫn, sách, bài báo, đường link | 6 tài liệu tham khảo "AI đưa" kèm kết quả kiểm 30 giây; chọn giữ / không thấy / nói khác (engine-b card-sorter, `?dap-an=1`) |
| [kiem-anh-va-tin](module-4-kiem-tung-loai-cau-tra-loi/4-2-nguon-quy-dinh-nguoi-va-anh/kiem-anh-va-tin/) | 18373 Ảnh, video, tin tức do AI tạo | 4 ảnh, tin mẫu; chọn bước kiểm đầu tiên, xem kết quả tìm ảnh ngược mô phỏng (engine-b card-sorter) |
| [bang-kiem-mot-trang](module-5-kiem-chung-thanh-thoi-quen-cua-ca-nhom/5-1-quy-tac-chung-cua-nhom/bang-kiem-mot-trang/) | 18375 Bảng kiểm một trang cho nhóm | Chọn loại việc, đặt mức xanh/vàng/đỏ, sửa ô kiểm gì, nguồn chuẩn, người duyệt; cảnh báo bảng lệch; sao chép dạng bảng, in (engine-b checklist-builder) |
| [bai-do-cuoi-khoa](module-6-tong-ket/6-1-do-lai-va-du-an-cuoi-khoa/bai-do-cuoi-khoa/) | 18380 Đo lại | 10 thẻ câu trả lời AI mới, Tin / Cần kiểm / Không tin, đồng hồ; đọc kết quả đầu khoá (localStorage `kcai-do-dau-khoa`) và hiện bảng so sánh (engine verdict-timer của agent A, dữ liệu `engine-b/data/bai-do-cuoi-khoa.json`) |

Tải về: [bo-tai-lieu/](bo-tai-lieu/) (bản hướng dẫn trợ lý Người soát, thẻ quy trình 2 phút, bộ câu lệnh, mẫu bảng kiểm và hồ sơ kiểm chứng).
