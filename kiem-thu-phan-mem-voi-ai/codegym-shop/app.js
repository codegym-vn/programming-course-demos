/* CodeGym (giả định) – tài liệu học tập. Giao diện CodeGym Shop, chạy hoàn toàn trên trình duyệt. */
(function () {
  'use strict';
  var R = window.ShopRules;
  var K = 'cgs.';
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var app = $('#app');

  /* ---------- lưu trữ ---------- */
  function read(k, d) {
    try { var v = localStorage.getItem(K + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; }
  }
  function write(k, v) { try { localStorage.setItem(K + k, JSON.stringify(v)); } catch (e) { /* bỏ qua */ } }
  function ensureSeed() {
    if (read('users', null)) return;
    var s = R.seed();
    write('users', s.users); write('orders', s.orders); write('seq', s.seq); write('used', s.used);
    write('cart', { items: [], coupons: [] });
  }

  /* ---------- bản lỗi / bản đã sửa ---------- */
  var qs = new URLSearchParams(location.search);
  if (qs.has('fixed')) write('fixed', qs.get('fixed') === '1');
  function FIXED() { return read('fixed', false) === true; }

  var memCart = null, memUsed = null, pendingCheckout = null;
  function getCart() {
    if (FIXED()) return read('cart', { items: [], coupons: [] });
    if (!memCart) memCart = read('cart', { items: [], coupons: [] });
    return memCart;
  }
  function saveCart(c) { memCart = c; write('cart', c); }
  function getUsedAll() {
    if (FIXED()) return read('used', {});
    if (!memUsed) memUsed = read('used', {});
    return memUsed;
  }
  function markUsed(email, codes) {
    var all = FIXED() ? read('used', {}) : getUsedAll();
    var list = (all[email] || []).slice();
    codes.forEach(function (c) { if (list.indexOf(c) < 0) list.push(c); });
    all[email] = list; memUsed = all; write('used', all);
  }
  function user() {
    var e = read('session', null); var us = read('users', {});
    return e && us[e] ? us[e] : null;
  }
  function ctx() {
    var u = user();
    return { fixed: FIXED(), user: u, used: u ? (getUsedAll()[u.email] || []) : [] };
  }

  /* ---------- tiện ích giao diện ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  var flash = null;
  function setFlash(text, kind) { flash = { text: text, kind: kind || 'ok' }; }
  function flashHtml() {
    if (!flash) return '<div class="msg" role="status" aria-live="polite"></div>';
    var h = '<div class="msg ' + flash.kind + '" role="' + (flash.kind === 'err' ? 'alert' : 'status') + '">' +
      esc(flash.text) + '</div>';
    flash = null; return h;
  }
  function go(h) { if (location.hash === h) render(); else location.hash = h; }
  function cartCount() {
    return getCart().items.reduce(function (s, x) { return s + Number(x.qty || 0); }, 0);
  }

  function renderBar() {
    var u = user();
    $('#fixed-toggle').checked = FIXED();
    $('#mode-label').textContent = FIXED() ? 'Đang xem: bản đã sửa' : 'Đang xem: bản có lỗi cài sẵn';
    $('#mode-label').className = 'mode ' + (FIXED() ? 'fixed' : 'buggy');
    $('#nav-cart-count').textContent = cartCount();
    $('#nav-user').innerHTML = u
      ? '<span class="hello">Chào, ' + esc(u.name) + '</span> <button type="button" id="logout">Đăng xuất</button>'
      : '<a href="#/dang-nhap">Đăng nhập</a> <a href="#/dang-ky">Đăng ký</a>';
    var lo = $('#logout');
    if (lo) lo.onclick = function () { write('session', null); setFlash('Đã đăng xuất'); go('#/'); };
  }

  /* ---------- trang sản phẩm ---------- */
  function pageProducts(q) {
    var list = R.search(q, FIXED());
    var h = '<h2>Sản phẩm</h2><form id="search-form" class="row" role="search">' +
      '<label for="search">Tìm sản phẩm</label>' +
      '<input id="search" name="q" type="search" value="' + esc(q || '') + '" placeholder="Ví dụ: sách, bút, vé">' +
      '<button type="submit">Tìm</button></form>' + flashHtml() +
      '<p class="muted" role="status" data-testid="search-count">Tìm thấy ' + list.length + ' sản phẩm</p>' +
      '<ul class="grid" aria-label="Danh sách sản phẩm">';
    list.forEach(function (p) {
      h += '<li class="card" data-testid="product-' + p.id + '"><div class="cat">' + esc(p.category) + '</div>' +
        '<h3>' + esc(p.name) + '</h3><div class="price">' + R.fmt(p.price) + '</div>' +
        '<div class="row"><label for="qty-' + p.id + '">Số lượng</label>' +
        '<input id="qty-' + p.id + '" class="qty" type="number" min="1" max="99" value="1" aria-label="Số lượng ' + esc(p.name) + '">' +
        '<button type="button" data-add="' + p.id + '" aria-label="Thêm ' + esc(p.name) + ' vào giỏ">Thêm vào giỏ</button></div></li>';
    });
    h += '</ul>';
    if (!list.length) h += '<p>Không có sản phẩm phù hợp.</p>';
    app.innerHTML = h;
    $('#search-form').onsubmit = function (e) {
      e.preventDefault(); go('#/?q=' + encodeURIComponent($('#search').value));
    };
    app.querySelectorAll('[data-add]').forEach(function (b) {
      b.onclick = function () {
        var pid = Number(b.getAttribute('data-add'));
        var qty = $('#qty-' + pid).value;
        var err = R.validateQty(qty, FIXED());
        if (err) { setFlash(err, 'err'); return render(); }
        var r = R.addItem(getCart(), pid, Number(qty), FIXED());
        if (!r.ok) { setFlash(r.error, 'err'); return render(); }
        var rv = R.revalidate(r.cart, ctx());
        saveCart(rv.cart);
        setFlash('Đã thêm ' + qty + ' × ' + R.product(pid).name + ' vào giỏ');
        render();
      };
    });
  }

  /* ---------- giỏ hàng ---------- */
  function summaryHtml(cart) {
    var t = R.totals(cart, FIXED());
    var h = '<dl class="sum"><dt>Tạm tính</dt><dd data-testid="cart-subtotal">' + R.fmt(t.subtotal) + '</dd>';
    t.discounts.forEach(function (d) {
      h += '<dt>Giảm giá (' + esc(d.code) + ')</dt><dd data-testid="discount-' + esc(d.code) + '">-' + R.fmt(d.amount) + '</dd>';
    });
    h += '<dt>Phí vận chuyển</dt><dd data-testid="cart-shipping">' + R.fmt(t.shipping) + '</dd>' +
      '<dt class="tot">Tổng cộng</dt><dd class="tot" data-testid="cart-total">' + R.fmt(t.total) + '</dd></dl>';
    return h;
  }
  function pageCart() {
    var cart = getCart();
    var h = '<h2>Giỏ hàng</h2>' + flashHtml();
    if (!cart.items.length) {
      app.innerHTML = h + '<p>Giỏ hàng trống. <a href="#/">Xem sản phẩm</a></p>'; return;
    }
    h += '<table class="tbl"><caption class="sr">Sản phẩm trong giỏ</caption><thead><tr><th scope="col">Sản phẩm</th><th scope="col">Đơn giá</th>' +
      '<th scope="col">Số lượng</th><th scope="col">Thành tiền</th><th scope="col"><span class="sr">Thao tác</span></th></tr></thead><tbody>';
    R.totals(cart, FIXED()).lines.forEach(function (l) {
      h += '<tr data-testid="cart-line-' + l.pid + '"><td>' + esc(l.name) + '</td><td>' + R.fmt(l.price) + '</td>' +
        '<td><input class="qty" type="number" min="1" max="99" value="' + l.qty + '" data-qty="' + l.pid +
        '" aria-label="Số lượng ' + esc(l.name) + '"> <button type="button" data-upd="' + l.pid + '" aria-label="Cập nhật ' + esc(l.name) + '">Cập nhật</button></td>' +
        '<td>' + R.fmt(l.amount) + '</td><td><button type="button" class="link" data-del="' + l.pid + '" aria-label="Xoá ' + esc(l.name) + '">Xoá</button></td></tr>';
    });
    h += '</tbody></table><div class="two"><div><form id="coupon-form" class="row">' +
      '<label for="coupon">Mã giảm giá</label><input id="coupon" autocomplete="off">' +
      '<button type="submit">Áp dụng</button></form><ul class="chips" aria-label="Mã đã áp dụng">';
    cart.coupons.forEach(function (c) {
      h += '<li>' + esc(c) + ' <button type="button" class="link" data-unc="' + esc(c) + '" aria-label="Bỏ mã ' + esc(c) + '">Bỏ mã</button></li>';
    });
    h += '</ul></div><div>' + summaryHtml(cart) +
      '<button type="button" id="to-checkout" class="primary">Thanh toán</button></div></div>';
    app.innerHTML = h;
    function upd(pid) {
      var inp = app.querySelector('[data-qty="' + pid + '"]');
      var r = R.setQty(getCart(), pid, inp.value, ctx());
      if (!r.ok) { setFlash(r.error, 'err'); return render(); }
      saveCart(r.cart);
      setFlash(r.notices.length ? r.notices.join('. ') : 'Đã cập nhật số lượng', r.notices.length ? 'warn' : 'ok');
      render();
    }
    app.querySelectorAll('[data-upd]').forEach(function (b) { b.onclick = function () { upd(Number(b.getAttribute('data-upd'))); }; });
    app.querySelectorAll('[data-qty]').forEach(function (i) {
      i.onkeydown = function (e) { if (e.key === 'Enter') upd(Number(i.getAttribute('data-qty'))); };
    });
    app.querySelectorAll('[data-del]').forEach(function (b) {
      b.onclick = function () {
        var r = R.removeItem(getCart(), Number(b.getAttribute('data-del')), ctx());
        saveCart(r.cart); setFlash(r.notices.length ? r.notices.join('. ') : 'Đã xoá sản phẩm', r.notices.length ? 'warn' : 'ok'); render();
      };
    });
    app.querySelectorAll('[data-unc]').forEach(function (b) {
      b.onclick = function () { saveCart(R.removeCoupon(getCart(), b.getAttribute('data-unc'))); setFlash('Đã bỏ mã'); render(); };
    });
    $('#coupon-form').onsubmit = function (e) {
      e.preventDefault();
      var r = R.applyCoupon(getCart(), $('#coupon').value, ctx());
      if (!r.ok) { setFlash(r.error, 'err'); return render(); }
      saveCart(r.cart); setFlash(r.notice); render();
    };
    $('#to-checkout').onclick = function () {
      if (!user()) { setFlash('Đăng nhập để thanh toán', 'err'); return go('#/dang-nhap?next=thanh-toan'); }
      pendingCheckout = JSON.parse(JSON.stringify(getCart()));
      go('#/thanh-toan');
    };
  }

  /* ---------- thanh toán ---------- */
  function pageCheckout() {
    var u = user();
    if (!u) { setFlash('Đăng nhập để thanh toán', 'err'); return go('#/dang-nhap?next=thanh-toan'); }
    var src = FIXED() ? getCart() : (pendingCheckout || getCart());
    var h = '<h2>Thanh toán</h2>' + flashHtml();
    if (!src.items.length) { app.innerHTML = h + '<p>Giỏ hàng trống. <a href="#/">Xem sản phẩm</a></p>'; return; }
    h += '<div class="two"><form id="checkout-form" novalidate>' +
      '<p><label for="co-name">Họ tên người nhận</label><input id="co-name" value="' + esc(u.name) + '"></p>' +
      '<p><label for="co-phone">Số điện thoại</label><input id="co-phone" value="' + esc(u.phone) + '"></p>' +
      '<p><label for="co-address">Địa chỉ giao hàng</label><textarea id="co-address" rows="2"></textarea></p>' +
      '<fieldset><legend>Phương thức thanh toán</legend>' +
      '<label class="inline"><input type="radio" name="pay" value="cod" checked> Thanh toán khi nhận hàng (COD)</label>' +
      '<label class="inline"><input type="radio" name="pay" value="card"> Thẻ (giả lập, không trừ tiền thật)</label></fieldset>' +
      '<button type="submit" class="primary">Đặt hàng</button></form><div>' + summaryHtml(src) + '</div></div>';
    app.innerHTML = h;
    $('#checkout-form').onsubmit = function (e) {
      e.preventDefault();
      var addr = $('#co-address').value.trim();
      var name = $('#co-name').value.trim();
      var phone = $('#co-phone').value.replace(/\s/g, '');
      if (!addr || !name || !/^0\d{9}$/.test(phone)) {
        setFlash('Nhập đủ họ tên, số điện thoại 10 chữ số và địa chỉ giao hàng', 'err'); return render();
      }
      var cart;
      if (FIXED()) {
        cart = getCart();
        if (!cart.items.length) { setFlash('Giỏ hàng đã thay đổi (có thể ở tab khác). Giỏ hàng trống.', 'err'); return render(); }
        var rv = R.revalidate(cart, ctx());
        if (rv.notices.length) { saveCart(rv.cart); setFlash(rv.notices.join('. ') + '. Kiểm tra lại tổng tiền trước khi đặt.', 'warn'); return render(); }
      } else {
        cart = pendingCheckout || getCart();
      }
      var t = R.totals(cart, FIXED());
      var pay = app.querySelector('input[name=pay]:checked').value;
      var seq = read('seq', 1003);
      var order = { id: 'CG-' + seq, owner: u.email, name: name, phone: phone, address: addr,
        items: cart.items, coupons: cart.coupons, subtotal: t.subtotal, discount: t.discount,
        shipping: t.shipping, total: t.total, payment: pay, status: pay === 'card' ? 'da_thanh_toan' : 'moi',
        createdAt: new Date().toISOString() };
      var orders = read('orders', []); orders.push(order); write('orders', orders); write('seq', seq + 1);
      var once = cart.coupons.filter(function (c) { return R.COUPONS[c] && R.COUPONS[c].once; });
      if (once.length) markUsed(u.email, once);
      saveCart({ items: [], coupons: [] });
      if (FIXED()) pendingCheckout = null;
      setFlash('Đặt hàng thành công. Mã đơn ' + order.id + ', tổng ' + R.fmt(order.total));
      go('#/don-hang/' + order.id);
    };
  }

  /* ---------- đơn hàng ---------- */
  function myOrders() {
    var u = user();
    return read('orders', []).filter(function (o) { return u && o.owner === u.email; });
  }
  function pageOrders() {
    if (!user()) { setFlash('Đăng nhập để xem đơn hàng', 'err'); return go('#/dang-nhap'); }
    var list = myOrders().slice().reverse();
    var h = '<h2>Đơn hàng của tôi</h2>' + flashHtml();
    if (!list.length) { app.innerHTML = h + '<p>Chưa có đơn hàng.</p>'; return; }
    h += '<table class="tbl"><thead><tr><th scope="col">Mã đơn</th><th scope="col">Ngày đặt</th><th scope="col">Tổng</th><th scope="col">Trạng thái</th><th scope="col"><span class="sr">Xem</span></th></tr></thead><tbody>';
    list.forEach(function (o) {
      h += '<tr><td>' + o.id + '</td><td>' + new Date(o.createdAt).toLocaleDateString('vi-VN') + '</td><td>' + R.fmt(o.total) +
        '</td><td data-testid="order-status-' + o.id + '">' + R.STATUS[o.status] + '</td><td><a href="#/don-hang/' + o.id + '" aria-label="Xem đơn ' + o.id + '">Xem</a></td></tr>';
    });
    app.innerHTML = h + '</tbody></table>';
  }
  function pageOrder(id) {
    if (!user()) { setFlash('Đăng nhập để xem đơn hàng', 'err'); return go('#/dang-nhap'); }
    var o = null; myOrders().forEach(function (x) { if (x.id === id) o = x; });
    var h = '<p><a href="#/don-hang">← Đơn hàng của tôi</a></p><h2>Đơn ' + esc(id) + '</h2>' + flashHtml();
    if (!o) { app.innerHTML = h + '<p>Không tìm thấy đơn hàng.</p>'; return; }
    h += '<p>Trạng thái: <strong data-testid="order-status">' + R.STATUS[o.status] + '</strong></p>' +
      '<p class="muted">Người nhận: ' + esc(o.name) + ' · ' + esc(o.phone) + ' · ' + esc(o.address) + '</p><ul>';
    o.items.forEach(function (it) { var p = R.product(it.pid); h += '<li>' + esc(p.name) + ' × ' + it.qty + '</li>'; });
    h += '</ul><dl class="sum"><dt>Tạm tính</dt><dd>' + R.fmt(o.subtotal) + '</dd><dt>Giảm giá' +
      (o.coupons.length ? ' (' + o.coupons.join(', ') + ')' : '') + '</dt><dd>-' + R.fmt(o.discount) +
      '</dd><dt>Phí vận chuyển</dt><dd>' + R.fmt(o.shipping) + '</dd><dt class="tot">Tổng cộng</dt><dd class="tot" data-testid="order-total">' +
      R.fmt(o.total) + '</dd></dl><div class="row">';
    if (R.canCancel(o.status, FIXED())) h += '<button type="button" id="cancel-order">Huỷ đơn</button>';
    if (R.NEXT[o.status]) h += '<button type="button" id="advance" class="sim">Mô phỏng phía cửa hàng: chuyển sang "' +
      R.STATUS[R.NEXT[o.status]] + '"</button>';
    app.innerHTML = h + '</div>';
    var c = $('#cancel-order');
    if (c) c.onclick = function () { updateOrder(id, function (x) { x.status = 'da_huy'; }); setFlash('Đã huỷ đơn ' + id); render(); };
    var a = $('#advance');
    if (a) a.onclick = function () { updateOrder(id, function (x) { x.status = R.NEXT[x.status]; }); render(); };
  }
  function updateOrder(id, fn) {
    var orders = read('orders', []);
    orders.forEach(function (x) { if (x.id === id) fn(x); });
    write('orders', orders);
  }

  /* ---------- đăng nhập, đăng ký ---------- */
  function pageLogin(next) {
    app.innerHTML = '<h2>Đăng nhập</h2>' + flashHtml() + '<form id="login-form" class="form" novalidate>' +
      '<p><label for="login-email">Email</label><input id="login-email" type="email" autocomplete="username"></p>' +
      '<p><label for="login-password">Mật khẩu</label><input id="login-password" type="password" autocomplete="current-password"></p>' +
      '<button type="submit" class="primary">Đăng nhập</button></form>' +
      '<p class="muted">Tài khoản thử: an@vidu.vn / Matkhau123. Chưa có tài khoản? <a href="#/dang-ky">Đăng ký</a></p>';
    $('#login-form').onsubmit = function (e) {
      e.preventDefault();
      var em = $('#login-email').value.trim().toLowerCase(), pw = $('#login-password').value;
      var u = read('users', {})[em];
      if (!u || u.password !== pw) { setFlash('Sai email hoặc mật khẩu', 'err'); return render(); }
      write('session', em); memUsed = null;
      setFlash('Đăng nhập thành công');
      go(next === 'thanh-toan' ? '#/gio-hang' : '#/');
    };
  }
  function pageRegister() {
    var f = [['reg-name', 'name', 'Họ tên', 'text'], ['reg-email', 'email', 'Email', 'email'],
      ['reg-phone', 'phone', 'Số điện thoại', 'tel'], ['reg-password', 'password', 'Mật khẩu', 'password']];
    var h = '<h2>Đăng ký</h2>' + flashHtml() + '<form id="register-form" class="form" novalidate>';
    f.forEach(function (x) {
      h += '<p><label for="' + x[0] + '">' + x[2] + '</label><input id="' + x[0] + '" name="' + x[1] + '" type="' + x[3] +
        '" aria-describedby="' + x[0] + '-err"><span class="ferr" id="' + x[0] + '-err"></span></p>';
    });
    h += '<p class="muted">Mật khẩu 8–32 ký tự, có ít nhất 1 chữ hoa và 1 chữ số.</p><button type="submit" class="primary">Đăng ký</button></form>';
    app.innerHTML = h;
    $('#register-form').onsubmit = function (e) {
      e.preventDefault();
      var v = {}; f.forEach(function (x) { v[x[1]] = $('#' + x[0]).value; });
      var users = read('users', {});
      var errs = R.validateRegister(v, users, FIXED());
      var any = false;
      f.forEach(function (x) {
        var el = $('#' + x[0] + '-err'); el.textContent = errs[x[1]] || '';
        $('#' + x[0]).setAttribute('aria-invalid', errs[x[1]] ? 'true' : 'false');
        if (errs[x[1]]) any = true;
      });
      if (any) return;
      var em = v.email.trim().toLowerCase();
      users[em] = { email: em, name: v.name.trim(), phone: v.phone.replace(/\s/g, ''), password: v.password };
      write('users', users); write('session', em); memUsed = null;
      setFlash('Đăng ký thành công. Chào ' + v.name.trim());
      go('#/');
    };
  }

  /* ---------- chatbot mô phỏng ---------- */
  var chatLog = [];
  function pageHelp() {
    var h = '<h2>Hỗ trợ</h2><p class="note">Chatbot mô phỏng: trả lời theo luật soạn sẵn, không phải AI thật. ' +
      'Chính sách đúng nằm trong tệp chinh-sach-doi-tra.md của bộ khởi đầu.</p>' +
      '<div class="chat" id="chat-log" data-testid="chat-log" role="log" aria-live="polite">';
    if (!chatLog.length) h += '<div class="bot">Chào bạn, mình là trợ lý hỗ trợ của CodeGym Shop. Bạn có thể hỏi về đổi trả, vận chuyển, mã giảm giá, đơn hàng.</div>';
    chatLog.forEach(function (m) { h += '<div class="' + m.who + '">' + esc(m.text) + '</div>'; });
    h += '</div><form id="chat-form" class="row"><label for="chat-input">Câu hỏi của bạn</label>' +
      '<input id="chat-input" autocomplete="off"><button type="submit">Gửi</button></form>';
    app.innerHTML = h;
    var log = $('#chat-log'); log.scrollTop = log.scrollHeight;
    $('#chat-form').onsubmit = function (e) {
      e.preventDefault();
      var q = $('#chat-input').value.trim(); if (!q) return;
      chatLog.push({ who: 'me', text: q });
      chatLog.push({ who: 'bot', text: R.chatReply(q, { fixed: FIXED(), user: user(), orders: read('orders', []) }) });
      render(); var i = $('#chat-input'); if (i) i.focus();
    };
  }

  /* ---------- điều hướng ---------- */
  function render() {
    ensureSeed(); renderBar();
    var h = location.hash.replace(/^#/, '') || '/';
    var parts = h.split('?'), path = parts[0], q = new URLSearchParams(parts[1] || '');
    document.querySelectorAll('nav a[data-route]').forEach(function (a) {
      if (a.getAttribute('data-route') === path.split('/')[1]) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    var m;
    if (path === '/' || path === '') pageProducts(q.get('q'));
    else if (path === '/gio-hang') pageCart();
    else if (path === '/thanh-toan') pageCheckout();
    else if (path === '/don-hang') pageOrders();
    else if ((m = path.match(/^\/don-hang\/(CG-\d+)$/))) pageOrder(m[1]);
    else if (path === '/dang-nhap') pageLogin(q.get('next'));
    else if (path === '/dang-ky') pageRegister();
    else if (path === '/ho-tro') pageHelp();
    else app.innerHTML = '<h2>Không tìm thấy trang</h2><p><a href="#/">Về trang sản phẩm</a></p>';
    renderBar();
  }

  $('#fixed-toggle').onchange = function () {
    write('fixed', this.checked); memCart = null; memUsed = null; pendingCheckout = null;
    if (location.search) history.replaceState(null, '', location.pathname + location.hash);
    render();
  };
  $('#reset').onclick = function () {
    var f = read('fixed', false);
    Object.keys(localStorage).forEach(function (k) { if (k.indexOf(K) === 0) localStorage.removeItem(k); });
    write('fixed', f); memCart = null; memUsed = null; pendingCheckout = null; chatLog = [];
    setFlash('Đã xoá dữ liệu thử, ứng dụng về trạng thái ban đầu'); go('#/');
  };
  window.addEventListener('hashchange', render);
  /* Bản đã sửa: tab khác đổi dữ liệu thì tải lại. */
  window.addEventListener('storage', function (e) {
    if (FIXED() && e.key && e.key.indexOf(K) === 0) render();
  });
  render();
})();
