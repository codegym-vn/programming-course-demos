/*{"title":"Bảng biến thiên: xét dấu f′(x) rồi tìm cực trị","height":560,"out":74,"ctl":40}*/
const F=(a,b)=>frac(a,b),sq='<sup>2</sup>',L=[
{h:`f′(x) = ${M}3x(x ${M} 2)`,d:x=>-3*x*(x-2),f:x=>-(x**3)+3*x*x,p:[0,2],t:[-1,1,3],x:[-1.6,3.7],y:[-4,7],e:'f′(x) đổi dấu khi qua cả hai điểm nên hàm số có hai cực trị.'},
{h:`f′(x) = x${sq}(x ${M} 3)`,d:x=>x*x*(x-3),f:x=>x**4/4-x**3,p:[0,3],t:[-1,1,4],x:[-2.2,4.9],y:[-9,9],e:'f′(0) = 0 nhưng f′(x) không đổi dấu khi qua 0, nên x = 0 không phải điểm cực trị.'},
{h:`f′(x) = ${M}(x + 2)(x ${M} 1)${sq}`,d:x=>-(x+2)*(x-1)**2,f:x=>-(x**4)/4+1.5*x*x-2*x,p:[-2,1],t:[-3,0,2],x:[-4.2,3.4],y:[-8,9],e:'Thừa số (x − 1)² không bao giờ âm, nên f′(x) không đổi dấu khi qua x = 1.'},
{h:`f′(x) = ${F(`(x ${M} 1)(x ${M} 5)`,`(x ${M} 3)${sq}`)}`,n:'Hàm số không xác định tại x = 3.',d:x=>(x-1)*(x-5)/(x-3)**2,f:x=>x+4/(x-3),p:[1,3,5],u:3,t:[0,2,4,6],x:[-5,11.5],y:[-11,17],e:`Giá trị cực đại là ${M}1, nhỏ hơn giá trị cực tiểu là 7. Cực trị chỉ so với các điểm lân cận.`},
{h:`f′(x) = 3 ${M} 2x khi x &lt; 0; f′(x) = 2x ${M} 3 khi x > 0`,n:'f(x) liên tục trên ℝ, không có đạo hàm tại 0.',d:x=>x<0?3-2*x:2*x-3,f:x=>Math.abs(x)*(x-3),p:[0,1.5],k:0,t:[-1,1,2],x:[-2.2,4.6],y:[-7,6],e:'Không có đạo hàm tại 0, nhưng f(x) liên tục và f′(x) đổi dấu khi qua 0, nên vẫn có cực đại.'}];
let i=clamp((+Q.get('c')||1)-1,0,4),sg,kd,c,msg;
const sl=select('',L.map((_,j)=>[j,`Hàm ${j+1}`]),i,v=>{i=+v;load()});sl.setAttribute('aria-label','Chọn hàm số');
const A=[['cd','Cực đại'],['ct','Cực tiểu'],['no','Không']].map(([k,t])=>button(t,()=>ans(k))),nx=button('Hàm tiếp theo',()=>{i=(i+1)%L.length;sl.value=i;load()},true);
const s=x=>x>0?'+':M,right=j=>c.p[j]===c.u||sg[j]===sg[j+1]?'no':sg[j]>0?'cd':'ct';
function load(){c=L[i];sg=c.t.map(()=>0);kd=[];msg=`${c.n||''} <b>Chọn dấu của f′(x) trên từng khoảng.</b>`;upd()}
function pick(j,v){const t=c.t[j],y=c.d(t);if(Math.sign(y)!==v)msg=`<span class="no">Thử lại.</span> Lấy x = ${neg(t)} trong khoảng này: f′(${neg(t)}) = ${vn(y)}.`;
  else{sg[j]=v;msg=sg.every(Boolean)?`Đủ dấu rồi. <b>Tại x = ${vn(c.p[0])} có cực đại, cực tiểu hay không?</b>`:`<span class="ok">Đúng.</span> f′(x) ${v>0?'> 0: đồ thị đi lên':'&lt; 0: đồ thị đi xuống'} trên khoảng này.`}upd()}
function why(j){const x=`x = ${vn(c.p[j])}`;return c.p[j]===c.u?`Hàm số không xác định tại ${x}.`:sg[j]===sg[j+1]?`f′(x) mang dấu ${s(sg[j])} ở cả hai bên ${x}.`:`f′(x) đổi từ ${s(sg[j])} sang ${s(sg[j+1])} khi qua ${x}.`}
function ans(k){const j=kd.length;if(k!==right(j))msg=`<span class="no">Chưa đúng.</span> ${why(j)}`;else{kd.push(k);msg=kd.length<c.p.length?`<span class="ok">Đúng.</span> ${why(j)} <b>Còn tại x = ${vn(c.p[j+1])}?</b>`:`<span class="ok">Hoàn thành.</span> ${c.e}`}upd()}
function upd(){const q=sg.every(Boolean),end=kd.length===c.p.length;A.forEach(b=>b.hidden=!q||end);nx.hidden=!end;say(`<p><b class="q">${c.h}</b></p><p>${msg}</p>`);redraw()}
start((W,H)=>{if(!c)return;const n=c.p.length,lb=W<480?36:64,u=[],w=[];for(let j=0;j<=n;j++){w.push(j===0||j===n?1.75:1.25);if(j<n)w.push(c.p[j]===c.u?1.7:.8)}
  const k=(W-lb)/w.reduce((a,b)=>a+b),X=[lb];w.forEach((v,j)=>X.push(X[j]+v*k));const r=[0,28,86,148],z=W<480?14:16,m=a=>(X[a]+X[a+1])/2,hi=r[2]+13,lo=r[3]-13,md=(hi+lo)/2;
  ln(0,r[1],W,r[1],C.line,1.5);ln(0,r[2],W,r[2],C.line,1.5);ln(lb,0,lb,r[3],C.line,1.5);ln(0,r[3],W,r[3],C.line,1.5);
  txt(lb/2,14,'x',{s:z,i:1});txt(lb/2,57,'f′(x)',{s:z-1});txt(lb/2,md,'f(x)',{s:z-1});txt(lb+14,14,M+'∞',{s:z});txt(W-16,14,'+∞',{s:z});
  const lv=j=>sg[j]===sg[j+1]?md:sg[j]>0?hi:lo,done=sg.every(Boolean);
  c.p.forEach((p,j)=>{const a=2*j+1,x=m(a),now=done&&kd.length===j;if(now)svg+=`<rect x="${X[a]}" y="1" width="${X[a+1]-X[a]}" height="${r[3]-2}" rx="6" fill="#fde68a" fill-opacity=".55"/>`;txt(x,14,vn(p),{s:z});
    if(p===c.u){for(const q of[-2,2])ln(x+q,r[1],x+q,r[3],C.ink,1.3);if(sg[j])txt(x-19,sg[j]>0?hi:lo,sg[j]>0?'+∞':M+'∞',{s:z-1});if(sg[j+1])txt(x+19,sg[j+1]>0?lo:hi,sg[j+1]>0?M+'∞':'+∞',{s:z-1})}
    else{if(p===c.k)for(const q of[-2,2])ln(x+q,r[1]+8,x+q,r[2]-8,C.ink,1.3);else txt(x,57,'0',{s:z});if(sg[j]&&sg[j+1])txt(x,lv(j),vn(c.f(p)),{s:z-1,c:C.red})}});
  sg.forEach((v,j)=>{const a=2*j,x=m(a),cw=X[a+1]-X[a];if(!v){const side=cw>78,bw=side?34:Math.min(42,cw-4),bh=side?38:26;[1,-1].forEach((q,g)=>put(`s${i}_${j}_${q}`,{x:side?x-37+g*40:x-bw/2,y:side?38:r[1]+2+g*28,w:bw,h:bh,t:s(q),on:()=>pick(j,q),l:`khoảng ${j+1}: dấu ${q>0?'cộng':'trừ'}`,s:'border:1.5px solid #7c93c4;border-radius:7px;background:#fff;font-weight:700;font-size:20px;color:#1d4ed8'}));return}
    txt(x,57,s(v),{s:22,c:v>0?C.green:C.red});
    let x1=X[a]+5,x2=X[a+1]-5,y1=v>0?lo:hi,y2=v>0?hi:lo;if(j===0){txt(lb+15,y1,v>0?M+'∞':'+∞',{s:z-1});x1=lb+31}else if(c.p[j-1]!==c.u&&sg[j-1])y1=lv(j-1);if(j===n){txt(W-16,y2,v>0?'+∞':M+'∞',{s:z-1});x2=W-33}else if(c.p[j]!==c.u&&sg[j+1])y2=lv(j);
    arrow(x1,y1,x2,y2,v>0?C.green:C.red,2)});
  const p=plane(W,H,{x:c.x,y:c.y,box:[8,r[3]+20,W-20,H-r[3]-26]}),e=[-1e9,...c.p,1e9];if(c.u!=null)ln(p.X(c.u),r[3]+20,p.X(c.u),H-6,C.mut,1.5,'5 5');
  sg.forEach((v,j)=>{if(v)p.fn(c.f,v>0?C.green:C.red,{from:e[j]+(e[j]===c.u?1e-3:0),to:e[j+1]-(e[j+1]===c.u?1e-3:0)})});
  c.p.forEach((q,j)=>{if(q===c.u||!sg[j]||!sg[j+1])return;const x=p.X(q),y=p.Y(c.f(q));dot(x,y,C.ink,5);if(kd[j]&&kd[j]!=='no')txt(x+(Math.abs(x-p.X(0))<9?24:0),y+(kd[j]==='cd'?-15:17),kd[j]==='cd'?'CĐ':'CT',{s:14})})});load();
