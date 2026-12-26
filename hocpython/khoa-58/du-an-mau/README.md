# Dự án mẫu Khoá 58: Theo dõi giá và tin tuyển dụng tự động

Hệ thống mở trang web bằng Playwright, chuẩn hoá giá và lương tiếng Việt, lưu lịch sử vào SQLite, so sánh với lượt trước rồi gửi cảnh báo qua tệp, Telegram, Discord hoặc Email mà không gửi trùng.

## Chạy kiểm chứng bằng 3 lệnh

Cần Python 3.10 trở lên. Chạy trong thư mục `du-an-mau`, giữ thư mục `du-lieu` ở bên cạnh:

```bash
python -m pip install -r requirements.txt
python -m playwright install chromium
python kiem_chung.py
```

Nên tạo và kích hoạt môi trường ảo trước. `kiem_chung.py` tự mở website giả lập bản T1 rồi T2, chạy khoảng một phút, không cần Internet hay tài khoản. Dòng cuối phải là `TẤT CẢ ĐẠT`. Kết quả nằm trong `ket_qua/`. Trên Linux, nếu Chromium thiếu thư viện hệ thống, chạy thêm `python -m playwright install-deps chromium`.

## Các tệp

| Tệp | Vai trò |
|---|---|
| `theo_doi.py` | Chạy trọn một lượt |
| `thu_thap.py` | Playwright, robots.txt, nhịp truy cập, thử lại, lưu bằng chứng |
| `chuan_hoa.py` | Giá, lương, URL, mã định danh |
| `kho_du_lieu.py` | Bảng `muc`, `lich_su`, `luot`, `canh_bao` |
| `phat_hien.py` | So sánh hai lượt, chọn thay đổi đáng báo |
| `canh_bao.py` | Soạn payload và gửi theo từng kênh |
| `trang.json` | Trang cần theo dõi và selector |
| `kiem_chung.py` | Kiểm chứng toàn tuyến |

## Chạy tay trên website giả lập

Terminal 1: `python ../du-lieu/may_chu_mau.py T1`. Terminal 2: `python theo_doi.py`. Dừng máy chủ, chạy lại với `T2`, đợi sang phút khác rồi chạy `python theo_doi.py` lần nữa.

## Dùng với trang thật

1. Kiểm tra điều khoản sử dụng của trang. Không thu thập trang cần đăng nhập, có CAPTCHA hoặc chứa dữ liệu cá nhân riêng tư. Nếu trang có API công khai, hãy dùng API.
2. Sao chép `trang.json` thành `trang-cua-toi.json`, sửa đường dẫn và selector. Các mục `nut_xem_them`, `nut_trang_sau`, `tim_kiem`, `ma` có thể bỏ.
3. Sao chép `.env.mau` thành `.env`, điền kênh muốn dùng. Không đưa `.env` lên Git.
4. Chạy: `python theo_doi.py --goc https://dia-chi-trang --trang trang-cua-toi.json --db trang-that.db`

Chương trình tự đọc robots.txt, bỏ qua đường dẫn bị cấm và nghỉ ít nhất 1 giây giữa các lượt tải.

## Chạy hằng ngày

macOS, Linux (`crontab -e`), 7 giờ sáng mỗi ngày:

```text
0 7 * * * /duong/dan/.venv/bin/python /duong/dan/du-an-mau/theo_doi.py
```

Windows (Command Prompt):

```text
schtasks /Create /SC DAILY /ST 07:00 /TN TheoDoiWeb /TR "C:\duong\dan\.venv\Scripts\python.exe C:\duong\dan\du-an-mau\theo_doi.py"
```

Thêm `--goc` và `--trang` nếu theo dõi trang thật. Máy phải đang bật vào giờ đó. Mã thoát: `0` tốt, `1` có phần hỏng, `2` dữ liệu đáng ngờ. Xem chi tiết trong `nhat_ky.log`.
