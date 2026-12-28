/* cad-sim.js: màn hình CAD mô phỏng có dòng lệnh. Khoá "AutoCAD dễ như ăn kẹo với AI" – CodeGym.
   Giao diện vẽ lại để minh hoạ, không phải phần mềm của hãng nào. API: xem engine/README.md. */
(function (W) {
  'use strict';
  var ACI = {0:'#ffffff',1:'#ff4d4d',2:'#ffe14d',3:'#4dff6a',4:'#4dfaff',5:'#4d7bff',6:'#ff4dff',7:'#ffffff',8:'#9a9a9a',9:'#c8c8c8',
    24:'#b0703c',30:'#ff9f2e',40:'#ffbf3f',140:'#3fb7ff',150:'#3f8cff',200:'#bf5fff',250:'#5a5a5a',253:'#b4b4b4'};
  function aci(n) { return typeof n === 'string' ? n : (ACI[n] || '#ffffff'); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function h(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  function mount(el, o) {
    if (typeof el === 'string') el = document.querySelector(el);
    o = o || {};
    var initSvg = o.svg || W.CadSim.TANG1 || '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 600"></svg>';
    var root = h('div', 'cs');
    if (o.viewHeight) root.style.setProperty('--cs-vh', o.viewHeight + 'px');
    if (o.histHeight) root.style.setProperty('--cs-hh', o.histHeight + 'px');
    root.innerHTML =
      '<div class="cs-top"><span class="cs-app">CAD</span><span class="cs-file"></span><span class="cs-lbl">Giao diện mô phỏng</span></div>' +
      '<div class="cs-main"><div class="cs-view"><div class="cs-svg"></div><div class="cs-xy"></div></div>' +
      '<div class="cs-side"><div class="cs-tabs"><button type="button" data-p="ly">Layer</button><button type="button" data-p="rs">Kết quả</button></div>' +
      '<div class="cs-pane" data-p="ly"></div><div class="cs-pane" data-p="rs" hidden></div></div></div>' +
      '<div class="cs-hist" aria-live="polite"></div>' +
      '<div class="cs-cmd"><span class="cs-pr">Lệnh:</span><input type="text" autocomplete="off" spellcheck="false" aria-label="Dòng lệnh" placeholder="gõ lệnh rồi Enter, hoặc bấm nút gợi ý"><button type="button">Enter</button></div>' +
      '<div class="cs-hints"></div>' +
      '<div class="cs-foot"><button type="button" class="rs">Làm lại</button><span class="st"></span></div>';
    el.innerHTML = ''; el.appendChild(root);
    var $ = function (s) { return root.querySelector(s); };
    var vEl = $('.cs-svg'), hist = $('.cs-hist'), inp = $('.cs-cmd input'), hintsEl = $('.cs-hints'), stEl = $('.cs-foot .st');
    var paneLy = $('.cs-pane[data-p=ly]'), paneRs = $('.cs-pane[data-p=rs]');
    $('.cs-file').textContent = o.file || 'nha-pho-codegym.dwg';
    var cad, timers = [], undo = [], asking = null, cmds = {}, layers = {}, changed = {};

    function svg() { return vEl.querySelector('svg'); }
    function q(sel) { var s = svg(); return s ? Array.prototype.slice.call(s.querySelectorAll(sel)) : []; }
    function list(x) { return typeof x === 'string' ? q(x) : (x && x.length != null ? Array.prototype.slice.call(x) : (x ? [x] : [])); }

    function buildLayers() {
      layers = {}; changed = {};
      var given = {}, s0 = svg(), dc = s0 && s0.getAttribute('data-colors');
      if (dc) { try { given = JSON.parse(dc); } catch (e) {} }
      Object.keys(o.layers || {}).forEach(function (k) { given[k] = o.layers[k]; });
      Object.keys(given).forEach(function (k) { layers[k] = { color: given[k], on: true }; });
      q('[data-layer]').forEach(function (e) { var n = e.getAttribute('data-layer'); if (!layers[n]) layers[n] = { color: 7, on: true }; });
      if (o.onlyUsed !== false) { var used = {}; q('[data-layer]').forEach(function (e) { used[e.getAttribute('data-layer')] = 1; });
        Object.keys(layers).forEach(function (k) { if (!used[k] && !(o.layers && k in o.layers)) delete layers[k]; }); }
    }
    function paint() {
      q('[data-layer]').forEach(function (e) {
        var L = layers[e.getAttribute('data-layer')] || { color: 7, on: true };
        e.style.color = aci(L.color);
        e.classList.toggle('off', !L.on);
      });
      drawLayers();
    }
    function drawLayers() {
      var cnt = {};
      q('[data-layer]').forEach(function (e) { var n = e.getAttribute('data-layer'); cnt[n] = (cnt[n] || 0) + 1; });
      var names = Object.keys(layers).sort(function (a, b) { return a.toLowerCase() < b.toLowerCase() ? -1 : 1; });
      paneLy.innerHTML = '<div class="cs-empty" style="margin-bottom:3px">' + names.length + ' layer · bấm để tắt/bật</div>' + names.map(function (n) {
        var L = layers[n];
        return '<div class="cs-ly' + (L.on ? '' : ' isoff') + (changed[n] ? ' chg' : '') + '" data-n="' + esc(n) + '"><span class="sw" style="background:' + aci(L.color) + '"></span><span class="nm">' + esc(n) + '</span><span class="ct">' + (cnt[n] || 0) + '</span></div>';
      }).join('');
      Array.prototype.forEach.call(paneLy.querySelectorAll('.cs-ly'), function (r) {
        r.onclick = function () { var L = layers[r.getAttribute('data-n')]; L.on = !L.on; paint(); };
      });
    }
    function tab(p) {
      Array.prototype.forEach.call(root.querySelectorAll('.cs-tabs button'), function (b) { b.classList.toggle('on', b.getAttribute('data-p') === p); });
      paneLy.hidden = p !== 'ly'; paneRs.hidden = p !== 'rs';
    }
    Array.prototype.forEach.call(root.querySelectorAll('.cs-tabs button'), function (b) { b.onclick = function () { tab(b.getAttribute('data-p')); }; });

    function print(t, cls) {
      var d = h('div', cls || '', null); d.textContent = t; hist.appendChild(d); hist.scrollTop = hist.scrollHeight;
    }
    function hints(arr) {
      arr = arr || [];
      hintsEl.innerHTML = arr.length ? '<span class="t">Gợi ý:</span>' : '';
      arr.forEach(function (x, i) {
        var b = h('button', i === 0 ? 'next' : '', null); b.type = 'button'; b.textContent = x;
        b.onclick = function () { run(x); }; hintsEl.appendChild(b);
      });
    }
    function curHints() { return typeof o.hints === 'function' ? o.hints(cad) : (o.hints || []); }
    function snapshot() {
      undo.push({ svg: vEl.innerHTML, layers: JSON.stringify(layers), changed: JSON.stringify(changed), rs: paneRs.innerHTML, state: JSON.stringify(cad.state) });
      if (undo.length > 20) undo.shift();
    }
    function restore() {
      var s = undo.pop(); if (!s) { print('Không còn gì để hoàn tác.', 'dim'); return; }
      vEl.innerHTML = s.svg; layers = JSON.parse(s.layers); changed = JSON.parse(s.changed); paneRs.innerHTML = s.rs; cad.state = JSON.parse(s.state); paint();
      print('Đã hoàn tác lệnh vừa chạy (UNDO).', 'ok');
    }
    function status(t) { stEl.textContent = t || ''; }

    function run(line) {
      line = String(line == null ? inp.value : line).trim(); inp.value = '';
      if (asking) {
        var a = asking; asking = null;
        if (!line && a.choices && a.choices.indexOf('Enter') >= 0) line = 'Enter';
        if (line.toUpperCase() === 'ESC') { print('*Huỷ*', 'dim'); hints(curHints()); return; }
        print(a.prompt + ' ' + line, 'u');
        if (a.choices && a.choices.length && a.strict !== false) {
          var hit = null; a.choices.forEach(function (c) { if (c.toUpperCase() === line.toUpperCase()) hit = c; });
          if (!hit) { print('Không hợp lệ. Chọn một trong: ' + a.choices.join(', '), 'err'); asking = a; hints(a.choices); return; }
          line = hit;
        }
        hints(curHints());
        a.cb(line); refreshHints(); return;
      }
      if (!line) return;
      if (o.raw && o.raw(cad, line)) { refreshHints(); return; }
      var parts = line.split(/\s+/), name = parts[0].toUpperCase().replace(/^[_.]+/, '');
      print('Lệnh: ' + line, 'u');
      if (name === 'U' || name === 'UNDO') { restore(); refreshHints(); return; }
      var fn = cmds[name];
      if (!fn) { print('Lệnh không xác định "' + name + '". ' + (o.unknownHint || 'Kiểm tên lệnh, hoặc nạp tệp LISP trước (APPLOAD).'), 'err'); refreshHints(); return; }
      snapshot();
      try { fn(cad, parts.slice(1)); } catch (e) { print('; lỗi trang mô phỏng: ' + e.message, 'err'); }
      refreshHints();
    }
    function refreshHints() { if (!asking) hints(curHints()); }
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); run(); } if (e.key === 'Escape') { run('ESC'); } });
    $('.cs-cmd button').onclick = function () { run(); };

    cad = {
      root: root, state: {},
      svg: svg, q: q,
      byLayer: function (n) { return q('[data-layer]').filter(function (e) { return e.getAttribute('data-layer') === n; }); },
      blocks: function (n) { return q('.blk').filter(function (e) { return !n || e.getAttribute('data-block') === n; }); },
      print: print, status: status, tab: tab,
      hl: function (x, cls) { list(x).forEach(function (e) { e.classList.add(cls || 'hl'); }); },
      unhl: function (x, cls) { (x ? list(x) : q('.hl,.hl2,.bad,.fillhl')).forEach(function (e) { if (cls) e.classList.remove(cls); else e.classList.remove('hl', 'hl2', 'bad', 'fillhl'); }); },
      layers: function () { return layers; },
      setLayer: function (n, color, on) { layers[n] = { color: color == null ? (layers[n] ? layers[n].color : 7) : color, on: on !== false }; changed[n] = 1; paint(); },
      delLayer: function (n) { delete layers[n]; paint(); },
      moveToLayer: function (x, n) { list(x).forEach(function (e) { e.setAttribute('data-layer', n); e.classList.add('new'); }); if (!layers[n]) layers[n] = { color: 7, on: true }; changed[n] = 1; paint(); },
      paint: paint,
      add: function (markup) { var s = svg(); var g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = markup; var out = []; while (g.firstChild) { var c = g.firstChild; s.appendChild(c); if (c.nodeType === 1) { c.classList.add('new'); out.push(c); } } paint(); return out; },
      addText: function (x, y, t, op) { op = op || {}; return cad.add('<g data-layer="' + esc(op.layer || '0') + '" data-type="TEXT" class="' + (op.cls || '') + '"><text x="' + x + '" y="' + y + '" text-anchor="' + (op.anchor || 'middle') + '" font-size="' + (op.size || 380) + '">' + esc(t) + '</text></g>')[0]; },
      result: function (html, noSwitch) { paneRs.innerHTML = html; if (!noSwitch) tab('rs'); },
      table: function (head, rows, noSwitch) {
        var num = function (v) { return typeof v === 'number' || /^[\d.,]+$/.test(String(v)); };
        cad.result('<table><tr>' + head.map(function (x) { return '<th>' + esc(x) + '</th>'; }).join('') + '</tr>' +
          rows.map(function (r) { return '<tr>' + r.map(function (v) { return '<td' + (num(v) ? ' class="n"' : '') + '>' + esc(v) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>', noSwitch);
      },
      ask: function (prompt, choices, cb, strict) { asking = { prompt: prompt, choices: choices || [], cb: cb, strict: strict }; print(prompt, 'ask'); hints(choices || []); inp.focus({ preventScroll: true }); },
      define: function (n, fn) { cmds[n.toUpperCase()] = fn; },
      has: function (n) { return !!cmds[n.toUpperCase()]; },
      later: function (ms, fn) { timers.push(setTimeout(function () { fn(); refreshHints(); }, ms)); },
      seq: function (fns, ms, done) { fns.forEach(function (f, i) { cad.later((i + 1) * (ms || 350), f); }); if (done) cad.later((fns.length + 1) * (ms || 350), done); },
      run: run, hints: refreshHints, aci: aci
    };

    function reset() {
      timers.forEach(clearTimeout); timers = []; undo = []; asking = null;
      vEl.innerHTML = initSvg; hist.innerHTML = ''; paneRs.innerHTML = '<div class="cs-empty">' + esc(o.emptyResult || 'Chưa có kết quả. Chạy lệnh để xem.') + '</div>';
      cmds = {}; Object.keys(o.commands || {}).forEach(function (k) { cmds[k.toUpperCase()] = o.commands[k]; });
      cad.state = JSON.parse(JSON.stringify(o.state || {}));
      buildLayers(); paint(); tab(o.panel || 'ly'); status(o.status || '');
      (o.intro || []).forEach(function (t) { print(t, 'dim'); });
      if (o.onReset) o.onReset(cad);
      refreshHints();
    }
    $('.cs-foot .rs').onclick = reset;
    reset();
    return cad;
  }
  W.CadSim = W.CadSim || {};
  W.CadSim.mount = mount; W.CadSim.aci = aci; W.CadSim.esc = esc;
})(window);
