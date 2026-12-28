# -*- coding: utf-8 -*-
"""Sinh engine/tang1.svg (mặt bằng tầng 1 Nhà phố CodeGym) từ nha-pho-codegym.dxf cho trang cad-sim.
Xoay 90 độ: mặt tiền (y=0) bên trái, sân sau bên phải. svgX = y, svgY = x (đơn vị mm).
Mỗi đối tượng có data-layer (tên layer CŨ trong DXF), data-type; block là <g class="blk" data-block=..>.
Chạy: <venv>/bin/python tao_tang1_svg.py"""
import pathlib, math, html
import ezdxf
HERE = pathlib.Path(__file__).resolve().parent
DXF = HERE.parent / 'bo-du-lieu' / 'nha-pho-codegym.dxf'
OUT = pathlib.Path('/Users/tuananhcan/Downloads/programming-course-demos/autocad-de-nhu-an-keo/engine/tang1.svg')
doc = ezdxf.readfile(DXF)
msp = doc.modelspace()
def P(x, y): return (round(y), round(x))
def inT1(x, y): return -2500 < x < 8000 and -3000 < y < 21000
out, cnt = [], {}
def nid(p):
    cnt[p] = cnt.get(p, 0) + 1
    return f'{p}{cnt[p]}'
def pts(vs): return ' '.join(f'{a},{b}' for a, b in (P(*v) for v in vs))
def geom(e, ox=0, oy=0):
    t = e.dxftype()
    if t == 'LINE':
        (a, b), (c, d) = P(e.dxf.start.x + ox, e.dxf.start.y + oy), P(e.dxf.end.x + ox, e.dxf.end.y + oy)
        return f'<line x1="{a}" y1="{b}" x2="{c}" y2="{d}"/>'
    if t == 'LWPOLYLINE':
        vs = [(p[0] + ox, p[1] + oy) for p in e.get_points()]
        tag = 'polygon' if e.closed else 'polyline'
        return f'<{tag} points="{pts(vs)}"/>'
    if t == 'CIRCLE':
        cx, cy = P(e.dxf.center.x + ox, e.dxf.center.y + oy)
        return f'<circle cx="{cx}" cy="{cy}" r="{round(e.dxf.radius)}"/>'
    if t == 'ARC':
        r = e.dxf.radius; c = e.dxf.center
        s, en = math.radians(e.dxf.start_angle), math.radians(e.dxf.end_angle)
        x1, y1 = P(c.x + ox + r * math.cos(s), c.y + oy + r * math.sin(s))
        x2, y2 = P(c.x + ox + r * math.cos(en), c.y + oy + r * math.sin(en))
        # svgX=y, svgY=x là phép đối xứng trong toạ độ SVG (y hướng xuống) nên chiều cung đảo: sweep=0
        return f'<path d="M{x1},{y1} A{round(r)},{round(r)} 0 0 0 {x2},{y2}"/>'
    return ''
for e in msp:
    t = e.dxftype(); L = html.escape(e.dxf.layer)
    if t == 'LINE':
        if not inT1(e.dxf.start.x, e.dxf.start.y): continue
        out.append(f'<g id="{nid("ln")}" data-layer="{L}" data-type="LINE">{geom(e)}</g>')
    elif t == 'LWPOLYLINE':
        p0 = e.get_points()[0]
        if not inT1(p0[0], p0[1]): continue
        out.append(f'<g id="{nid("pl")}" data-layer="{L}" data-type="LWPOLYLINE" data-closed="{int(e.closed)}">{geom(e)}</g>')
    elif t == 'INSERT':
        ins = e.dxf.insert
        if not inT1(ins.x, ins.y) or e.dxf.name.startswith('KHUNG'): continue
        inner = ''.join(geom(s, ins.x, ins.y) for s in doc.blocks[e.dxf.name])
        out.append(f'<g id="{nid("bk")}" class="blk" data-block="{e.dxf.name}" data-layer="{L}" data-type="INSERT">{inner}</g>')
    elif t in ('TEXT', 'MTEXT'):
        ins = e.dxf.insert
        if not inT1(ins.x, ins.y): continue
        if t == 'TEXT':
            txt, h, st = e.dxf.text, e.dxf.height, e.dxf.style
        else:
            txt, h, st = e.plain_text(), e.dxf.char_height, e.dxf.style
        x, y = P(ins.x, ins.y)
        if t == 'MTEXT': x, y = 0, 6700  # ghi chú dưới bản vẽ (sau khi xoay) để không đè mặt bằng
        anchor = 'middle' if t == 'TEXT' else 'start'
        fs = 460 if t == 'TEXT' else 360
        out.append(f'<g id="{nid("tx")}" data-layer="{L}" data-type="{t}" data-height="{round(h)}" data-style="{html.escape(st)}">'
                   f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-size="{fs}">{html.escape(txt)}</text></g>')
cols = {l.dxf.name: l.dxf.color for l in doc.layers if l.dxf.name != 'Defpoints'}
import json
svg = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1400 -2400 21900 9600" class="cad-dwg" data-colors=\'' + html.escape(json.dumps(cols, ensure_ascii=False), quote=False) + '\' '
       'aria-label="Mặt bằng tầng 1 Nhà phố CodeGym (giả định), mặt tiền bên trái">' + ''.join(out) + '</svg>\n')
OUT.write_text(svg, encoding='utf-8')
print(OUT, len(out), 'đối tượng', cnt)
