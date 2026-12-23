// CodeGym (giả định) – tài liệu học tập.
// API mẫu của CodeGym Shop: Node.js thuần, không cần cài thư viện.
// Chạy:            node server.js          -> http://localhost:3000 (bản có lỗi cài sẵn)
// Bản đã sửa:      FIXED=1 node server.js  (Windows PowerShell: $env:FIXED=1; node server.js)
// Đổi cổng:        PORT=3001 node server.js
// Dữ liệu nằm trong bộ nhớ: tắt máy chủ là về trạng thái ban đầu (hoặc gọi POST /reset).
'use strict';
const http = require('http');
const crypto = require('crypto');
const R = require('./shop-rules.js');

const FIXED = process.env.FIXED === '1';
const PORT = Number(process.env.PORT || 3000);

let db, tokens, carts;
function reset() {
  db = R.seed();
  tokens = {};
  carts = {};
}
reset();

function send(res, code, obj) {
  const body = JSON.stringify(obj, null, 2);
  res.writeHead(code, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS'
  });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve) => {
    let s = '';
    req.on('data', (c) => { s += c; if (s.length > 1e6) req.destroy(); });
    req.on('end', () => {
      if (!s) return resolve({});
      try { resolve(JSON.parse(s)); } catch (e) { resolve({ __invalid: true }); }
    });
  });
}

function authUser(req) {
  const h = req.headers.authorization || '';
  const m = h.match(/^Bearer\s+(\S+)$/i);
  if (!m || !tokens[m[1]]) return null;
  return db.users[tokens[m[1]]] || null;
}

function publicUser(u) { return { email: u.email, name: u.name, phone: u.phone }; }

function cartOf(u) { return carts[u.email] || (carts[u.email] = { items: [], coupons: [] }); }

function cartView(cart) {
  const t = R.totals(cart, FIXED);
  return {
    items: t.lines.map((l) => ({ productId: l.pid, name: l.name, price: l.price, quantity: l.qty, amount: l.amount })),
    coupons: cart.coupons,
    subtotal: t.subtotal,
    discounts: t.discounts,
    discount: t.discount,
    shipping: t.shipping,
    total: t.total
  };
}

function ctxOf(u) {
  return { fixed: FIXED, user: u, used: u ? (db.used[u.email] || []) : [] };
}

function orderView(o) {
  return Object.assign({}, o, { statusLabel: R.STATUS[o.status] });
}

const routes = [];
function route(method, pattern, auth, fn) {
  const keys = [];
  const re = new RegExp('^' + pattern.replace(/:(\w+)/g, (_, k) => { keys.push(k); return '([^/]+)'; }) + '/?$');
  routes.push({ method, re, keys, auth, fn });
}

route('GET', '/', false, (req, res) => send(res, 200, {
  name: 'CodeGym Shop API (giả định, có lỗi cài sẵn để luyện kiểm thử)',
  mode: FIXED ? 'fixed' : 'buggy',
  endpoints: [
    'GET /docs', 'GET /openapi.yaml', 'GET /health', 'GET /products?q=', 'GET /products/:id',
    'POST /auth/register', 'POST /auth/login', 'GET /me',
    'GET /cart', 'POST /cart/items', 'PATCH /cart/items/:productId', 'DELETE /cart/items/:productId',
    'POST /cart/coupon', 'DELETE /cart/coupon/:code',
    'POST /orders', 'GET /orders', 'GET /orders/:id', 'POST /orders/:id/cancel', 'POST /orders/:id/advance',
    'POST /chat', 'POST /reset'
  ]
}));

// Tài liệu API: GET /docs (trang xem), GET /openapi.yaml (đặc tả OpenAPI).
function sendFile(res, name, type) {
  const fs = require('fs');
  const path = require('path');
  fs.readFile(path.join(__dirname, name), (err, buf) => {
    if (err) return send(res, 404, { error: 'Không có tệp ' + name });
    res.writeHead(200, { 'Content-Type': type, 'Access-Control-Allow-Origin': '*' });
    res.end(buf);
  });
}
route('GET', '/docs', false, (req, res) => sendFile(res, 'tai-lieu-api.html', 'text/html; charset=utf-8'));
route('GET', '/openapi.yaml', false, (req, res) => sendFile(res, 'openapi.yaml', 'text/yaml; charset=utf-8'));

route('GET', '/health', false, (req, res) => send(res, 200, { status: 'ok', mode: FIXED ? 'fixed' : 'buggy' }));

route('POST', '/reset', false, (req, res) => { reset(); send(res, 200, { status: 'reset' }); });

route('GET', '/products', false, (req, res, p, q) => {
  const list = R.search(q.get('q') || '', FIXED);
  send(res, 200, { count: list.length, items: list });
});

route('GET', '/products/:id', false, (req, res, p) => {
  const pr = R.product(p.id);
  if (!pr) return send(res, 404, { error: 'Không tìm thấy sản phẩm' });
  send(res, 200, pr);
});

route('POST', '/auth/register', false, (req, res, p, q, body) => {
  const errors = R.validateRegister(body, db.users, FIXED);
  const keys = Object.keys(errors);
  if (keys.length === 1 && errors.email === 'Email đã được đăng ký') return send(res, 409, { errors });
  if (keys.length) return send(res, 400, { errors });
  const email = String(body.email).trim().toLowerCase();
  db.users[email] = { email, name: String(body.name).trim(), phone: String(body.phone).replace(/\s/g, ''), password: String(body.password) };
  send(res, 201, { user: publicUser(db.users[email]) });
});

route('POST', '/auth/login', false, (req, res, p, q, body) => {
  const email = String(body.email || '').trim().toLowerCase();
  const u = db.users[email];
  if (!u || u.password !== body.password) {
    if (FIXED) return send(res, 401, { error: 'Sai email hoặc mật khẩu' });
    return send(res, 200, { ok: false, error: 'Sai email hoặc mật khẩu' });
  }
  const token = crypto.randomBytes(16).toString('hex');
  tokens[token] = email;
  send(res, 200, { ok: true, token, user: publicUser(u) });
});

route('GET', '/me', true, (req, res, p, q, body, u) => send(res, 200, publicUser(u)));

route('GET', '/cart', true, (req, res, p, q, body, u) => send(res, 200, cartView(cartOf(u))));

route('POST', '/cart/items', true, (req, res, p, q, body, u) => {
  if (body.productId === undefined || body.quantity === undefined)
    return send(res, 400, { error: 'Cần productId và quantity' });
  const qErr = R.validateQty(body.quantity, FIXED);
  if (qErr) return send(res, 400, { error: qErr });
  const r = R.addItem(cartOf(u), body.productId, body.quantity, FIXED);
  if (!r.ok) return send(res, r.error === 'Sản phẩm không tồn tại' ? 404 : 400, { error: r.error });
  carts[u.email] = R.revalidate(r.cart, ctxOf(u)).cart;
  send(res, 200, cartView(carts[u.email]));
});

route('PATCH', '/cart/items/:pid', true, (req, res, p, q, body, u) => {
  const cart = cartOf(u);
  const pid = Number(p.pid);
  if (!cart.items.some((x) => x.pid === pid)) return send(res, 404, { error: 'Sản phẩm không có trong giỏ' });
  if (body.quantity === undefined) {
    if (FIXED) return send(res, 400, { error: 'Thiếu trường quantity' });
    cart.items.forEach((x) => { if (x.pid === pid) x.qty = null; });
    return send(res, 200, cartView(cart));
  }
  const r = R.setQty(cart, pid, body.quantity, ctxOf(u));
  if (!r.ok) return send(res, 400, { error: r.error });
  carts[u.email] = r.cart;
  const v = cartView(r.cart);
  if (r.notices.length) v.notices = r.notices;
  send(res, 200, v);
});

route('DELETE', '/cart/items/:pid', true, (req, res, p, q, body, u) => {
  const r = R.removeItem(cartOf(u), Number(p.pid), ctxOf(u));
  carts[u.email] = r.cart;
  send(res, 200, cartView(r.cart));
});

route('POST', '/cart/coupon', true, (req, res, p, q, body, u) => {
  if (!body.code) return send(res, 400, { error: 'Thiếu trường code' });
  const r = R.applyCoupon(cartOf(u), body.code, ctxOf(u));
  if (!r.ok) return send(res, 400, { error: r.error });
  carts[u.email] = r.cart;
  send(res, 200, cartView(r.cart));
});

route('DELETE', '/cart/coupon/:code', true, (req, res, p, q, body, u) => {
  carts[u.email] = R.removeCoupon(cartOf(u), decodeURIComponent(p.code));
  send(res, 200, cartView(carts[u.email]));
});

route('POST', '/orders', true, (req, res, p, q, body, u) => {
  let cart = cartOf(u);
  if (!cart.items.length) return send(res, 400, { error: 'Giỏ hàng trống' });
  if (!String(body.address || '').trim()) return send(res, 400, { error: 'Thiếu trường address' });
  const pay = body.paymentMethod || 'cod';
  if (pay !== 'cod' && pay !== 'card') return send(res, 400, { error: 'paymentMethod chỉ nhận cod hoặc card' });
  if (FIXED) {
    const rv = R.revalidate(cart, ctxOf(u));
    if (rv.notices.length) { carts[u.email] = rv.cart; return send(res, 409, { error: rv.notices.join('. ') }); }
  }
  const t = R.totals(cart, FIXED);
  const order = {
    id: 'CG-' + db.seq++, owner: u.email, name: body.name || u.name, phone: body.phone || u.phone,
    address: String(body.address).trim(), items: cart.items, coupons: cart.coupons,
    subtotal: t.subtotal, discount: t.discount, shipping: t.shipping, total: t.total,
    payment: pay, status: pay === 'card' ? 'da_thanh_toan' : 'moi', createdAt: new Date().toISOString()
  };
  db.orders.push(order);
  const once = cart.coupons.filter((c) => R.COUPONS[c] && R.COUPONS[c].once);
  if (once.length) db.used[u.email] = (db.used[u.email] || []).concat(once);
  carts[u.email] = { items: [], coupons: [] };
  send(res, 201, orderView(order));
});

route('GET', '/orders', true, (req, res, p, q, body, u) => {
  const list = db.orders.filter((o) => o.owner === u.email).map(orderView);
  send(res, 200, { count: list.length, items: list });
});

function findOrder(id, u) {
  const o = db.orders.find((x) => x.id === String(id).toUpperCase());
  if (!o) return null;
  if (FIXED && o.owner !== u.email) return null;
  return o;
}

route('GET', '/orders/:id', true, (req, res, p, q, body, u) => {
  const o = findOrder(p.id, u);
  if (!o) return send(res, 404, { error: 'Không tìm thấy đơn hàng' });
  send(res, 200, orderView(o));
});

route('POST', '/orders/:id/cancel', true, (req, res, p, q, body, u) => {
  const o = db.orders.find((x) => x.id === String(p.id).toUpperCase() && x.owner === u.email);
  if (!o) return send(res, 404, { error: 'Không tìm thấy đơn hàng' });
  if (!R.canCancel(o.status, FIXED)) return send(res, 409, { error: 'Không thể huỷ đơn ở trạng thái ' + R.STATUS[o.status] });
  o.status = 'da_huy';
  send(res, 200, orderView(o));
});

// Mô phỏng phía cửa hàng: đẩy đơn sang trạng thái tiếp theo (để có đơn Đang giao, Đã giao mà thử).
route('POST', '/orders/:id/advance', true, (req, res, p, q, body, u) => {
  const o = db.orders.find((x) => x.id === String(p.id).toUpperCase() && x.owner === u.email);
  if (!o) return send(res, 404, { error: 'Không tìm thấy đơn hàng' });
  if (!R.NEXT[o.status]) return send(res, 409, { error: 'Đơn ở trạng thái ' + R.STATUS[o.status] + ' không chuyển tiếp được' });
  o.status = R.NEXT[o.status];
  send(res, 200, orderView(o));
});

route('POST', '/chat', false, (req, res, p, q, body) => {
  if (!body.message) return send(res, 400, { error: 'Thiếu trường message' });
  const u = authUser(req);
  const variant = body.variant === undefined ? undefined : Number(body.variant);
  const reply = R.chatReply(body.message, { fixed: FIXED, user: u, orders: db.orders, variant });
  send(res, 200, { reply, note: 'Chatbot mô phỏng, trả lời theo luật soạn sẵn' });
});

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') return send(res, 204, {});
  const url = new URL(req.url, 'http://localhost');
  const body = (req.method === 'POST' || req.method === 'PATCH') ? await readBody(req) : {};
  if (body.__invalid) return send(res, 400, { error: 'Thân yêu cầu không phải JSON hợp lệ' });
  for (const r of routes) {
    if (r.method !== req.method) continue;
    const m = url.pathname.match(r.re);
    if (!m) continue;
    const params = {};
    r.keys.forEach((k, i) => { params[k] = decodeURIComponent(m[i + 1]); });
    let u = null;
    if (r.auth) {
      u = authUser(req);
      if (!u) return send(res, 401, { error: 'Cần đăng nhập: gửi header Authorization: Bearer <token>' });
    }
    try { return r.fn(req, res, params, url.searchParams, body, u); } catch (e) {
      return send(res, 500, { error: 'Lỗi máy chủ', detail: String(e.message) });
    }
  }
  send(res, 404, { error: 'Không có đường dẫn ' + req.method + ' ' + url.pathname });
});

if (require.main === module) {
  server.listen(PORT, () => {
    console.log('CodeGym Shop API (' + (FIXED ? 'bản đã sửa' : 'bản có lỗi cài sẵn') + ') chạy tại http://localhost:' + PORT);
    console.log('Tài khoản thử: an@vidu.vn / Matkhau123, binh@vidu.vn / Matkhau123. Ctrl+C để dừng.');
  });
}
module.exports = { server, reset };
