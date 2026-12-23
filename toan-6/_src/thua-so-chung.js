/*{"title":"ƯCLN và BCNN từ các thừa số nguyên tố","height":500,"out":92}*/
const L=[[12,18],[24,60],[75,90],[18,30],[8,15],[14,42]];let i=+Q.get('c')||0,A,B,pair;
select('Hai số',L.map((p,j)=>[j,`${p[0]} và ${p[1]}`]),i,v=>{i=+v;reset()});button('Làm lại',()=>reset());
const left=()=>{const n=[];A.forEach((p,x)=>{if(pair[x]==null&&B.some((q,y)=>q===p&&!pair.includes(y)))n.push(p)});return n};
function reset(){[A,B]=L[i].map(factors);pair=A.map(()=>null);if(!left().length)fin();else say(`<p>Mỗi số đã được tách thành các thừa số nguyên tố. <b>Bấm vào một thừa số có ở cả hai số</b> để ghép chung vào phần giữa.</p>`);redraw()}
function hit(p){const x=A.findIndex((q,j)=>q===p&&pair[j]==null),y=B.findIndex((q,j)=>q===p&&!pair.includes(j));const[a,b]=L[i];
  if(x<0||y<0)return say(`<p><span class="no">Không ghép được.</span> ${A.includes(p)&&B.includes(p)?`Thừa số ${p} này không còn thừa số giống nó ở số kia`:`Số ${A.includes(p)?b:a} không có thừa số ${p}`}, nên nó là phần riêng của ${x<0?b:a}.</p>`);
  pair[x]=y;left().length?say(`<p><span class="ok">Ghép được một thừa số ${p}.</span> Còn thừa số nào có ở cả hai bên nữa không?</p>`):fin();redraw()}
function fin(){const[a,b]=L[i],mid=A.filter((_,x)=>pair[x]!=null),all=[...A,...B.filter((_,y)=>!pair.includes(y))],pr=f=>f.reduce((s,x)=>s*x,1),cnt=(f,p)=>f.filter(x=>x===p).length;
  const p=[...new Set(mid)].find(p=>cnt(A,p)!==cnt(B,p));
  say(`<p>Phần giữa: <b class="q">ƯCLN(${a}, ${b}) = ${mid.length?powers(mid)+(mid.length>1?' = '+pr(mid):''):1}</b>. Cả hình: <b class="q">BCNN(${a}, ${b}) = ${powers(all)} = ${pr(all)}</b>.</p><p>${!mid.length?'Không có thừa số chung nên ƯCLN bằng 1: hai số nguyên tố cùng nhau.':p?`Xem thừa số ${p}: ${a} có ${cnt(A,p)}, ${b} có ${cnt(B,p)}. Phần giữa giữ <b>số lần ít nhất</b>, cả hình có <b>số lần nhiều nhất</b>.`:'Mỗi thừa số chung chỉ lấy một lần trong BCNN, không nhân lặp lại.'}</p>`)}
start((W,H)=>{if(!A)return;const r=Math.min((H-34)/2,W*.31),cy=30+(H-32)/2,cx=[W/2-r*.58,W/2+r*.58],c=Math.min(44,r*.36);
  svg+=`<circle cx="${cx[0]}" cy="${cy}" r="${r}" fill="#2563eb" fill-opacity=".12" stroke="#2563eb" stroke-width="2"/><circle cx="${cx[1]}" cy="${cy}" r="${r}" fill="#d97706" fill-opacity=".14" stroke="#b45309" stroke-width="2"/>`;
  L[i].forEach((n,s)=>put('n'+s,{x:W/2+(s?1:-1)*r*.95-50,y:0,w:100,h:24,t:n,s:`font-size:22px;font-weight:700;color:${s?'#b45309':'#1d4ed8'}`}));
  const lay=(arr,x,cols)=>{const rows=Math.ceil(arr.length/cols),g=c+7;arr.forEach((o,k)=>{const rw=Math.floor(k/cols),inr=Math.min(cols,arr.length-rw*cols);const X=x+(k%cols-(inr-1)/2)*g-c/2,Y=cy+(rw-(rows-1)/2)*g-c/2;o.k.forEach((key,h)=>put(key,{x:X,y:Y,w:c,h:c,t:o.p,on:o.free?()=>hit(o.p):null,l:`thừa số ${o.p}`,s:`border-radius:50%;font-size:${c*.48}px;font-weight:700;background:#fff;border:2px solid ${o.col};z-index:${2+h}`}))})};
  lay(A.map((p,x)=>({p,k:['a'+x],free:1,col:'#1d4ed8',f:pair[x]==null})).filter(o=>o.f),cx[0]-r*.42,2);
  lay(B.map((p,y)=>({p,k:['b'+y],free:1,col:'#b45309',f:!pair.includes(y)})).filter(o=>o.f),cx[1]+r*.42,2);
  lay(A.map((p,x)=>({p,k:['a'+x,'b'+pair[x]],col:'#15803d',f:pair[x]!=null})).filter(o=>o.f),W/2,1)});reset();
(Q.get('s')||'').split(',').filter(Boolean).forEach(p=>hit(+p));
