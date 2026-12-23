#!/usr/bin/env python3
"""Dựng trang phone-sim tự chứa: python3 build.py data.json <thư mục đích>
data.json: {title, height, hint, appName, greet, placeholder, homeApps:[{e,n,ai}], chats:[...], steps:[{screen:'home'|'chat', cap, tag, hl, msgs:[{r:'u'|'a', h, img}], input, attach, overlay:'attach'|'listen'|'drawer', pick, heard, pop, toast}]}
hl: app | input | send | mic | plus | copy | new | menu"""
import json, sys, pathlib
here = pathlib.Path(__file__).parent
d = json.loads(pathlib.Path(sys.argv[1]).read_text())
t = (here / 'template.html').read_text()
t = t.replace('/*DATA*/', json.dumps(d, ensure_ascii=False)).replace('/*TITLE*/', d['title']).replace('/*HEIGHT*/', str(d.get('height', 760)))
out = pathlib.Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)
(out / 'index.html').write_text(t)
print(out / 'index.html')
