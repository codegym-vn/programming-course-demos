/*{"title":"Giá trị bất thường: xa tới đâu thì tính là bất thường?","height":460,"out":76}*/
const G=[12,14,15,15,16,17,18,19,20],MX=40;let x=+(Q.get('x')??20),rao=Q.get('r')==='1';
const rx=range('Giá trị của điểm đỏ',0,MX,x,v=>{x=v;upd()});
const bt=button('Kiểm tra',()=>{rao=!rao;upd()},true);bt.style.minWidth='150px';
const med=a=>{const h=a.length>>1;return a.length%2?a[h]:(a[h-1]+a[h])/2};
function tk(){const a=[...G,x].sort((p,q)=>p-q),q1=med(a.slice(0,5)),q3=med(a.slice(5)),d=q3-q1;return{a,q1,q3,d,lo:q1-1.5*d,hi:q3+1.5*d,R:a[9]-a[0]}}
function upd(){const t=tk(),bad=x>t.hi||x<t.lo;bt.textContent=rao?'Ẩn hàng rào':'Kiểm tra';
  say(!rao?`<p>Số phút tới trường của 10 bạn, điểm đỏ là ${x} phút.</p><p><b>Kéo điểm đỏ tới chỗ em cho là vừa đủ bất thường</b>, rồi bấm Kiểm tra.</p>`
    :`<p>${bad?`<span class="no">${x} là giá trị bất thường</span> vì ${x>t.hi?`${x} > ${vn(t.hi)}`:`${x} < ${vn(t.lo)}`}`:x===t.hi||x===t.lo?`<b>${x} nằm đúng trên hàng rào</b> nên chưa bị coi là bất thường`:`<b>${x} chưa phải giá trị bất thường</b>, vẫn nằm giữa hai hàng rào`}.</p><p>Kéo ra xa nữa và so sánh: R thay đổi thế nào, Δ<sub>Q</sub> thay đổi thế nào?</p>`);redraw()}
start((W,H)=>{const t=tk(),L=16,k=(W-32)/MX,X=v=>L+v*k,ya=H*.56,s=Math.min(17,k*.95+6),cn={};
  if(rao){svg+=`<rect x="${X(t.lo)}" y="26" width="${(t.hi-t.lo)*k}" height="${ya-26}" fill="#15803d" fill-opacity=".07"/>`;
    for(const[v,a]of[[t.lo,'end'],[t.hi,'start']]){ln(X(v),26,X(v),ya,C.green,2.4,'7 5');txt(X(v),13,(W<480?'':'hàng rào ')+vn(v),{c:C.green})}}
  svg+=`<rect x="${X(t.q1)}" y="${ya-5}" width="${t.d*k}" height="10" rx="3" fill="${C.blue}" fill-opacity=".32"/>`;
  ln(X(0),ya,X(MX),ya,C.mut,2);for(let v=0;v<=MX;v+=5){ln(X(v),ya-5,X(v),ya+5,C.mut,1.5);txt(X(v),ya+18,v,{s:13,c:C.mut,w:500})}
  G.forEach(v=>{cn[v]=(cn[v]||0)+1;circ(X(v),ya-6-s*(cn[v]-.5),Math.min(s/2-1,7),{f:C.ink,c:'#fff',w:1})});
  grip(X(x),ya-8-s*((cn[x]||0)+.6),px=>{x=clamp(Math.round((px-L)/k),0,MX);rx.put(x);upd()},C.red);txt(X(x),ya-8-s*((cn[x]||0)+.6)-22,x,{c:C.red,w:700,s:16});
  const y1=ya+(H-ya)*.5,y2=ya+(H-ya)*.82,a0=t.a[0];
  const lab=(y,u,v,c,l)=>{ln(X(u),y,X(v),y,c,7);const phai=X(v)+14+l.length*8<W;txt(phai?X(v)+12:X(u)-12,y,l,{a:phai?'start':'end',c})};
  lab(y1,a0,t.a[9],C.red,`R = ${t.R}`);lab(y2,t.q1,t.q3,C.blue,`Δ_Q = ${vn(t.d)}`)});upd();
