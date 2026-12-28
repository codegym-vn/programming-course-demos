#!/usr/bin/env python3
"""Dựng trang tự chứa cho khoá "Xoá mù máy tính trong 14 ngày" (CodeGym Learn, course 199).
Cách dùng: python3 engine/build.py <engine> <data.json> <thư mục đích>
   hoặc:   python3 engine/build.py --all       (dựng lại mọi trang có trong engine/pages.json)
Template (engine/<engine>/template.html) có các chỗ thay:
  /*BASE*/ base.css   /*WIN*/ win.css   /*WINJS*/ win.js   /*TASK*/ task.js   /*TELEX*/ telex.js
  /*DATA*/  nội dung data.json (JSON)           /*TITLE*/  data["title"]   /*HEIGHT*/  data["height"]
Engine dùng chung (agent A): chat-replay. Engine riêng của A: a-*. B, C: không sửa tệp của A;
thêm engine/b-*/ hoặc engine/c-*/ và thêm dòng vào engine/pages-b.json, engine/pages-c.json (cùng dạng pages.json).
Trang chỉ dùng tài nguyên nội bộ (không phông, ảnh hay script ngoài). Tình huống, tên người là giả định."""
import json, sys, pathlib
here = pathlib.Path(__file__).parent
def build(eng, src, dst):
    d = json.loads(pathlib.Path(src).read_text(encoding='utf-8'))
    t = (here / eng / 'template.html').read_text(encoding='utf-8')
    for k, f in (('/*BASE*/', 'base.css'), ('/*WIN*/', 'win.css'), ('/*WINJS*/', 'win.js'), ('/*TASK*/', 'task.js'), ('/*TELEX*/', 'telex.js')):
        t = t.replace(k, (here / f).read_text(encoding='utf-8'))
    dj = json.dumps(d, ensure_ascii=False).replace('</', '<\\/')
    t = t.replace('/*DATA*/', dj).replace('/*TITLE*/', d['title']).replace('/*HEIGHT*/', str(d.get('height', 600)))
    dst = pathlib.Path(dst); dst.mkdir(parents=True, exist_ok=True)
    (dst / 'index.html').write_text(t, encoding='utf-8')
    print(dst / 'index.html')
if sys.argv[1] == '--all':
    for pf in sorted(here.glob('pages*.json')):
        for p in json.loads(pf.read_text(encoding='utf-8')):
            build(p['engine'], here / 'data' / p['data'], here.parent / p['dst'])
else:
    build(sys.argv[1], sys.argv[2], sys.argv[3])
