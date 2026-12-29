#!/usr/bin/env python3
"""Dựng trang tự chứa từ template của engine này.
python3 build.py data/<ten>.json <thư mục đích>
Thay /*BASE*/ /*DATA*/ /*TITLE*/ /*HEIGHT*/ /*VENDOR*/ (đường dẫn tương đối tới engine/vendor).
CodeGym (giả định) – tài liệu học tập."""
import json, os, sys, pathlib
here = pathlib.Path(__file__).resolve().parent
src, dst = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]).resolve()
d = json.loads(src.read_text(encoding='utf-8'))
t = (here / 'template.html').read_text(encoding='utf-8')
base = (here / 'base.css').read_text(encoding='utf-8')
vendor = os.path.relpath(here.parent / 'vendor', dst).replace(os.sep, '/')
t = t.replace('/*BASE*/', base).replace('/*VENDOR*/', vendor)
t = t.replace('/*DATA*/', json.dumps(d, ensure_ascii=False))
t = t.replace('/*TITLE*/', d['title']).replace('/*HEIGHT*/', str(d.get('height', 640)))
dst.mkdir(parents=True, exist_ok=True)
(dst / 'index.html').write_text(t, encoding='utf-8')
print(dst / 'index.html')
