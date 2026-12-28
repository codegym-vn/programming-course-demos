#!/usr/bin/env python3
"""Sinh README.md thư mục khoá từ <title> của các trang (chạy lại khi thêm trang): python3 engine/tao_readme.py"""
import re, pathlib
here = pathlib.Path(__file__).resolve().parent.parent
MOD = {'module-1': 'Module 1. Một câu lệnh, máy tự làm', 'module-2': 'Module 2. Dọn bản vẽ trong 1 phút',
       'module-3': 'Module 3. Bóc khối lượng ra Excel', 'module-4': 'Module 4. Đánh số, khung tên, in hàng loạt',
       'module-5': 'Module 5. Từ bảng Excel vẽ ra bản vẽ', 'module-6': 'Module 6. Phối cảnh AI và dự án'}
BAI = {'nap-lisp': '1.2', 'ai-lam-duoc-gi': '1.1', 'bang-moc-thoi-gian': '1.1', 'tao-cau-lenh': '1.2', 'sua-loi': '1.2',
       'chuan-hoa-layer': '2.1', 'dem-block': '2.2'}
rows = []
for f in sorted(list(here.glob('module-*/*/index.html')) + list(here.glob('module-*/*/*/index.html'))):
    t = re.search(r'<title>(.*?)</title>', f.read_text(encoding='utf-8'), re.S)
    m = f.parts[-3]; slug = f.parts[-2]
    rows.append(f"| {MOD.get(m[:8], m)} | {BAI.get(slug, '')} | [{slug}]({m}/{slug}/) | {t.group(1).strip() if t else ''} |")
txt = """# AutoCAD dễ như ăn kẹo với AI: một câu lệnh, máy tự làm

Trang mô phỏng cho khoá trên CodeGym Learn (course 206). Mỗi trang là một tệp `index.html` tự chứa, dựng bằng `engine/build.py` (xem `engine/README.md`).

Tình huống và số liệu trong các trang là giả định (CodeGym là công ty giả định; bộ bản vẽ mẫu Nhà phố CodeGym là giả định). Màn hình CAD là giao diện vẽ lại để minh hoạ, không phải phần mềm của hãng nào.

| Module | Bài | Trang | Nội dung |
|---|---|---|---|
""" + '\n'.join(rows) + '\n'
(here / 'README.md').write_text(txt, encoding='utf-8')
print(len(rows), 'trang')
