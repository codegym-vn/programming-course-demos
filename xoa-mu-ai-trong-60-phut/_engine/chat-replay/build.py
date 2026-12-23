#!/usr/bin/env python3
"""Dựng trang chat-replay tự chứa: python3 build.py data.json <thư mục đích>
data.json: {title, height, hint, user, steps:[{r:'u'|'a', h:'html', n:'nhận xét (tuỳ chọn)', who:'tên hiện (tuỳ chọn)'}]}
Trong h: ==chữ== để tô sáng phần thay đổi; ~~chữ~~ gạch phần bị bỏ."""
import json, sys, pathlib
here = pathlib.Path(__file__).parent
d = json.loads(pathlib.Path(sys.argv[1]).read_text())
t = (here / 'template.html').read_text()
t = t.replace('/*DATA*/', json.dumps(d, ensure_ascii=False)).replace('/*TITLE*/', d['title']).replace('/*HEIGHT*/', str(d.get('height', 700)))
out = pathlib.Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)
(out / 'index.html').write_text(t)
print(out / 'index.html')
