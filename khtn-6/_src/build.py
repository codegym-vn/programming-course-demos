#!/usr/bin/env python3
"""Cách dùng: build.py [slug ...]. Ghép base.css + base.js + <slug>.js thành ../<slug>/index.html (một tệp độc lập).
Dòng đầu mỗi <slug>.js: /*{"title": "...", "height": 560, "label": "mô tả hình cho trình đọc màn hình"}*/"""
import json, pathlib, html, sys
S = pathlib.Path(__file__).resolve().parent
css, js = (S/'base.css').read_text(), (S/'base.js').read_text()
for f in sorted(S.glob('*.js')):
    if f.name == 'base.js' or (sys.argv[1:] and f.stem not in sys.argv[1:]): continue
    src = f.read_text(); head, body = src.split('\n', 1)
    m = json.loads(head.strip()[2:-2]); e = html.escape
    out = S.parent/f.stem/'index.html'; out.parent.mkdir(exist_ok=True)
    out.write_text(f'''<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="embed-height" content="{m['height']}">
<title>{e(m['title'])}</title>
<style>
{css}</style>
</head>
<body style="--out:{m.get('out',66)}px">
<div id="stage"><canvas role="img" aria-label="{e(m['label'])}"></canvas><button id="pause" type="button"></button></div>
<div id="ctl"></div>
<div id="out" aria-live="polite"></div>
<script>
{js}
{body}</script>
</body>
</html>
''')
    print(out.parent.name, m['height'])
