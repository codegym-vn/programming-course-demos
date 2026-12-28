#!/usr/bin/env python3
"""Dựng trang tự chứa (không tài nguyên ngoài) cho khoá "AutoCAD dễ như ăn kẹo với AI" (CodeGym Learn, course 206).

Hai cách dùng:
 1) Trang nguồn có chỗ chèn:  python3 engine/build.py <src.html> <thư mục đích>
    Trong src.html, mọi chuỗi /*@<tệp trong engine>*/ được thay bằng nội dung tệp đó, ví dụ
    <style>/*@base.css*/ /*@cad-sim.css*/</style>  <script>/*@cad-sim.js*/ /*@tang1.svg*/</script>
    Riêng /*@tang1.svg*/ (hoặc tệp .svg bất kỳ) được thay bằng câu JS: CadSim.TANG1="<svg...>"; (tên biến = tên tệp viết hoa, bỏ dấu gạch).
 2) Engine chat-replay:      python3 engine/build.py chat-replay <data.json> <thư mục đích>
    (template.html có /*BASE*/, /*DATA*/, /*TITLE*/, /*HEIGHT*/; xem engine/README.md)
Agent B, C: không sửa tệp của A; engine riêng đặt ở engine/b-*/ hoặc engine/c-*/.
Tình huống, tên người, số liệu đều là giả định (CodeGym là công ty giả định)."""
import json, re, sys, pathlib
here = pathlib.Path(__file__).resolve().parent

def inline(text, base):
    def rep(m):
        name = m.group(1)
        p = (here / name)
        if not p.exists():
            p = (base / name)
        s = p.read_text(encoding='utf-8')
        if name.endswith('.svg'):
            var = re.sub(r'[^A-Z0-9]', '', pathlib.Path(name).stem.upper())
            return 'window.CadSim=window.CadSim||{};CadSim.%s=%s;' % (var, json.dumps(s.strip(), ensure_ascii=False).replace('</', '<\\/'))
        return s
    return re.sub(r'/\*@([\w./-]+)\*/', rep, text)

if len(sys.argv) == 3:
    src, dst = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
    t = inline(src.read_text(encoding='utf-8'), src.parent)
else:
    eng, src, dst = sys.argv[1], pathlib.Path(sys.argv[2]), pathlib.Path(sys.argv[3])
    d = json.loads(src.read_text(encoding='utf-8'))
    t = (here / eng / 'template.html').read_text(encoding='utf-8')
    t = t.replace('/*BASE*/', (here / 'base.css').read_text(encoding='utf-8'))
    dj = json.dumps(d, ensure_ascii=False).replace('</', '<\\/')
    t = t.replace('/*DATA*/', dj).replace('/*TITLE*/', d['title']).replace('/*HEIGHT*/', str(d.get('height', 640)))
if re.search(r'(src|href)="https?://', t):
    print('CẢNH BÁO: trang có tài nguyên ngoài', file=sys.stderr)
dst.mkdir(parents=True, exist_ok=True)
(dst / 'index.html').write_text(t, encoding='utf-8')
print(dst / 'index.html')
