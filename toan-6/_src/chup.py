#!/usr/bin/env python3
"""chup.py <thư mục ra> <slug> [?query] ...: chụp mỗi trang ở bề rộng 720 và 340, đúng embed-height, báo tràn khung và lỗi JS."""
import sys,re,subprocess,tempfile,pathlib
R=pathlib.Path(__file__).resolve().parent.parent;out=pathlib.Path(sys.argv[1]);out.mkdir(parents=True,exist_ok=True)
for i,a in enumerate(sys.argv[2:]):
    slug,_,q=a.partition('?');p=R/slug/'index.html';h=int(re.search(r'embed-height" content="(\d+)',p.read_text())[1])
    with tempfile.TemporaryDirectory() as t:
        f=pathlib.Path(t)/'w.html'
        f.write_text(f'''<body style="margin:0;background:#bbb;display:flex;gap:16px;align-items:start">'''+''.join(f'<iframe src="file://{p}?{q}" width={w} height={h} style="border:0;background:#fff;flex:none"></iframe>' for w in(720,340))+'''<script>onload=()=>setTimeout(()=>{for(const f of document.querySelectorAll('iframe')){const d=f.contentDocument.documentElement;const s=f.contentDocument.querySelector('#stage').getBoundingClientRect();let m=0,r=0,o=[];for(const e of f.contentDocument.querySelectorAll('.t,.ex div,.grid')){const b=e.getBoundingClientRect();if(b.bottom>s.bottom+3||b.right>f.width-1||b.left<-1||b.top<s.top-3)o.push((e.textContent||e.className).slice(0,12)+[b.left,b.top-s.top,b.right,b.bottom-s.bottom].map(Math.round))}
console.log('KQ',f.width,'cao',d.scrollHeight,'/',f.height,'rong',d.scrollWidth,'san khau',Math.round(s.height),o.length?'TRAN '+o.slice(0,4).join(' | '):'')}},1500)</script>''')
        r=subprocess.run(["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome","--headless=new","--disable-gpu","--hide-scrollbars",f"--user-data-dir={t}/u","--allow-file-access-from-files","--enable-logging=stderr",f"--window-size=1080,{h}","--virtual-time-budget=3500",f"--screenshot={out}/{i:02d}-{slug}.png",f"file://{f}"],capture_output=True,text=True)
        print(a);[print('  ',re.sub(r'.*CONSOLE[^"]*','',l)[:260]) for l in r.stderr.splitlines() if 'CONSOLE' in l]
