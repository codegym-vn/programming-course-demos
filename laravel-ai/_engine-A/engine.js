  var $ = function(id){ return document.getElementById(id); };
  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
  function hl(src){
    var re = /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\/\/.*$|\/\*.*\*\/|\{\{--.*--\}\})|\b(namespace|use|public|private|protected|class|interface|enum|abstract|readonly|static|function|fn|return|if|else|elseif|foreach|as|for|while|new|true|false|null|match|default|throw|try|catch|extends|implements|const|echo|require|array|string|int|bool|float|void|self|parent)\b|(\$[A-Za-z_]\w*)|(@[a-z]+)|(\b\d[\d_]*(?:\.\d+)?\b)/g, out = '', last = 0, m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index));
      if (m[1]) out += '<span class="str">' + esc(m[1]) + '</span>';
      else if (m[2]) out += '<span class="cm">' + esc(m[2]) + '</span>';
      else if (m[3]) out += '<span class="kw">' + m[3] + '</span>';
      else if (m[4]) out += '<span class="var">' + m[4] + '</span>';
      else if (m[5]) out += '<span class="kw">' + m[5] + '</span>';
      else out += '<span class="num">' + m[6] + '</span>';
      last = re.lastIndex;
    }
    return out + esc(src.slice(last));
  }
  // o: {cur: so dong | [tu, den], bad: true de to do, cls: {i: lop}, tags: {i: nhan}}
  function codeHtml(lines, o){
    o = o || {}; var cls = o.cls || {}, tags = o.tags || {}, cur = o.cur;
    var none = cur === undefined || cur === null;
    var a = none ? -1 : (Array.isArray(cur) ? cur[0] : cur), b = none ? -1 : (Array.isArray(cur) ? cur[1] : cur);
    return lines.map(function(l, i){
      var c = 'ln' + (cls[i] ? ' ' + cls[i] : '') + (i >= a && i <= b ? (o.bad ? ' curf' : ' cur') : '');
      return '<div class="' + c + '"><span class="no">' + (i + 1) + '</span><span>' + hl(l) + '</span>' +
        (tags[i] ? '<span class="tagln">' + esc(tags[i]) + '</span>' : '') + '</div>';
    }).join('');
  }
  function scrollToCur(box){
    var el = box.querySelector('.ln.cur,.ln.curf'); if (!el) return;
    if (box.scrollHeight <= box.clientHeight + 2) return;
    box.scrollTop = Math.max(0, el.offsetTop - box.clientHeight / 2 + el.offsetHeight / 2);
  }
  function qs(name){ var m = new RegExp('[?&]' + name + '=([^&]*)').exec(location.search); return m ? decodeURIComponent(m[1]) : ''; }
  function conHtml(out, ph){ return out.length ? out.map(esc).join('\n') : '<span class="ph">' + (ph || 'Chưa có kết quả.') + '</span>'; }

  // cfg: build(ops) -> snaps; render(sn, i, n, end); script: danh sach thao tac mac dinh (co the khong co)
  // Moi snap co .op: chi so thao tac sinh ra no. Trang khong co thao tac thi bo qua .op.
  function Stepper(cfg){
    var ops = [], snaps = [], step = 0, timer = null, script = cfg.script || null;
    var jump = parseInt(qs('buoc'), 10);
    function stop(){ if (timer) { clearInterval(timer); timer = null; } }
    function onScript(){
      if (!script || ops.length >= script.length) return false;
      return ops.every(function(o, i){ return JSON.stringify(o) === JSON.stringify(script[i]); });
    }
    function canNext(){ return step < snaps.length - 1 || onScript(); }
    function endOfOp(){ var sn = snaps[step], e = sn; snaps.forEach(function(s){ if (s.op === sn.op) e = s; }); return e; }
    function draw(){
      var sn = snaps[step], run = timer !== null;
      $('status').innerHTML = '<b>Bước ' + (step + 1) + (script ? '' : '/' + snaps.length) + ' · ' + esc(sn.title) + '</b><span>' + sn.body + '</span>';
      cfg.render(sn, step, snaps.length, endOfOp());
      $('next').disabled = !canNext() || run;
      $('prev').disabled = step <= 0 || run;
      $('all').disabled = run || !canNext();
    }
    function advance(){
      if (step < snaps.length - 1) { step++; return true; }
      if (onScript()) { ops.push(script[ops.length]); snaps = cfg.build(ops); step++; return true; }
      return false;
    }
    function reset(){
      stop(); ops = []; snaps = cfg.build(ops); step = 0;
      if (jump > 0) { while (step < jump - 1 && advance()); jump = 0; }
      draw();
    }
    function next(){ if (advance()) draw(); }
    function prev(){ if (step > 0) { step--; draw(); } }
    function doOp(op){
      stop();
      ops = ops.slice(0, snaps[step].op + 1);
      if (snaps[step].op === undefined) ops = [];
      ops.push(op); snaps = cfg.build(ops);
      for (step = 0; step < snaps.length - 1 && snaps[step].op !== ops.length - 1; step++);
      draw();
    }
    $('next').addEventListener('click', next);
    $('prev').addEventListener('click', prev);
    $('reset').addEventListener('click', reset);
    $('all').addEventListener('click', function(){
      if (timer) return;
      timer = setInterval(function(){ if (!advance()) { stop(); } draw(); if (!canNext()) { stop(); draw(); } }, 600);
      draw();
    });
    document.addEventListener('keydown', function(e){
      var t = e.target && e.target.tagName;
      if (t === 'INPUT' || t === 'TEXTAREA' || timer) return;
      if (e.key === 'ArrowRight') { next(); e.preventDefault(); }
      else if (e.key === 'ArrowLeft') { prev(); e.preventDefault(); }
    });
    window.addEventListener('resize', function(){ if (snaps.length) cfg.render(snaps[step], step, snaps.length, endOfOp()); });
    return {reset: reset, doOp: doOp};
  }

  // Ve lai host; phan tu co data-k truot tu vi tri cu sang vi tri moi.
  function flip(host, paint){
    var old = {}, had = false;
    host.querySelectorAll('[data-k]').forEach(function(el){ old[el.dataset.k] = el.getBoundingClientRect(); had = true; });
    paint();
    if (!had || !host.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    host.querySelectorAll('[data-k]').forEach(function(el){
      var o = old[el.dataset.k], n = el.getBoundingClientRect();
      if (!o) { el.animate([{opacity:0},{opacity:1}], {duration:280}); return; }
      var dx = o.left - n.left, dy = o.top - n.top;
      if (Math.abs(dx) > .5 || Math.abs(dy) > .5)
        el.animate([{transform:'translate(' + dx + 'px,' + dy + 'px)'},{transform:'none'}], {duration:360, easing:'ease-out'});
    });
  }
  // list: [{from:id, to:id, out:'r'|'l'|'b'|'t', side:'l'|'r'|'t'|'b', cls:''}]
  function arrows(host, list){
    var old = host.querySelector(':scope > svg.arrows'); if (old) old.remove();
    var H = host.getBoundingClientRect(), parts = '';
    list.forEach(function(a){
      var f = $(a.from), t = $(a.to); if (!f || !t) return;
      var fr = f.getBoundingClientRect(), tr = t.getBoundingClientRect();
      var out = a.out || 'r', side = a.side || 'l';
      var fx = fr.left + fr.width / 2 - H.left, fy = (a.edge === 't' ? fr.top : fr.top + fr.height / 2) - H.top;
      var L = tr.left - H.left, R = tr.right - H.left, T = tr.top - H.top, B = tr.bottom - H.top, x, y, ux = 0, uy = 0;
      if (side === 'l') { x = L; y = (T + B) / 2; ux = 1; }
      else if (side === 'r') { x = R; y = (T + B) / 2; ux = -1; }
      else if (side === 't') { x = Math.min(Math.max(fx, L + 8), R - 8); y = T; uy = 1; }
      else { x = Math.min(Math.max(fx, L + 8), R - 8); y = B; uy = -1; }
      var d = Math.max(14, Math.min(46, (Math.abs(x - fx) + Math.abs(y - fy)) * .4));
      var ox = out === 'r' ? d : out === 'l' ? -d : 0, oy = out === 'b' ? d : out === 't' ? -d : 0;
      var ex = x - ux * 6, ey = y - uy * 6;
      var path = 'M' + fx.toFixed(1) + ' ' + fy.toFixed(1) + ' C' + (fx + ox).toFixed(1) + ' ' + (fy + oy).toFixed(1) + ' ' + (ex - ux * d).toFixed(1) + ' ' + (ey - uy * d).toFixed(1) + ' ' + ex.toFixed(1) + ' ' + ey.toFixed(1);
      var px = -uy * 4.5, py = ux * 4.5;
      var head = x.toFixed(1) + ',' + y.toFixed(1) + ' ' + (ex + px).toFixed(1) + ',' + (ey + py).toFixed(1) + ' ' + (ex - px).toFixed(1) + ',' + (ey - py).toFixed(1);
      parts += '<g class="ar ' + (a.cls || '') + '"><path d="' + path + '"/><polygon points="' + head + '"/></g>';
    });
    host.insertAdjacentHTML('beforeend', '<svg class="arrows" aria-hidden="true">' + parts + '</svg>');
  }

  var CTRL = '<div class="controls"><div class="btns"><button class="btn" id="next">Bước tiếp</button><button class="btn ghost" id="prev">Lùi lại</button><button class="btn ghost" id="all">Chạy hết</button><button class="btn ghost" id="reset">Làm lại</button></div></div>';
  // console voi dong moi to sang: out mang chuoi, nNew so dong cuoi moi in
  function conNew(out, nNew, ph){
    if (!out.length) return '<span class="ph">' + (ph || 'Chưa có kết quả.') + '</span>';
    return out.map(function(t, i){
      var c = /^PASS/.test(t) ? 'ok' : /^FAIL|Exception/.test(t) ? 'bad' : '';
      if (i >= out.length - (nNew || 0)) c += ' nw';
      return c ? '<span class="' + c + '">' + esc(t) + '</span>' : esc(t);
    }).join('\n');
  }
  function seg(id, items, cur){
    return '<div class="seg" id="' + id + '" role="group">' + items.map(function(it){
      return '<button type="button" data-v="' + esc(it[0]) + '" aria-pressed="' + (it[0] === cur) + '">' + it[1] + '</button>'; }).join('') + '</div>';
  }
  function onSeg(id, fn){
    $(id).addEventListener('click', function(e){
      var b = e.target.closest('button'); if (!b) return;
      $(id).querySelectorAll('button').forEach(function(x){ x.setAttribute('aria-pressed', x === b); });
      fn(b.dataset.v);
    });
  }
