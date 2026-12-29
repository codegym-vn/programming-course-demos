#!/usr/bin/env python3
"""Sinh data/go-15-email.json từ ../../bo-du-lieu/email/E01–E15.md và dap-an/email-phan-loai.md.
Số điện thoại được che. CodeGym (giả định) – tài liệu học tập."""
import json, re, pathlib
here = pathlib.Path(__file__).parent
bd = here / '../../bo-du-lieu'
L = {'Yêu cầu mới': 'moi', 'Làm rõ': 'lamro', 'Phàn nàn': 'phannan', 'Ngoài phạm vi': 'ngoai'}
ans = (bd / 'dap-an/email-phan-loai.md').read_text(encoding='utf-8')
cls = {}
for m in re.finditer(r'^\| (E\d\d) \| (.+?) \| (.+?) \| (.+?) \| (\d+) \| (.*?) \|$', ans, re.M):
    cls[m.group(1)] = {'loai': L[m.group(4)], 'so_y': int(m.group(5)), 'note': m.group(6)}
ideas = {}
for m in re.finditer(r'^\| (E\d\d)\.(\d) \| (.+?) \| (.+?) \|$', ans, re.M):
    ideas.setdefault(m.group(1), []).append({'id': m.group(1) + '.' + m.group(2), 'text': m.group(3), 'to': m.group(4)})
emails = []
for i in range(1, 16):
    e = 'E%02d' % i
    s = (bd / 'email' / (e + '.md')).read_text(encoding='utf-8')
    title = re.search(r'^# E\d\d\. (.+)$', s, re.M).group(1)
    frm = re.search(r'\*\*Từ:\*\* (.+?) \(', s).group(1)
    date = re.search(r'\*\*Ngày:\*\* (\d\d/\d\d)', s).group(1)
    body = re.split(r'\n- \*\*Ngày:\*\*.*\n', s, maxsplit=1)[1].strip()
    body = re.sub(r'0\d{3} \d{3} \d{3}', '[SĐT đã che]', body)
    emails.append({'id': e, 'from': frm, 'date': date, 'title': title, 'body': body, **cls[e], 'ideas': ideas[e]})
tot = sum(len(x['ideas']) for x in emails)
assert tot == 42 and sum(x['so_y'] for x in emails) == 42, tot
assert [x['id'] for x in emails if x['loai'] == 'ngoai'] == ['E07', 'E11']
data = {
 'title': 'Gỡ 15 email yêu cầu: phân loại và đếm ý',
 'height': 860,
 'hint': 'Hộp thư có 15 email về dự án đổi trả. Bấm "Đọc" để xem nội dung, bấm vào email rồi bấm một cột (hoặc kéo thả) để xếp theo loại ý chính. Xếp xong bấm "Kiểm tra".',
 'cols': [
  {'id': 'moi', 'name': 'Yêu cầu mới', 'how': 'Nêu điều hệ thống phải làm'},
  {'id': 'lamro', 'name': 'Làm rõ', 'how': 'Bổ sung số liệu, ràng buộc, trả lời câu hỏi'},
  {'id': 'phannan', 'name': 'Phàn nàn', 'how': 'Khách hoặc người dùng than phiền'},
  {'id': 'ngoai', 'name': 'Ngoài phạm vi', 'how': 'Ghi vào danh sách "để sau"'},
 ],
 'dup': ['E04.2', 'E08.1', 'E13.4'],
 'summary': 'Tách được 42 ý từ 15 email. Ba ý trùng giữa các email (E04.2 trùng E02.5, E08.1 trùng E02.1 và E02.2, E13.4 trùng E02.2) được gộp, còn 39 ý. Hai email ngoài phạm vi (E07 giao diện trang chủ Tết, E11 vòng quay may mắn) ghi vào danh sách "để sau". E15.2 (xử lý ngay ca anh Khôi) là việc vận hành giao Linh, không phải yêu cầu hệ thống.',
 'emails': emails,
}
(here / 'data' / 'go-15-email.json').write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding='utf-8')
print('ok', len(emails), tot)
