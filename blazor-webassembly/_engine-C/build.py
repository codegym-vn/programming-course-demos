#!/usr/bin/env python3
"""Agent C khoa Blazor (Module 6-7). Ghep _engine-C/engine.css + trang nguon _engine-C/pages/<slug>.html
thanh trang tu chua blazor-webassembly/<out>/index.html.
Dong dau trang nguon: <!-- out: duong/dan | title: ... | height: 600 -->.
Neu co _engine-C/data/<slug>.js thi chep thanh data.js canh index.html va nap truoc script trang.
Du lieu trong data.js lay tu lan chay that CodeGym Mart API + CodeGymMart.Web (.NET 10)."""
import re, sys, pathlib, shutil
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parent
css = (HERE / 'engine.css').read_text()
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
    out.write_text(f'''<!doctype html>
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
{sc.group(1).strip()}
}})();
</script>
</body>
</html>
''')
    print('built', out.relative_to(ROOT))
