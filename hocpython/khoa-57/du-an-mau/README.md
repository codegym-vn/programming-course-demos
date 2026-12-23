# Dự án mẫu Khoá 57: Bot ghi chép và cảnh báo 24/7

Bot Telegram hai chiều của Tiệm Gia Dụng Mộc An: ghi đơn và khoản chi bằng tin nhắn, giữ sổ trong SQLite, sao sang Google Sheets, cảnh báo tồn kho và giá nhập, gửi báo cáo 21:00. Discord là kênh nhận cảnh báo phụ, không bắt buộc.

## Chạy thử Offline: không cần token, không cần cài gì

Cần Python 3.11 trở lên. Mở terminal trong thư mục `du-an-mau`, giữ thư mục `du-lieu` nằm cạnh nó hoặc bên trong nó:

```bash
python chay.py
python kiem_chung.py
```

- `chay.py` diễn lại 22 tin trong hộp thư mẫu và in câu trả lời của bot.
- `kiem_chung.py` nghiệm thu toàn tuyến. Mọi mục phải là `ĐẠT`. Nếu đã cài `httpx`, chương trình kiểm thêm kênh Live với máy chủ giả lập.

## Chạy Live với Telegram thật

1. Chép `env.mau.txt` thành `.env`, điền `TELEGRAM_BOT_TOKEN` lấy từ @BotFather.
2. Nhắn cho bot một tin bất kỳ, rồi lấy mã của bạn:
   ```bash
   pip install -r requirements.txt
   python chay.py --lay-id
   ```
3. Điền mã đó vào `ALLOWED_USER_IDS` và `ADMIN_CHAT_IDS`, đổi `CHE_DO=live`, rồi chạy `python chay.py`. Bấm Ctrl+C để dừng.

| Biến trong `.env` | Ý nghĩa |
| --- | --- |
| `CHE_DO` | `offline` (mặc định) hoặc `live` |
| `ALLOWED_USER_IDS` | Những người được dùng bot, cách nhau bằng dấu phẩy |
| `ADMIN_CHAT_IDS` | Người xem được `/baocao` và nhận cảnh báo |
| `DISCORD_WEBHOOK_URL` | Để trống nếu không dùng Discord |
| `GOOGLE_SHEET_ID`, `GOOGLE_CREDENTIALS` | Mã bảng tính và đường dẫn tệp khoá JSON. Để trống nếu không đồng bộ |
| `THU_MUC_SO` | Nơi lưu sổ, nhịp tim và bản sao lưu. Mặc định là `so/` |

Với Google Sheets, nhớ chia sẻ bảng tính cho email `client_email` trong tệp khoá, quyền Người chỉnh sửa.

## Các lệnh của bot

| Lệnh | Ví dụ |
| --- | --- |
| Ghi đơn | `/don SP01 2 350k CK` |
| Ghi khoản chi | `/chi Grab 45k` |
| Xem tồn | `/ton` hoặc `/ton SP01` |
| Huỷ giao dịch gần nhất của mình, trong 10 phút | `/huy` |
| Báo cáo ngày, chỉ quản trị | `/baocao` |

## Chạy 24/7

- **VPS Linux:** chép dự án vào `/opt/bot-moc-an`, tạo `.venv`, dùng `bot-moc-an.service`.
- **Nền tảng đám mây:** khai báo các biến trên trong trang cài đặt, gắn ổ đĩa bền và trỏ `THU_MUC_SO` vào đó. Không có ổ đĩa bền thì sổ mất mỗi lần cập nhật.
- **Theo dõi:** `python suc_khoe.py` in `KHOE`, `CHAM` hoặc `DA_DUNG`.
- Mỗi token chỉ chạy một bản bot.

## Bảo mật

Không đưa `.env`, tệp khoá `.json` và thư mục `so/` lên GitHub; `.gitignore` đã chặn `.env`, `credentials*.json` và `so/`, nên hãy đặt tên tệp khoá bắt đầu bằng `credentials`. Lỡ lộ token thì gửi `/revoke` cho @BotFather.
