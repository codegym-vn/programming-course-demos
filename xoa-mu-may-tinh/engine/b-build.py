#!/usr/bin/env python3
"""Dựng các trang của agent B (Module 3–5, khoá MTW 199). Giống build.py của A, thêm chỗ thay /*BEXP*/ = b-explorer.css.
Cách dùng: python3 engine/b-build.py   (dựng mọi trang trong engine/pages-b.json)"""
import json, pathlib
here = pathlib.Path(__file__).parent
for p in json.loads((here / 'pages-b.json').read_text(encoding='utf-8')):
    d = json.loads((here / 'data' / p['data']).read_text(encoding='utf-8'))
    t = (here / p['engine'] / 'template.html').read_text(encoding='utf-8')
    for k, f in (('/*BASE*/', 'base.css'), ('/*WIN*/', 'win.css'), ('/*TASK*/', 'task.js'), ('/*BEXP*/', 'b-explorer.css')):
        t = t.replace(k, (here / f).read_text(encoding='utf-8'))
    dj = json.dumps(d, ensure_ascii=False).replace('</', '<\\/')
    t = t.replace('/*DATA*/', dj).replace('/*TITLE*/', d['title']).replace('/*HEIGHT*/', str(d.get('height', 600)))
    dst = here.parent / p['dst']; dst.mkdir(parents=True, exist_ok=True)
    (dst / 'index.html').write_text(t, encoding='utf-8'); print(dst / 'index.html')
