#!/usr/bin/env python3
"""Ghép engine.css + engine.js vào trang: trong src.html, chỗ /*ENGINE_CSS*/ và //ENGINE_JS được thay bằng nội dung engine.
Dùng: python3 build.py <src.html> <out index.html>"""
import sys, pathlib
d = pathlib.Path(__file__).parent
src, out = sys.argv[1], sys.argv[2]
s = pathlib.Path(src).read_text()
s = s.replace('/*ENGINE_CSS*/', (d/'engine.css').read_text()).replace('//ENGINE_JS', (d/'engine.js').read_text())
pathlib.Path(out).parent.mkdir(parents=True, exist_ok=True)
pathlib.Path(out).write_text(s)
print('built', out)
