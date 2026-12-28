// Tiện ích chung cho các trang nhóm H1
var $ = function (s, r) { return (r || document).querySelector(s); };
var Q = new URLSearchParams(location.search);
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function h(tag, attrs, html) {
  var e = document.createElement(tag);
  if (attrs) for (var k in attrs) { if (k === 'class') e.className = attrs[k]; else if (k === 'style') e.style.cssText = attrs[k]; else e.setAttribute(k, attrs[k]); }
  if (html != null) e.innerHTML = html;
  return e;
}
var CS_KW = /^(using|namespace|public|private|protected|internal|class|new|var|string|int|double|bool|void|for|foreach|in|if|else|return|true|false|null|this|static|readonly|partial)$/;
var CS_TY = /^(Form|Size|Point|TextBox|Label|Button|Panel|ListBox|TableLayoutPanel|FlowLayoutPanel|SplitContainer|ColumnStyle|RowStyle|SizeType|AnchorStyles|DockStyle|FlowDirection|Orientation|FixedPanel|Padding|ScrollBars|ContentAlignment|Controls)$/;
function hlCS(line) {
  var out = '', re = /(\/\/.*$)|("(?:[^"\\]|\\.)*")|(\b\d+\b)|([A-Za-z_]\w*)|([\s\S])/g, m;
  while ((m = re.exec(line))) {
    if (m[1]) out += '<span class="cm">' + esc(m[1]) + '</span>';
    else if (m[2]) out += '<span class="str">' + esc(m[2]) + '</span>';
    else if (m[3]) out += '<span class="num">' + m[3] + '</span>';
    else if (m[4]) out += CS_KW.test(m[4]) ? '<span class="kw">' + m[4] + '</span>' : CS_TY.test(m[4]) ? '<span class="ty">' + m[4] + '</span>' : m[4];
    else out += esc(m[5]);
  }
  return out;
}
function hlXML(line) {
  var out = '', re = /(<!--[\s\S]*?-->)|(<\/?)([\w.:]+)|("[^"]*")|([\w.:]+)(?==)|([\s\S])/g, m;
  while ((m = re.exec(line))) {
    if (m[1]) out += '<span class="cm">' + esc(m[1]) + '</span>';
    else if (m[2]) out += esc(m[2]) + '<span class="kw">' + m[3] + '</span>';
    else if (m[4]) out += '<span class="str">' + esc(m[4]) + '</span>';
    else if (m[5]) out += '<span class="ty">' + m[5] + '</span>';
    else out += esc(m[6]);
  }
  return out;
}
// lines: mảng chuỗi; hi: mảng chỉ số dòng (0-based) cần tô
function renderCode(el, lines, lang, hi) {
  var f = lang === 'xml' ? hlXML : hlCS, set = {};
  (hi || []).forEach(function (i) { set[i] = 1; });
  el.innerHTML = lines.map(function (l, i) {
    return '<div class="ln' + (set[i] ? ' cur' : '') + '"><span class="no">' + (i + 1) + '</span><span>' + (f(l) || ' ') + '</span></div>';
  }).join('');
  var c = el.querySelector('.cur'); if (c && el.scrollWidth > el.clientWidth) el.scrollLeft = 0;
}
function makeTabs(el, names, cur, cb) {
  el.innerHTML = '';
  names.forEach(function (n, i) {
    var b = h('button', { class: 'tab', role: 'tab', 'aria-selected': i === cur ? 'true' : 'false' }, n);
    b.onclick = function () { [].forEach.call(el.children, function (x, j) { x.setAttribute('aria-selected', j === i ? 'true' : 'false'); }); cb(i); };
    el.appendChild(b);
  });
}
function Seg(el, opts, cur, cb) {
  el.className = 'seg'; el.innerHTML = '';
  opts.forEach(function (o) {
    var b = h('button', { type: 'button', 'aria-pressed': o === cur ? 'true' : 'false' }, o);
    b.onclick = function () { [].forEach.call(el.children, function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); cb(o); };
    el.appendChild(b);
  });
}
function Log(el, max) {
  this.el = el; this.max = max || 40; this.items = []; this.clear();
}
Log.prototype.clear = function () { this.items = []; this.el.innerHTML = '<span class="ph">Thao tác trên cửa sổ hoặc các ô điều khiển, nhật ký bố cục hiện ở đây.</span>'; };
Log.prototype.add = function (msg) {
  if (this.items.length && this.items[this.items.length - 1] === msg) return;
  this.items.push(msg); if (this.items.length > this.max) this.items.shift();
  var n = this.items.length;
  this.el.innerHTML = this.items.map(function (m, i) { return '<div' + (i === n - 1 ? ' class="new"' : '') + '>' + esc(m) + '</div>'; }).join('');
  this.el.scrollTop = this.el.scrollHeight;
};
// Log gộp các thay đổi liên tục (kéo thanh trượt) sau 350ms
function debounce(fn, ms) { var t; return function () { var a = arguments; clearTimeout(t); t = setTimeout(function () { fn.apply(null, a); }, ms); }; }
// Cửa sổ giả lập: trả về {root, client, size(wpx,hpx)} (đơn vị px màn hình đã nhân tỉ lệ)
function SimWin(host, title, kind) {
  var root = h('div', { class: 'win ' + (kind || 'wf') });
  root.innerHTML = '<div class="tb"><span class="ic"></span><span class="tt"></span><span class="wb">&#x2500;</span><span class="wb">&#x25A2;</span><span class="wb">&#x2715;</span></div><div class="cl"></div>';
  root.querySelector('.tt').textContent = title;
  host.appendChild(root);
  var cl = root.querySelector('.cl');
  return { root: root, client: cl, title: function (t) { root.querySelector('.tt').textContent = t; }, size: function (w, hh) { root.style.width = (w + 2) + 'px'; cl.style.width = w + 'px'; cl.style.height = hh + 'px'; } };
}
// Vẽ hình chữ nhật (toạ độ mô hình) vào cha với tỉ lệ s
function place(e, b, s) { e.style.left = (b.x * s) + 'px'; e.style.top = (b.y * s) + 'px'; e.style.width = Math.max(0, b.w * s) + 'px'; e.style.height = Math.max(0, b.h * s) + 'px'; return e; }
function dimLabel(parent, text, x, y, cls) { var d = h('div', { class: 'dim' + (cls ? ' ' + cls : '') }); d.textContent = text; d.style.left = x + 'px'; d.style.top = y + 'px'; parent.appendChild(d); return d; }
// Đo chữ (dùng để ước lượng cỡ ưa thích của nhãn/nút)
var _cv;
function textW(t, font) { _cv = _cv || document.createElement('canvas'); var c = _cv.getContext('2d'); c.font = font || '12px "Segoe UI", system-ui, sans-serif'; return Math.ceil(c.measureText(t).width); }
function fmt(n) { return (Math.round(n * 100) / 100).toString(); }
function slider(host, label, min, max, val, step, cb) {
  var row = h('div', { class: 'sl' });
  row.innerHTML = '<span></span><input type="range"><output></output>';
  row.children[0].textContent = label;
  var r = row.children[1], o = row.children[2];
  r.min = min; r.max = max; r.step = step || 1; r.value = val; o.textContent = val;
  r.oninput = function () { o.textContent = r.value; cb(+r.value); };
  host.appendChild(row);
  return { set: function (v) { r.value = v; o.textContent = v; }, el: r, row: row, range: function (a, b) { r.min = a; r.max = b; } };
}
// Tỉ lệ vẽ: vừa với bề rộng khung chứa
function fitScale(host, modelW) { var w = host.clientWidth - 16; return Math.min(1, Math.max(0.3, w / (modelW + 2))); }
// Sân khấu: cửa sổ giả lập + 2 thanh trượt cỡ + góc kéo. opts: {title, kind, w,h,minW,maxW,minH,maxH, label:['Rộng','Cao'], onSize(w,h,src)}
function Stage(host, o) {
  var self = this; this.o = o; this.w = o.w; this.h = o.h;
  host.innerHTML = '';
  var st = h('div', { class: 'stage' }); host.appendChild(st);
  this.stage = st;
  this.win = SimWin(st, o.title, o.kind);
  var grip = h('div', { title: 'Kéo để đổi cỡ', style: 'position:absolute;right:0;bottom:0;width:14px;height:14px;cursor:nwse-resize;z-index:90;background:linear-gradient(135deg,transparent 50%,#8a8a8a 50%,#8a8a8a 60%,transparent 60%,transparent 72%,#8a8a8a 72%,#8a8a8a 82%,transparent 82%)' });
  this.win.root.appendChild(grip);
  var row = h('div', { class: 'slrow' }); host.appendChild(row);
  var lab = o.label || ['Rộng', 'Cao'];
  this.sw = slider(row, lab[0], o.minW, o.maxW, o.w, 1, function (v) { self.set(v, self.h, 'slider'); });
  this.sh = slider(row, lab[1], o.minH, o.maxH, o.h, 1, function (v) { self.set(self.w, v, 'slider'); });
  if (o.minH === o.maxH) this.sh.row.classList.add('hide');
  var drag = null;
  grip.addEventListener('pointerdown', function (e) { drag = { x: e.clientX, y: e.clientY, w: self.w, h: self.h }; grip.setPointerCapture(e.pointerId); e.preventDefault(); });
  grip.addEventListener('pointermove', function (e) {
    if (!drag) return;
    self.set(Math.round(drag.w + (e.clientX - drag.x) / self.s), Math.round(drag.h + (e.clientY - drag.y) / self.s), 'drag');
  });
  grip.addEventListener('pointerup', function () { drag = null; });
  if (!Stage.cur) window.addEventListener('resize', function () { Stage.cur && Stage.cur.layout(); });
  Stage.cur = this;
}
Stage.prototype.clientOf = function (w, hh) { return this.o.client ? this.o.client(w, hh) : { w: w, h: hh }; };
Stage.prototype.layout = function () {
  var o = this.o, mc = this.clientOf(o.maxW, o.maxH);
  this.s = Math.min(o.cap || 1, fitScale(this.stage, mc.w));
  this.stage.style.height = (mc.h * this.s + 26 + 18) + 'px';
  this.apply();
};
Stage.prototype.set = function (w, hh, src) {
  var o = this.o;
  w = Math.max(o.minW, Math.min(o.maxW, w)); hh = Math.max(o.minH, Math.min(o.maxH, hh));
  var changed = w !== this.w || hh !== this.h, old = { w: this.w, h: this.h };
  this.w = w; this.h = hh; this.sw.set(w); this.sh.set(hh);
  this.apply();
  if (changed && o.onSize) o.onSize(w, hh, src, old);
};
Stage.prototype.apply = function () {
  var c = this.clientOf(this.w, this.h);
  this.win.size(c.w * this.s, c.h * this.s);
  this.win.client.style.fontSize = Math.max(8, 12 * this.s) + 'px';
  if (this.o.render) this.o.render(c.w, c.h, this.s);
};
