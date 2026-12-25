#!/usr/bin/env python3
"""Agent B (Module 4-6) khoá TTS: python3 _engine/build-b.py <engine> data.json <thư mục đích>
Template có /*CSS*/ (thay bằng common-b.css), /*DATA*/, /*TITLE*/, /*HEIGHT*/.
Dữ liệu data.json do _engine/gen-b.py sinh từ bộ khởi đầu (_planning/TTS/bo-khoi-dau)."""
import json, sys, pathlib
here = pathlib.Path(__file__).parent
eng, src, dst = sys.argv[1], pathlib.Path(sys.argv[2]), pathlib.Path(sys.argv[3])
d = json.loads(src.read_text())
t = (here / eng / 'template.html').read_text()
t = t.replace('/*CSS*/', (here / 'common-b.css').read_text()).replace('/*DATA*/', json.dumps(d, ensure_ascii=False)).replace('/*TITLE*/', d['title']).replace('/*HEIGHT*/', str(d.get('height', 700)))
dst.mkdir(parents=True, exist_ok=True)
(dst / 'index.html').write_text(t)
print(dst / 'index.html')
