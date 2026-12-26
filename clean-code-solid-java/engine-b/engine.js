// Engine B (khoá Clean Code, Refactoring và SOLID trong Java): trình chiếu từng bước
// PAGE = {lead, codeH, memTitle, tabs:[{id, label, file, code, steps:[...]}]}
// step = {t, b, code?, file?, cur?, bad?, add?:[mk], edit?:[mk], dim?:[mk,mk] (khoảng), out?:[...], cls?:{i:'err'|'new'|'chg'|'old'},
//         mem?: html | function(){}, meter?: html, arrows?: [...], tags?: {mk: 'nhãn'}}
// mk (mốc dòng) = số dòng (1-based) | 'chuỗi có trong dòng' | ['chuỗi', thứ tự từ 1]
// khoảng [mốc đầu, mốc cuối]: mốc cuối tìm từ dòng của mốc đầu trở xuống
(function(){
  var $ = function(id){ return document.getElementById(id); };
  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
  function hl(src){
    var re = /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\/\/.*$)|\b(import|interface|implements|public|private|protected|final|class|extends|static|void|int|long|double|char|boolean|String|if|else|return|for|while|new|true|false|null|this|super|throw)\b|(\b\d+L?(?:\.\d+)?\b)/g, out = '', last = 0, m;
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
  function qs(name){ var m = new RegExp('[?&]' + name + '=([^&]*)').exec(location.search); return m ? decodeURIComponent(m[1]) : ''; }
  // tim chi so dong (0-based) cua moc
  function find(lines, mk, from){
    if (mk === undefined || mk === null) return -1;
    if (typeof mk === 'number') return mk - 1;
    var s = mk, n = 1;
    if (Array.isArray(mk)) { s = mk[0]; n = mk[1]; }
    for (var i = from || 0; i < lines.length; i++) if (lines[i].indexOf(s) >= 0 && --n === 0) return i;
    if (window.console) console.warn('Khong tim thay moc: ' + JSON.stringify(mk));
    return -1;
  }
  function range(lines, mk){
    if (Array.isArray(mk) && mk.length === 2 && (typeof mk[1] !== 'number' || typeof mk[0] === 'number')) {
      var a = find(lines, mk[0]);
      return [a, typeof mk[1] === 'number' ? mk[1] - 1 : find(lines, mk[1], Math.max(a, 0))];
    }
    var i = find(lines, mk); return [i, i];
  }
  function codeHtml(lines, st){
    var cls = {}, tags = {};
    (st.add || []).forEach(function(mk){ var r = range(lines, mk); for (var i = r[0]; i <= r[1] && i >= 0; i++) { cls[i] = 'add'; } tags[r[0]] = tags[r[0]] || 'mới thêm'; });
    (st.edit || []).forEach(function(mk){ var r = range(lines, mk); for (var i = r[0]; i <= r[1] && i >= 0; i++) { cls[i] = 'edit'; } tags[r[0]] = tags[r[0]] || 'đã sửa'; });
    if (st.dim) { var d = range(lines, st.dim); for (var k = d[0]; k <= d[1] && k >= 0; k++) cls[k] = (cls[k] ? cls[k] + ' ' : '') + 'dim'; }
    var cur = st.cur !== undefined && st.cur !== null ? range(lines, st.cur) : [-1, -1];
    Object.keys(st.tags || {}).forEach(function(mk){ var i = find(lines, isNaN(+mk) ? mk : +mk); if (i >= 0) tags[i] = st.tags[mk]; });
    return lines.map(function(l, i){
      var c = 'ln' + (cls[i] ? ' ' + cls[i] : '') + (i >= cur[0] && i <= cur[1] ? (st.bad ? ' curf' : ' cur') : '');
      return '<div class="' + c + '"><span class="no">' + (i + 1) + '</span><span>' + hl(l) + '</span>' +
        (tags[i] ? '<span class="tagln">' + esc(tags[i]) + '</span>' : '') + '</div>';
    }).join('');
  }
  function scrollToCur(box){
    var el = box.querySelector('.ln.cur,.ln.curf') || box.querySelector('.ln.add,.ln.edit'); if (!el) { box.scrollTop = 0; return; }
    if (box.scrollHeight <= box.clientHeight + 2) return;
    box.scrollTop = Math.max(0, el.offsetTop - box.clientHeight / 2 + el.offsetHeight / 2);
  }
  function conHtml(out, cls){
    if (!out || !out.length) return '<span class="ph">Chưa có kết quả.</span>';
    cls = cls || {};
    return out.map(function(l, i){ return cls[i] ? '<span class="' + cls[i] + '">' + esc(l) + '</span>' : esc(l); }).join('\n');
  }
  function arrows(host, list){
    var old = host.querySelector(':scope > svg.arrows'); if (old) old.remove();
    if (!list || !list.length) return;
    var H = host.getBoundingClientRect(), parts = '';
    list.forEach(function(a){
      var f = document.getElementById(a.from), t = document.getElementById(a.to); if (!f || !t) return;
      var fr = f.getBoundingClientRect(), tr = t.getBoundingClientRect();
      var out = a.out || 'r', side = a.side || 'l';
      var fx = (out === 'r' ? fr.right - 4 : out === 'l' ? fr.left + 4 : fr.left + fr.width / 2) - H.left;
      var fy = (out === 'b' ? fr.bottom - 3 : out === 't' ? fr.top + 3 : fr.top + fr.height / 2) - H.top;
      var L = tr.left - H.left, R = tr.right - H.left, T = tr.top - H.top, B = tr.bottom - H.top, x, y, ux = 0, uy = 0;
      if (side === 'l') { x = L; y = (T + B) / 2; ux = 1; }
      else if (side === 'r') { x = R; y = (T + B) / 2; ux = -1; }
      else if (side === 't') { x = Math.min(Math.max(fx, L + 10), R - 10); y = T; uy = 1; }
      else { x = Math.min(Math.max(fx, L + 10), R - 10); y = B; uy = -1; }
      var d = Math.max(14, Math.min(40, (Math.abs(x - fx) + Math.abs(y - fy)) * .4));
      var ox = out === 'r' ? d : out === 'l' ? -d : 0, oy = out === 'b' ? d : out === 't' ? -d : 0;
      var ex = x - ux * 6, ey = y - uy * 6;
      var path = 'M' + fx.toFixed(1) + ' ' + fy.toFixed(1) + ' C' + (fx + ox).toFixed(1) + ' ' + (fy + oy).toFixed(1) + ' ' + (ex - ux * d).toFixed(1) + ' ' + (ey - uy * d).toFixed(1) + ' ' + ex.toFixed(1) + ' ' + ey.toFixed(1);
      var px = -uy * 4.5, py = ux * 4.5;
      var head = x.toFixed(1) + ',' + y.toFixed(1) + ' ' + (ex + px).toFixed(1) + ',' + (ey + py).toFixed(1) + ' ' + (ex - px).toFixed(1) + ',' + (ey - py).toFixed(1);
      parts += '<g class="ar ' + (a.cls || '') + '"><path d="' + path + '"/><polygon points="' + head + '"/></g>';
    });
    host.insertAdjacentHTML('beforeend', '<svg class="arrows" aria-hidden="true">' + parts + '</svg>');
  }

  var P = window.PAGE, C = window.CODES;
  var hasMem = P.tabs.some(function(t){ return t.steps.some(function(s){ return s.mem; }); });
  var hasMeter = P.tabs.some(function(t){ return t.steps.some(function(s){ return s.meter; }); });
  var app = $('app');
  app.innerHTML =
    '<p class="lead">' + P.lead + '</p>' +
    '<div class="controls">' + (P.tabs.length > 1 ? '<div class="tabs" role="tablist" id="tabs">' + P.tabs.map(function(t, i){
      return '<button class="tab" role="tab" data-i="' + i + '">' + esc(t.label) + '</button>'; }).join('') + '</div>' : '') +
    '<div class="btns"><button class="btn" id="next">Bước tiếp</button><button class="btn ghost" id="prev">Lùi lại</button><button class="btn ghost" id="all">Chạy hết</button><button class="btn ghost" id="reset">Làm lại</button></div></div>' +
    '<div class="status" id="status" aria-live="polite"></div>' +
    (hasMeter ? '<div class="meter" id="meter" style="margin-bottom:8px"></div>' : '') +
    '<div class="grid"><div class="card"><p class="panel-title"><span id="file">Main.java</span><span class="pt-r" id="fileR"></span></p><div class="code" id="code"></div></div>' +
    '<div class="col">' + (hasMem ? '<div class="card"><p class="panel-title" id="memT">' + esc(P.memTitle || 'Bộ nhớ') + '</p><div class="mem" id="mem"></div></div>' : '') +
    '<div class="card"><p class="panel-title">Output</p><div class="console" id="con"></div></div></div></div>';
  if (P.codeH) document.documentElement.style.setProperty('--code-h', P.codeH + 'px');

  var tab = 0, step = 0, timer = null;
  var tq = qs('tab'); P.tabs.forEach(function(t, i){ if (t.id === tq) tab = i; });
  function steps(){ return P.tabs[tab].steps; }
  // ke thua thuoc tinh tu buoc truoc: code, file, out, cls, mem, meter
  function resolved(i){
    var T = P.tabs[tab], s = {code: T.code, file: T.file, out: [], cls: {}};
    for (var k = 0; k <= i; k++) {
      var x = T.steps[k];
      ['code', 'file', 'out', 'cls', 'mem', 'meter', 'memT', 'arrows'].forEach(function(f){ if (x[f] !== undefined) s[f] = x[f]; });
      if (k === i) ['t', 'b', 'cur', 'bad', 'add', 'edit', 'dim', 'tags', 'fileR'].forEach(function(f){ s[f] = x[f]; });
    }
    if (T.steps[i].cls === undefined && T.steps[i].out !== undefined) s.cls = {};
    return s;
  }
  function draw(){
    var n = steps().length, s = resolved(step), run = timer !== null;
    $('status').innerHTML = '<b>Bước ' + (step + 1) + '/' + n + ' · ' + esc(s.t) + '</b><span>' + s.b + '</span>';
    var lines = C[s.code];
    $('file').textContent = s.file || 'Main.java';
    $('fileR').innerHTML = s.fileR || '';
    $('code').innerHTML = codeHtml(lines, s); scrollToCur($('code'));
    $('con').innerHTML = conHtml(s.out, s.cls);
    if (hasMem) {
      if (s.memT) $('memT').textContent = s.memT; else $('memT').textContent = P.memTitle || 'Bộ nhớ';
      var m = typeof s.mem === 'function' ? s.mem() : s.mem;
      $('mem').innerHTML = m || '<span class="hint">Chưa có đối tượng nào.</span>';
      arrows($('mem'), s.arrows);
    }
    if (hasMeter) $('meter').innerHTML = s.meter || '';
    $('next').disabled = step >= n - 1 || run;
    $('prev').disabled = step <= 0 || run;
    $('all').disabled = run || step >= n - 1;
    document.querySelectorAll('.tab').forEach(function(b, i){ b.setAttribute('aria-selected', i === tab ? 'true' : 'false'); });
  }
  function stop(){ if (timer) { clearInterval(timer); timer = null; } }
  function next(){ if (step < steps().length - 1) { step++; draw(); } }
  function prev(){ if (step > 0) { step--; draw(); } }
  $('next').addEventListener('click', next);
  $('prev').addEventListener('click', prev);
  $('reset').addEventListener('click', function(){ stop(); step = 0; draw(); });
  $('all').addEventListener('click', function(){
    if (timer) return;
    timer = setInterval(function(){ if (step < steps().length - 1) step++; if (step >= steps().length - 1) stop(); draw(); }, 700);
    draw();
  });
  document.querySelectorAll('.tab').forEach(function(b){
    b.addEventListener('click', function(){ stop(); tab = +b.dataset.i; step = 0; draw(); });
  });
  document.addEventListener('keydown', function(e){
    var t = e.target && e.target.tagName;
    if (t === 'INPUT' || t === 'TEXTAREA' || timer) return;
    if (e.key === 'ArrowRight') { next(); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { prev(); e.preventDefault(); }
  });
  window.addEventListener('resize', function(){ if (hasMem) arrows($('mem'), resolved(step).arrows); });
  var jump = parseInt(qs('buoc'), 10);
  if (jump > 0) step = Math.min(jump, steps().length) - 1;
  draw();
})();
