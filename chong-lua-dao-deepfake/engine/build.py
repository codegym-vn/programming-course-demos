#!/usr/bin/env python3
"""Dựng trang tự chứa cho khoá Chống lừa đảo thời deepfake.
Cách dùng: python3 engine/build.py <engine> <data.json> <thư mục đích>
Template có /*BASE*/, /*DATA*/, /*TITLE*/, /*HEIGHT*/.
Engine: chat-replay, sorter, phone-inbox, link-check, call-sim, flow-steps.
Tình huống, tên người, số điện thoại, tên miền đều là giả định."""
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
