# Test Playwright mẫu cho CodeGym Shop

CodeGym (giả định) – tài liệu học tập. Dùng ở Module 5 của khoá "Kiểm thử phần mềm nhanh gấp 3 với AI".

Bộ này có 9 test (5 tệp) chạy vào CodeGym Shop trên GitHub Pages:
https://codegym-vn.github.io/programming-course-demos/kiem-thu-phan-mem-voi-ai/codegym-shop/

| Tệp | Kiểm gì | Tài liệu |
|---|---|---|
| `tests/dang-nhap.spec.js` | Đăng nhập đúng, sai mật khẩu | Đặc tả mục 2 |
| `tests/ma-giam-gia.spec.js` | GIAM10 giảm đúng 10%; mỗi đơn một mã | Đặc tả 5.1, 5.5; AC-04 |
| `tests/so-luong.spec.js` | Biên số lượng 0, 1, 99, 100 | Đặc tả 4.1; AC-03 |
| `tests/don-hang.spec.js` | Đơn Đã giao không huỷ được | Đặc tả 7.2; AC-06 |
| `tests/mo-shop.js` | Hàm dùng chung: mở shop, đăng nhập | |

## Cài (một lần)

Cần Node.js 18 trở lên.

```bash
cd playwright
npm install
npx playwright install chromium
```

## Chạy

```bash
npx playwright test            # bản có lỗi cài sẵn
FIXED=1 npx playwright test    # bản đã sửa
npx playwright show-report     # xem báo cáo HTML
```

Windows PowerShell: `$env:FIXED=1; npx playwright test`.

Kết quả khi chạy thật (22/12/2026, Playwright 1.66.1, Chromium):

- Bản có lỗi cài sẵn: **4 failed, 5 passed**. Bốn test đỏ là bốn lỗi thật mà test bắt được.
- Bản đã sửa (`FIXED=1`): **9 passed**.

Test đỏ ở bản có lỗi là điều tốt: test đang làm đúng việc. Đừng sửa kết quả mong đợi cho khớp màn hình; kết quả mong đợi lấy từ tài liệu.

## Chạy vào bản trên máy

Nếu bạn tải CodeGym Shop về máy và mở bằng một máy chủ tĩnh (ví dụ `python3 -m http.server 8765` ở thư mục chứa `codegym-shop/`):

```bash
BASE_URL=http://localhost:8765/codegym-shop/ npx playwright test
```

## Ghi thao tác thành code

```bash
npx playwright codegen https://codegym-vn.github.io/programming-course-demos/kiem-thu-phan-mem-voi-ai/codegym-shop/
```

## Ba agent kiểm thử của Playwright (tuỳ chọn)

Từ Playwright 1.56 có ba agent: planner (lập kế hoạch), generator (sinh test), healer (sửa test hỏng). Thêm định nghĩa agent vào dự án:

```bash
npx playwright init-agents --loop=vscode
```

(`--loop` nhận `vscode`, `claude`, `codex`, `opencode` theo tài liệu https://playwright.dev/docs/test-agents, tra ngày 22/12/2026.) Chạy lại lệnh này mỗi khi nâng cấp Playwright.
