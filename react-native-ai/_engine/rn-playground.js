/* RN Playground: chạy code React Native (qua react-native-web) trong khung điện thoại.
   Trang dùng: <div class="rnpg" data-title="..." data-hint="..."></div>
   <script type="text/plain" id="rnpg-code">...code...</script>
   rồi nạp rn-runtime.js và tệp này. Mô hình chạy trên web: gần giống trên điện thoại, không giống hoàn toàn. */
(function () {
  var L = window.RNPG_LIB, React = L.React, RN = L.RN;
  var host = document.querySelector('.rnpg');
  var codeEl = document.getElementById('rnpg-code');
  var original = (codeEl ? codeEl.textContent : '').replace(/^\n/, '').replace(/\s+$/, '') + '\n';
  var h = React.createElement;

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  var title = host.getAttribute('data-title') || 'React Native Playground';
  var hint = host.getAttribute('data-hint') || 'Sửa code bên trái rồi bấm ▶ Chạy để xem kết quả trong khung điện thoại.';

  var head = el('div', 'rnpg-head');
  head.appendChild(el('div', 'rnpg-title', title));
  head.appendChild(el('div', 'rnpg-hint', hint));
  var wrap = el('div', 'rnpg-wrap');
  var left = el('div', 'rnpg-left');
  var bar = el('div', 'rnpg-bar');
  var runBtn = el('button', 'rnpg-run', '▶ Chạy');
  var resetBtn = el('button', 'rnpg-reset', '↺ Đặt lại code');
  var fileLbl = el('span', 'rnpg-file', 'App.js');
  bar.appendChild(fileLbl); bar.appendChild(resetBtn); bar.appendChild(runBtn);
  var ta = el('textarea', 'rnpg-code');
  ta.spellcheck = false; ta.value = original; ta.setAttribute('aria-label', 'Code React Native');
  var logBox = el('div', 'rnpg-log');
  var logHead = el('div', 'rnpg-loghead', 'Console');
  var logBody = el('pre', 'rnpg-logbody');
  logBox.appendChild(logHead); logBox.appendChild(logBody);
  left.appendChild(bar); left.appendChild(ta); left.appendChild(logBox);
  var right = el('div', 'rnpg-right');
  var phone = el('div', 'rnpg-phone');
  var notch = el('div', 'rnpg-notch');
  var screen = el('div', 'rnpg-screen');
  var mount = el('div', 'rnpg-mount');
  var errBox = el('div', 'rnpg-error');
  screen.appendChild(mount); screen.appendChild(errBox);
  phone.appendChild(notch); phone.appendChild(screen);
  right.appendChild(phone);
  right.appendChild(el('div', 'rnpg-note', 'Chạy bằng react-native-web trong trình duyệt: gần giống trên điện thoại, không giống hoàn toàn.'));
  wrap.appendChild(left); wrap.appendChild(right);
  host.appendChild(head); host.appendChild(wrap);

  ta.addEventListener('keydown', function (e) {
    if (e.key === 'Tab') { e.preventDefault(); var s = ta.selectionStart, en = ta.selectionEnd; ta.value = ta.value.slice(0, s) + '  ' + ta.value.slice(en); ta.selectionStart = ta.selectionEnd = s + 2; }
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); run(); }
  });

  function fmt(v) {
    if (typeof v === 'string') return v;
    try { return JSON.stringify(v); } catch (x) { return String(v); }
  }
  function log(kind, args) {
    var line = el('div', 'rnpg-line rnpg-' + kind, Array.prototype.map.call(args, fmt).join(' '));
    logBody.appendChild(line); logBody.scrollTop = logBody.scrollHeight;
  }
  var userConsole = {
    log: function () { log('log', arguments); }, info: function () { log('log', arguments); },
    warn: function () { log('warn', arguments); }, error: function () { log('err', arguments); }
  };

  // Hộp thoại Alert vẽ ngay trong khung điện thoại (react-native-web không có Alert thật).
  var alertLayer = el('div', 'rnpg-alert');
  screen.appendChild(alertLayer);
  var Alert = {
    alert: function (t, m, buttons) {
      alertLayer.innerHTML = '';
      var box = el('div', 'rnpg-alertbox');
      box.appendChild(el('div', 'rnpg-alerttitle', t || ''));
      if (m) box.appendChild(el('div', 'rnpg-alertmsg', m));
      var row = el('div', 'rnpg-alertrow');
      (buttons && buttons.length ? buttons : [{ text: 'OK' }]).forEach(function (b) {
        var btn = el('button', 'rnpg-alertbtn' + (b.style === 'destructive' ? ' rnpg-destr' : ''), b.text || 'OK');
        btn.onclick = function () { alertLayer.style.display = 'none'; if (b.onPress) b.onPress(); };
        row.appendChild(btn);
      });
      box.appendChild(row); alertLayer.appendChild(box); alertLayer.style.display = 'flex';
    }
  };
  var RNx = Object.assign({}, RN, { Alert: Alert });
  var ICON = { home: '⌂', cart: '🛒', 'cart-outline': '🛒', search: '⌕', star: '★', 'star-outline': '☆', heart: '♥', 'heart-outline': '♡', chatbubble: '💬', 'chatbubble-outline': '💬', 'chatbubbles-outline': '💬', add: '+', remove: '−', close: '×', trash: '🗑', 'trash-outline': '🗑', 'arrow-back': '←', 'chevron-forward': '›', 'chevron-back': '‹', call: '☎', share: '⤴', 'share-outline': '⤴', send: '➤', camera: '📷', image: '🖼', person: '👤', 'person-outline': '👤', grid: '▦', list: '☰', checkmark: '✓', pricetag: '🏷' };
  function Icon(p) { return h(RN.Text, { style: { fontSize: p.size || 20, color: p.color || '#222' } }, ICON[p.name] || '•'); }
  var MODS = {
    'react': React,
    'react-native': RNx,
    'react-native-safe-area-context': {
      SafeAreaView: function (p) { return h(RN.View, Object.assign({}, p, { style: [{ flex: 1, paddingTop: 24 }, p.style] })); },
      SafeAreaProvider: function (p) { return p.children; },
      useSafeAreaInsets: function () { return { top: 24, bottom: 0, left: 0, right: 0 }; }
    },
    'expo-status-bar': { StatusBar: function () { return null; } },
    'expo-image': { Image: function (p) { var q = Object.assign({}, p); if (q.contentFit) { q.resizeMode = q.contentFit; delete q.contentFit; } return h(RN.Image, q); } },
    '@expo/vector-icons': { Ionicons: Icon, MaterialIcons: Icon, FontAwesome: Icon }
  };
  function req(name) {
    if (MODS[name]) return MODS[name];
    throw new Error('Playground không có thư viện "' + name + '". Thư viện dùng được: ' + Object.keys(MODS).join(', ') + '. Hãy chạy ví dụ này trong dự án Expo trên máy.');
  }

  var Boundary = (function () {
    function B(p) { React.Component.call(this, p); this.state = { e: null }; }
    B.prototype = Object.create(React.Component.prototype);
    B.getDerivedStateFromError = function (e) { return { e: e }; };
    B.prototype.componentDidCatch = function (e) { showError(e); };
    B.prototype.render = function () { return this.state.e ? null : this.props.children; };
    return B;
  })();

  var root = null;
  function showError(e) { errBox.textContent = 'Lỗi: ' + (e && e.message ? e.message : String(e)); errBox.style.display = 'block'; }
  function run() {
    errBox.style.display = 'none'; alertLayer.style.display = 'none'; logBody.textContent = '';
    if (root) { root.unmount(); root = null; }
    mount.innerHTML = '';
    var out;
    try {
      out = L.transform(ta.value, { transforms: ['jsx', 'imports'], production: true, jsxRuntime: 'classic' }).code;
    } catch (e) { showError(new Error('Cú pháp: ' + e.message)); return; }
    var module = { exports: {} };
    try {
      new Function('require', 'module', 'exports', 'React', 'console', out)(req, module, module.exports, React, userConsole);
    } catch (e) { showError(e); return; }
    var App = module.exports.default || module.exports.App;
    if (typeof App !== 'function') { showError(new Error('Không thấy component để chạy: cần "export default function App()".')); return; }
    root = L.ReactDOMClient.createRoot(mount);
    root.render(h(Boundary, null, h(RN.View, { style: { flex: 1 } }, h(App))));
  }
  runBtn.onclick = run;
  resetBtn.onclick = function () { ta.value = original; run(); };
  window.addEventListener('error', function (e) { if (e && e.error) showError(e.error); });
  run();
})();
