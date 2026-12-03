/*{"title":"Thứ tự thực hiện phép tính: tính phép nào trước?","height":440,"out":72}*/
const E=['20 - 8 + 5','4 + 6 * 3','48 : 6 * 2','5 + 2 * 3 ^ 2','( 12 + 9 ) : 3','50 - 2 * ( 3 + 4 )','[ 30 - ( 2 ^ 3 + 4 ) ] : 6','{ 40 - 2 * [ 9 - ( 7 - 3 ) ] } : 5'];
const P={'+':1,'-':1,'*':2,':':2,'^':3},S={'+':'+','-':M,'*':'·',':':':'},NAME={'+':'phép cộng','-':'phép trừ','*':'phép nhân',':':'phép chia','^':'phép nâng lên luỹ thừa'};
let i=clamp((+Q.get('c')||1)-1,0,E.length-1),T,old,miss,clean=new Set;
const box=document.createElement('div');box.className='ex';stage.append(box);
const parse=s=>s.split(' ').map(x=>/\d/.test(x)?+x:x),num=x=>typeof x==='number';
const calc=(a,o,b)=>o==='+'?a+b:o==='-'?a-b:o==='*'?a*b:o===':'?a/b:a**b;
// vì sao chưa được tính phép ở vị trí k; rỗng là được tính
function why(T,k){const o=T[k],l=T[k-2],r=T[k+2];if(!num(T[k-1])||!num(T[k+1]))return'Bên cạnh còn dấu ngoặc chưa tính xong. <b>Tính trong ngoặc trước.</b>';
  if(P[r]>P[o])return`Ngay sau đó có ${NAME[r]}. <b>${P[r]===3?'Luỹ thừa':'Nhân và chia'} được tính trước.</b>`;
  if(P[l]>P[o])return`Ngay trước đó có ${NAME[l]}. <b>${P[l]===3?'Luỹ thừa':'Nhân và chia'} được tính trước.</b>`;
  if(P[l]===P[o])return`${NAME[l][0].toUpperCase()+NAME[l].slice(1)} và ${NAME[o]} ngang hàng nhau. <b>Tính lần lượt từ trái sang phải.</b>`;return''}
function step(T,k){const R=[...T.slice(0,k-1),calc(T[k-1],T[k],T[k+1]),...T.slice(k+2)];const at=k-1;if('([{'.includes(R[at-1]??'x')&&')]}'.includes(R[at+1]??'x')){R.splice(at+1,1);R.splice(at-1,1)}return R}
function html(T,live){let h='';T.forEach((x,k)=>{if(x==='^')return;if(T[k-1]==='^'){h+=live?`<button type="button" class="pw" data-k="${k-1}" aria-label="tính luỹ thừa, số mũ ${x}"><sup>${x}</sup></button>`:`<sup>${x}</sup>`;return}
  h+=num(x)?`<span>${x}</span>`:P[x]?(live?`<button type="button" data-k="${k}" aria-label="${NAME[x]}">${S[x]}</button>`:`<span class="o">${S[x]}</span>`):`<span class="br">${x}</span>`});return h}
function load(){T=parse(E[i]);old=[];miss=0;draw();say(`<p><b>Câu ${i+1}/${E.length}.</b> Bấm vào phép tính cần làm trước${E[i].includes('^')?' (với luỹ thừa, bấm vào số mũ)':''}.</p>`);nx.hidden=true}
function draw(){const live=T.length>1;box.innerHTML=old.map((o,k)=>`<div class="old">${k?'= ':''}${html(o)}</div>`).join('')+`<div class="now">${old.length?'= ':''}${html(T,live)}</div>`}
box.onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=+b.dataset.k,w=why(T,k);if(w){miss++;b.classList.remove('bad');void b.offsetWidth;b.classList.add('bad');return say(`<p><span class="no">Chưa đến lượt ${NAME[T[k]]} này.</span> ${w}</p>`)}
  const t=T[k]==='^'?`${T[k-1]}<sup>${T[k+1]}</sup>`:`${T[k-1]} ${S[T[k]]} ${T[k+1]}`,v=calc(T[k-1],T[k],T[k+1]);old.push(T);T=step(T,k);draw();
  if(T.length>1){say(`<p><span class="ok">Đúng:</span> <span class="q">${t} = ${v}</span>. Tiếp theo tính phép nào?</p>`);box.querySelector('.now button').focus({preventScroll:true})}
  else{if(!miss)clean.add(i);const end=i===E.length-1;say(`<p><span class="ok">Kết quả là ${T[0]}.</span> ${miss?'Em đã tự sửa được thứ tự. ':'Em chọn đúng ngay mọi phép. '}${end?`Đúng ngay từ đầu: ${clean.size}/${E.length} câu.`:''}</p>`);nx.textContent=end?'Làm lại từ đầu':'Câu tiếp theo';nx.hidden=false;nx.focus({preventScroll:true})}};
button('Làm lại câu này',()=>load());const nx=button('',()=>{if(i===E.length-1){i=0;clean.clear()}else i++;load()},true);
load();(Q.get('s')||'').split(',').filter(Boolean).forEach(n=>box.querySelector(`button[data-k="${n}"]`)?.click());
