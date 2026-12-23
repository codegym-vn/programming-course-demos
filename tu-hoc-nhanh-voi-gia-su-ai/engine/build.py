#!/usr/bin/env python3
"""Dựng trang tự chứa cho khoá Tự học bất cứ kỹ năng nào nhanh gấp đôi với gia sư AI.
Cách dùng: python3 engine/build.py <engine> <data.json> <thư mục đích>
Template có /*BASE*/, /*DATA*/, /*TITLE*/, /*HEIGHT*/.
Engine: chat-replay, assistant-builder, skill-map, weekly-planner, before-after.
Tình huống, tên người, số liệu đều là giả định (Công ty CodeGym giả định)."""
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
