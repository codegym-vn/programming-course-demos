/* giay-to-thanh-du-lieu/_engine/photo-check.js
   Engine "photo-check": nhiều ảnh chụp cùng một tờ giấy. Học viên chọn "Gửi được" hoặc "Nên chụp lại" cho từng ảnh,
   rồi xem AI đọc ảnh đó ra sao và ảnh phạm điểm nào trong quy tắc chụp 4 điểm.
   window.PC = {
     shots: [{src:'02a.jpg', label:'Ảnh 1', ok:false, rule:'Thẳng', read:'AI đọc ...', cells:[['Ô','AI đọc','Trên giấy'],...], fix:'Cách chụp lại'}],
     doneText: 'câu chốt khi chọn xong mọi ảnh'
   } */
(function () {
  const P = window.PC, $ = s => document.querySelector(s);
  const css = `
  .pc-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px}
  @media (max-width:640px){.pc-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
  .pc-th{position:relative;border:2px solid var(--line);border-radius:8px;overflow:hidden;cursor:pointer;background:var(--card);padding:0;font:inherit;color:var(--text)}
  .pc-th img{width:100%;aspect-ratio:3/4;object-fit:cover;display:block}
  .pc-th span{display:block;font-size:12px;padding:2px 0}
  .pc-th.on{border-color:var(--accent)}
  .pc-th .mk{position:absolute;top:4px;right:4px;border-radius:999px;font-size:12px;font-weight:700;padding:0 7px;line-height:20px}
  .pc-th .mk.y{background:var(--ok-soft);color:var(--ok)} .pc-th .mk.n{background:var(--bad-soft);color:var(--bad)}
  .pc-main{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,6fr);gap:10px;margin-top:8px}
  @media (max-width:640px){.pc-main{grid-template-columns:1fr}}
  .pc-big{width:100%;border-radius:8px;border:1px solid var(--line);display:block}
  .pc-res{display:none}.pc-res.show{display:block}
  .rules{display:flex;gap:4px;flex-wrap:wrap;margin:4px 0}
  .rule{font-size:12px;border:1px solid var(--line);border-radius:999px;padding:1px 8px;color:var(--muted)}
  .rule.hit{border-color:var(--bad);color:var(--bad);font-weight:600;background:var(--bad-soft)}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const RULES = ['Thẳng', 'Đủ sáng, không bóng', 'Đủ bốn mép', 'Mỗi ảnh một tờ', 'Nét, không rung'];
  const ans = {}; let cur = 0;
  const root = $('#pc');
  root.innerHTML = `<div class="pc-grid" id="pcGrid">${P.shots.map((s, i) => `<button class="pc-th" data-i="${i}"><img src="${s.src}" alt="${s.label}"><span>${s.label}</span></button>`).join('')}</div>
   <div class="pc-main"><div><img class="pc-big" id="pcBig" alt=""></div>
   <div class="card"><div style="font-weight:600" id="pcTitle"></div>
   <div class="note">Ảnh này gửi cho AI được chưa?</div>
   <div class="bar"><button class="btn" id="pcY">Gửi được</button><button class="btn sec" id="pcN">Nên chụp lại</button></div>
   <div class="pc-res" id="pcRes"><div id="pcFb" style="font-weight:600"></div>
   <div class="rules" id="pcRules"></div><div id="pcRead" style="font-size:13.5px"></div><div class="scroll" id="pcCells"></div>
   <div class="note" id="pcFix" style="margin-top:4px"></div></div>
   <div class="note" id="pcScore" style="margin-top:6px"></div></div></div>`;
  function score() {
    const n = Object.keys(ans).length, ok = Object.entries(ans).filter(([i, v]) => v === P.shots[i].ok).length;
    $('#pcScore').innerHTML = n ? `Đã chọn ${n}/${P.shots.length} ảnh, đúng <b>${ok}</b>.` + (n === P.shots.length && P.doneText ? ' ' + P.doneText : '') : 'Bấm từng ảnh nhỏ ở trên để xem lớn và chọn.';
  }
  function open(i) {
    cur = i; const s = P.shots[i];
    document.querySelectorAll('.pc-th').forEach(t => t.classList.toggle('on', +t.dataset.i === i));
    $('#pcBig').src = s.src; $('#pcBig').alt = s.label; $('#pcTitle').textContent = s.label;
    if (i in ans) reveal(); else $('#pcRes').classList.remove('show');
    score();
  }
  function reveal() {
    const s = P.shots[cur], mine = ans[cur], right = mine === s.ok;
    $('#pcFb').innerHTML = (right ? '<span class="ok">Đúng.</span> ' : '<span class="bad">Chưa đúng.</span> ') + (s.ok ? 'Ảnh này gửi được.' : 'Ảnh này nên chụp lại.');
    $('#pcRules').innerHTML = RULES.map(r => `<span class="rule${(s.rule || []).includes(r) ? ' hit' : ''}">${(s.rule || []).includes(r) ? '✗ ' : ''}${r}</span>`).join('');
    $('#pcRead').innerHTML = '<b>AI đọc ảnh này:</b> ' + s.read;
    $('#pcCells').innerHTML = s.cells && s.cells.length ? `<table class="t" style="margin-top:4px"><tr><th>Ô</th><th>AI đọc</th><th>Trên giấy</th></tr>${s.cells.map(c => `<tr><td>${c[0]}</td><td>${c[1]}</td><td>${c[2]}</td></tr>`).join('')}</table>` : '';
    $('#pcFix').innerHTML = s.fix ? '<b>Chụp lại thế nào:</b> ' + s.fix : '';
    $('#pcRes').classList.add('show');
  }
  function choose(v) {
    ans[cur] = v; const th = document.querySelector(`.pc-th[data-i="${cur}"]`);
    let mk = th.querySelector('.mk'); if (!mk) { mk = document.createElement('i'); th.appendChild(mk); }
    mk.className = 'mk ' + (v ? 'y' : 'n'); mk.textContent = v ? 'Gửi' : 'Chụp lại';
    reveal(); score();
  }
  document.querySelectorAll('.pc-th').forEach(t => t.onclick = () => open(+t.dataset.i));
  $('#pcY').onclick = () => choose(true); $('#pcN').onclick = () => choose(false);
  const q = new URLSearchParams(location.search);
  open(+(q.get('anh') || 0));
  if (q.get('chon')) choose(q.get('chon') === '1');
})();
