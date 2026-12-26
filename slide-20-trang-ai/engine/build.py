#!/usr/bin/env python3
"""Dựng trang tự chứa cho khoá "Làm slide 20 trang trong 15 phút bằng AI" (CodeGym Learn, course 188).
Cách dùng: python3 engine/build.py <engine> <data.json> <thư mục đích>
Engine dùng chung (agent A): chat-replay, before-after, timer, base.css (có lớp .sl vẽ slide thu nhỏ).
Engine riêng của A: a-*. Agent B, C: không sửa tệp của A; thêm engine vào engine/b-*/ hoặc engine/c-*/.
Template có các chỗ /*BASE*/, /*DATA*/, /*TITLE*/, /*HEIGHT*/.
Tình huống, tên người, số liệu đều là giả định (CodeGym là công ty giả định)."""
import json, sys, pathlib
here = pathlib.Path(__file__).parent
eng, src, dst = sys.argv[1], pathlib.Path(sys.argv[2]), pathlib.Path(sys.argv[3])
d = json.loads(src.read_text(encoding='utf-8'))
t = (here / eng / 'template.html').read_text(encoding='utf-8')
t = t.replace('/*BASE*/', (here / 'base.css').read_text(encoding='utf-8'))
dj = json.dumps(d, ensure_ascii=False).replace('</', '<\\/')
t = t.replace('/*DATA*/', dj).replace('/*TITLE*/', d['title']).replace('/*HEIGHT*/', str(d.get('height', 640)))
dst.mkdir(parents=True, exist_ok=True)
(dst / 'index.html').write_text(t, encoding='utf-8')
print(dst / 'index.html')
