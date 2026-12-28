#!/usr/bin/env python3
"""Build pages: python3 build.py  -> inline base.css into each src/<slug>.html, write to target index.html"""
import os
D=os.path.dirname(os.path.abspath(__file__)); R=os.path.dirname(D)
PAGES={'mo-phong-mang':'module-4-mang-doi-tuong/mo-phong-mang','sao-chep-nong':'module-4-mang-doi-tuong/sao-chep-nong',
'cay-dom':'module-5-dom/cay-dom','du-lieu-thanh-giao-dien':'module-5-dom/du-lieu-thanh-giao-dien','lan-truyen-su-kien':'module-6-su-kien/lan-truyen-su-kien'}
css=open(os.path.join(D,'base.css')).read()
for slug,t in PAGES.items():
    src=os.path.join(D,'src',slug+'.html')
    if not os.path.exists(src): continue
    s=open(src).read().replace('<!--BASE-CSS-->','<style>\n'+css+'</style>')
    os.makedirs(os.path.join(R,t),exist_ok=True)
    open(os.path.join(R,t,'index.html'),'w').write(s); print('built',t)
