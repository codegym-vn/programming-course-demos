#!/usr/bin/env python3
"""Sinh trang mô phỏng dùng engine chung của khoá A09 (giay-to-thanh-du-lieu).

    import sys; sys.path.insert(0, '/Users/tuananhcan/Downloads/programming-course-demos/giay-to-thanh-du-lieu/_engine')
    from tao_trang import page, regions, shot
    cfg = {'images': [{'src': '01-phieu-nhap-kho.jpg', 'regions': regions('01-phieu-nhap-kho')}],
           'columns': [...], 'rows': [[...]]}
    page('module-1-.../1-1-.../vong-dau-tien', 'Tiêu đề', 640, 'Câu dẫn một dòng', 'doc-extract', cfg)
    shot('module-1-.../1-1-.../vong-dau-tien', '/tmp/x')   # chụp 720px và 380px để xem tận mắt

- engine: 'doc-extract' (window.DX, khung #dx) | 'photo-check' (window.PC, khung #pc) | None (body_html + js tự viết).
- Ảnh trong cfg (src) được chép từ xap-giay/ vào thư mục trang; trang dùng đường dẫn tương đối.
- regions(name) đọc toạ độ ô từ _planning/A09/tools/meta/<name>.json (do tao_xap_giay.py sinh).
"""
import json, os, pathlib, shutil, subprocess, tempfile
ROOT = pathlib.Path(__file__).resolve().parent.parent          # giay-to-thanh-du-lieu/
XAP = ROOT / 'xap-giay'
META = pathlib.Path('/Users/tuananhcan/Downloads/khoa-hoc-ai/_planning/A09/tools/meta')
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

def regions(name):
    return json.loads((META / f'{name}.json').read_text())['regions']

def _copy_imgs(out, cfg):
    srcs = [im['src'] for im in cfg.get('images', [])] + [s['src'] for s in cfg.get('shots', [])]
    for s in srcs:
        if (XAP / s).exists(): shutil.copy2(XAP / s, out / s)

def page(rel, title, height, lead, engine, cfg=None, body_html='', js='', extra_css='', copy=()):
    out = ROOT / rel; out.mkdir(parents=True, exist_ok=True)
    eng = os.path.relpath(ROOT / '_engine', out)
    if cfg: _copy_imgs(out, cfg)
    for c in copy: shutil.copy2(XAP / c, out / c)
    holder = {'doc-extract': '<div id="dx"></div>', 'photo-check': '<div id="pc"></div>'}.get(engine, '')
    var = {'doc-extract': 'DX', 'photo-check': 'PC'}.get(engine)
    data = f'<script>window.{var} = {json.dumps(cfg, ensure_ascii=False)};</script>' if var else ''
    engjs = f'<script src="{eng}/{engine}.js"></script>' if engine else ''
    html = f'''<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="embed-height" content="{height}">
<title>{title}</title>
<link rel="stylesheet" href="{eng}/base.css">
<style>{extra_css}</style>
</head>
<body>
<div class="wrap">
<div class="top"><p class="lead">{lead}</p><span class="sim">Giao diện mô phỏng</span></div>
{holder}{body_html}
</div>
{data}{engjs}
<script>{js}</script>
</body>
</html>
'''
    (out / 'index.html').write_text(html, encoding='utf-8')
    return out / 'index.html'

def shot(rel, prefix, query='', widths=(720, 380), height=None):
    """Chụp trang ở các bề rộng (trang bọc iframe cho bề rộng hẹp). Trả về list đường dẫn png."""
    idx = ROOT / rel / 'index.html'
    h = height or int(__import__('re').search(r'embed-height" content="(\d+)"', idx.read_text()).group(1))
    outs = []
    for w in widths:
        with tempfile.TemporaryDirectory() as td:
            wrap = pathlib.Path(td) / 'w.html'
            hh = h if w >= 600 else int(h * 1.9)
            wrap.write_text(f'<html><body style="margin:0;background:#888"><iframe src="{idx.as_uri()}{query}" '
                            f'style="width:{w}px;height:{hh}px;border:0;background:#fff"></iframe></body></html>')
            png = f'{prefix}-{w}.png'
            subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--hide-scrollbars', f'--user-data-dir={td}/ud',
                            '--allow-file-access-from-files', f'--window-size={max(w, 800)},{hh}',
                            '--virtual-time-budget=4000', f'--screenshot={png}', wrap.as_uri()],
                           check=True, capture_output=True, timeout=90)
            outs.append(png)
    return outs
