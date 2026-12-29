#!/usr/bin/env python3
"""Dựng trang tự chứa cho khoá "Gemini cho người mới: 30 việc hằng ngày" (CodeGym Learn, course 209).
Cách dùng: python3 engine/build.py <engine> <data.json> <thư mục đích>
   hoặc:   python3 engine/build.py --all       (dựng lại mọi trang trong engine/pages*.json)
Template (engine/<engine>/template.html) có các chỗ thay:
  /*BASE*/ base.css   /*PHONE*/ phone.css   /*PHONEJS*/ phone.js   /*TASK*/ task.js
  /*DATA*/ nội dung data.json (JSON)   /*TITLE*/ data["title"]   /*HEIGHT*/ data["height"]
Engine dùng chung (agent A): chat-replay (hội thoại trên điện thoại, bấm từng lượt), ghep-cau-lenh (trình ghép câu lệnh nhiều phần).
Engine riêng: engine/a-* (A), engine/b-* (B), engine/c-* (C). B, C không sửa tệp của A; thêm engine/b-*/, engine/c-*/
và dòng vào engine/pages-b.json, engine/pages-c.json (cùng dạng pages.json).
Trang chỉ dùng tài nguyên nội bộ (không phông, ảnh hay script ngoài). Tình huống, tên người là giả định."""
import json, sys, pathlib
here = pathlib.Path(__file__).parent
def build(eng, src, dst):
    d = json.loads(pathlib.Path(src).read_text(encoding='utf-8'))
    t = (here / eng / 'template.html').read_text(encoding='utf-8')
    for k, f in (('/*BASE*/', 'base.css'), ('/*PHONE*/', 'phone.css'), ('/*PHONEJS*/', 'phone.js'), ('/*TASK*/', 'task.js')):
        t = t.replace(k, (here / f).read_text(encoding='utf-8'))
    dj = json.dumps(d, ensure_ascii=False).replace('</', '<\\/')
    t = t.replace('/*DATA*/', dj).replace('/*TITLE*/', d['title']).replace('/*HEIGHT*/', str(d.get('height', 640)))
    dst = pathlib.Path(dst); dst.mkdir(parents=True, exist_ok=True)
    (dst / 'index.html').write_text(t, encoding='utf-8')
    print(dst / 'index.html')
if __name__ == '__main__':
    if sys.argv[1] == '--all':
        for pf in sorted(here.glob('pages*.json')):
            for p in json.loads(pf.read_text(encoding='utf-8')):
                build(p['engine'], here / 'data' / p['data'], here.parent / p['dst'])
    else:
        build(sys.argv[1], sys.argv[2], sys.argv[3])
