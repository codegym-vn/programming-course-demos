#!/usr/bin/env python3
"""python3 build.py data.json out/index.html  — trang so sánh hai cột (chat-replay)."""
import json, sys, pathlib
here = pathlib.Path(__file__).parent
d = json.loads(pathlib.Path(sys.argv[1]).read_text(encoding='utf-8'))
t = (here / 'template.html').read_text(encoding='utf-8')
out = t.replace('__DATA__', json.dumps(d, ensure_ascii=False, indent=1).replace('</', '<\\/')).replace('__TITLE__', d['title']).replace('__HEIGHT__', str(d.get('embed_height', 720)))
p = pathlib.Path(sys.argv[2]); p.parent.mkdir(parents=True, exist_ok=True); p.write_text(out, encoding='utf-8'); print('ok', p)
