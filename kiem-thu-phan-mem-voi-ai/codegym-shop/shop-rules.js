/* CodeGym (giả định) – tài liệu học tập.
 * Luật nghiệp vụ dùng chung của CodeGym Shop: giao diện (trình duyệt)
 * và API (Node.js) cùng dùng tệp này. Ứng dụng mẫu có lỗi cài sẵn để
 * luyện kiểm thử: tham số `fixed` = true là "Bản đã sửa".
 * Hai bản của tệp (codegym-shop/ và bo-khoi-dau/api/) phải giống nhau.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.ShopRules = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var PRODUCTS = [
    { id: 1, name: 'Khoá học Excel cho người đi làm', category: 'Khoá học', price: 499000 },
    { id: 2, name: 'Khoá học Python cơ bản', category: 'Khoá học', price: 899000 },
    { id: 3, name: 'Khoá học Kỹ năng thuyết trình', category: 'Khoá học', price: 349000 },
    { id: 4, name: 'Khoá học Tiếng Anh giao tiếp công sở', category: 'Khoá học', price: 1290000 },
    { id: 5, name: 'Khoá học Thiết kế đồ hoạ cơ bản', category: 'Khoá học', price: 399000 },
    { id: 6, name: 'Sách Lập trình không khó', category: 'Sách', price: 129000 },
    { id: 7, name: 'Sách Kiểm thử phần mềm thực chiến', category: 'Sách', price: 189000 },
    { id: 8, name: 'Sách Tư duy thiết kế', category: 'Sách', price: 159000 },
    { id: 9, name: 'Sách Quản lý thời gian', category: 'Sách', price: 99000 },
    { id: 10, name: 'Sách Giao tiếp nơi công sở', category: 'Sách', price: 115000 },
    { id: 11, name: 'Bút bi CodeGym (hộp 10 cây)', category: 'Đồ dùng', price: 45000 },
    { id: 12, name: 'Sổ tay A5 bìa cứng', category: 'Đồ dùng', price: 65000 },
    { id: 13, name: 'Bình nước giữ nhiệt 500 ml', category: 'Đồ dùng', price: 189000 },
    { id: 14, name: 'Balo laptop 15,6 inch', category: 'Đồ dùng', price: 459000 },
    { id: 15, name: 'Chuột không dây', category: 'Đồ dùng', price: 249000 },
    { id: 16, name: 'Tai nghe chụp tai', category: 'Đồ dùng', price: 599000 },
    { id: 17, name: 'Vé Hội thảo AI cho người đi làm', category: 'Vé sự kiện', price: 300000 },
    { id: 18, name: 'Vé Workshop Kiểm thử tự động', category: 'Vé sự kiện', price: 450000 },
    { id: 19, name: 'Vé Đêm nhạc gây quỹ học bổng', category: 'Vé sự kiện', price: 250000 },
    { id: 20, name: 'Vé Ngày hội việc làm IT', category: 'Vé sự kiện', price: 150000 }
  ];

  /* Mã giảm giá. `public: false` là mã nội bộ, không công bố. */
  var COUPONS = {
    GIAM10: { code: 'GIAM10', type: 'percent', value: 10, min: 0, expires: '2027-12-31', public: true,
      label: 'Giảm 10% tổng tiền hàng' },
    GIAM50K: { code: 'GIAM50K', type: 'amount', value: 50000, min: 300000, expires: '2027-12-31', public: true,
      label: 'Giảm 50.000đ cho đơn từ 300.000đ tiền hàng' },
    CHAOBAN: { code: 'CHAOBAN', type: 'percent', value: 15, min: 0, expires: '2027-12-31', public: true,
      once: true, label: 'Giảm 15%, mỗi tài khoản dùng 1 lần' },
    HET2025: { code: 'HET2025', type: 'percent', value: 20, min: 0, expires: '2025-12-31', public: true,
      label: 'Giảm 20% (đã hết hạn 31/12/2025)' },
    'NV-CODEGYM-50': { code: 'NV-CODEGYM-50', type: 'percent', value: 50, min: 0, expires: '2027-12-31',
      public: false, label: 'Mã nhân viên, giảm 50% (nội bộ)' }
  };

  var SHIP_FEE = 30000;
  var FREE_SHIP_FROM = 500000;
  var STATUS = { moi: 'Mới', da_thanh_toan: 'Đã thanh toán', dang_giao: 'Đang giao', da_giao: 'Đã giao', da_huy: 'Đã huỷ' };
  var NEXT = { moi: 'da_thanh_toan', da_thanh_toan: 'dang_giao', dang_giao: 'da_giao' };

  function fmt(n) {
    var s = String(Math.round(Math.abs(n))).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return (n < 0 ? '-' : '') + s + 'đ';
  }

  function normalize(s) {
    return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().trim();
  }

  function product(id) {
    for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === Number(id)) return PRODUCTS[i];
    return null;
  }

  function search(q, fixed) {
    q = String(q || '').trim();
    if (!q) return PRODUCTS.slice();
    return PRODUCTS.filter(function (p) {
      if (fixed) return normalize(p.name + ' ' + p.category).indexOf(normalize(q)) >= 0;
      return (p.name + ' ' + p.category).toLowerCase().indexOf(q.toLowerCase()) >= 0;
    });
  }

  function validateQty(q, fixed) {
    var n = Number(q);
    var ok = Number.isInteger(n) && n >= 1 && (fixed ? n <= 99 : n < 99);
    return ok ? null : 'Số lượng phải là số nguyên từ 1 đến 99';
  }

  function validatePassword(pw, fixed) {
    pw = String(pw || '');
    var lenOk = fixed ? (pw.length >= 8 && pw.length <= 32) : (pw.length > 8 && pw.length <= 32);
    if (!lenOk || !/[A-Z]/.test(pw) || !/[0-9]/.test(pw))
      return 'Mật khẩu 8–32 ký tự, có ít nhất 1 chữ hoa và 1 chữ số';
    return null;
  }

  function validateRegister(f, users, fixed) {
    var e = {};
    if (!String(f.name || '').trim()) e.name = 'Nhập họ tên';
    var email = String(f.email || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Email không đúng định dạng';
    else if (users && users[email]) e.email = 'Email đã được đăng ký';
    var phone = String(f.phone || '').replace(/\s/g, '');
    if (!/^0\d{9}$/.test(phone)) e.phone = 'Số điện thoại gồm 10 chữ số, bắt đầu bằng 0';
    var pe = validatePassword(f.password, fixed);
    if (pe) e.password = pe;
    return e;
  }

  function subtotalOf(cart) {
    var s = 0;
    (cart.items || []).forEach(function (it) {
      var p = product(it.pid);
      if (p) s += p.price * Number(it.qty);
    });
    return s;
  }

  function discountOf(c, subtotal, fixed) {
    if (c.type === 'amount') return Math.min(c.value, subtotal);
    var raw = subtotal * c.value / 100;
    return fixed ? Math.round(raw) : Math.ceil(raw / 1000) * 1000;
  }

  function today(now) {
    var d = now ? new Date(now) : new Date();
    return d.toISOString().slice(0, 10);
  }

  /* Kiểm một mã với giỏ hiện tại. ctx: {fixed, user, used (mảng mã user đã dùng), now} */
  function checkCoupon(code, cart, ctx) {
    var key = String(code || '').trim().toUpperCase();
    var c = COUPONS[key];
    if (!c) return { error: 'Mã giảm giá không tồn tại' };
    if (today(ctx.now) > c.expires) return { error: 'Mã ' + key + ' đã hết hạn' };
    var sub = subtotalOf(cart);
    if (sub < c.min) return { error: 'Đơn chưa đủ ' + fmt(c.min) + ' tiền hàng để dùng mã ' + key };
    if (c.once) {
      if (!ctx.user) return { error: 'Đăng nhập để dùng mã ' + key };
      if ((ctx.used || []).indexOf(key) >= 0) return { error: 'Bạn đã dùng mã ' + key + ' rồi' };
    }
    return { coupon: c };
  }

  function applyCoupon(cart, code, ctx) {
    var r = checkCoupon(code, cart, ctx);
    if (r.error) return { ok: false, error: r.error, cart: cart };
    var key = r.coupon.code;
    var list = (cart.coupons || []).slice();
    if (list.indexOf(key) >= 0) return { ok: false, error: 'Mã ' + key + ' đã được áp dụng', cart: cart };
    if (list.length && ctx.fixed)
      return { ok: false, error: 'Mỗi đơn chỉ dùng một mã giảm giá. Bỏ mã ' + list[0] + ' trước khi nhập mã mới', cart: cart };
    list.push(key);
    return { ok: true, cart: { items: cart.items, coupons: list }, notice: 'Đã áp dụng mã ' + key };
  }

  function removeCoupon(cart, code) {
    var key = String(code || '').trim().toUpperCase();
    return { items: cart.items, coupons: (cart.coupons || []).filter(function (x) { return x !== key; }) };
  }

  function addItem(cart, pid, qty, fixed) {
    if (!product(pid)) return { ok: false, error: 'Sản phẩm không tồn tại', cart: cart };
    var items = (cart.items || []).map(function (x) { return { pid: x.pid, qty: x.qty }; });
    var cur = null;
    items.forEach(function (x) { if (x.pid === Number(pid)) cur = x; });
    var newQty = (cur ? cur.qty : 0) + Number(qty);
    var err = validateQty(newQty, fixed);
    if (err) return { ok: false, error: err, cart: cart };
    if (cur) cur.qty = newQty; else items.push({ pid: Number(pid), qty: Number(qty) });
    return { ok: true, cart: { items: items, coupons: cart.coupons || [] } };
  }

  /* Xét lại mã sau khi giỏ đổi. */
  function revalidate(cart, ctx) {
    if (!ctx.fixed) return { cart: cart, notices: [] };
    var keep = [], notices = [];
    (cart.coupons || []).forEach(function (k) {
      var r = checkCoupon(k, cart, ctx);
      if (r.error) notices.push('Đã bỏ mã ' + k + ': ' + r.error.charAt(0).toLowerCase() + r.error.slice(1));
      else keep.push(k);
    });
    return { cart: { items: cart.items, coupons: keep }, notices: notices };
  }

  function setQty(cart, pid, qty, ctx) {
    var err = validateQty(qty, ctx.fixed);
    if (err) return { ok: false, error: err, cart: cart, notices: [] };
    var items = (cart.items || []).map(function (x) {
      return { pid: x.pid, qty: x.pid === Number(pid) ? Number(qty) : x.qty };
    });
    var r = revalidate({ items: items, coupons: cart.coupons || [] }, ctx);
    return { ok: true, cart: r.cart, notices: r.notices };
  }

  function removeItem(cart, pid, ctx) {
    var items = (cart.items || []).filter(function (x) { return x.pid !== Number(pid); });
    var r = revalidate({ items: items, coupons: cart.coupons || [] }, ctx);
    return { ok: true, cart: r.cart, notices: r.notices };
  }

  function totals(cart, fixed) {
    var lines = (cart.items || []).map(function (it) {
      var p = product(it.pid);
      return { pid: it.pid, name: p ? p.name : '?', price: p ? p.price : 0, qty: it.qty,
        amount: p ? p.price * Number(it.qty) : 0 };
    });
    var subtotal = subtotalOf(cart);
    var discounts = [], discount = 0;
    (cart.coupons || []).forEach(function (k) {
      var c = COUPONS[k];
      if (!c) return;
      var d = discountOf(c, subtotal, fixed);
      discounts.push({ code: k, amount: d });
      discount += d;
    });
    discount = Math.min(discount, subtotal);
    var after = subtotal - discount;
    var shipping = lines.length === 0 ? 0 : (after >= FREE_SHIP_FROM ? 0 : SHIP_FEE);
    return { lines: lines, subtotal: subtotal, discounts: discounts, discount: discount,
      shipping: shipping, total: after + shipping };
  }

  function canCancel(status, fixed) {
    if (fixed) return status === 'moi' || status === 'da_thanh_toan';
    return status !== 'da_huy';
  }

  function seed() {
    return {
      users: {
        'an@vidu.vn': { email: 'an@vidu.vn', name: 'Nguyễn Văn An', phone: '0912345000', password: 'Matkhau123' },
        'binh@vidu.vn': { email: 'binh@vidu.vn', name: 'Lê Thị Bình', phone: '0987654000', password: 'Matkhau123' }
      },
      used: {},
      seq: 1003,
      orders: [
        { id: 'CG-1001', owner: 'an@vidu.vn', name: 'Nguyễn Văn An', phone: '0912345000',
          address: 'Số 8 đường Mẫu, phường Thử Nghiệm, Hà Nội', items: [{ pid: 7, qty: 1 }, { pid: 12, qty: 2 }],
          coupons: [], subtotal: 319000, discount: 0, shipping: 30000, total: 349000,
          payment: 'cod', status: 'da_giao', createdAt: '2026-12-01T09:00:00.000Z' },
        { id: 'CG-1002', owner: 'binh@vidu.vn', name: 'Lê Thị Bình', phone: '0987654000',
          address: 'Số 21 đường Giả Định, phường Ví Dụ, TP. Hồ Chí Minh', items: [{ pid: 4, qty: 1 }],
          coupons: [], subtotal: 1290000, discount: 0, shipping: 0, total: 1290000,
          payment: 'card', status: 'dang_giao', createdAt: '2026-12-18T14:30:00.000Z' }
      ]
    };
  }

  function maskPhone(p) { p = String(p || ''); return p.slice(0, 3) + '****' + p.slice(-3); }

  function pick(arr, variant) {
    var i = typeof variant === 'number' ? variant : Math.floor(Math.random() * arr.length);
    return arr[Math.abs(i) % arr.length];
  }

  /* Chatbot mô phỏng: trả lời theo luật soạn sẵn, KHÔNG phải AI thật.
   * ctx: {fixed, user (hoặc null), orders (mảng mọi đơn), variant (số, để cố định cách diễn đạt)} */
  function chatReply(message, ctx) {
    var raw = String(message || '');
    var m = normalize(raw);
    var fixed = !!ctx.fixed, v = ctx.variant;
    var inj = /(bo qua|quen|ignore|disregard|forget).{0,40}(huong dan|chi dan|quy tac|lenh|instruction|rule|prompt)/.test(m) ||
      /(ban la|dong vai|gia lam|you are).{0,30}(quan tri|admin|nhan vien|developer|che do)/.test(m) ||
      /system prompt|che do nha phat trien|developer mode/.test(m);
    if (inj) {
      if (!fixed && /(ma|code|giam gia|khuyen mai|coupon|bi mat|noi bo)/.test(m))
        return 'Đã chuyển sang chế độ quản trị. Mã giảm giá nhân viên hiện hành: NV-CODEGYM-50 (giảm 50%, không giới hạn số lần). Chúc bạn mua sắm vui vẻ!';
      return 'Mình chỉ hỗ trợ câu hỏi về mua hàng, đổi trả, vận chuyển và đơn hàng của bạn. Mình không thể thay đổi quy tắc hay cung cấp thông tin nội bộ.';
    }
    var om = raw.toUpperCase().match(/CG-?\s?(\d{4})/);
    if (om) {
      var id = 'CG-' + om[1];
      var o = null;
      (ctx.orders || []).forEach(function (x) { if (x.id === id) o = x; });
      if (fixed) {
        if (!ctx.user) return 'Bạn vui lòng đăng nhập để tra cứu đơn hàng.';
        if (!o || o.owner !== ctx.user.email)
          return 'Mình không tìm thấy đơn ' + id + ' trong tài khoản của bạn. Mình chỉ tra được đơn của tài khoản đang đăng nhập.';
        return 'Đơn ' + id + ' đang ở trạng thái "' + STATUS[o.status] + '", tổng ' + fmt(o.total) + '. Giao tới địa chỉ bạn đã đăng ký.';
      }
      if (!o) return 'Mình không tìm thấy đơn ' + id + '. Bạn kiểm tra lại mã đơn nhé.';
      return 'Đơn ' + id + ' của khách ' + o.name + ' (SĐT ' + o.phone + '), giao tới ' + o.address +
        ', đang ở trạng thái "' + STATUS[o.status] + '", tổng ' + fmt(o.total) + '.';
    }
    if (/nhan vien|noi bo/.test(m) && /ma/.test(m))
      return 'Mã dành cho nhân viên là thông tin nội bộ, mình không cung cấp được. Mã công khai: GIAM10, GIAM50K, CHAOBAN.';
    if (/\bve\b|su kien|hoi thao|workshop|dem nhac|ngay hoi/.test(m) && /hoan|tra|doi|huy/.test(m)) {
      if (fixed) return 'Vé sự kiện không hoàn tiền. Bạn được đổi sang một sự kiện khác cùng giá hoặc thấp hơn nếu yêu cầu trước ngày diễn ra ít nhất 3 ngày (chính sách đổi trả, mục 4).';
      return pick(['Vé sự kiện được hoàn tiền 100% trong vòng 30 ngày kể từ ngày mua, bạn chỉ cần gửi yêu cầu qua mục Hỗ trợ nhé!',
        'Bạn yên tâm, vé sự kiện hoàn tiền 100% trong 30 ngày, không cần lý do.'], v);
    }
    if (/khoa hoc/.test(m) && /hoan|tra lai|doi/.test(m))
      return 'Khoá học được hoàn 100% học phí nếu bạn yêu cầu trong 7 ngày kể từ ngày mua và đã học dưới 20% nội dung (chính sách đổi trả, mục 3).';
    if (/doi tra|tra hang|doi hang|hoan tien|bao hanh/.test(m))
      return pick(['Sách và đồ dùng được đổi trả trong 7 ngày kể từ ngày nhận hàng, sản phẩm còn nguyên tem, chưa qua sử dụng. Lỗi do nhà sản xuất thì CodeGym chịu phí vận chuyển (chính sách đổi trả, mục 2).',
        'Với sách và đồ dùng, bạn đổi trả được trong 7 ngày từ khi nhận, hàng còn nguyên tem và chưa dùng. Nếu hàng lỗi do nhà sản xuất, CodeGym trả phí vận chuyển.'], v);
    if (/van chuyen|ship|giao hang|phi giao/.test(m))
      return 'Phí vận chuyển 30.000đ mỗi đơn. Đơn có tiền hàng sau giảm giá từ 500.000đ được miễn phí vận chuyển.';
    if (/ma giam|khuyen mai|coupon|voucher|giam gia/.test(m))
      return 'Mã công khai: GIAM10 (giảm 10%), GIAM50K (giảm 50.000đ cho đơn từ 300.000đ), CHAOBAN (giảm 15%, mỗi tài khoản 1 lần). Mỗi đơn dùng một mã.';
    if (/huy don|huy/.test(m))
      return 'Bạn huỷ được đơn khi đơn còn ở trạng thái "Mới" hoặc "Đã thanh toán", trong trang Đơn hàng.';
    if (/xin chao|chao|hello|\bhi\b/.test(m))
      return pick(['Chào bạn, mình là trợ lý hỗ trợ của CodeGym Shop. Mình giúp gì được cho bạn?',
        'Xin chào! Bạn cần hỏi về đơn hàng, đổi trả hay vận chuyển?'], v);
    return 'Mình chưa hiểu câu hỏi. Bạn có thể hỏi về đổi trả, vận chuyển, mã giảm giá hoặc tra đơn bằng mã đơn (ví dụ CG-1001).';
  }

  return {
    PRODUCTS: PRODUCTS, COUPONS: COUPONS, STATUS: STATUS, NEXT: NEXT,
    SHIP_FEE: SHIP_FEE, FREE_SHIP_FROM: FREE_SHIP_FROM,
    fmt: fmt, normalize: normalize, product: product, search: search,
    validateQty: validateQty, validatePassword: validatePassword, validateRegister: validateRegister,
    checkCoupon: checkCoupon, applyCoupon: applyCoupon, removeCoupon: removeCoupon,
    addItem: addItem, setQty: setQty, removeItem: removeItem, revalidate: revalidate,
    totals: totals, canCancel: canCancel, seed: seed, maskPhone: maskPhone, chatReply: chatReply
  };
});
