# Sổ tay An toàn Thông tin Nội bộ (BM-CNTT-2026)

Áp dụng cho toàn bộ nhân viên, cộng tác viên và thực tập sinh tại **Công ty Cổ phần Công nghệ Sao Việt**.

## 1. Quy chuẩn Mật khẩu và Xác thực Hai lớp (2FA)

- Mật khẩu tài khoản email công ty, VPN và Git nội bộ phải có độ dài tối thiểu **12 ký tự**, bao gồm chữ hoa, chữ thường, chữ số và ký tự đặc biệt.
- Nhân viên bắt buộc thay đổi mật khẩu định kỳ mỗi **90 ngày** một lần và kích hoạt xác thực hai lớp (2FA OTP) trên mọi hệ thống quản trị.

## 2. Quy định Sử dụng Công cụ AI & Chống Rò rỉ Dữ liệu

- **Cấm tuyệt đối** sao chép mã nguồn độc quyền, danh sách khách hàng chưa ẩn danh PII hoặc bí mật xác thực (`API Key` dạng `sk-...`, `AIza...`, token nội bộ) dán lên các dịch vụ chatbot AI công cộng.
- Mọi nhu cầu tra cứu hợp đồng, tài liệu kỹ thuật bằng AI chỉ được phép thực hiện trên hệ thống **Trợ lý RAG Nội bộ** chạy thông qua Cổng bảo mật của công ty và có ghi nhận nhật ký truy xuất.

## 3. Quy trình Ứng phó Sự cố An ninh Mạng

- Ngay khi phát hiện email lừa đảo (phishing), máy tính nghi nhiễm mã độc hoặc lộ tài khoản, nhân viên phải ngắt kết nối Wi-Fi/mạng dây ngay lập tức và gọi **Hotline nội bộ `ext 911`** hoặc gửi email về **`secops@saoviet.demo`** trong vòng tối đa **15 phút**.
