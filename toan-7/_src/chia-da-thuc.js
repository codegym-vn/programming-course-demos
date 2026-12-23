/*{"title":"Chia đa thức từng bước: hạng tử nào tiếp theo?","height":510,"out":72}*/
// hệ số từ bậc cao xuống thấp: [bị chia, chia]
const L=[[[2,-3,-3,2],[1,-2]],[[3,2,-7,2],[1,1,-2]],[[2,-1,7,3],[1,0,2]],[[1,0,-1,2],[1,2]]];const het=Q.get('m')==='het';if(het)L.length=2;let i=clamp((+Q.get('c')||1)-1,0,L.length-1),A,B,R,q,rows,ph,opt,miss=0;
const sg=(c,f)=>c<0?(f?M:M+' '):f?'':'+ ',mono=(c,e,f=1,h=1)=>sg(c,f)+(Math.abs(c)===1&&e?'':Math.abs(c))+(e?'x'+(e>1?(h?`<sup>${e}</sup>`:'^'+e):''):''),pol=(p,h=1)=>{const n=p.length-1;let s='';p.forEach((c,j)=>{if(c)s+=(s?' ':'')+mono(c,n-j,!s,h)});return s||'0'},deg=p=>{const k=p.findIndex(c=>c);return k<0?-1:p.length-1-k};
const plain=p=>pol(p).replace(/<sup>(\d)<\/sup>/g,(_,d)=>'⁰¹²³⁴'[d]);
select('Phép chia',L.map((p,j)=>[j,`(${plain(p[0])}) : (${plain(p[1])})`]),i,v=>{i=+v;load()}).style.maxWidth='100%';
const bs=[0,1,2,3].map(k=>button('',()=>pick(k))),ag=button('Làm lại',()=>load());
const mix=a=>{const s=(q.length*2+(ph==='tru')+i+2)%a.length;return[...a.slice(s),...a.slice(0,s)]};
function load(){[A,B]=L[i];R=[...A];q=[];rows=[];miss=0;next();say(`<p>Chia hạng tử bậc cao nhất của đa thức bị chia cho hạng tử bậc cao nhất của đa thức chia.</p><p><b>Hạng tử đầu tiên của thương là gì?</b></p>`);redraw()}
function next(){const d=deg(R),b=deg(B);ph='chon';if(d<0){ph='xong';opt=[];return ui()}const c=R[A.length-1-d]/B[0],e=d-b,ok=e>=0;
  opt=ok?[{h:mono(c,e),c,e,ok},{h:mono(-c,e),c:-c,e}]:[{h:mono(R[A.length-1-d],0),bad:1},{h:mono(R[A.length-1-d],1),c:R[A.length-1-d],e:1}];
  if(ok)opt.push({h:mono(c,e+1),c,e:e+1});opt=mix(opt);if(!het)opt.push({h:'Dừng lại',stop:1,ok:!ok});ui()}
function ui(){bs.forEach((b,k)=>{b.hidden=!opt[k];if(opt[k])b.innerHTML=opt[k].h});ag.hidden=ph!=='xong'}
const lead=()=>mono(R[A.length-1-deg(R)],deg(R)),lb=()=>mono(B[0],deg(B));
function pick(k){const o=opt[k],n=A.length-1;
  if(ph==='tru'){if(!o.ok){miss++;return say(`<p><span class="no">Chưa đúng.</span> Trừ đi ${o.b<0?'một số hạng âm thì thành cộng':'nghĩa là đổi dấu hạng tử đó rồi cộng'}: <span class="q">${mono(o.a,o.e)||0} ${M} ${o.b<0?`(${mono(o.b,o.e)})`:mono(o.b,o.e)}</span>.</p>`)}
    R=R.map((c,j)=>c-rows[rows.length-1].p[j]);rows[rows.length-1].r=R;next();const d=deg(R),b=deg(B);
    say(d<0?fin():`<p><span class="ok">Đúng.</span> Trừ xong còn <b class="q">${pol(R)}</b>.</p><p><b>${het?`Lấy ${lead()} chia cho ${lb()}: hạng tử tiếp theo của thương là gì?`:`Chia tiếp hay dừng? So bậc của nó với bậc của ${pol(B)}.`}</b></p>`);return redraw()}
  if(o.stop){if(!o.ok){miss++;return say(`<p><span class="no">Chưa dừng được.</span> ${q.length?'Dư':'Đa thức bị chia'} ${pol(R)} có bậc ${deg(R)}, không nhỏ hơn bậc ${deg(B)} của đa thức chia.</p>`)}ph='xong';opt=[];ui();say(fin());return redraw()}
  if(deg(R)<deg(B)){miss++;return say(`<p><span class="no">Không chia tiếp được.</span> ${pol(R)} có bậc ${deg(R)}, nhỏ hơn bậc ${deg(B)} của ${pol(B)}.</p>`)}
  if(!o.ok){miss++;return say(`<p><span class="no">Thử nhân lại:</span> <span class="q">${o.h.startsWith(M)?`(${o.h})`:o.h} · ${lb()} = ${mono(o.c*B[0],o.e+deg(B))}</span>, không bằng ${lead()}.</p><p>Cần tìm hạng tử nhân với ${lb()} thì được ${lead()}.</p>`)}
  const p=A.map(()=>0),s=n-o.e-deg(B);B.forEach((c,j)=>p[s+j]=c*o.c);q.push([o.c,o.e]);rows.push({p});
  let j=p.findIndex((c,k)=>k>s&&c&&R[k]);if(j<0)j=s+1+p.slice(s+1).findIndex(c=>c);const a=R[j]||0,b=p[j],e=n-j,f=c=>c?mono(c,e):'0';ph='tru';opt=mix([{h:f(a-b),ok:1},{h:f(a+b)},...(a-b?[{h:f(b-a)}]:[])].filter((x,k,arr)=>arr.findIndex(y=>y.h===x.h)===k).map(x=>({...x,a,b,e})));ui();
  say(`<p><span class="ok">Đúng.</span> Nhân ${mono(...q[q.length-1])} với ${pol(B)}, viết thẳng cột rồi trừ.</p><p><b>Ở cột ${e?`x${e>1?`<sup>${e}</sup>`:''}`:'số tự do'}: <span class="q">${a?mono(a,e):0} ${M} ${b<0?`(${mono(b,e)})`:mono(b,e)}</span> bằng bao nhiêu?</b></p>`);redraw()}
const quo=()=>{const p=Array(q[0][1]+1).fill(0);q.forEach(([c,e])=>p[p.length-1-e]=c);return p};
function fin(){const r=deg(R)<0,b=`(${pol(B)})(${pol(quo())})`;return`<p><span class="ok">${r?'Dư bằng 0: phép chia hết.':`Dừng đúng lúc: dư ${pol(R)} có bậc nhỏ hơn ${deg(B)}.`}</span> ${miss?'':'Em chọn đúng mọi bước.'}</p><p><b>${pol(A)} = ${b}${r?'':deg(R)>0?` + (${pol(R)})`:R[R.length-1]<0?` ${M} ${-R[R.length-1]}`:` + ${pol(R)}`}</b></p>`}
load();start((W,H)=>{const nar=W<480,n=A.length,lw=nar?W*.64:W*.56,cw=lw/n,rh=Math.min(34,(H-8)/7.4),fs=nar?15.5:19,y0=rh*.6,cell=(p,y,c,all)=>{let f=1;p.forEach((v,j)=>{if(v||(all&&!f)){txt((j+.5)*cw,y,v?mono(v,n-1-j,f,0):`+ 0${n-1-j?'x'+(n-1-j>1?'^'+(n-1-j):''):''}`,{s:fs,c:v?c:C.line});f=0}})};
  cell(A,y0,C.ink,1);ln(lw+4,2,lw+4,rh*2.6,C.ink,2);txt(lw+14,y0,pol(B,0),{a:'start',s:fs});ln(lw+4,rh*1.12,W-2,rh*1.12,C.ink,2);txt(lw+14,y0+rh*1.05,q.length?pol(quo(),0):'?',{a:'start',s:fs,c:C.blue});
  rows.forEach((o,k)=>{const y=y0+rh*(2*k+1),s=o.p.findIndex(c=>c);cell(o.p,y,C.org);txt(s*cw+3,y-rh*.45,M,{s:fs+2,c:C.red});ln(s*cw+6,y+rh*.5,Math.min(n,s+B.length)*cw-4,y+rh*.5,C.mut,1.6);if(o.r)cell(o.r,y+rh,C.ink);if(o.r&&deg(o.r)<0)txt((n-.5)*cw,y+rh,0,{s:fs})})});
