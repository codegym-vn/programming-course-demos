# Dự án mẫu khoá 60: Bộ 3 Game Cổ điển & Trò chơi Học tập

Ba game viết bằng Python, chỉ dùng thư viện có sẵn (`random`, `json`, `turtle`, `math`...). Không cần cài thêm gói nào.

## Chạy lại trong 3 lệnh

```bash
git clone https://github.com/codegym-vn/programming-course-demos.git
cd programming-course-demos/hocpython/khoa-60/du-an-mau
python3 kiem_chung.py
```

Trên Windows, thay `python3` bằng `python`.

## Chơi thử

| Lệnh | Game | Cách chơi |
| --- | --- | --- |
| `python3 game1_wordle.py` | Đoán Chữ Bí Mật | Đoán từ tiếng Anh 5 chữ cái trong 6 lượt |
| `python3 game2_quiz_json.py` | Đấu trường Đố vui | Trả lời A, B, C, D; đúng liên tiếp được thưởng combo |
| `python3 game3_turtle_hung_sao.py Vừa` | Hứng Sao | Phím mũi tên trái, phải; mức `Dễ`, `Vừa`, `Khó` |

Game 3 cần Python có `tkinter`. Bản cài từ python.org đã có sẵn. Nếu gặp `No module named '_tkinter'`: trên Ubuntu chạy `sudo apt install python3-tk`, trên macOS dùng bản từ python.org.

## Các tệp

- `game1_wordle.py`, `game2_quiz_json.py`, `game3_turtle_hung_sao.py`: ba game.
- `kiem_chung.py`: tự chơi thử và kiểm luật của cả ba game, không mở cửa sổ đồ hoạ.
- `../du-lieu/`: kho từ, ngân hàng câu hỏi và bảng xếp hạng mẫu.
- `leaderboard.json`: tự sinh ra sau ván Đố vui đầu tiên.

Đây là bản tham khảo. Hãy làm game của bạn trước, rồi mới mở ra so sánh.
