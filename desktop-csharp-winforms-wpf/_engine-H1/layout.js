// Thuật toán bố cục mô phỏng WinForms/WPF (dùng chung cho 4 trang nhóm H1).
// Chạy được trong trình duyệt (gán vào window.LAYOUT) và trong node (module.exports).
var LAYOUT = (function () {
  var A = { Top: 1, Bottom: 2, Left: 4, Right: 8 };
  var idiv = function (a, b) { return Math.trunc(a / b); };

  // ---------- WinForms Anchor (theo DefaultLayout.UpdateAnchorInfo / GetAnchorDestination) ----------
  // b: {x,y,w,h} toạ độ trong vùng client của cha; pw, ph: cỡ vùng client cha lúc ghi nhận.
  function anchorCapture(b, anchor, pw, ph) {
    var L = b.x, T = b.y, R = b.x + b.w, B = b.y + b.h;
    if (anchor & A.Right) { R -= pw; if (!(anchor & A.Left)) L -= pw; }
    else if (!(anchor & A.Left)) { R -= idiv(pw, 2); L -= idiv(pw, 2); }
    if (anchor & A.Bottom) { B -= ph; if (!(anchor & A.Top)) T -= ph; }
    else if (!(anchor & A.Top)) { B -= idiv(ph, 2); T -= idiv(ph, 2); }
    return { L: L, T: T, R: R, B: B, anchor: anchor };
  }
  function anchorApply(info, pw, ph) {
    var a = info.anchor, L = info.L, T = info.T, R = info.R, B = info.B;
    if (a & A.Right) { R += pw; if (!(a & A.Left)) L += pw; }
    else if (!(a & A.Left)) { R += idiv(pw, 2); L += idiv(pw, 2); }
    if (a & A.Bottom) { B += ph; if (!(a & A.Top)) T += ph; }
    else if (!(a & A.Top)) { B += idiv(ph, 2); T += idiv(ph, 2); }
    if (R < L) R = L;
    if (B < T) B = T;
    return { x: L, y: T, w: R - L, h: B - T };
  }

  // ---------- WinForms Dock (DefaultLayout.LayoutDockedControls) ----------
  // ctrls: theo thứ tự trong Controls (chỉ số 0 = trên cùng z-order). Duyệt từ chỉ số cuối về 0.
  // Mỗi phần tử {dock:'Top'|'Bottom'|'Left'|'Right'|'Fill'|'None', w, h, x, y}
  function dockLayout(ctrls, W, H) {
    var r = { x: 0, y: 0, w: W, h: H }, out = new Array(ctrls.length), order = [];
    for (var i = ctrls.length - 1; i >= 0; i--) {
      var c = ctrls[i], b;
      switch (c.dock) {
        case 'Top': b = { x: r.x, y: r.y, w: r.w, h: c.h }; r.y += c.h; r.h -= c.h; break;
        case 'Bottom': b = { x: r.x, y: r.y + r.h - c.h, w: r.w, h: c.h }; r.h -= c.h; break;
        case 'Left': b = { x: r.x, y: r.y, w: c.w, h: r.h }; r.x += c.w; r.w -= c.w; break;
        case 'Right': b = { x: r.x + r.w - c.w, y: r.y, w: c.w, h: r.h }; r.w -= c.w; break;
        case 'Fill': b = { x: r.x, y: r.y, w: r.w, h: r.h }; break; // không trừ phần còn lại
        default: b = { x: c.x || 0, y: c.y || 0, w: c.w, h: c.h };
      }
      b.w = Math.max(0, b.w); b.h = Math.max(0, b.h);
      out[i] = b;
      if (c.dock !== 'None') order.push(i);
    }
    return { bounds: out, order: order, remaining: r };
  }

  // ---------- WinForms TableLayoutPanel: chia cột (hoặc hàng) ----------
  // styles: [{type:'Absolute'|'AutoSize'|'Percent', v:number, content:number}]
  // content = cỡ ưa thích lớn nhất của control trong cột (đã cộng Margin).
  function tlpStrips(styles, avail) {
    var sizes = [], used = 0, totalPct = 0;
    styles.forEach(function (s, i) {
      var v = s.type === 'Absolute' ? s.v : s.type === 'AutoSize' ? s.content : 0;
      sizes[i] = v; used += v; if (s.type === 'Percent') totalPct += s.v;
    });
    var rem = avail - used, pctSpace = Math.max(0, rem);
    if (totalPct > 0) styles.forEach(function (s, i) {
      if (s.type === 'Percent') sizes[i] = Math.floor(s.v * pctSpace / totalPct);
    });
    var sum = sizes.reduce(function (a, b) { return a + b; }, 0), extra = 0;
    if (sizes.length && avail > sum) { extra = avail - sum; sizes[sizes.length - 1] += extra; } // ExpandLastElement
    return { sizes: sizes, fixedUsed: used, remaining: rem, totalPct: totalPct, extraToLast: extra };
  }

  // ---------- WinForms FlowLayoutPanel ----------
  // items: [{w,h,m:[l,t,r,b]}], pad:[l,t,r,b]; dir: LeftToRight|RightToLeft|TopDown|BottomUp
  function flowLayout(items, W, H, pad, dir, wrap) {
    var horiz = dir === 'LeftToRight' || dir === 'RightToLeft';
    var innerMain = horiz ? W - pad[0] - pad[2] : H - pad[1] - pad[3];
    var out = [], main = 0, cross = 0, lineCross = 0, line = 0, lineCount = 0;
    items.forEach(function (it, i) {
      var m = it.m;
      var om = horiz ? it.w + m[0] + m[2] : it.h + m[1] + m[3];
      var oc = horiz ? it.h + m[1] + m[3] : it.w + m[0] + m[2];
      if (wrap && lineCount > 0 && main + om > innerMain) { cross += lineCross; main = 0; lineCross = 0; line++; lineCount = 0; }
      var p = horiz ? { x: main + m[0], y: cross + m[1] } : { x: cross + m[0], y: main + m[1] };
      out[i] = { x: p.x, y: p.y, w: it.w, h: it.h, line: line };
      main += om; lineCross = Math.max(lineCross, oc); lineCount++;
    });
    var iw = W - pad[0] - pad[2], ih = H - pad[1] - pad[3];
    out.forEach(function (b) {
      if (dir === 'RightToLeft') b.x = iw - b.x - b.w;
      if (dir === 'BottomUp') b.y = ih - b.y - b.h;
      b.x += pad[0]; b.y += pad[1];
    });
    return { bounds: out, lines: line + 1 };
  }

  // ---------- WinForms SplitContainer ----------
  function splitClamp(d, total, sw, p1min, p2min) {
    var max = total - sw - p2min;
    if (d > max) d = max;
    if (d < p1min) d = p1min;
    return d;
  }
  // Đổi cỡ: FixedPanel None giữ tỉ lệ, Panel1 giữ SplitterDistance, Panel2 giữ cỡ Panel2.
  function splitResize(oldTotal, newTotal, d, fixed, sw, p1min, p2min, ratio) {
    var nd;
    if (fixed === 'Panel1') nd = d;
    else if (fixed === 'Panel2') nd = newTotal - (oldTotal - d - sw) - sw;
    else nd = Math.floor(newTotal / (ratio != null ? ratio : oldTotal / d)); // ratio = tổng / SplitterDistance lúc người dùng đặt
    return splitClamp(nd, newTotal, sw, p1min, p2min);
  }

  // ---------- WPF ----------
  function parseGridLength(s) {
    s = String(s).trim();
    if (/^auto$/i.test(s)) return { type: 'Auto', v: 1 };
    var m = /^(\d*\.?\d*)\s*\*$/.exec(s);
    if (m) return { type: 'Star', v: m[1] === '' ? 1 : parseFloat(m[1]) };
    if (/^\d+(\.\d+)?$/.test(s)) return { type: 'Pixel', v: parseFloat(s) };
    return null;
  }
  // defs: [{type,v}], content[i] = cỡ mong muốn lớn nhất của con span 1 nằm ở hàng/cột i (đã cộng Margin).
  function wpfGridSizes(defs, avail, content) {
    var sizes = [], fixed = 0, starSum = 0;
    defs.forEach(function (d, i) {
      var v = d.type === 'Pixel' ? d.v : d.type === 'Auto' ? (content[i] || 0) : 0;
      sizes[i] = v; fixed += v; if (d.type === 'Star') starSum += d.v;
    });
    var rem = Math.max(0, avail - fixed);
    defs.forEach(function (d, i) { if (d.type === 'Star') sizes[i] = starSum ? rem * d.v / starSum : 0; });
    return { sizes: sizes, fixed: fixed, remaining: rem, starSum: starSum, rawRemaining: avail - fixed };
  }

  function parseThickness(s) {
    var p = String(s).trim().split(/[\s,]+/).filter(Boolean).map(Number);
    if (p.some(function (x) { return !isFinite(x) || x < 0; })) return null;
    if (p.length === 1) return [p[0], p[0], p[0], p[0]];
    if (p.length === 2) return [p[0], p[1], p[0], p[1]];
    if (p.length === 4) return p;
    return null;
  }

  // Đặt một phần tử vào ô (slot) theo Margin + Alignment (FrameworkElement.ArrangeCore, rút gọn).
  // el: {dw, dh (cỡ mong muốn không gồm margin), w?, h? (Width/Height đặt cứng), ha, va, m:[l,t,r,b]}
  function alignInSlot(el, slot) {
    var m = el.m || [0, 0, 0, 0];
    var aw = Math.max(0, slot.w - m[0] - m[2]), ah = Math.max(0, slot.h - m[1] - m[3]);
    var w = el.w != null ? el.w : (el.ha === 'Stretch' || !el.ha ? aw : Math.min(el.dw, aw));
    var h = el.h != null ? el.h : (el.va === 'Stretch' || !el.va ? ah : Math.min(el.dh, ah));
    var x = slot.x + m[0], y = slot.y + m[1];
    var ha = el.ha || 'Stretch', va = el.va || 'Stretch';
    // Stretch mà có Width cố định thì WPF căn giữa
    if (ha === 'Center' || (ha === 'Stretch' && w < aw)) x += (aw - w) / 2; else if (ha === 'Right') x += aw - w;
    if (va === 'Center' || (va === 'Stretch' && h < ah)) y += (ah - h) / 2; else if (va === 'Bottom') y += ah - h;
    return { x: x, y: y, w: w, h: h };
  }

  // StackPanel: children [{dw,dh,m,ha,va,w,h}] (dw/dh không gồm margin)
  function wpfStack(children, W, H, orient) {
    var pos = 0, out = [];
    children.forEach(function (c) {
      var m = c.m || [0, 0, 0, 0], slot;
      if (orient === 'Horizontal') {
        var ow = (c.w != null ? c.w : c.dw) + m[0] + m[2];
        slot = { x: pos, y: 0, w: ow, h: H }; pos += ow;
      } else {
        var oh = (c.h != null ? c.h : c.dh) + m[1] + m[3];
        slot = { x: 0, y: pos, w: W, h: oh }; pos += oh;
      }
      var b = alignInSlot(c, slot); b.slot = slot; out.push(b);
    });
    return { bounds: out, extent: pos, overflow: pos > (orient === 'Horizontal' ? W : H) };
  }

  // WrapPanel: children [{dw,dh,m}] (dw,dh không gồm margin)
  function wpfWrap(children, W, H, orient) {
    var horiz = orient !== 'Vertical', limit = horiz ? W : H;
    var lines = [], cur = { items: [], main: 0, cross: 0 };
    children.forEach(function (c, i) {
      var m = c.m || [0, 0, 0, 0];
      var om = horiz ? c.dw + m[0] + m[2] : c.dh + m[1] + m[3];
      var oc = horiz ? c.dh + m[1] + m[3] : c.dw + m[0] + m[2];
      if (cur.items.length && cur.main + om > limit) { lines.push(cur); cur = { items: [], main: 0, cross: 0 }; }
      cur.items.push({ i: i, om: om, oc: oc, off: cur.main }); cur.main += om; cur.cross = Math.max(cur.cross, oc);
    });
    if (cur.items.length) lines.push(cur);
    var out = [], off = 0;
    lines.forEach(function (ln, li) {
      ln.items.forEach(function (it) {
        var c = children[it.i], m = c.m || [0, 0, 0, 0];
        var slot = horiz ? { x: it.off, y: off, w: it.om, h: ln.cross } : { x: off, y: it.off, w: ln.cross, h: it.om };
        var b = { x: slot.x + m[0], y: slot.y + m[1], w: slot.w - m[0] - m[2], h: slot.h - m[1] - m[3], line: li };
        out[it.i] = b;
      });
      off += ln.cross;
    });
    return { bounds: out, lines: lines.length };
  }

  // DockPanel: children [{dock, dw, dh}] (dw/dh gồm margin). Mặc định Dock = Left.
  function wpfDockPanel(children, W, H, lastChildFill) {
    var r = { x: 0, y: 0, w: W, h: H }, out = [];
    children.forEach(function (c, i) {
      var b, d = c.dock || 'Left';
      if (lastChildFill && i === children.length - 1) { b = { x: r.x, y: r.y, w: r.w, h: r.h }; d = 'Fill'; }
      else if (d === 'Top') { var h = Math.min(c.dh, r.h); b = { x: r.x, y: r.y, w: r.w, h: h }; r.y += h; r.h -= h; }
      else if (d === 'Bottom') { var h2 = Math.min(c.dh, r.h); b = { x: r.x, y: r.y + r.h - h2, w: r.w, h: h2 }; r.h -= h2; }
      else if (d === 'Right') { var w2 = Math.min(c.dw, r.w); b = { x: r.x + r.w - w2, y: r.y, w: w2, h: r.h }; r.w -= w2; }
      else { var w = Math.min(c.dw, r.w); b = { x: r.x, y: r.y, w: w, h: r.h }; r.x += w; r.w -= w; }
      b.as = d; out.push(b);
    });
    return { bounds: out, remaining: r };
  }

  return {
    A: A, anchorCapture: anchorCapture, anchorApply: anchorApply, dockLayout: dockLayout,
    tlpStrips: tlpStrips, flowLayout: flowLayout, splitClamp: splitClamp, splitResize: splitResize,
    parseGridLength: parseGridLength, wpfGridSizes: wpfGridSizes, parseThickness: parseThickness,
    alignInSlot: alignInSlot, wpfStack: wpfStack, wpfWrap: wpfWrap, wpfDockPanel: wpfDockPanel
  };
})();
if (typeof module !== 'undefined') module.exports = LAYOUT;
