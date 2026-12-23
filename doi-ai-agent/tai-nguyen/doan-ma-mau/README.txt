ĐOẠN MÃ MẪU – ĐỘI 4 AI AGENT (Tổng hành dinh CodeGym Coffee, dữ liệu giả định)
==========================================================================

Các tệp .gs dưới đây là VÍ DỤ do AI viết theo tài liệu chính thức của Google. AI của bạn sẽ viết khác đi.
Bạn không cần đọc hiểu mã. Việc của bạn: dán đúng chỗ, bấm chạy, kiểm kết quả trên bảng và trong Nhật ký.

TỆP
- agent-dau-tien-bao-cao-toi.gs   Agent đầu tiên (Module 1, bài 1.2). Một tệp, dán là chạy.
- 00-chung.gs                     Hàm dùng chung: đọc/ghi bảng, Nhật ký, Hàng chờ, ô TẠM DỪNG, chế độ Nháp/Thật, gọi Gemini. Dán TRƯỚC các agent ở Module 3.
- 01-agent-ban-hang.gs            Agent bán hàng: báo giá theo bảng giá, xếp mức xanh/vàng/đỏ, nhắc khách chưa chốt 1 lần.
- 02-agent-cham-khach.gs          Agent chăm khách: chấm mức phản hồi, tự trả lời mức nhẹ, báo đỏ mức nặng.
- 03-agent-ke-toan.gs             Agent kế toán: ảnh hoá đơn -> trang Chi, nhắc công nợ, đề xuất nhập hàng, dòng tiền 2 tuần.
- 04-agent-bao-cao.gs             Agent báo cáo bản đầy đủ: báo cáo 22 giờ, tóm tắt tuần thứ Hai, kiểm ngưỡng mỗi giờ.
- hang-cho.gs                     Hàng chờ duyệt: gom đề xuất 11 giờ và 20 giờ, email có link duyệt, ứng dụng web Duyệt/Sửa/Từ chối, nhắc quá 4 giờ (Module 4).
- phieu-viec.gs                   Phiếu việc chung: tạo phiếu, đổi trạng thái, chuyển agent giữ việc, phát hiện việc treo và vòng lặp (Module 4).
- cong-tac-dung.gs                Công tắc dừng khẩn cả đội (dòng "Tạm dừng cả đội" ở Cài đặt) và tự dừng khi agent lỗi liên tiếp (Module 5).
- phieu-diem.gs                   Phiếu điểm tuần của 4 agent: số việc, tỉ lệ bị từ chối, lỗi; gửi sáng thứ Hai (Module 5).

CÁCH DÁN (5 bước)
1. Tải tong-hanh-dinh-codegym-coffee.xlsx lên Google Drive, mở bằng Google Trang tính, Tệp > Lưu dưới dạng Google Trang tính.
2. Trong bản Google Trang tính: Tiện ích mở rộng > Apps Script (tên nút có thể khác).
3. Cài đặt dự án (biểu tượng bánh răng): đặt Múi giờ Asia/Ho_Chi_Minh. Mục Thuộc tính tập lệnh: thêm thuộc tính GEMINI_API_KEY, giá trị là khoá lấy ở Google AI Studio. KHÔNG dán khoá vào mã hay vào ô bảng.
4. Ở mục Tệp, bấm dấu + > Tập lệnh, đặt tên đúng như tên tệp (00-chung, 01-agent-ban-hang...), dán nội dung, bấm Lưu.
5. Chọn hàm cần chạy ở thanh trên cùng (ví dụ baoCaoToiDauTien), bấm Chạy, cấp quyền khi được hỏi. Chạy thử xong mới chạy hàm datLich... MỘT LẦN để đặt lịch.

KIỂM SAU KHI CHẠY
- Trang Nhật ký có dòng mới; dòng bắt đầu bằng "LỖI:" là đoạn mã gặp lỗi (đọc lỗi, dán cho AI hỏi cách sửa).
- Email "Đổi thành email của bạn" ở trang Cài đặt trước khi chạy, để email về hộp thư của bạn.
- Agent mới để Chế độ = Nháp (trang Hồ sơ agent): mọi việc ra ngoài vào Hàng chờ, không gửi khách.
- Dừng khẩn: tích ô TẠM DỪNG của agent trong Hồ sơ agent; dừng cả đội: trang Cài đặt, dòng "Tạm dừng cả đội" ghi CÓ.

NĂM QUY TẮC AN TOÀN
1. Khoá API chỉ nằm trong Thuộc tính tập lệnh.
2. Chạy thử với email của chính bạn trước.
3. Agent mới luôn ở chế độ Nháp.
4. Không đoạn mã nào được chuyển tiền hay xoá dữ liệu.
5. Đoạn mã AI viết mà bạn không hiểu một dòng nào đó: hỏi AI "dòng này làm gì, có gửi gì ra ngoài không" trước khi chạy.

Lưu ý hạn mức (tài khoản Gmail thường, kiểm 23/12/2026 tại developers.google.com/apps-script/guides/services/quotas):
100 người nhận email/ngày, tổng thời gian chạy theo lịch 90 phút/ngày, mỗi lần chạy tối đa 6 phút, 20 lịch/người/dự án.
Tên mô hình AI đặt ở trang Cài đặt (ô Tên mô hình AI); tên mô hình có thể đổi, xem ai.google.dev.
Tên nút, gói miễn phí, hạn mức và giá của từng công cụ có thể thay đổi; kiểm trên trang của nhà cung cấp.
