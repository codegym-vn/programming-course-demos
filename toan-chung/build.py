#!/usr/bin/env python3
"""build.py <toan-N> [slug ...]: ghép toan-chung/base.* + toan-N/_src/<slug>.js thành toan-N/<slug>/index.html (một tệp độc lập).
Dòng đầu mỗi <slug>.js: /*{"title": "...", "height": 520, "out": 48, "ctl": 0}*/ ; tuỳ chọn <slug>.css"""
import json, pathlib, html, sys
B = pathlib.Path(__file__).resolve().parent
S = B.parent/sys.argv[1]/'_src'; want = sys.argv[2:]
css, js = (B/'base.css').read_text(), (B/'base.js').read_text()
for f in sorted(S.glob('*.js')):
    if want and f.stem not in want: continue
    head, body = f.read_text().split('\n', 1)
    m = json.loads(head.strip()[2:-2]); own = S/(f.stem+'.css')
    out = S.parent/f.stem/'index.html'; out.parent.mkdir(exist_ok=True)
    out.write_text(f'''<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="embed-height" content="{m['height']}">
<title>{html.escape(m['title'])}</title>
<style>
{css}{own.read_text() if own.exists() else ''}</style>
</head>
<body style="--out:{m.get('out',48)}px;--ctl:{m.get('ctl',0)}px">
<div id="out" aria-live="polite"></div>
<div id="stage"></div>
<div id="ctl"></div>
<script>
{js}
{body}</script>
</body>
</html>
''')
    print(f.stem, m['height'])
