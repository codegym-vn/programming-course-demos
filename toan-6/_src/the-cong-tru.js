/*{"title":"Cộng, trừ số nguyên bằng thẻ +1 và thẻ -1","height":460,"out":72}*/
let mode=Q.get('m')||'cong',a=+(Q.get('a')??(mode==='tru'?5:-5)),b=+(Q.get('b')??(mode==='tru'?-3:3)),k=+Q.get('k')||0;
seg('Phép tính',[['cong','Cộng'],['tru','Trừ']],mode,v=>{mode=v;k=0;upd()});
range('Số thứ nhất',-6,6,a,v=>{a=v;k=0;upd()});range('Số thứ hai',-6,6,b,v=>{b=v;k=0;upd()});
const bt=button('',()=>{k=k>=end()?0:k+1;upd()},true);bt.style.minWidth='158px';
const A=Math.abs,th=(n,s)=>`${n} thẻ <b>${s>0?'+1':M+'1'}</b>`,desc=n=>n?th(A(n),n):'không có thẻ nào';
// trừ: số cặp (+1; -1) phải thêm để đủ thẻ lấy đi
const need=()=>b===0?0:Math.max(0,A(b)-(a*b>0?A(a):0)),pairs=()=>a*b<0?Math.min(A(a),A(b)):0;
const end=()=>mode==='cong'?(pairs()?1:0):(b?(need()?2:1):0);
function upd(){const c=mode==='cong',r=c?a+b:a-b,ex=`<b class="q">${par(a).replace(/^\((.*)\)$/,'($1)')} ${c?'+':M} ${par(b)}</b>`,E=end();let t,l;
  if(c){if(k<E){t=`<p>${ex}: ${desc(a)} và ${desc(b)}.</p><p>Một thẻ +1 và một thẻ ${M}1 có tổng bằng 0. <b>Em đoán xem còn lại thẻ nào?</b></p>`;l='Bỏ các cặp bằng 0'}
    else t=pairs()?`<p>Bỏ đi ${pairs()} cặp có tổng bằng 0, ${r?`còn ${desc(r)}`:'không còn thẻ nào'}.</p><p>${ex}<b class="q"> = ${neg(r)}</b></p>`:`<p>${a*b>0?`Hai số cùng dấu nên không có cặp nào bằng 0. Gộp lại được ${desc(r)}.`:'Cộng với 0 thì số thẻ không đổi.'}</p><p>${ex}<b class="q"> = ${neg(r)}</b></p>`}
  else{const n=need();if(k===E)t=b?`<p>Lấy đi ${desc(b)}, ${r?`còn ${desc(r)}`:'không còn thẻ nào'}.</p><p>${ex}<b class="q"> = ${neg(r)}</b>, bằng đúng kết quả của <b class="q">${par(a)} + ${par(-b)}</b>.</p>`:`<p>Không lấy đi thẻ nào.</p><p>${ex}<b class="q"> = ${neg(r)}</b></p>`;
    else if(n&&k===0){t=`<p>${ex}: đang có ${desc(a)}, cần lấy đi ${desc(b)}.</p><p>Chưa đủ thẻ để lấy! Thêm các cặp có tổng bằng 0 thì giá trị không đổi.</p>`;l=`Thêm ${n} cặp bằng 0`}
    else{t=`<p>${n?`Giá trị vẫn là ${neg(a)}, nhưng giờ đã đủ thẻ.`:`${ex}: đang có ${desc(a)}.`} Hãy lấy đi ${desc(b)}.</p>`;l=`Lấy đi ${A(b)} thẻ ${b>0?'+1':M+'1'}`}}
  bt.textContent=l||'Xem lại';bt.disabled=!E;say(t);redraw()}
start((W,H)=>{const c=mode==='cong',x0=W<480?40:100,most=c?Math.max(A(a),A(b),a*b>0?A(a)+A(b):0,6):Math.max(A(a),A(b),A(a)+need(),6),sp=Math.min(48,(W-x0)/most),d=sp-Math.min(5,sp*.15),y1=H*.27-d/2,y2=H*.73-d/2,row=s=>s>0?y1:y2;
  put('lp',{x:0,y:y1,w:x0-8,h:d,t:W<480?'+1':'Thẻ +1',s:'font-size:15px;color:#1d4ed8;font-weight:650;justify-items:start'});put('ln',{x:0,y:y2,w:x0-8,h:d,t:W<480?M+'1':`Thẻ ${M}1`,s:'font-size:15px;color:#b91c1c;font-weight:650;justify-items:start'});
  ln(0,H/2,W,H/2,'#d5dbe5',1.5);
  const chip=(key,s,j,o={})=>put(key,{x:x0+j*sp,y:row(s)+(o.dy||0),w:d,h:d,t:d<26?(s>0?'+':M):s>0?'+1':M+'1',s:`border-radius:50%;font-weight:700;font-size:${d<26?d*.75:d*.42}px;color:#fff;background:${s>0?'#2563eb':'#c62828'};${o.s||''}`});
  const link=j=>ln(x0+j*sp+d/2,y1+d,x0+j*sp+d/2,y2,'#15803d',2.5,'5 5');
  if(c){const p=pairs(),off=k===1?p:0;for(let j=off;j<A(a);j++)chip('a'+j,a,j);const st=a*b>0?A(a):0;for(let j=off;j<A(b);j++)chip('b'+j,b,st+j,a*b>0?{s:'box-shadow:0 0 0 2px #fff,0 0 0 4px #94a3b8'}:{});if(!k)for(let j=0;j<p;j++)link(j)}
  else{const n=need(),E=end(),added=n&&k>=1,gone=b&&k===E,s=Math.sign(a)||1;const tot={[1]:(a>0?a:0)+(added?n:0),[-1]:(a<0?-a:0)+(added?n:0)};
    for(const q of[1,-1])for(let j=0;j<tot[q];j++){const mine=q*a>0&&j<A(a),take=q*b>0&&j>=tot[q]-A(b);if(gone&&take)continue;chip(`s${q}_${j}`,q,j,{s:(b&&take&&(added||!n)?'outline:3px dashed #f59e0b;outline-offset:1px;':'')+(mine?'':'opacity:.82')})}
    if(added&&!gone)for(let j=0;j<n;j++){const u=(a>0?a:0)+j,v=(a<0?-a:0)+j;ln(x0+u*sp+d/2,y1+d,x0+v*sp+d/2,y2,'#15803d',2,'5 5')}}});upd();
