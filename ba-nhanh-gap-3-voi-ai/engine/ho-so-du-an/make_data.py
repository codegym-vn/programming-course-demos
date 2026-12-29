#!/usr/bin/env python3
"""Sinh data/ho-so-du-an.json từ ../../bo-du-lieu/. Rồi: python3 build.py data/ho-so-du-an.json ../../module-1-ba-lam-viec-cung-ai/1-1-bat-dau/ho-so-du-an
CodeGym (giả định) – tài liệu học tập."""
import json, pathlib
here = pathlib.Path(__file__).parent
B = here.parent.parent / 'bo-du-lieu'
files = []
def add(folder, name, path, must=False, kind='md', more=''):
    t = (B / path).read_text(encoding='utf-8')
    if kind == 'csv':
        lines = t.strip().split('\n'); n = len(lines) - 1
        t = '\n'.join(lines[:13]); more = 'Hiện 12/%d dòng. %s' % (n, more)
    files.append({'folder': folder, 'name': name, 'text': t, 'must': must, 'kind': kind, 'more': more})
add('', 'README.md', 'README.md', True)
add('phong-van/', 'phong-van-anh-quang.md', 'phong-van-anh-quang.md', True)
add('phong-van/', 'phong-van-chi-hang.md', 'phong-van-chi-hang.md', True)
add('phong-van/', 'phong-van-linh.md', 'phong-van-linh.md', True)
add('email/', 'email-tong-hop.md (15 email)', 'email-tong-hop.md', True)
for i in range(1, 16):
    add('email/', 'E%02d.md' % i, 'email/E%02d.md' % i)
add('quy-trinh/', 'quy-trinh-doi-tra-hien-tai.md', 'quy-trinh-doi-tra-hien-tai.md', True)
add('du-lieu/', 'don-hang-6-thang.csv', 'don-hang-6-thang.csv', True, 'csv', 'Mở cả bảng bằng Excel hoặc Google Sheets. Khách thực trả = total_vnd - discount_vnd.')
add('du-lieu/', 'yeu-cau-doi-tra.csv', 'yeu-cau-doi-tra.csv', False, 'csv', 'Mỗi yêu cầu gắn một order_id trong bảng đơn hàng.')
add('du-lieu/', 'khach-hang.csv', 'khach-hang.csv', False, 'csv', 'Tên là giả định, sinh ngẫu nhiên.')
add('mau/', 'mau-dac-ta-rut-gon.md', 'mau-dac-ta-rut-gon.md')
add('mau/', 'mau-user-story-va-tieu-chi.md', 'mau-user-story-va-tieu-chi.md')
add('mau/', 'dac-ta-co-loi.md (Module 4)', 'dac-ta-co-loi.md')
add('mau/', 'api-doi-tac-van-chuyen.yaml (Module 5)', 'api-doi-tac-van-chuyen.yaml')
files[-1]['text'] = '```\n' + files[-1]['text'] + '\n```'
for n in ['danh-sach-yeu-cau.md', 'mau-thuan-va-cau-hoi-mo.md', 'cac-ben-lien-quan.md', 'email-phan-loai.md', 'ket-qua-truy-van.md', 'dac-ta-co-loi-dap-an.md', 'user-story-mau.md', 'backlog-uu-tien.md']:
    files.append({'folder': 'dap-an/', 'name': n, 'lock': True, 'text': 'Đáp án để tự so, nằm trong tệp zip của bộ khởi đầu. Tự làm bài trước, mở đáp án sau: đọc trước thì mất cơ hội luyện.', 'must': False, 'kind': 'md', 'more': ''})
d = {'title': 'Hồ sơ dự án Khách thân thiết và đổi trả', 'height': 720,
 'hint': 'Bấm từng tệp bên trái để đọc. Dấu ✓ là tệp đã mở. Tên người, số liệu là giả định.',
 'goal': '<b>Dự án: Khách thân thiết và đổi trả (CodeGym Shop)</b>Giữ khách quay lại bằng điểm và hạng thành viên; giảm cuộc gọi về đổi trả bằng cách cho khách tự gửi yêu cầu và xem trạng thái online. "Hôm nay" là thứ Hai 21/12/2026; duyệt prototype 08/01/2027, sprint đầu 12/01/2027.',
 'files': files}
json.dump(d, open(here / 'data/ho-so-du-an.json', 'w'), ensure_ascii=False)
print(len(files))
