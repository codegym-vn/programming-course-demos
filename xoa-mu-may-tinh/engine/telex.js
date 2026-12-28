/* telex.js: bộ chuyển gõ Telex viết bằng JS thuần (agent A, khoá MTW). Không phụ thuộc thư viện ngoài.
   Quy tắc theo bảng Telex của bộ gõ tiếng Việt trong Windows:
   aa=â aw=ă ee=ê oo=ô ow=ơ uw=ư (uow=ươ) dd=đ, w đứng riêng sau phụ âm = ư;
   s=sắc f=huyền r=hỏi x=ngã j=nặng, z=xoá dấu; gõ lại phím dấu lần nữa thì bỏ dấu và hiện chữ đó (ass -> as).
   Dấu đặt theo kiểu mới (hoá, khoẻ, thuỷ), tự dời đúng chỗ khi gõ thêm chữ (hofa -> hoà).
   API: Telex.key(word, ch) -> word mới sau khi gõ phím ch vào cuối từ word
        Telex.convert(text)  -> chuyển cả một chuỗi gõ không dấu kiểu Telex (dùng cho kiểm thử)
        Telex.isLetter(ch) */
(function (root) {
  var TONES = ['', 's', 'f', 'r', 'x', 'j']; // 0 không dấu, 1 sắc, 2 huyền, 3 hỏi, 4 ngã, 5 nặng
  var V = {
    'a': 'aáàảãạ', 'ă': 'ăắằẳẵặ', 'â': 'âấầẩẫậ', 'e': 'eéèẻẽẹ', 'ê': 'êếềểễệ',
    'i': 'iíìỉĩị', 'o': 'oóòỏõọ', 'ô': 'ôốồổỗộ', 'ơ': 'ơớờởỡợ', 'u': 'uúùủũụ', 'ư': 'ưứừửữự', 'y': 'yýỳỷỹỵ'
  };
  var REV = {}; // ký tự có dấu -> [gốc, thanh]
  Object.keys(V).forEach(function (b) { for (var t = 0; t < 6; t++) REV[V[b][t]] = [b, t]; });
  var HAT = { 'â': 1, 'ă': 1, 'ê': 1, 'ô': 1, 'ơ': 1, 'ư': 1 };
  function isVowelBase(b) { return !!V[b]; }
  function parse(ch) { // -> {b, t, up}
    var lo = ch.toLowerCase(), up = ch !== lo;
    if (REV[lo]) return { b: REV[lo][0], t: REV[lo][1], up: up };
    return { b: lo, t: 0, up: up };
  }
  function show(c) {
    var s = V[c.b] ? V[c.b][c.t] : c.b;
    return c.up ? s.toUpperCase() : s;
  }
  function isLetter(ch) {
    if (!ch || ch.length !== 1) return false;
    var lo = ch.toLowerCase();
    return (lo >= 'a' && lo <= 'z') || !!REV[lo] || lo === 'đ';
  }
  // Tìm cụm nguyên âm cuối cùng: trả [đầu, cuối) theo chỉ số trong mảng ký tự
  function cluster(cs) {
    var end = -1, start = -1;
    for (var i = cs.length - 1; i >= 0; i--) {
      if (isVowelBase(cs[i].b)) { if (end < 0) end = i + 1; start = i; }
      else if (end >= 0) break;
    }
    if (start < 0) return null;
    // qu: u thuộc phụ âm; gi + nguyên âm khác: i thuộc phụ âm
    if (start > 0 && cs[start - 1].b === 'q' && cs[start].b === 'u' && end - start > 1) start++;
    else if (start > 0 && cs[start - 1].b === 'g' && cs[start].b === 'i' && end - start > 1) start++;
    return [start, end];
  }
  function tonePos(cs) {
    var c = cluster(cs); if (!c) return -1;
    var s = c[0], e = c[1], n = e - s, hasFinal = e < cs.length;
    // ươ: dấu ở ơ; nguyên âm có mũ/móc/trăng nhận dấu
    for (var i = s; i < e; i++) if (cs[i].b === 'ơ') return i;
    for (i = s; i < e; i++) if (HAT[cs[i].b]) return i;
    if (n === 1) return s;
    if (n >= 3) return s + 1;
    if (hasFinal) return s + 1;
    var pair = cs[s].b + cs[s + 1].b;
    if (pair === 'oa' || pair === 'oe' || pair === 'uy') return s + 1; // kiểu mới: hoá, khoẻ, thuỷ
    return s;
  }
  function getTone(cs) { for (var i = 0; i < cs.length; i++) if (cs[i].t) return cs[i].t; return 0; }
  function place(cs, t) {
    cs.forEach(function (c) { c.t = 0; });
    if (!t) return true;
    var p = tonePos(cs); if (p < 0) return false;
    cs[p].t = t; return true;
  }
  function str(cs) { return cs.map(show).join(''); }
  function key(word, ch) {
    var cs = Array.prototype.map.call(word, parse);
    var lo = ch.toLowerCase(), up = ch !== lo, tone = getTone(cs);
    function lit() { cs.push({ b: lo, t: 0, up: up }); place(cs, tone); return str(cs); }
    var ti = TONES.indexOf(lo);
    if (ti > 0) {
      if (tonePos(cs) < 0) return lit();
      if (tone === ti) { place(cs, 0); tone = 0; return lit(); } // gõ lại dấu: bỏ dấu, hiện chữ
      place(cs, ti); return str(cs);
    }
    if (lo === 'z') {
      if (tone) { place(cs, 0); return str(cs); }
      return lit();
    }
    var cl = cluster(cs), i;
    if (lo === 'a' || lo === 'e' || lo === 'o') {
      var hat = { a: 'â', e: 'ê', o: 'ô' }[lo];
      if (cl) {
        for (i = cl[1] - 1; i >= cl[0]; i--) {
          if (cs[i].b === lo) { cs[i].b = hat; place(cs, tone); return str(cs); }
          if (cs[i].b === hat) { cs[i].b = lo; cs.push({ b: lo, t: 0, up: up }); place(cs, tone); return str(cs); }
        }
      }
      return lit();
    }
    if (lo === 'w') {
      if (cl) {
        var s = cl[0], e = cl[1];
        // ư + ơ đã có (ươ) + w: trả lại uow
        for (i = s; i < e - 1; i++) if (cs[i].b === 'ư' && cs[i + 1].b === 'ơ') { cs[i].b = 'u'; cs[i + 1].b = 'o'; cs.push({ b: 'w', t: 0, up: up }); place(cs, tone); return str(cs); }
        for (i = s; i < e - 1; i++) if ((cs[i].b === 'u' || cs[i].b === 'ư') && (cs[i + 1].b === 'o' || cs[i + 1].b === 'ơ')) { cs[i].b = 'ư'; cs[i + 1].b = 'ơ'; place(cs, tone); return str(cs); }
        for (i = e - 1; i >= s; i--) {
          var b = cs[i].b, m = { u: 'ư', o: 'ơ', a: 'ă' }[b];
          if (m) { cs[i].b = m; place(cs, tone); return str(cs); }
          var back = { 'ư': 'u', 'ơ': 'o', 'ă': 'a' }[b];
          if (back) { cs[i].b = back; cs.push({ b: 'w', t: 0, up: up }); place(cs, tone); return str(cs); }
        }
      }
      // w đứng riêng (sau phụ âm hoặc đầu từ) thành ư; gõ w lần nữa thành w
      var last = cs[cs.length - 1];
      if (last && last.b === 'ư' && last.fromW) { last.b = 'w'; return str(cs); }
      if (!cl || cl[1] < cs.length) {
        var c = { b: 'ư', t: 0, up: up, fromW: true }; cs.push(c); place(cs, tone);
        return str(cs);
      }
      return lit();
    }
    if (lo === 'd') {
      for (i = 0; i < cs.length; i++) {
        if (cs[i].b === 'd') { cs[i].b = 'đ'; return str(cs); }
        if (cs[i].b === 'đ') { cs[i].b = 'd'; cs.push({ b: 'd', t: 0, up: up }); return str(cs); }
        if (isVowelBase(cs[i].b)) break; // đ chỉ ở đầu từ
      }
      return lit();
    }
    return lit();
  }
  function convert(text) {
    var out = '', w = '';
    for (var k = 0; k < text.length; k++) {
      var ch = text[k];
      if (/[a-zA-Z]/.test(ch)) w = key(w, ch);
      else { out += w + ch; w = ''; }
    }
    return out + w;
  }
  var api = { key: key, convert: convert, isLetter: isLetter };
  if (typeof module !== 'undefined') module.exports = api; else root.Telex = api;
})(this);
