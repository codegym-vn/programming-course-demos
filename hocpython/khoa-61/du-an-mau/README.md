# SaoViet Ops: Agent điều phối kho và MCP Server

Agent tra tồn kho, đơn hàng, tài liệu nội bộ và đề xuất phiếu nhập. Phiếu chỉ được ghi sau khi con người duyệt.
Cần Python 3.11 trở lên. Nên tạo môi trường ảo trước khi cài.

```bash
pip install -r requirements.txt
python kiem_chung.py
python agent_dieu_phoi.py "Tạo phiếu nhập 205 thùng SP02."
```

Lệnh thứ hai chạy trên bản sao tạm của dữ liệu. Lệnh thứ ba ghi thật vào `../du-lieu/ops_saoviet.db` nếu bạn gõ `PHE_DUYET`; chạy `../du-lieu/tao_du_lieu_ops.py` để trở về ban đầu.

## Các tệp

| Tệp | Vai trò |
|---|---|
| `mcp_ops_server.py` | MCP Server qua stdio: 4 Tool đọc, 1 Tool ghi, 2 Resource, 1 Prompt |
| `agent_dieu_phoi.py` | Trạng thái, bộ lập kế hoạch, vòng lặp Agent, cổng xác nhận |
| `bao_mat_va_trace.py` | Chặn thoát thư mục, che dữ liệu nhạy cảm, nhật ký truy vết |
| `kiem_chung.py` | Chạy Server thật với 10 kịch bản và các tình huống mô hình cư xử xấu |

## Hai chế độ

Mặc định Agent dùng bộ lập kế hoạch viết sẵn: không cần mạng, không tốn phí. Muốn dùng mô hình thật, đặt đủ ba biến môi trường trong `.env.example` (chương trình không tự đọc tệp `.env`). Mô hình thật có thể chọn khác bộ viết sẵn và nhà cung cấp có thể tính phí.

## Giới hạn

Tên người duyệt do người dùng tự gõ, chưa có đăng nhập. Server tin Host điền đúng `nguoi_duyet`, nên nếu nối Server vào một Host khác, hãy bật hỏi xác nhận cho `tao_phieu_nhap` ở Host đó.
