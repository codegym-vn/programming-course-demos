// node test.js — kiểm thuật toán bố cục với vài bộ số
const L = require('./layout.js');
const assert = require('assert');
const A = L.A;
let n = 0;
function eq(a, b, msg) { assert.deepStrictEqual(a, b, msg); n++; console.log('ok', msg, JSON.stringify(a)); }

// Anchor: txtHoTen (12,40,396,23) trong client 420x260
let info = L.anchorCapture({ x: 12, y: 40, w: 396, h: 23 }, A.Top | A.Left | A.Right, 420, 260);
eq(L.anchorApply(info, 620, 260), { x: 12, y: 40, w: 596, h: 23 }, 'Anchor TLR rộng thêm 200 -> giãn 200 (quiz n19)');
info = L.anchorCapture({ x: 308, y: 218, w: 100, h: 32 }, A.Bottom | A.Right, 420, 260);
eq(L.anchorApply(info, 520, 300), { x: 408, y: 258, w: 100, h: 32 }, 'Anchor BR dịch theo');
info = L.anchorCapture({ x: 12, y: 40, w: 396, h: 23 }, A.Top | A.Left | A.Right, 420, 260);
eq(L.anchorApply(info, 20, 260), { x: 12, y: 40, w: 0, h: 23 }, 'Anchor TLR cửa sổ rất hẹp -> rộng 0 (không âm)');
info = L.anchorCapture({ x: 160, y: 40, w: 100, h: 23 }, A.Top, 420, 260);
eq(L.anchorApply(info, 620, 260), { x: 260, y: 40, w: 100, h: 23 }, 'Không neo trái/phải -> dịch nửa phần tăng');
info = L.anchorCapture({ x: 12, y: 12, w: 100, h: 23 }, A.Top | A.Left, 420, 260);
eq(L.anchorApply(info, 700, 500), { x: 12, y: 12, w: 100, h: 23 }, 'Top|Left mặc định đứng yên');
// Nút Lưu trong pnlDuoi: Location đặt khi Panel còn rộng 200 (mặc định)
info = L.anchorCapture({ x: 200 - 112, y: 9, w: 100, h: 32 }, A.Top | A.Right, 200, 50);
eq(L.anchorApply(info, 420, 50), { x: 308, y: 9, w: 100, h: 32 }, 'btnLuu neo Top|Right trong Panel 420');

// Dock: Controls.Add(txt Fill), Add(lbl Top 30), Add(pnl Bottom 50)
let r = L.dockLayout([{ dock: 'Fill', w: 100, h: 23 }, { dock: 'Top', w: 100, h: 30 }, { dock: 'Bottom', w: 200, h: 50 }], 420, 260);
eq(r.bounds, [{ x: 0, y: 30, w: 420, h: 180 }, { x: 0, y: 0, w: 420, h: 30 }, { x: 0, y: 210, w: 420, h: 50 }], 'Dock đúng thứ tự: Fill thêm trước');
eq(r.order, [2, 1, 0], 'thứ tự dán: pnl, lbl, txt');
r = L.dockLayout([{ dock: 'Bottom', w: 200, h: 50 }, { dock: 'Top', w: 100, h: 30 }, { dock: 'Fill', w: 100, h: 23 }], 420, 260);
eq(r.bounds[2], { x: 0, y: 0, w: 420, h: 260 }, 'Fill thêm sau cùng -> chiếm cả form (reveal n21)');
eq(r.bounds[1], { x: 0, y: 0, w: 420, h: 30 }, '... nhãn đè lên phần trên');
r = L.dockLayout([{ dock: 'Fill', w: 100, h: 23 }, { dock: 'Left', w: 100, h: 30 }, { dock: 'Top', w: 200, h: 50 }], 420, 260);
eq(r.bounds, [{ x: 100, y: 50, w: 320, h: 210 }, { x: 0, y: 50, w: 100, h: 210 }, { x: 0, y: 0, w: 420, h: 50 }], 'Top dán trước Left');
r = L.dockLayout([{ dock: 'Fill', w: 100, h: 23 }, { dock: 'Top', w: 100, h: 300 }], 420, 260);
eq(r.bounds[0].h, 0, 'Top cao hơn form -> Fill cao 0');

// TableLayoutPanel: 460-20 padding = 440 rộng; cột AutoSize (nhãn 57+6) + Percent 100
let t = L.tlpStrips([{ type: 'AutoSize', content: 63 }, { type: 'Percent', v: 100 }], 440);
eq(t.sizes, [63, 377], 'TLP AutoSize + Percent100');
t = L.tlpStrips([{ type: 'Absolute', v: 100 }, { type: 'Percent', v: 50 }, { type: 'Percent', v: 50 }], 301);
eq(t.sizes, [100, 100, 101], 'TLP 2 Percent 50, dư 1px vào cột cuối');
t = L.tlpStrips([{ type: 'Percent', v: 30 }, { type: 'Percent', v: 30 }], 300);
eq(t.sizes, [150, 150], 'Percent tổng khác 100 -> chia theo tỉ lệ');
t = L.tlpStrips([{ type: 'AutoSize', content: 63 }, { type: 'Absolute', v: 200 }], 440);
eq(t.sizes, [63, 377], 'Không có Percent -> cột cuối nhận phần dư (ExpandLastElement)');
t = L.tlpStrips([{ type: 'Absolute', v: 300 }, { type: 'Percent', v: 100 }], 200);
eq(t.sizes, [300, 0], 'Thiếu chỗ -> Percent = 0, bảng bị cắt');
t = L.tlpStrips([{ type: 'Absolute', v: 40 }, { type: 'Absolute', v: 40 }, { type: 'Absolute', v: 40 }], 150);
eq(t.sizes, [40, 40, 70], '3 hàng Absolute 40 trong 150 -> hàng cuối cao 70');

// FlowLayoutPanel: thanh nút 460 rộng, Padding 10,8; nút 90x23 margin 3; RightToLeft
const btn = { w: 90, h: 23, m: [3, 3, 3, 3] };
let f = L.flowLayout([btn, btn], 460, 50, [10, 8, 10, 8], 'RightToLeft', true);
eq(f.bounds.map(b => [b.x, b.y]), [[357, 11], [261, 11]], 'Flow RTL: Lưu sát phải, Huỷ bên trái');
f = L.flowLayout([btn, btn, btn], 230, 100, [10, 8, 10, 8], 'LeftToRight', true);
eq(f.bounds.map(b => [b.x, b.y, b.line]), [[13, 11, 0], [109, 11, 0], [13, 40, 1]], 'Flow LTR xuống dòng khi hẹp (210 < 288)');
f = L.flowLayout([btn, btn, btn], 230, 100, [10, 8, 10, 8], 'LeftToRight', false);
eq(f.bounds[2].x, 205, 'WrapContents=false -> tràn ra ngoài, không xuống dòng');
f = L.flowLayout([btn, btn], 50, 100, [0, 0, 0, 0], 'TopDown', true);
eq(f.bounds.map(b => [b.x, b.y]), [[3, 3], [3, 32]], 'TopDown xếp dọc');
f = L.flowLayout([btn], 40, 100, [0, 0, 0, 0], 'LeftToRight', true);
eq(f.bounds[0].x, 3, 'nút rộng hơn panel vẫn đặt ở dòng đầu');

// SplitContainer
eq(L.splitClamp(500, 460, 4, 25, 25), 431, 'SplitterDistance kẹp theo Panel2MinSize');
eq(L.splitResize(460, 660, 180, 'Panel1', 4, 25, 25), 180, 'FixedPanel1 giữ khoảng cách');
eq(L.splitResize(460, 660, 180, 'Panel2', 4, 25, 25), 380, 'FixedPanel2 giữ cỡ Panel2 (276)');
eq(L.splitResize(460, 920, 180, 'None', 4, 25, 25), 360, 'None giữ tỉ lệ');

// WPF Grid
const g = s => s.map(L.parseGridLength);
eq(L.parseGridLength('2*'), { type: 'Star', v: 2 }, 'parse 2*');
eq(L.parseGridLength('*'), { type: 'Star', v: 1 }, 'parse *');
eq(L.parseGridLength('0.5*'), { type: 'Star', v: 0.5 }, 'parse 0.5*');
eq(L.parseGridLength('abc'), null, 'parse sai');
let w = L.wpfGridSizes(g(['Auto', '2*', '*']), 600, [120, 0, 0]);
eq(w.sizes, [120, 320, 160], 'Grid 600: Auto120, 2*, * (n6)');
w = L.wpfGridSizes(g(['300', '2*', '*']), 900, []);
eq(w.sizes, [300, 400, 200], 'Grid 900: 300, 2*, * (quiz n9)');
w = L.wpfGridSizes(g(['300', '*']), 200, []);
eq(w.sizes, [300, 0], 'Grid hẹp hơn phần cố định -> * = 0');
w = L.wpfGridSizes(g(['*', '*', '*']), 300, []);
eq(w.sizes, [100, 100, 100], 'toàn *');
w = L.wpfGridSizes(g(['Auto', 'Auto', '40']), 300, [20, 30]);
eq([w.sizes, w.remaining], [[20, 30, 40], 210], 'Không có * -> 210 px bỏ trống (không giãn hàng cuối)');

// Thickness
eq(L.parseThickness('10,5'), [10, 5, 10, 5], 'Margin 10,5');
eq(L.parseThickness('0,0,8,0'), [0, 0, 8, 0], 'Margin 4 số');
eq(L.parseThickness('1,2,3'), null, '3 số không hợp lệ');

// Align
eq(L.alignInSlot({ dw: 60, dh: 24, ha: 'Right', va: 'Stretch', m: [0, 0, 8, 0] }, { x: 0, y: 0, w: 200, h: 40 }), { x: 132, y: 0, w: 60, h: 40 }, 'Right + margin phải 8');
eq(L.alignInSlot({ dw: 60, dh: 24, ha: 'Stretch', va: 'Center', m: [10, 5, 10, 5] }, { x: 0, y: 0, w: 200, h: 40 }), { x: 10, y: 8, w: 180, h: 24 }, 'Stretch + Center');
eq(L.alignInSlot({ dw: 60, dh: 24, w: 80, ha: 'Stretch', va: 'Top' }, { x: 0, y: 0, w: 200, h: 40 }), { x: 60, y: 0, w: 80, h: 24 }, 'Width cố định + Stretch -> căn giữa');

// StackPanel ngang: nút cao bằng panel
let s = L.wpfStack([{ dw: 50, dh: 24, m: [0, 0, 8, 0] }, { dw: 50, dh: 24 }], 300, 100, 'Horizontal');
eq(s.bounds.map(b => [b.x, b.y, b.w, b.h]), [[0, 0, 50, 100], [58, 0, 50, 100]], 'StackPanel Horizontal: nút giãn cao');
s = L.wpfStack([{ dw: 200, dh: 24 }, { dw: 200, dh: 24 }], 300, 100, 'Horizontal');
eq(s.overflow, true, 'StackPanel ngang tràn, không xuống dòng');

// WrapPanel
let wr = L.wpfWrap([{ dw: 80, dh: 30, m: [0, 0, 8, 8] }, { dw: 80, dh: 30, m: [0, 0, 8, 8] }, { dw: 80, dh: 30, m: [0, 0, 8, 8] }], 200, 300);
eq(wr.bounds.map(b => [b.x, b.y, b.line]), [[0, 0, 0], [88, 0, 0], [0, 38, 1]], 'WrapPanel xuống dòng');

// DockPanel ví dụ bài: Top 40, Bottom 25, Left 160, cuối Fill; 624x341
let d = L.wpfDockPanel([{ dock: 'Top', dh: 40 }, { dock: 'Bottom', dh: 25 }, { dock: 'Left', dw: 160 }, { dw: 50, dh: 50 }], 624, 341, true);
eq(d.bounds.map(b => [b.x, b.y, b.w, b.h]), [[0, 0, 624, 40], [0, 316, 624, 25], [0, 40, 160, 276], [160, 40, 464, 276]], 'DockPanel bài 18908');
d = L.wpfDockPanel([{ dock: 'Top', dh: 40 }, { dock: 'Left', dw: 160 }, { dock: 'Bottom', dh: 25 }, { dw: 50, dh: 50 }], 624, 341, true);
eq(d.bounds[2], { x: 160, y: 316, w: 464, h: 25, as: 'Bottom' }, 'Bottom viết sau Left -> không trải hết ngang (Thử ngay n20)');
d = L.wpfDockPanel([{ dock: 'Top', dh: 40 }, { dock: 'Top', dw: 50, dh: 50 }], 300, 200, false);
eq([d.bounds[1].h, d.remaining.h], [50, 110], 'LastChildFill=False -> còn trống');
console.log('\nTất cả', n, 'kiểm tra đạt');
