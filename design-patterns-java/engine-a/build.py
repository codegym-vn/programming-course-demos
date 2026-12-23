#!/usr/bin/env python3
"""Ghép engine A vào từng trang: python3 build.py [slug ...]
Nguồn: pages/<slug>.html gồm dòng đầu <!--meta {...}--> (out, title, height) và các phần
<!--css--> ... <!--body--> ... <!--js--> ... Kết quả: ../<out> (trang tự chứa, không tải gì bên ngoài)."""
import json, pathlib, re, sys
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parent
CSS = (HERE / 'engine.css').read_text()
JS = (HERE / 'engine.js').read_text()


def build(src):
    s = src.read_text()
    m = re.match(r'<!--meta (\{.*?\})-->\n', s, re.S)
    meta = json.loads(m.group(1))
    rest = s[m.end():]
    parts = dict(re.findall(r'<!--(css|body|js)-->\n(.*?)(?=<!--(?:css|body|js)-->\n|\Z)', rest, re.S))
    BT = '<div class="btns"><button class="btn" id="next">Bước tiếp</button><button class="btn ghost" id="prev">Lùi lại</button><button class="btn ghost" id="all">Chạy hết</button><button class="btn ghost" id="reset">Làm lại</button></div>'
    parts['body'] = parts.get('body', '').replace('{{BTNS}}', BT)
    html = f'''<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="embed-height" content="{meta['height']}">
<title>{meta['title']}</title>
<style>
{CSS}
{parts.get('css', '')}
</style>
</head>
<body>
<div class="wrap">
{parts.get('body', '').strip()}
</div>
<script>
{JS}
</script>
<script>
{parts.get('js', '').strip()}
</script>
</body>
</html>
'''
    out = ROOT / meta['out']
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(html)
    print('ok', meta['out'])


if __name__ == '__main__':
    names = sys.argv[1:]
    for p in sorted((HERE / 'pages').glob('*.html')):
        if not names or p.stem in names:
            build(p)
