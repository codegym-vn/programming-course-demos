#!/usr/bin/env python3
"""Ghep engine-a/engine.css + engine.js voi trang nguon engine-a/pages/<slug>.html
thanh trang tu chua clean-code-solid-java/<module>/<bai>/<slug>/index.html.
Dong dau trang nguon: <!-- out: duong/dan | title: ... | height: 600 -->, roi <style>, than HTML, <script>.
Chay: python3 build.py [slug ...]"""
import re, sys, pathlib
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parent
css = (HERE / 'engine.css').read_text(); js = (HERE / 'engine.js').read_text()
names = sys.argv[1:] or [p.stem for p in sorted((HERE / 'pages').glob('*.html'))]
for n in names:
    src = (HERE / 'pages' / f'{n}.html').read_text()
    m = re.match(r'\s*<!--(.*?)-->', src, re.S)
    meta = {k.strip(): v.strip() for k, v in (kv.split(':', 1) for kv in m.group(1).split('|'))}
    rest = src[m.end():]
    st = re.search(r'<style>(.*?)</style>', rest, re.S); sc = re.search(r'<script>(.*?)</script>', rest, re.S)
    body = rest[st.end():sc.start()].strip()
    html = f'''<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="embed-height" content="{meta['height']}">
<title>{meta['title']}</title>
<style>
{css}
{st.group(1).strip()}
</style>
</head>
<body>
<div class="wrap">
{body}
</div>
<script>
(function(){{
{js}
{sc.group(1).strip()}
}})();
</script>
</body>
</html>
'''
    out = ROOT / meta['out'] / 'index.html'
    out.parent.mkdir(parents=True, exist_ok=True); out.write_text(html)
    print('built', out.relative_to(ROOT))
