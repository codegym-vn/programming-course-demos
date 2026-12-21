/* giay-to-thanh-du-lieu/_engine/doc-extract.js
   Engine "doc-extract": ảnh tờ giấy bên trái, bảng AI đọc bên phải. Bấm một ô -> khung vùng ảnh tương ứng sáng lên
   và khung phóng to hiện vùng đó. Ô [?] màu vàng, ô sai màu đỏ. Nút "Hiện đáp án chuẩn".
   Trang dùng: đặt window.DX = {...} rồi nạp tệp này (xem _engine/tao_trang.py hoặc README).
   DX = {
     images: [{src:'01.jpg', label:'Trang 1', regions:{k:[x,y,w,h] (tỉ lệ 0..1)}}],
     title: 'Bảng AI trả về', columns: ['STT', ...],
     rows: [[cell, ...], ...]   cell = 'chữ' | {v:'chữ AI đọc', k:'r1c1', img:0, s:'q'|'err'|'ok', truth:'đúng', note:'giải thích'}
     summary: 'câu tóm tắt hiện khi bấm Hiện đáp án chuẩn', answerLabel: 'Hiện đáp án chuẩn'
   } */
(function () {
  const D = window.DX, $ = s => document.querySelector(s);
  const css = `
  .dx{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:10px}
  @media (max-width:640px){.dx{grid-template-columns:1fr}}
  .dx-img{position:relative;line-height:0;border-radius:8px;overflow:hidden;border:1px solid var(--line);background:#333}
  .dx-img img{width:100%;height:auto;display:block}
  .dx-hl{position:absolute;border:3px solid #f59e0b;border-radius:4px;box-shadow:0 0 0 2000px rgba(0,0,0,.28);display:none;pointer-events:none;transition:all .2s}
  .dx-zoom{height:86px;border:1px solid var(--line);border-radius:8px;margin-top:6px;background-repeat:no-repeat;background-color:#fff;display:none}
  .dx-cell{cursor:pointer}
  .dx-cell:hover{outline:2px solid var(--accent);outline-offset:-2px}
  .dx-cell.sel{outline:3px solid #f59e0b;outline-offset:-3px}
  .dx-cell.s-q{background:var(--warn-soft)} .dx-cell.s-err{background:var(--bad-soft)}
  .dx-cell .tr{display:none;color:var(--ok);font-weight:700;font-size:12.5px}
  .ans .dx-cell.s-err .ai,.ans .dx-cell.s-q .ai{text-decoration:line-through;opacity:.7}
  .ans .dx-cell .tr{display:block}
  .dx-info{min-height:44px;font-size:13.5px;margin-top:6px}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const norm = c => (typeof c === 'string' || typeof c === 'number') ? { v: String(c) } : c;
  D.rows = D.rows.map(r => r.map(norm));
  D.rows.forEach(r => r.forEach(c => { if (!c.s) c.s = /\[\?\]/.test(c.v) ? 'q' : 'ok'; }));
  let cur = 0;
  const root = $('#dx');
  const tabs = D.images.length > 1 ? `<div class="tabs" id="dxTabs">${D.images.map((im, i) => `<button class="tab${i ? '' : ' on'}" data-i="${i}">${im.label || 'Ảnh ' + (i + 1)}</button>`).join('')}</div>` : '';
  const nq = D.rows.flat().filter(c => c.s === 'q').length, ne = D.rows.flat().filter(c => c.s === 'err').length;
  root.innerHTML = `<div class="dx"><div>${tabs}<div class="dx-img" id="dxImg"><img id="dxPic" alt="Ảnh tờ giấy chụp bằng điện thoại"><div class="dx-hl" id="dxHl"></div></div>
    <div class="dx-zoom" id="dxZoom" aria-hidden="true"></div><div class="note" style="margin-top:4px">Ảnh giấy tờ giả định trong bộ Xấp giấy CodeGym.</div></div>
    <div><div style="font-weight:600;margin-bottom:4px">${D.title || 'Bảng AI trả về'}</div>
    <div class="scroll"><table class="t" id="dxT"><tr>${D.columns.map(c => `<th>${c}</th>`).join('')}</tr>
    ${D.rows.map((r, ri) => `<tr>${r.map((c, ci) => `<td class="dx-cell s-${c.s}${/^[\d.,\s\[\]?]+$/.test(c.v) && c.v.trim() ? ' n' : ''}" tabindex="0" data-r="${ri}" data-c="${ci}"><span class="ai">${c.v || '&nbsp;'}</span>${c.truth !== undefined ? `<span class="tr">đúng: ${c.truth || '(trống)'}</span>` : ''}</td>`).join('')}</tr>`).join('')}</table></div>
    <div class="legend"><span><i class="sw" style="background:var(--warn-soft)"></i>ô [?]: AI không chắc (${nq})</span>${ne ? `<span><i class="sw" style="background:var(--bad-soft)"></i>ô đọc sai, AI không báo (${ne})</span>` : ''}<span>Bấm một ô để xem vùng trên ảnh</span></div>
    <div class="bar"><button class="btn sec" id="dxAns">${D.answerLabel || 'Hiện đáp án chuẩn'}</button></div>
    <div class="dx-info card" id="dxInfo">Chọn một ô trong bảng.</div></div></div>`;
  const pic = $('#dxPic'), hl = $('#dxHl'), zoom = $('#dxZoom'), info = $('#dxInfo');
  function show(i) { cur = i; pic.src = D.images[i].src; hl.style.display = 'none'; zoom.style.display = 'none';
    document.querySelectorAll('#dxTabs .tab').forEach(t => t.classList.toggle('on', +t.dataset.i === i)); }
  show(0);
  function pick(td) {
    document.querySelectorAll('.dx-cell.sel').forEach(x => x.classList.remove('sel')); td.classList.add('sel');
    const c = D.rows[td.dataset.r][td.dataset.c], im = c.img || 0;
    if (im !== cur) show(im);
    const g = c.k && D.images[im].regions[c.k];
    if (g) {
      const pad = 0.006, [x, y, w, h] = [g[0] - pad, g[1] - pad, g[2] + 2 * pad, g[3] + 2 * pad];
      Object.assign(hl.style, { display: 'block', left: x * 100 + '%', top: y * 100 + '%', width: w * 100 + '%', height: h * 100 + '%' });
      const box = zoom.getBoundingClientRect(); zoom.style.display = 'block';
      const zw = zoom.clientWidth, zh = 86, sc = Math.min(zw / (w * pic.naturalWidth), zh / (h * pic.naturalHeight), 3);
      const bw = pic.naturalWidth * sc, bh = pic.naturalHeight * sc;
      zoom.style.backgroundImage = `url("${D.images[im].src}")`; zoom.style.backgroundSize = `${bw}px ${bh}px`;
      zoom.style.backgroundPosition = `${-(x * bw) + (zw - w * bw) / 2}px ${-(y * bh) + (zh - h * bh) / 2}px`;
    } else { hl.style.display = 'none'; zoom.style.display = 'none'; }
    const head = D.columns[td.dataset.c];
    let msg = `<b>${head}</b>, dòng ${+td.dataset.r + 1}: AI đọc <b>${c.v || '(trống)'}</b>.`;
    if (c.s === 'q') msg += ' <span class="warn">AI không chắc, đánh dấu [?].</span>';
    if (c.s === 'err') msg += ' <span class="bad">Ô này sai mà AI không báo.</span>';
    if (root.classList.contains('ans') && c.truth !== undefined) msg += ` Trên giấy: <b class="ok">${c.truth || '(trống)'}</b>.`;
    if (c.note && (c.s === 'ok' || root.classList.contains('ans'))) msg += ' ' + c.note;
    else if (c.note) msg += ' Bấm "Hiện đáp án chuẩn" để xem giải thích.';
    if (!g) msg += ' <span class="note">(Ô này không có vùng tương ứng trên ảnh.)</span>';
    info.innerHTML = msg;
  }
  document.querySelectorAll('.dx-cell').forEach(td => { td.onclick = () => pick(td); td.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(td); } }; });
  document.querySelectorAll('#dxTabs .tab').forEach(t => t.onclick = () => show(+t.dataset.i));
  $('#dxAns').onclick = () => { const on = root.classList.toggle('ans'); $('#dxAns').textContent = on ? 'Ẩn đáp án chuẩn' : (D.answerLabel || 'Hiện đáp án chuẩn');
    if (on && D.summary) info.innerHTML = D.summary; const s = document.querySelector('.dx-cell.sel'); if (s && !on) pick(s); };
  const q = new URLSearchParams(location.search);
  if (q.get('o')) { const [r, c] = q.get('o').split(',').map(Number); const td = document.querySelector(`.dx-cell[data-r="${r}"][data-c="${c}"]`); if (td) pic.complete ? pick(td) : pic.addEventListener('load', () => pick(td), { once: true }); }
  if (q.get('ans')) $('#dxAns').click();
})();
