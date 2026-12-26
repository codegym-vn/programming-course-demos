  var $ = function(id){ return document.getElementById(id); };
  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
  var KW = 'import|public|private|protected|class|interface|enum|record|sealed|permits|extends|implements|abstract|final|static|void|int|long|double|char|boolean|String|if|else|return|for|while|new|true|false|null|this|super|switch|case|default|when|var|throw|throws|try|catch';
  var HLRE = new RegExp('("(?:[^"\\\\]|\\\\.)*"|\'(?:[^\'\\\\]|\\\\.)*\')|(\\/\\/.*$)|\\b(' + KW + ')\\b|(\\b\\d+L?\\b)', 'g');
  function hl(src){
    var out = '', last = 0, m; HLRE.lastIndex = 0;
    while ((m = HLRE.exec(src))) {
      out += esc(src.slice(last, m.index));
      if (m[1]) out += '<span class="str">' + esc(m[1]) + '</span>';
      else if (m[2]) out += '<span class="cm">' + esc(m[2]) + '</span>';
      else if (m[3]) out += '<span class="kw">' + m[3] + '</span>';
      else out += '<span class="num">' + m[4] + '</span>';
      last = HLRE.lastIndex;
    }
    return out + esc(src.slice(last));
  }
  // Bo dung code: add(dong | [dong], lop, nhan) -> [tu, den] (chi so tu 0)
  function Prog(){
    var lines = [], cls = {}, tags = {};
    return {
      lines: lines, cls: cls, tags: tags,
      add: function(ls, c, tag){
        if (!Array.isArray(ls)) ls = [ls];
        var a = lines.length;
        ls.forEach(function(l, i){ lines.push(l); if (c) cls[a + i] = c; if (tag && i === 0) tags[a] = tag; });
        return [a, lines.length - 1];
      },
      find: function(text, from){ for (var i = from || 0; i < lines.length; i++) if (lines[i].indexOf(text) >= 0) return i; return -1; }
    };
  }
  function codeHtml(p, cur, bad){
    var none = cur === undefined || cur === null;
    var a = none ? -1 : (Array.isArray(cur) ? cur[0] : cur), b = none ? -1 : (Array.isArray(cur) ? cur[1] : cur);
    return p.lines.map(function(l, i){
      var c = 'ln' + (p.cls[i] ? ' ' + p.cls[i] : '') + (i >= a && i <= b ? (bad ? ' curf' : ' cur') : '');
      return '<div class="' + c + '"><span class="no">' + (i + 1) + '</span><span>' + hl(l) + '</span>' +
        (p.tags[i] ? '<span class="tagln">' + esc(p.tags[i]) + '</span>' : '') + '</div>';
    }).join('');
  }
  function scrollToCur(box){
    var el = box.querySelector('.ln.cur,.ln.curf'); if (!el) return;
    if (box.scrollHeight <= box.clientHeight + 2) return;
    var top = el.offsetTop, h = el.offsetHeight;
    if (top < box.scrollTop + 20 || top + h > box.scrollTop + box.clientHeight - 20)
      box.scrollTop = Math.max(0, top - box.clientHeight / 2 + h / 2);
  }
  function qs(name){ var m = new RegExp('[?&]' + name + '=([^&]*)').exec(location.search); return m ? decodeURIComponent(m[1]) : ''; }
  // out: mang chuoi hoac {t, c}; nNew: so dong cuoi moi in o buoc nay
  function conHtml(out, nNew){
    if (!out.length) return '<span class="ph">Chưa có kết quả.</span>';
    return out.map(function(o, i){
      var t = typeof o === 'string' ? o : o.t, c = typeof o === 'string' ? '' : (o.c || '');
      if (nNew && i >= out.length - nNew && !c) c = 'new';
      return c ? '<span class="' + c + '">' + esc(t) + '</span>' : esc(t);
    }).join('\n');
  }
  function scrollCon(el){ el.scrollTop = el.scrollHeight; }

  // cfg.build(ops) -> {snaps:[{op, title, body, ...}], ...model}; cfg.render(snap, model, i)
  // cfg.initial: danh sach thao tac mac dinh (code cua bai); doOp(op) them thao tac cua hoc vien.
  function Stepper(cfg){
    var ops = [], model = null, step = 0, timer = null, jump = parseInt(qs('buoc'), 10);
    function snaps(){ return model.snaps; }
    function stop(){ if (timer) { clearInterval(timer); timer = null; } }
    function draw(){
      var S = snaps(), sn = S[step], run = timer !== null;
      $('status').innerHTML = '<b>Bước ' + (step + 1) + '/' + S.length + ' · ' + esc(sn.title) + '</b><span>' + sn.body + '</span>';
      cfg.render(sn, model, step);
      $('next').disabled = step >= S.length - 1 || run;
      $('prev').disabled = step <= 0 || run;
      $('all').disabled = run || step >= S.length - 1;
      if (cfg.after) cfg.after(sn, model, step);
    }
    function rebuild(){ model = cfg.build(ops); }
    function reset(){
      stop(); ops = (cfg.initial || []).slice(); rebuild(); step = 0;
      if (jump > 0) { step = Math.min(jump - 1, snaps().length - 1); jump = 0; }
      draw();
    }
    function next(){ if (step < snaps().length - 1) { step++; draw(); } }
    function prev(){ if (step > 0) { step--; draw(); } }
    function doOp(op){
      stop();
      var k = snaps()[step].op; if (k === undefined) k = -1;
      ops = ops.slice(0, k + 1); ops.push(op); rebuild();
      var S = snaps(); step = S.length - 1;
      for (var i = 0; i < S.length; i++) if (S[i].op === ops.length - 1) { step = i; break; }
      draw();
    }
    function rerun(newOps){ stop(); ops = newOps.slice(); rebuild(); step = 0; draw(); }
    $('next').addEventListener('click', next);
    $('prev').addEventListener('click', prev);
    $('reset').addEventListener('click', function(){ if (cfg.onReset) cfg.onReset(); reset(); });
    $('all').addEventListener('click', function(){
      if (timer) return;
      timer = setInterval(function(){ if (step < snaps().length - 1) step++; if (step >= snaps().length - 1) stop(); draw(); }, 550);
      draw();
    });
    document.addEventListener('keydown', function(e){
      var t = e.target && e.target.tagName;
      if (t === 'INPUT' || t === 'TEXTAREA' || t === 'SELECT' || timer) return;
      if (e.key === 'ArrowRight') { next(); e.preventDefault(); }
      else if (e.key === 'ArrowLeft') { prev(); e.preventDefault(); }
    });
    window.addEventListener('resize', function(){ if (model) cfg.render(snaps()[step], model, step); });
    return {reset: reset, doOp: doOp, rerun: rerun, ops: function(){ return ops; }, model: function(){ return model; }, step: function(){ return step; }};
  }

  // Ve lai host; phan tu co data-k truot tu vi tri cu sang vi tri moi.
  function flip(host, paint){
    var old = {}, had = false;
    host.querySelectorAll('[data-k]').forEach(function(el){ old[el.dataset.k] = el.getBoundingClientRect(); had = true; });
    paint();
    if (!had || !host.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    host.querySelectorAll('[data-k]').forEach(function(el){
      var o = old[el.dataset.k], n = el.getBoundingClientRect();
      if (!o) { el.animate([{opacity:0},{opacity:1}], {duration:260}); return; }
      var dx = o.left - n.left, dy = o.top - n.top;
      if (Math.abs(dx) > .5 || Math.abs(dy) > .5)
        el.animate([{transform:'translate(' + dx + 'px,' + dy + 'px)'},{transform:'none'}], {duration:340, easing:'ease-out'});
    });
  }
  // list: [{from:id, to:id, out:'r'|'l'|'b'|'t', side:'l'|'r'|'t'|'b', cls:''}]
  function arrows(host, list){
    var old = host.querySelector(':scope > svg.arrows'); if (old) old.remove();
    var H = host.getBoundingClientRect(), parts = '';
    list.forEach(function(a){
      var f = document.getElementById(a.from), t = document.getElementById(a.to); if (!f || !t) return;
      var fr = f.getBoundingClientRect(), tr = t.getBoundingClientRect();
      var out = a.out || 'r', side = a.side || 'l';
      var fx = (out === 'r' ? fr.right - 6 : out === 'l' ? fr.left + 6 : fr.left + fr.width / 2) - H.left;
      var fy = (out === 'b' ? fr.bottom - 4 : out === 't' ? fr.top + 4 : fr.top + fr.height / 2) - H.top;
      if (a.fromDot) { var d0 = f.querySelector('.dot'); if (d0) { var dr = d0.getBoundingClientRect(); fx = dr.left + dr.width / 2 - H.left; fy = dr.top + dr.height / 2 - H.top; } }
      var L = tr.left - H.left, R = tr.right - H.left, T = tr.top - H.top, B = tr.bottom - H.top, x, y, ux = 0, uy = 0;
      if (side === 'l') { x = L; y = Math.min(Math.max(fy, T + 9), B - 9); ux = 1; }
      else if (side === 'r') { x = R; y = Math.min(Math.max(fy, T + 9), B - 9); ux = -1; }
      else if (side === 't') { x = Math.min(Math.max(fx, L + 10), R - 10); y = T; uy = 1; }
      else { x = Math.min(Math.max(fx, L + 10), R - 10); y = B; uy = -1; }
      var d = Math.max(12, Math.min(44, (Math.abs(x - fx) + Math.abs(y - fy)) * .4));
      var ox = out === 'r' ? d : out === 'l' ? -d : 0, oy = out === 'b' ? d : out === 't' ? -d : 0;
      var ex = x - ux * 6, ey = y - uy * 6;
      var path = 'M' + fx.toFixed(1) + ' ' + fy.toFixed(1) + ' C' + (fx + ox).toFixed(1) + ' ' + (fy + oy).toFixed(1) + ' ' + (ex - ux * d).toFixed(1) + ' ' + (ey - uy * d).toFixed(1) + ' ' + ex.toFixed(1) + ' ' + ey.toFixed(1);
      var px = -uy * 4.5, py = ux * 4.5;
      var head = x.toFixed(1) + ',' + y.toFixed(1) + ' ' + (ex + px).toFixed(1) + ',' + (ey + py).toFixed(1) + ' ' + (ex - px).toFixed(1) + ',' + (ey - py).toFixed(1);
      parts += '<g class="ar ' + (a.cls || '') + '"><path d="' + path + '"/><polygon points="' + head + '"/></g>';
    });
    host.insertAdjacentHTML('beforeend', '<svg class="arrows" aria-hidden="true">' + parts + '</svg>');
  }
  var CTRL = '<div class="controls"><div class="btns"><button class="btn" id="next">Bước tiếp</button><button class="btn ghost" id="prev">Lùi lại</button><button class="btn ghost" id="all">Chạy hết</button><button class="btn ghost" id="reset">Làm lại</button></div><span class="hint" id="hint"></span></div>';
