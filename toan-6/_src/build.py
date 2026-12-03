#!/usr/bin/env python3
"""build.py [slug ...]: ghép base.css + base.js + <slug>.js thành ../<slug>/index.html (một tệp độc lập).
Dòng đầu mỗi <slug>.js: /*{"title": "...", "height": 520, "out": 48, "ctl": 0}*/ ; tuỳ chọn <slug>.css"""
import json, pathlib, html, sys
S = pathlib.Path(__file__).resolve().parent
css, js = (S/'base.css').read_text(), (S/'base.js').read_text()
for f in sorted(S.glob('*.js')):
    if f.name == 'base.js' or (sys.argv[1:] and f.stem not in sys.argv[1:]): continue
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
