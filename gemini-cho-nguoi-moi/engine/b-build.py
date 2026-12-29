#!/usr/bin/env python3
"""Dựng các trang của agent B (khoá GEM 209). Giống build.py của A, thêm chỗ thay /*BHINH*/ = b-hinh.js (hình SVG tự vẽ dùng chung cho trang B).
Cách dùng: python3 engine/b-build.py   (dựng mọi trang trong engine/pages-b.json)"""
import json, pathlib
here = pathlib.Path(__file__).parent
def build(eng, src, dst):
    d = json.loads((here / 'data' / src).read_text(encoding='utf-8'))
    t = (here / eng / 'template.html').read_text(encoding='utf-8')
    for k, f in (('/*BASE*/', 'base.css'), ('/*PHONE*/', 'phone.css'), ('/*PHONEJS*/', 'phone.js'), ('/*TASK*/', 'task.js'), ('/*BHINH*/', 'b-hinh.js')):
        t = t.replace(k, (here / f).read_text(encoding='utf-8'))
    dj = json.dumps(d, ensure_ascii=False).replace('</', '<\\/')
    t = t.replace('/*DATA*/', dj).replace('/*TITLE*/', d['title']).replace('/*HEIGHT*/', str(d.get('height', 640)))
    out = here.parent / dst; out.mkdir(parents=True, exist_ok=True)
    (out / 'index.html').write_text(t, encoding='utf-8'); print(out / 'index.html')
for p in json.loads((here / 'pages-b.json').read_text(encoding='utf-8')):
    build(p['engine'], p['data'], p['dst'])
