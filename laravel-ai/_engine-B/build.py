#!/usr/bin/env python3
# Ghep engine.css + data.js vao tung trang: pages/<ten>.html -> <dich>/index.html (tu chua, khong tai nguyen ngoai)
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
css = open(os.path.join(HERE, 'engine.css')).read()
pages = json.load(open(os.path.join(HERE, 'pages.json')))
for p in pages:
    tpl = open(os.path.join(HERE, 'pages', p['template'])).read()
    data = open(os.path.join(HERE, 'data', p['data'])).read() if p.get('data') else ''
    out = tpl.replace('/*ENGINE_CSS*/', css).replace('/*DATA_JS*/', data)
    d = os.path.join(ROOT, p['dir'])
    os.makedirs(d, exist_ok=True)
    open(os.path.join(d, 'index.html'), 'w').write(out)
    if data:
        open(os.path.join(d, 'data.js'), 'w').write(data)
    print('built', p['dir'])
