// Engine C: tiện ích chung cho trang mô phỏng khoá Giải thuật nâng cao với C++ (tự chứa, không gọi mạng)
function el(tag, attrs, ...kids){
  const e=document.createElement(tag);
  if(attrs) for(const k in attrs){ if(k==='class') e.className=attrs[k]; else if(k==='html') e.innerHTML=attrs[k]; else if(k.startsWith('on')) e.addEventListener(k.slice(2),attrs[k]); else e.setAttribute(k,attrs[k]); }
  for(const c of kids){ if(c==null) continue; e.append(c.nodeType?c:document.createTextNode(String(c))); }
  return e;
}
function renderCode(box, lines, active, done){
  box.innerHTML='';
  lines.forEach((t,i)=>{
    const cls='code-line'+(active&&active.includes(i)?' active':'')+(done&&done.includes(i)?' done':'');
    box.append(el('div',{class:cls},el('span',{class:'ln'},i+1),el('span',{class:'code-txt'},t)));
  });
}
function setStatus(node, text, kind){ node.className='status'+(kind?' '+kind:''); node.innerHTML=text; }
// Bộ điều khiển bước: states là mảng trạng thái tính trước; render(state, idx)
function Stepper(states, render, ui){
  let i=0;
  const upd=()=>{ render(states[i], i); if(ui.prev) ui.prev.disabled=i===0; if(ui.next) ui.next.disabled=i===states.length-1; if(ui.all) ui.all.disabled=i===states.length-1; if(ui.lbl) ui.lbl.textContent='Bước '+i+'/'+(states.length-1); };
  if(ui.next) ui.next.onclick=()=>{ if(i<states.length-1){i++;upd();} };
  if(ui.prev) ui.prev.onclick=()=>{ if(i>0){i--;upd();} };
  if(ui.all) ui.all.onclick=()=>{ i=states.length-1; upd(); };
  if(ui.reset) ui.reset.onclick=()=>{ i=0; upd(); };
  document.addEventListener('keydown',e=>{ if(e.key==='ArrowRight'&&ui.next) ui.next.click(); if(e.key==='ArrowLeft'&&ui.prev) ui.prev.click(); });
  const q=new URLSearchParams(location.search).get('buoc'); if(q) i=Math.max(0,Math.min(states.length-1,+q||0));
  upd();
  return {go:k=>{i=k;upd();}, get:()=>i};
}
// Bộ điều khiển bước nạp lại được (khi học viên đổi dữ liệu): gắn sự kiện một lần, load(states, render) nhiều lần
function ReStepper(ui){
  let S=[], R=()=>{}, i=0;
  const upd=()=>{ if(!S.length) return; R(S[i], i); ui.prev.disabled=i===0; ui.next.disabled=i===S.length-1; if(ui.all) ui.all.disabled=i===S.length-1; if(ui.lbl) ui.lbl.textContent='Bước '+i+'/'+(S.length-1); };
  ui.next.onclick=()=>{ if(i<S.length-1){i++;upd();} };
  ui.prev.onclick=()=>{ if(i>0){i--;upd();} };
  if(ui.all) ui.all.onclick=()=>{ i=S.length-1; upd(); };
  if(ui.reset) ui.reset.onclick=()=>{ i=0; upd(); };
  document.addEventListener('keydown',e=>{ if(e.target.tagName==='INPUT') return; if(e.key==='ArrowRight') ui.next.click(); if(e.key==='ArrowLeft') ui.prev.click(); });
  let first=true;
  return {load(states, render){ S=states; R=render; i=0; if(first){ first=false; const q=new URLSearchParams(location.search).get('buoc'); if(q) i=Math.max(0,Math.min(S.length-1,+q||0)); } upd(); }};
}
