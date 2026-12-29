import json, pathlib
D = pathlib.Path('/Users/tuananhcan/Downloads/programming-course-demos/vibe-coding-tiet-kiem/engine/data')
OUT = 1500
def turn(you, ai, rules, hist, files, prompt, note=''):
    ctx = rules + hist + files + prompt
    t = {'you': you, 'ai': ai, 'ctx': ctx, 'cost': ctx + OUT,
         'parts': [{'label': 'File quy tắc', 'v': rules}, {'label': 'Lịch sử trò chuyện', 'v': hist},
                   {'label': 'File code AI đọc', 'v': files}, {'label': 'Prompt của bạn', 'v': prompt}]}
    if note: t['note'] = note
    return t
R = 2000
A = [
 turn('Sửa lỗi: đặt hai lịch cùng 9:00 thứ Hai vẫn được. Chỉ sửa hàm kiểm tra trùng giờ trong app.js.', 'Đã thêm điều kiện so giờ bắt đầu và kết thúc trong hàm kiemTraTrungLich().', R, 0, 4000, 300),
 turn('Vẫn đặt trùng được khi lịch 9:00–10:00 và 9:30–10:30.', 'Đã sửa so sánh khoảng giờ chồng nhau.', R, 5800, 4000, 200),
 turn('Đúng rồi. Giờ thêm nút Huỷ lịch ở danh sách lịch.', 'Đã thêm nút Huỷ và hàm huyLich().', R, 11500, 5000, 200, 'Đổi sang việc mới nhưng vẫn kéo theo toàn bộ lịch sử sửa lỗi.'),
 turn('Huỷ xong thì danh sách không cập nhật.', 'Đã gọi lại hàm vẽ danh sách sau khi huỷ.', R, 18200, 5000, 150),
 turn('Ổn. Đổi màu nút Đặt lịch sang xanh lá.', 'Đã đổi màu trong style.css.', R, 24900, 3000, 100),
 turn('Sao lỗi trùng giờ quay lại rồi?', 'Lúc đổi màu tôi đã sửa lại hàm kiemTraTrungLich() theo bản ở lượt 1.', R, 29500, 6000, 100, 'Cuộc trò chuyện dài: AI lẫn bản cũ và bản mới của cùng một hàm.'),
 turn('Sửa lại cho đúng như lượt 2.', 'Đã khôi phục điều kiện khoảng giờ chồng nhau.', R, 37100, 6000, 100),
 turn('Kiểm tra lại cả ba việc giúp tôi.', 'Đã kiểm tra: trùng giờ, nút Huỷ, màu nút đều đúng.', R, 44700, 9000, 100),
]
B = [
 turn('Sửa lỗi: đặt hai lịch cùng 9:00 thứ Hai vẫn được. Chỉ sửa hàm kiểm tra trùng giờ trong app.js.', 'Đã thêm điều kiện so giờ bắt đầu và kết thúc trong hàm kiemTraTrungLich().', R, 0, 4000, 300),
 turn('Vẫn đặt trùng được khi lịch 9:00–10:00 và 9:30–10:30.', 'Đã sửa so sánh khoảng giờ chồng nhau.', R, 5800, 4000, 200),
 turn('Đúng rồi. Viết ghi chú bàn giao 5 dòng cho việc vừa làm.', 'Ghi chú bàn giao: 1) Đã sửa kiemTraTrungLich() so khoảng giờ chồng nhau; 2) ...', R, 11500, 0, 100, 'Xin ghi chú bàn giao rồi lưu vào docs/tien-do.md.'),
 turn('[Cuộc trò chuyện mới] Đọc docs/tien-do.md. Thêm nút Huỷ lịch ở danh sách lịch.', 'Đã thêm nút Huỷ và hàm huyLich().', R, 0, 5000, 600, 'Mở mới: ngữ cảnh quay về gần mức đầu.'),
 turn('Huỷ xong thì danh sách không cập nhật.', 'Đã gọi lại hàm vẽ danh sách sau khi huỷ.', R, 7100, 5000, 150),
 turn('[Cuộc trò chuyện mới] Đổi màu nút Đặt lịch sang xanh lá, chỉ sửa style.css.', 'Đã đổi màu trong style.css.', R, 0, 1500, 200, 'Việc nhỏ, chỉ đính kèm đúng một file.'),
 turn('[Cuộc trò chuyện mới] Đọc docs/tien-do.md, kiểm tra lại ba việc đã làm.', 'Đã kiểm tra: trùng giờ, nút Huỷ, màu nút đều đúng.', R, 0, 9000, 400),
]
d1 = {'title': 'Một cuộc trò chuyện dài và ba cuộc ngắn có ghi chú bàn giao', 'height': 1150,
 'hint': 'Đạt làm 3 việc trên CodeGym Booking theo hai cách. Bấm "Lượt tiếp" để xem ngữ cảnh mỗi lượt và tổng token.',
 'unit': 'token', 'cols': [
  {'name': 'Cách 1: một cuộc trò chuyện', 'sub': '3 việc liền trong một cuộc, 8 lượt', 'turns': A,
   'end': 'Xong sau 8 lượt, có 1 lần lỗi cũ quay lại.'},
  {'name': 'Cách 2: một việc một cuộc', 'sub': 'Mở mới sau mỗi việc, dán ghi chú bàn giao', 'turns': B,
   'end': 'Xong sau 7 lượt, không lỗi nào quay lại.'}],
 'ask': {'q': 'Vì sao Cách 2 tốn ít token hơn dù chỉ bớt một lượt?', 'options': [
   {'t': 'Vì mỗi lượt mô hình đọc lại cả lịch sử; mở mới thì lịch sử quay về gần 0', 'ok': True, 'why': 'Ở Cách 1, lượt 8 phải đọc lại hơn 44.000 token lịch sử. Ở Cách 2, lượt đầu của mỗi cuộc mới chỉ đọc file quy tắc, file cần sửa và ghi chú bàn giao.'},
   {'t': 'Vì cuộc trò chuyện mới được dùng mô hình rẻ hơn', 'ok': False, 'why': 'Hai cách dùng cùng một mô hình. Khác nhau là độ dài ngữ cảnh mỗi lượt.'},
   {'t': 'Vì AI trả lời ngắn hơn ở cuộc trò chuyện mới', 'ok': False, 'why': 'Trong ví dụ, phần AI trả lời (token ra) của hai cách bằng nhau. Chênh lệch nằm ở token vào.'}]},
 'foot': 'Câu trả lời của AI là câu trả lời mẫu. Số token là số giả định để minh hoạ; mỗi lượt tính thêm 1.500 token ra.'}
(D / 'b-cuoc-tro-chuyen-dai.json').write_text(json.dumps(d1, ensure_ascii=False, indent=1), encoding='utf-8')
print(sum(t['cost'] for t in A), sum(t['cost'] for t in B))
