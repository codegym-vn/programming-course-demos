#!/usr/bin/env python3
"""Dựng trang tự chứa cho khoá "Vibe coding tiết kiệm" (CodeGym Learn, course 211).
Cách dùng: python3 engine/build.py <engine> <data.json> <thư mục đích>
   hoặc:   python3 engine/build.py --all       (dựng lại mọi trang trong engine/pages*.json)
Template (engine/<engine>/template.html) có các chỗ thay:
  /*BASE*/ base.css   /*TASK*/ task.js   /*DATA*/ nội dung data.json   /*TITLE*/ data["title"]   /*HEIGHT*/ data["height"]
Engine dùng chung (agent A):
  phien       phiên trò chuyện với AI bấm từng lượt, 1 hoặc 2 cột (so sánh), đồng hồ token mỗi lượt và thanh ngữ cảnh dài dần
  ghep-prompt trình ghép prompt nhiều phần (Giao việc 5 phần...), sao chép, thanh đủ/thiếu, so prompt một dòng
  chon-dong   danh sách dòng (log, file quy tắc, kế hoạch...) để học viên chọn dòng đúng; chấm, giải thích từng dòng
  a-so-do     bảng Sổ đo token 3 việc (riêng A)
Engine riêng: engine/b-* (B), engine/c-* (C). B, C không sửa tệp của A; thêm dòng vào engine/pages-b.json, engine/pages-c.json.
Trang chỉ dùng tài nguyên nội bộ. Tình huống, tên người, số token là giả định."""
import json, sys, pathlib
here = pathlib.Path(__file__).parent
def build(eng, src, dst):
    d = json.loads(pathlib.Path(src).read_text(encoding='utf-8'))
    t = (here / eng / 'template.html').read_text(encoding='utf-8')
    for k, f in (('/*BASE*/', 'base.css'), ('/*TASK*/', 'task.js')):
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
