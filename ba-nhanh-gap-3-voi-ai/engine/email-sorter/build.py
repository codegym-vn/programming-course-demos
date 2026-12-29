#!/usr/bin/env python3
"""Dựng trang tự chứa: python3 build.py data/<ten>.json <thư mục đích>
Template có /*BASE*/, /*DATA*/, /*TITLE*/, /*HEIGHT*/. CodeGym (giả định) – tài liệu học tập."""
import json, sys, pathlib
here = pathlib.Path(__file__).parent
src, dst = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
d = json.loads(src.read_text(encoding='utf-8'))
t = (here / 'template.html').read_text(encoding='utf-8')
t = t.replace('/*BASE*/', (here / 'base.css').read_text(encoding='utf-8'))
t = t.replace('/*DATA*/', json.dumps(d, ensure_ascii=False)).replace('/*TITLE*/', d['title']).replace('/*HEIGHT*/', str(d.get('height', 640)))
dst.mkdir(parents=True, exist_ok=True)
(dst / 'index.html').write_text(t, encoding='utf-8')
print(dst / 'index.html')
