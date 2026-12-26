/* Engine A: trang mô phỏng mẫu thiết kế (khoá Design Patterns trong Java). Được build.py chèn inline vào từng trang. */
var DP = (function(){
  var $ = function(id){ return document.getElementById(id); };
  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  var KW = 'import|public|private|protected|class|interface|enum|extends|implements|static|final|abstract|void|int|long|double|char|boolean|String|if|else|return|for|while|new|true|false|null|this|super|try|catch|throw|throws|synchronized';
  function hl(src){
    var re = new RegExp('("(?:[^"\\\\]|\\\\.)*")|(\\/\\/.*$)|\\b(' + KW + ')\\b|(\\b\\d+\\b)', 'g'), out = '', last = 0, m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index));
      if (m[1]) out += '<span class="str">' + esc(m[1]) + '</span>';
      else if (m[2]) out += '<span class="cm">' + esc(m[2]) + '</span>';
      else if (m[3]) out += '<span class="kw">' + m[3] + '</span>';
      else out += '<span class="num">' + m[4] + '</span>';
      last = re.lastIndex;
    }
    return out + esc(src.slice(last));
  }
  // Mã nguồn: dòng kết thúc bằng //@ten được gắn nhãn "ten" (nhãn bị bỏ khi hiển thị).
  function parseCode(str){
    var tags = {}, lines = str.replace(/^\n/, '').replace(/\s+$/, '').split('\n').map(function(l, i){
      var m = /\s*\/\/@([\w-]+)\s*$/.exec(l);
      if (m) { tags[m[1]] = i; l = l.slice(0, m.index); }
      return l;
    });
    return {lines: lines, tags: tags};
  }
  function qs(name){ var m = new RegExp('[?&]' + name + '=([^&]*)').exec(location.search); return m ? decodeURIComponent(m[1]) : ''; }

  // ---------- Bộ nhớ (SVG) ----------
  var HEAD = 20, ROW = 18;
  function objH(o){ return HEAD + (o.fields ? o.fields.length : 0) * ROW + (o.fields && o.fields.length ? 4 : 0); }
  function rectOf(o){
    if (o.t === 'var') return {x: o.x, y: o.y, w: o.w || 84, h: 22};
    if (o.t === 'frame') return {x: o.x, y: o.y, w: o.w, h: o.h};
    return {x: o.x, y: o.y, w: o.w, h: o.h || objH(o)};
  }
  function endPoint(from, r, side){
    var fx = from[0], fy = from[1];
    if (!side) {
      if (r.x >= fx + 6) side = 'left';
      else if (r.x + r.w <= fx - 6) side = 'right';
      else if (r.y >= fy) side = 'top';
      else side = 'bottom';
    }
    var cy = Math.max(r.y + 6, Math.min(r.y + r.h - 6, fy)), cx = Math.max(r.x + 8, Math.min(r.x + r.w - 8, fx));
    if (side === 'left') return {x: r.x, y: cy, dx: 1, dy: 0};
    if (side === 'right') return {x: r.x + r.w, y: cy, dx: -1, dy: 0};
    if (side === 'top') return {x: cx, y: r.y, dx: 0, dy: 1};
    return {x: cx, y: r.y + r.h, dx: 0, dy: -1};
  }
  function arrowSvg(p, e, cls, label, bend){
    var k = bend == null ? 28 : bend;
    var c1x = p[0] + (p[2] != null ? p[2] : 1) * k, c1y = p[1] + (p[3] || 0) * k;
    var c2x = e.x - e.dx * k, c2y = e.y - e.dy * k;
    var d = 'M' + p[0] + ',' + p[1] + ' C' + c1x + ',' + c1y + ' ' + c2x + ',' + c2y + ' ' + e.x + ',' + e.y;
    var ang = Math.atan2(e.y - c2y, e.x - c2x), L = 8, W = 4.2;
    var ax = e.x - L * Math.cos(ang), ay = e.y - L * Math.sin(ang);
    var h = e.x + ',' + e.y + ' ' + (ax - W * Math.sin(ang)) + ',' + (ay + W * Math.cos(ang)) + ' ' + (ax + W * Math.sin(ang)) + ',' + (ay - W * Math.cos(ang));
    var s = '<path class="ar ' + (cls || '') + '" d="' + d + '"/><polygon class="ah ' + (cls || '') + '" points="' + h + '"/>';
    if (label) {
      var mx = (p[0] + 3 * c1x + 3 * c2x + e.x) / 8, my = (p[1] + 3 * c1y + 3 * c2y + e.y) / 8;
      s += '<text class="lbl" x="' + (mx + (label.dx || 0)) + '" y="' + (my + (label.dy || -4)) + '" font-size="10.5" text-anchor="middle">' + esc(label.s) + '</text>';
    }
    return s;
  }
  function heapSvg(spec){
    var W = spec.w || 440, H = spec.h || 230, items = spec.items || [], byId = {}, out = [];
    items.forEach(function(o){ if (o.id) byId[o.id] = o; });
    // khung nhóm vẽ trước
    items.forEach(function(o){
      if (o.t !== 'frame') return;
      out.push('<g class="' + (o.cls || '') + '"><rect class="box" x="' + o.x + '" y="' + o.y + '" width="' + o.w + '" height="' + o.h + '" rx="9" style="fill-opacity:.55"/>' +
        (o.label ? '<text x="' + (o.x + 8) + '" y="' + (o.y + 15) + '" font-size="11.5" font-weight="700">' + esc(o.label) + '</text>' : '') +
        (o.sub ? '<text class="lbl" x="' + (o.x + o.w - 8) + '" y="' + (o.y + 15) + '" font-size="10.5" text-anchor="end">' + esc(o.sub) + '</text>' : '') + '</g>');
    });
    var arrows = [];
    items.forEach(function(o){
      if (o.t === 'obj') {
        var h = objH(o), g = '<g class="' + (o.cls || '') + '">';
        g += '<rect class="box" x="' + o.x + '" y="' + o.y + '" width="' + o.w + '" height="' + h + '" rx="6"/>';
        g += '<path class="head" d="M' + (o.x + .75) + ',' + (o.y + HEAD) + ' V' + (o.y + 6) + ' Q' + (o.x + .75) + ',' + (o.y + .75) + ' ' + (o.x + 6) + ',' + (o.y + .75) + ' H' + (o.x + o.w - 6) + ' Q' + (o.x + o.w - .75) + ',' + (o.y + .75) + ' ' + (o.x + o.w - .75) + ',' + (o.y + 6) + ' V' + (o.y + HEAD) + ' Z"/>';
        g += '<text x="' + (o.x + 7) + '" y="' + (o.y + 14) + '" font-size="11.5" font-weight="700">' + esc(o.title) + '</text>';
        if (o.sub) g += '<text class="lbl" x="' + (o.x + o.w - 6) + '" y="' + (o.y + 14) + '" font-size="10" text-anchor="end">' + esc(o.sub) + '</text>';
        (o.fields || []).forEach(function(f, i){
          var fy = o.y + HEAD + 2 + i * ROW;
          if (f.hi) g += '<rect class="fhi" x="' + (o.x + 2) + '" y="' + fy + '" width="' + (o.w - 4) + '" height="' + ROW + '" rx="3"/>';
          g += '<text x="' + (o.x + 7) + '" y="' + (fy + 13) + '" font-size="11">' + esc(f.n) + '</text>';
          if (f.ref) {
            g += '<circle cx="' + (o.x + o.w - 10) + '" cy="' + (fy + 9) + '" r="3.2" fill="var(--accent)"/>';
            if (f.ref !== 'null') arrows.push({from: [o.x + o.w - 10, fy + 9, f.dir ? f.dir[0] : 1, f.dir ? f.dir[1] : 0], to: f.ref, cls: f.acls || (f.hi ? 'hi' : ''), side: f.side, bend: f.bend});
          } else if (f.v != null) {
            g += '<text x="' + (o.x + o.w - 7) + '" y="' + (fy + 13) + '" font-size="11" text-anchor="end" font-weight="600">' + esc(f.v) + '</text>';
          }
        });
        out.push(g + '</g>');
      } else if (o.t === 'var') {
        var w = o.w || 84, g2 = '<g class="var ' + (o.cls || '') + '">';
        g2 += '<text class="lbl" x="' + (o.x - 4) + '" y="' + (o.y + 15) + '" font-size="11" text-anchor="end">' + esc(o.n) + '</text>';
        g2 += '<rect class="box" x="' + o.x + '" y="' + o.y + '" width="' + w + '" height="22" rx="5"/>';
        if (o.ref) {
          g2 += '<circle cx="' + (o.x + w / 2) + '" cy="' + (o.y + 11) + '" r="3.5" fill="var(--accent)"/>';
          if (o.ref !== 'null') arrows.push({from: [o.x + w / 2, o.y + 11, o.dir ? o.dir[0] : 1, o.dir ? o.dir[1] : 0], to: o.ref, cls: o.acls || '', side: o.side, bend: o.bend});
        } else g2 += '<text x="' + (o.x + w / 2) + '" y="' + (o.y + 15) + '" font-size="11.5" text-anchor="middle" font-weight="700">' + esc(o.v == null ? '' : o.v) + '</text>';
        out.push(g2 + '</g>');
      } else if (o.t === 'text') {
        out.push('<text class="' + (o.cls || 'lbl') + '" x="' + o.x + '" y="' + o.y + '" font-size="' + (o.size || 11) + '" text-anchor="' + (o.anchor || 'start') + '"' + (o.bold ? ' font-weight="700"' : '') + (o.fill ? ' style="fill:' + o.fill + '"' : '') + '>' + esc(o.s) + '</text>');
      } else if (o.t === 'pill') {
        var pw = o.w || (o.s.length * 6.4 + 14);
        out.push('<rect class="pill" x="' + o.x + '" y="' + o.y + '" width="' + pw + '" height="17" rx="8.5"' + (o.color ? ' style="stroke:' + o.color + '"' : '') + '/><text class="pilltxt" x="' + (o.x + pw / 2) + '" y="' + (o.y + 12.5) + '" font-size="10.5" text-anchor="middle"' + (o.color ? ' style="fill:' + o.color + '"' : '') + '>' + esc(o.s) + '</text>');
      } else if (o.t === 'arrow') {
        arrows.push(o);
      }
    });
    var svgA = arrows.map(function(a){
      var from = a.from;
      if (typeof from === 'string') { var r0 = rectOf(byId[from]); from = [r0.x + r0.w, r0.y + r0.h / 2, 1, 0]; if (a.fromSide === 'bottom') from = [r0.x + r0.w / 2 + (a.fdx || 0), r0.y + r0.h, 0, 1]; if (a.fromSide === 'top') from = [r0.x + r0.w / 2 + (a.fdx || 0), r0.y, 0, -1]; if (a.fromSide === 'left') from = [r0.x, r0.y + r0.h / 2 + (a.fdy || 0), -1, 0]; if (a.fromSide === 'right') from = [r0.x + r0.w, r0.y + r0.h / 2 + (a.fdy || 0), 1, 0]; }
      var e;
      if (Array.isArray(a.to)) e = {x: a.to[0], y: a.to[1], dx: a.to[2] || 1, dy: a.to[3] || 0};
      else { var t = byId[a.to]; if (!t) return ''; e = endPoint(from, rectOf(t), a.side); if (a.tdx) e.x += a.tdx; if (a.tdy) e.y += a.tdy; }
      return arrowSvg(from, e, a.cls, a.label ? (typeof a.label === 'string' ? {s: a.label} : a.label) : null, a.bend);
    }).join('');
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(spec.aria || 'Sơ đồ bộ nhớ') + '">' + out.join('') + svgA + '</svg>';
  }

  // ---------- Bộ ghi bước ----------
  function Rec(){
    var steps = [], out = [];
    return {
      out: out,
      print: function(s){ out.push(s); },
      step: function(o){
        var n = 0;
        if (o.print != null) { [].concat(o.print).forEach(function(s){ out.push(s); n++; }); }
        o.out = out.slice(); o.fresh = n; steps.push(o); return o;
      },
      steps: steps
    };
  }

  // ---------- Trang ----------
  function run(cfg){
    var codes = {}, curCode = null, steps = [], step = 0, timer = null, jump = parseInt(qs('buoc'), 10);
    Object.keys(cfg.codes).forEach(function(k){ codes[k] = parseCode(cfg.codes[k]); });
    function lineIdx(code, l){
      if (l == null) return [];
      return [].concat(l).map(function(x){
        if (typeof x === 'number') return x - 1;
        if (!(x in code.tags)) { console.error('Thiếu nhãn dòng: ' + x); return -1; }
        return code.tags[x];
      });
    }
    function drawCode(sn){
      var id = sn.code || 'main', code = codes[id], box = $('code');
      var cur = lineIdx(code, sn.line), mark = sn.mark || 'cur', added = lineIdx(code, sn.added || []);
      if (curCode !== id) { curCode = id; if ($('codefile')) $('codefile').textContent = (cfg.files && cfg.files[id]) || cfg.file || 'Main.java'; }
      box.innerHTML = code.lines.map(function(l, i){
        var c = 'ln' + (cur.indexOf(i) >= 0 ? ' ' + mark : '') + (added.indexOf(i) >= 0 && cur.indexOf(i) < 0 ? ' added' : '');
        return '<div class="' + c + '"><span class="no">' + (i + 1) + '</span><span>' + hl(l) + '</span></div>';
      }).join('');
      var el = box.querySelector('.ln.cur,.ln.bad,.ln.ok');
      if (el && box.scrollHeight > box.clientHeight + 2) {
        var top = el.offsetTop - box.offsetTop;
        if (top < box.scrollTop + 20 || top > box.scrollTop + box.clientHeight - 40) box.scrollTop = Math.max(0, top - box.clientHeight / 2.6);
      }
    }
    function draw(){
      var sn = steps[step], run = timer !== null;
      $('status').innerHTML = '<b>Bước ' + (step + 1) + '/' + steps.length + ' · ' + esc(sn.title) + '</b><span>' + sn.body + '</span>';
      drawCode(sn);
      if ($('heap')) $('heap').innerHTML = sn.heap ? heapSvg(sn.heap) : '';
      if ($('stack')) {
        var st = sn.stack || [];
        $('stack').innerHTML = st.length ? st.map(function(f, i){
          var a = typeof f === 'string' ? {n: f} : f;
          return '<div class="frame' + (i === st.length - 1 ? ' active' : '') + '"><span>' + esc(a.n) + '</span>' + (a.note ? '<small>' + esc(a.note) + '</small>' : '') + '</div>';
        }).join('') : '<div class="frame"><small>(trống)</small></div>';
      }
      var o = sn.out || [];
      $('con').innerHTML = o.length ? o.map(function(s, i){ return i >= o.length - (sn.fresh || 0) ? '<span class="new">' + esc(s) + '</span>' : esc(s); }).join('\n') : '<span class="ph">' + (cfg.conPh || 'Chưa in gì.') + '</span>';
      $('con').scrollTop = $('con').scrollHeight;
      $('next').disabled = step >= steps.length - 1 || run;
      $('prev').disabled = step <= 0 || run;
      $('all').disabled = run || step >= steps.length - 1;
      if (cfg.after) cfg.after(sn, step, steps);
    }
    function stop(){ if (timer) { clearInterval(timer); timer = null; } }
    function rebuild(keep){
      stop(); var r = Rec(); cfg.build(r); steps = r.steps; step = keep ? Math.min(step, steps.length - 1) : 0;
      if (jump > 0) { step = Math.min(jump - 1, steps.length - 1); jump = 0; }
      draw();
    }
    function next(){ if (step < steps.length - 1) { step++; draw(); } }
    function prev(){ if (step > 0) { step--; draw(); } }
    $('next').addEventListener('click', next);
    $('prev').addEventListener('click', prev);
    $('reset').addEventListener('click', function(){ stop(); step = 0; draw(); });
    $('all').addEventListener('click', function(){
      if (timer) return;
      timer = setInterval(function(){ if (step < steps.length - 1) step++; if (step >= steps.length - 1) stop(); draw(); }, 650);
      draw();
    });
    document.addEventListener('keydown', function(e){
      var t = e.target && e.target.tagName;
      if (t === 'INPUT' || t === 'TEXTAREA' || t === 'SELECT' || timer) return;
      if (e.key === 'ArrowRight') { next(); e.preventDefault(); }
      else if (e.key === 'ArrowLeft') { prev(); e.preventDefault(); }
    });
    rebuild();
    function recode(m){
      if (typeof m === 'string') m = {main: m};
      Object.keys(m).forEach(function(k){ codes[k] = parseCode(m[k]); });
      curCode = null; rebuild();
    }
    return {rebuild: rebuild, recode: recode, goto: function(i){ stop(); step = Math.max(0, Math.min(i, steps.length - 1)); draw(); }, steps: function(){ return steps; }};
  }
  return {run: run, esc: esc, heapSvg: heapSvg, qs: qs, hl: hl, parseCode: parseCode};
})();
