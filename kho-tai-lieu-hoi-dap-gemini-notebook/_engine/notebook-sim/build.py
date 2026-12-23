#!/usr/bin/env python3
"""Ghép dữ liệu JSON vào engine notebook-sim.
Dùng: python3 build.py data.json path/to/index.html
Trường bắt buộc trong data.json: title, lead, notebook, sources[{id,name,type,paras[{id,text}]}], turns[{q,a[{t,c[\"sid:pid\"],p?,sai?,vi?}]}].
Tuỳ chọn: height (px của vùng 3 cột, mặc định 440), embed_height (meta), studio[{label,desc,view}], welcome, foot, sourceNote, mode, timLoi{turn,giaiThich,mo,hint,lead}.
"""
import json, sys, pathlib
here = pathlib.Path(__file__).parent
data = json.loads(pathlib.Path(sys.argv[1]).read_text(encoding='utf-8'))
for s in data['sources']:
    ids = {p['id'] for p in s['paras']}
    assert len(ids) == len(s['paras']), f"trùng id đoạn trong {s['id']}"
src = {s['id']: {p['id'] for p in s['paras']} for s in data['sources']}
for t in data['turns']:
    for seg in t['a']:
        for r in seg.get('c', []):
            sid, pid = r.split(':')
            assert sid in src and pid in src[sid], f"trích dẫn hỏng: {r} trong câu '{t['q']}'"
tpl = (here / 'template.html').read_text(encoding='utf-8')
js = json.dumps(data, ensure_ascii=False, indent=1).replace('</', '<\\/')
out = tpl.replace('__DATA__', js).replace('__TITLE__', data['title']).replace('__HEIGHT__', str(data.get('embed_height', 560)))
p = pathlib.Path(sys.argv[2]); p.parent.mkdir(parents=True, exist_ok=True); p.write_text(out, encoding='utf-8')
print('ok', p)
