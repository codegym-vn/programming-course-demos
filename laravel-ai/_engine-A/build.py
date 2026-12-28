#!/usr/bin/env python3
"""Ghep _engine-A/engine.css + engine.js voi trang nguon _engine-A/pages/<slug>.html
thanh trang tu chua laravel-ai/<module>/<slug>/index.html.
Dong dau trang nguon: <!-- out: duong/dan | title: ... | height: 600 -->.
Neu co _engine-A/data/<slug>.js thi chep thanh data.js canh index.html va nap truoc script trang
(du lieu chay that tu PHP 8.6 / Laravel 13, sinh tu du an trong scratchpad agent A)."""
import re, sys, pathlib, shutil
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
    out = ROOT / meta['out'] / 'index.html'
    out.parent.mkdir(parents=True, exist_ok=True)
    data = HERE / 'data' / f'{n}.js'
    tag = ''
    if data.exists():
        shutil.copy(data, out.parent / 'data.js'); tag = '<script src="data.js"></script>\n'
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
{tag}<script>
(function(){{
{js}
{sc.group(1).strip()}
}})();
</script>
</body>
</html>
'''
    out.write_text(html)
    print('built', out.relative_to(ROOT))
