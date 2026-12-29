/* phone.js (agent A, khoá GEM 209): biểu tượng SVG nét đơn, tự vẽ, trung tính (không phải biểu tượng thật của Google).
   Dùng: PH_IC.mic  → chuỗi <svg>; phIcon('mic', 'Micro', 'id') → <button class="ph-btn" aria-label="Micro"> */
var PH_IC = (function(){
  function s(p){ return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; }
  return {
    menu: s('<path d="M4 7h16M4 12h16M4 17h16"/>'),
    plus: s('<path d="M12 5v14M5 12h14"/>'),
    mic: s('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
    live: s('<path d="M5 10v4M9 7v10M13 4v16M17 8v8M21 11v2"/>'),
    send: s('<path d="M5 12h13M13 6l6 6-6 6"/>'),
    copy: s('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>'),
    share: s('<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/>'),
    redo: s('<path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5"/>'),
    edit: s('<path d="M4 20h4L19 9l-4-4L4 16v4z"/>'),
    speaker: s('<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M17 9a4 4 0 0 1 0 6"/>'),
    cam: s('<rect x="3" y="7" width="18" height="13" rx="2"/><circle cx="12" cy="13.5" r="3.5"/><path d="M9 7l1.5-3h3L15 7"/>'),
    img: s('<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>'),
    file: s('<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5"/>'),
    screen: s('<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>'),
    x: s('<path d="M6 6l12 12M18 6L6 18"/>'),
    back: s('<path d="M15 5l-7 7 7 7"/>'),
    newchat: s('<path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M14 20h6"/>')
  };
})();
function phIcon(name, label, id, cls){ return '<button class="ph-btn' + (cls ? ' ' + cls : '') + '"' + (id ? ' id="' + id + '"' : '') + ' aria-label="' + label + '" title="' + label + '">' + PH_IC[name] + '</button>'; }
/* Khung điện thoại dựng sẵn: phFrame({title:'Trợ lý AI', av:'H', body:'<html>', input:true|'<html thay ô nhập>', id:'ph'}) */
function phFrame(o){
  o = o || {};
  var inp = o.input === false ? '' : (typeof o.input === 'string' ? o.input :
    '<div class="ph-input"><div class="ph-ph">' + (o.placeholder || 'Hỏi Trợ lý AI') + '</div><div class="row">' + phIcon('plus', 'Thêm ảnh, tệp') + '<span class="sp"></span>' + phIcon('mic', 'Micro: nói thay vì gõ') + phIcon('live', 'Trò chuyện trực tiếp bằng giọng nói', '', 'ph-live') + '</div></div>');
  return '<div class="phone"' + (o.id ? ' id="' + o.id + '"' : '') + '><div class="ph-status"><span>9:41</span><span class="bat"></span></div>' +
    '<div class="ph-top">' + phIcon('menu', 'Menu') + '<span class="tt">' + (o.title || 'Trợ lý AI') + '</span><span class="ph-av">' + (o.av || 'A') + '</span></div>' +
    '<div class="ph-body" id="' + (o.id || 'ph') + '-body">' + (o.body || '') + '</div>' + inp + '</div>';
}
