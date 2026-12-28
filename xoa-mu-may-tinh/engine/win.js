/* win.js: màn hình kiểu Windows vẽ lại trung tính (agent A, khoá MTW). Dùng với win.css.
   var W = WinDesk(scrEl, {height:360, pinned:[{id,title,glyph,cls}], tray:true, start:fnHtml, onArea:fn});
   W.addWindow({id,title,glyph,cls,x,y,w,h,html,onClose}) -> cửa sổ {el, body, min(), max(), restore(), close(), focus(), isMax, isMin}
   W.on(tên, fn): 'start' (mở/đóng Start), 'min','max','restore','close','focus','move','snap','pin','tray','open'
   W.pin(app), W.isPinned(id), W.openStart(bool), W.label(text, evt), W.reset()
   Mọi hình vẽ là trung tính: ô vuông màu có chữ cái, không logo thật. */
function WinDesk(scr, opt) {
  opt = opt || {};
  var H = {}, wins = {}, z = 10, pinned = (opt.pinned || []).slice(), startOpen = false;
  scr.classList.add('scr');
  scr.innerHTML = '<div class="desk" style="--dh:' + (opt.height || 360) + 'px"><span class="wm">Giao diện mô phỏng</span></div>' +
    '<div class="tb"><div class="tbleft"></div><div class="mid"></div><div class="tray"></div></div>';
  var desk = scr.querySelector('.desk'), tb = scr.querySelector('.tb'), mid = tb.querySelector('.mid'), tray = tb.querySelector('.tray');
  function emit(n, a, b) { (H[n] || []).forEach(function (f) { f(a, b); }); }
  function gl(app) { return '<span class="gl ' + (app.cls || 'g-s') + '">' + (app.glyph || app.title[0]) + '</span>'; }
  var lbl = null;
  function label(text, e) {
    if (!lbl) { lbl = document.createElement('div'); lbl.className = 'lbl-area'; scr.appendChild(lbl); }
    var r = scr.getBoundingClientRect(), x = e ? e.clientX - r.left : 10, y = e ? e.clientY - r.top : 10;
    lbl.textContent = text; lbl.style.display = 'block';
    lbl.style.left = Math.max(4, Math.min(x - 40, r.width - lbl.offsetWidth - 4)) + 'px';
    lbl.style.top = Math.max(4, y - 40) + 'px';
    clearTimeout(lbl._t); lbl._t = setTimeout(function () { lbl.style.display = 'none'; }, 1800);
    if (opt.onArea) opt.onArea(text);
  }
  function drawTb() {
    var ids = pinned.map(function (p) { return p.id; });
    Object.keys(wins).forEach(function (k) { if (ids.indexOf(k) < 0) ids.push(k); });
    mid.innerHTML = '<button class="tbb start" data-k="start" aria-label="Nút Start (Bắt đầu)">' + '<span class="gl">Start</span></button>' +
      '<button class="tbb" data-k="search" aria-label="Tìm kiếm"><span class="gl g-s" style="background:#64748b">⌕</span></button>' +
      ids.map(function (id) {
        var w = wins[id], app = w ? w.app : pinned.filter(function (p) { return p.id === id; })[0];
        return '<button class="tbb' + (w ? ' run' : '') + (w && !w.isMin && w.el.classList.contains('focus') ? ' act' : '') + '" data-k="app" data-id="' + id + '" aria-label="' + app.title + '">' + gl(app) + '</button>';
      }).join('');
    Array.prototype.forEach.call(mid.querySelectorAll('.tbb'), function (b) {
      b.addEventListener('click', function (e) {
        e.stopPropagation(); var k = b.getAttribute('data-k');
        if (k === 'start' || k === 'search') { label(k === 'start' ? 'Nút Start (Bắt đầu)' : 'Tìm kiếm', e); openStart(!startOpen, k === 'search'); return; }
        var id = b.getAttribute('data-id'), w = wins[id];
        if (startOpen) openStart(false); closeMenu();
        label('Thanh tác vụ: ' + (w ? w.app.title : pinned.filter(function (p) { return p.id === id; })[0].title), e);
        if (!w) { emit('open', id, 'taskbar'); return; }
        if (w.isMin) w.restore(); else if (w.el.classList.contains('focus')) w.min(); else w.focus();
      });
      b.addEventListener('contextmenu', function (e) {
        e.preventDefault(); e.stopPropagation();
        if (b.getAttribute('data-k') !== 'app') return;
        var id = b.getAttribute('data-id'), isP = isPinned(id);
        menu(e, [[isP ? 'Bỏ ghim khỏi thanh tác vụ (Unpin from taskbar)' : 'Ghim vào thanh tác vụ (Pin to taskbar)', function () {
          if (isP) { pinned = pinned.filter(function (p) { return p.id !== id; }); emit('unpin', id); }
          else { pin(wins[id].app); }
          drawTb();
        }]].concat(wins[id] ? [['Đóng cửa sổ (Close window)', function () { wins[id].close(); }]] : []));
      });
    });
  }
  var ctx = null;
  function closeMenu() { if (ctx) { ctx.remove(); ctx = null; } }
  function menu(e, items) {
    closeMenu(); ctx = document.createElement('div'); ctx.className = 'ctx';
    ctx.innerHTML = items.map(function (it, i) { return '<button data-i="' + i + '">' + it[0] + '</button>'; }).join('');
    scr.appendChild(ctx);
    var r = scr.getBoundingClientRect();
    ctx.style.left = Math.max(2, Math.min(e.clientX - r.left, r.width - ctx.offsetWidth - 2)) + 'px';
    ctx.style.top = Math.max(2, Math.min(e.clientY - r.top, r.height - ctx.offsetHeight - 2)) + 'px';
    ctx.addEventListener('click', function (ev) { ev.stopPropagation(); var b = ev.target.closest('button'); if (!b) return; var f = items[+b.getAttribute('data-i')][1]; closeMenu(); f(); });
  }
  function pin(app) { if (!isPinned(app.id)) { pinned.push(app); emit('pin', app.id); drawTb(); } }
  function isPinned(id) { return pinned.some(function (p) { return p.id === id; }); }
  var sm = null;
  function openStart(v, focusSearch) {
    if (sm) { sm.remove(); sm = null; }
    startOpen = v; emit('start', v);
    if (!v || !opt.start) return;
    sm = document.createElement('div'); sm.className = 'startm'; sm.innerHTML = opt.start();
    sm.addEventListener('click', function (e) { e.stopPropagation(); });
    sm.addEventListener('contextmenu', function (e) { e.stopPropagation(); });
    scr.appendChild(sm); if (opt.onStartDraw) opt.onStartDraw(sm, focusSearch);
  }
  function drawTray() {
    if (!opt.tray) return;
    var now = new Date(), hh = ('0' + now.getHours()).slice(-2) + ':' + ('0' + now.getMinutes()).slice(-2),
      dd = now.getDate() + '/' + (now.getMonth() + 1) + '/' + now.getFullYear();
    tray.innerHTML = '<button class="tbb" data-t="lang" aria-label="Ngôn ngữ nhập">' + (opt.lang || 'VIE') + '</button>' +
      '<button class="tbb" data-t="wifi" aria-label="Mạng">' + (opt.wifiIcon || '📶') + '</button>' +
      '<button class="tbb" data-t="sound" aria-label="Âm lượng">🔊</button>' +
      '<button class="tbb" data-t="battery" aria-label="Pin">🔋</button>' +
      '<button class="tbb clock" data-t="clock" aria-label="Đồng hồ và lịch">' + hh + '<br>' + dd + '</button>';
    Array.prototype.forEach.call(tray.querySelectorAll('.tbb'), function (b) {
      b.addEventListener('click', function (e) {
        e.stopPropagation(); var t = b.getAttribute('data-t');
        var names = { lang: 'Khay hệ thống: ngôn ngữ nhập (VIE/ENG)', wifi: 'Khay hệ thống: mạng (Wi-Fi)', sound: 'Khay hệ thống: âm lượng', battery: 'Khay hệ thống: pin ' + (opt.battery || 76) + '%', clock: 'Khay hệ thống: giờ và ngày (' + hh + ', ' + dd + ')' };
        label(names[t], e); emit('tray', t, e);
      });
    });
  }
  function addWindow(o) {
    var w = { app: o, isMin: false, isMax: false };
    var el = document.createElement('div'); el.className = 'wnd'; w.el = el;
    el.style.left = (o.x || 20) + 'px'; el.style.top = (o.y || 20) + 'px'; el.style.width = (o.w || 300) + 'px'; el.style.height = (o.h || 200) + 'px';
    el.innerHTML = '<div class="wt"><span class="nm">' + o.title + '</span><div class="wc"><button class="min" aria-label="Thu nhỏ (Minimize)" title="Thu nhỏ">—</button><button class="max" aria-label="Phóng to (Maximize)" title="Phóng to">▢</button><button class="cls" aria-label="Đóng (Close)" title="Đóng">✕</button></div></div><div class="wb"></div><div class="rsz" aria-hidden="true"></div>';
    w.body = el.querySelector('.wb'); w.body.innerHTML = o.html || '';
    desk.appendChild(el); wins[o.id] = w;
    w.focus = function () { Object.keys(wins).forEach(function (k) { wins[k].el.classList.remove('focus'); }); el.classList.add('focus'); el.style.zIndex = ++z; drawTb(); emit('focus', o.id); };
    w.min = function () { w.isMin = true; el.style.display = 'none'; el.classList.remove('focus'); drawTb(); emit('min', o.id); };
    w.restore = function () { var was = w.isMin; w.isMin = false; el.style.display = ''; w.focus(); if (was) emit('restore', o.id, 'unmin'); };
    w.max = function () {
      w.isMax = !w.isMax; el.classList.toggle('max', w.isMax); el.querySelector('.max').textContent = w.isMax ? '❐' : '▢';
      el.querySelector('.max').setAttribute('aria-label', w.isMax ? 'Khôi phục kích thước (Restore)' : 'Phóng to (Maximize)');
      el.querySelector('.max').title = w.isMax ? 'Khôi phục' : 'Phóng to';
      w.focus(); emit(w.isMax ? 'max' : 'restore', o.id, 'unmax');
    };
    w.close = function (force) { if (!force && o.onClose && o.onClose(w) === false) return; el.remove(); delete wins[o.id]; drawTb(); emit('close', o.id); };
    el.querySelector('.min').addEventListener('click', function (e) { e.stopPropagation(); label('Nút Thu nhỏ (Minimize)', e); w.min(); });
    el.querySelector('.max').addEventListener('click', function (e) { e.stopPropagation(); label(w.isMax ? 'Nút Khôi phục (Restore)' : 'Nút Phóng to (Maximize)', e); w.max(); });
    el.querySelector('.cls').addEventListener('click', function (e) { e.stopPropagation(); label('Nút Đóng (Close)', e); w.close(); });
    el.addEventListener('pointerdown', function () { if (!el.classList.contains('focus')) w.focus(); });
    // Kéo thanh tiêu đề để di chuyển; kéo sát cạnh trái/phải để chia đôi màn hình (Snap)
    var wt = el.querySelector('.wt'), drag = null;
    wt.addEventListener('pointerdown', function (e) {
      if (e.target.closest('.wc') || e.button !== 0) return;
      var r = el.getBoundingClientRect(), d = desk.getBoundingClientRect();
      if (w.isMax || w.snapped) { // kéo cửa sổ đang phóng to/chia đôi: trả về kích thước cũ
        w.isMax = false; el.classList.remove('max'); el.querySelector('.max').textContent = '▢';
        if (w.snapped) { el.style.width = w.snapped.w; el.style.height = w.snapped.h; w.snapped = null; }
        el.style.left = (e.clientX - d.left - 60) + 'px'; el.style.top = '0px'; r = el.getBoundingClientRect();
      }
      drag = { dx: e.clientX - r.left, dy: e.clientY - r.top, moved: false }; wt.setPointerCapture(e.pointerId); e.preventDefault();
    });
    wt.addEventListener('pointermove', function (e) {
      if (!drag) return; var d = desk.getBoundingClientRect();
      var x = e.clientX - d.left - drag.dx, y = e.clientY - d.top - drag.dy;
      x = Math.max(-el.offsetWidth + 80, Math.min(x, d.width - 80)); y = Math.max(0, Math.min(y, d.height - 40));
      el.style.left = x + 'px'; el.style.top = y + 'px'; drag.moved = true;
      var edge = e.clientX - d.left < 12 ? 'left' : (d.right - e.clientX < 12 ? 'right' : null);
      desk.style.boxShadow = edge ? (edge === 'left' ? 'inset 8px 0 0 rgba(255,255,255,.7)' : 'inset -8px 0 0 rgba(255,255,255,.7)') : '';
      drag.edge = edge;
    });
    function end(e) {
      if (!drag) return; desk.style.boxShadow = '';
      if (drag.edge) snap(w, drag.edge); else if (drag.moved) emit('move', o.id);
      drag = null;
    }
    wt.addEventListener('pointerup', end); wt.addEventListener('pointercancel', end);
    wt.addEventListener('dblclick', function (e) { if (!e.target.closest('.wc')) w.max(); });
    // Kéo góc dưới phải để đổi kích thước
    var rz = el.querySelector('.rsz'), rs = null;
    rz.addEventListener('pointerdown', function (e) { rs = { x: e.clientX, y: e.clientY, w: el.offsetWidth, h: el.offsetHeight }; rz.setPointerCapture(e.pointerId); e.preventDefault(); e.stopPropagation(); });
    rz.addEventListener('pointermove', function (e) { if (!rs) return; el.style.width = Math.max(180, rs.w + e.clientX - rs.x) + 'px'; el.style.height = Math.max(120, rs.h + e.clientY - rs.y) + 'px'; });
    rz.addEventListener('pointerup', function () { if (rs) { rs = null; emit('resize', o.id); } });
    w.focus(); emit('open', o.id, 'window');
    return w;
  }
  function snap(w, side) {
    var el = w.el; w.snapped = { w: el.style.width, h: el.style.height }; w.isMax = false; el.classList.remove('max');
    el.style.top = '0px'; el.style.height = '100%'; el.style.width = '50%'; el.style.left = side === 'left' ? '0px' : '50%';
    w.focus(); emit('snap', w.app.id, side);
  }
  desk.addEventListener('click', function (e) { closeMenu(); if (startOpen) openStart(false); if (e.target === desk) label('Màn hình nền (desktop)', e); });
  desk.addEventListener('contextmenu', function (e) { if (e.target === desk) { e.preventDefault(); label('Màn hình nền: menu chuột phải', e); } });
  tb.addEventListener('click', function (e) { closeMenu(); if (startOpen) openStart(false); if (e.target === tb || e.target === mid || e.target.classList.contains('tbleft')) label('Thanh tác vụ (taskbar)', e); });
  scr.addEventListener('click', function () { closeMenu(); });
  drawTb(); drawTray();
  var api = {
    desk: desk, tb: tb, wins: wins, addWindow: addWindow, snap: snap, pin: pin, isPinned: isPinned, menu: menu, closeMenu: closeMenu,
    openStart: openStart, label: label, drawTb: drawTb,
    on: function (n, f) { (H[n] = H[n] || []).push(f); return api; },
    reset: function () { Object.keys(wins).forEach(function (k) { wins[k].el.remove(); delete wins[k]; }); pinned = (opt.pinned || []).slice(); openStart(false); closeMenu(); drawTb(); drawTray(); }
  };
  return api;
}
if (typeof module !== 'undefined') module.exports = { WinDesk: WinDesk };
