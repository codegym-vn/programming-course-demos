#!/usr/bin/env python3
"""Dựng trang mô phỏng của engine B (khoá Clean Code, Refactoring và SOLID trong Java).
Mỗi tệp pages/<slug>.html mở đầu bằng chú thích JSON:
  <!--build {"out": "module-.../slug/index.html", "title": "...", "height": 600,
             "codes": {"khoa": "ten.java"}} -->
rồi tới đoạn JS khai báo window.PAGE. Mã Java đọc từ JAVA_DIR (đã biên dịch và chạy thật
bằng javac --release 21); output trong PAGE chép từ lần chạy thật.
Dùng: python3 build.py [slug ...]"""
import json, pathlib, re, sys, html

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parent
JAVA_DIR = pathlib.Path('/Users/tuananhcan/Downloads/event_C_sharp/_planning/java-design/minh-hoa-132/java-b')

def build(src):
    text = src.read_text()
    m = re.match(r'\s*<!--build\s+(\{.*?\})\s*-->', text, re.S)
    if not m:
        sys.exit('thiếu khối build: ' + src.name)
    meta = json.loads(m.group(1))
    body = text[m.end():].strip()
    codes = {k: (JAVA_DIR / v).read_text().rstrip('\n').split('\n') for k, v in meta['codes'].items()}
    for k, lines in codes.items():
        long = [l for l in lines if len(l) > 42]
        if long:
            print(f'  cảnh báo {src.stem}/{k}: {len(long)} dòng > 42 ký tự')
    page = f'''<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="embed-height" content="{meta['height']}">
<title>{html.escape(meta['title'])}</title>
<style>
{(HERE / 'engine.css').read_text()}
{meta.get('css', '')}
</style>
</head>
<body>
<div class="wrap" id="app"></div>
<script>
window.CODES = {json.dumps(codes, ensure_ascii=False)};
{body}
</script>
<script>
{(HERE / 'engine.js').read_text()}
</script>
</body>
</html>
'''
    out = ROOT / meta['out']
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(page)
    print(f'{src.stem} -> {meta["out"]} ({len(page)//1024} KB)')

if __name__ == '__main__':
    names = sys.argv[1:]
    for p in sorted((HERE / 'pages').glob('*.html')):
        if not names or p.stem in names:
            build(p)
