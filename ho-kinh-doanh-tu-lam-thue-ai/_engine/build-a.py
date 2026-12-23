#!/usr/bin/env python3
"""Agent A (Module 1-3). Dựng trang tự chứa từ template của một engine:
python3 _engine/build-a.py <engine> data.json <thư mục đích>
Template có các chỗ /*DATA*/, /*TITLE*/, /*HEIGHT*/."""
import json, sys, pathlib
here = pathlib.Path(__file__).parent
eng, src, dst = sys.argv[1], pathlib.Path(sys.argv[2]), pathlib.Path(sys.argv[3])
d = json.loads(src.read_text())
t = (here / eng / 'template.html').read_text()
t = t.replace('/*DATA*/', json.dumps(d, ensure_ascii=False)).replace('/*TITLE*/', d['title']).replace('/*HEIGHT*/', str(d.get('height', 700)))
dst.mkdir(parents=True, exist_ok=True)
(dst / 'index.html').write_text(t)
print(dst / 'index.html')
