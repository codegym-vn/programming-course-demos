#!/usr/bin/env python3
"""chup.py <toan-N> <ảnh ra.png> "<slug>?query" ... (cần playwright)
Chụp mỗi trang ở bề rộng 740 và 340, đúng embed-height; ghép mọi trang thành một ảnh. In lỗi JS, tràn khung, chữ SVG ra ngoài hoặc chồng nhau.
Thêm "|js" sau query để chạy mã trước khi chụp, ví dụ "cay?n=72|document.querySelector('.b').click()"."""
import sys, re, io, pathlib
from playwright.sync_api import sync_playwright
from PIL import Image
R = pathlib.Path(__file__).resolve().parent.parent/sys.argv[1]; ims = []
CHK = '''()=>{const o=[],s=stage.getBoundingClientRect(),d=document.documentElement;if(d.scrollHeight>innerHeight||d.scrollWidth>innerWidth)o.push('CUỘN '+d.scrollWidth+'x'+d.scrollHeight);if(s.height<190)o.push('vùng hình thấp '+Math.round(s.height));
const T=[...stage.querySelectorAll('text')].filter(t=>t.textContent.trim()).map(t=>[t.textContent.replace(/\\u200b/g,''),t.getBoundingClientRect()]);
for(const[t,b]of T)if(b.left<-1||b.right>innerWidth+1||b.top<s.top-4||b.bottom>s.bottom+4)o.push('chữ ra ngoài: '+t);
for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++){const a=T[i][1],b=T[j][1],w=Math.min(a.right,b.right)-Math.max(a.left,b.left),h=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);if(w>4&&h>6)o.push('chồng: '+T[i][0]+' / '+T[j][0])}
for(const e of stage.querySelectorAll('.t:not(.gone)')){const b=e.getBoundingClientRect();if(b.left<-1||b.right>innerWidth+1||b.top<s.top-4||b.bottom>s.bottom+4)o.push('mảnh ra ngoài: '+e.textContent.slice(0,15))}return o.slice(0,8)}'''
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome')
    for a in sys.argv[3:]:
        a, _, js = a.partition('|'); slug, _, q = a.partition('?'); f = R/slug/'index.html'; h = int(re.search(r'embed-height" content="(\d+)', f.read_text())[1]); row = []
        for w in (740, 340):
            g = b.new_page(viewport={'width': w, 'height': h}); er = []; g.on('pageerror', lambda e: er.append('LỖI JS '+str(e))); g.goto(f'file://{f}?{q}')
            if js: g.evaluate(js)
            g.wait_for_timeout(900); er += g.evaluate(CHK) if not er else []; print(f'{a} [{w}]', er or 'ổn'); row.append(Image.open(io.BytesIO(g.screenshot()))); g.close()
        ims.append(row)
    b.close()
cols = 2 if len(ims) > 1 else 1; rows = [ims[i:i+cols] for i in range(0, len(ims), cols)]; hs = [max(r[0].height for r in x) for x in rows]
o = Image.new('RGB', (1096*cols, sum(hs)+8*len(hs)), '#777'); y = 0
for x, h in zip(rows, hs):
    for i, r in enumerate(x): o.paste(r[0], (i*1096, y)); o.paste(r[1], (i*1096+748, y))
    y += h+8
o.save(sys.argv[2])
