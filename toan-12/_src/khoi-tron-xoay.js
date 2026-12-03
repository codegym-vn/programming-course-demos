/*{"title":"Khối tròn xoay: lát cắt là hình gì?","height":540,"out":74}*/
// m=khan: miền kẹp giữa y = √x và y = x/2 trên [0; 4]
const ring=Q.get('m')==='khan',f=Math.sqrt,g=x=>ring?x/2:0;let th=+Q.get('q')||0,x=2;cam.yaw=-.55;cam.pitch=.28;orbit();
const rq=range('Quay quanh Ox',0,360,th,v=>{th=v;upd()},v=>v+'°',5);range('Vị trí lát cắt x',.5,3.5,x,v=>{x=v;upd()},vn,.5);
button('Quay',()=>{anim(2200,t=>{th=Math.round(t*72)*5;rq.put(th);upd()})},true);
const rt=v=>Number.isInteger(f(v))?f(v):`√${vn(v)}`;
function upd(){const r=rt(x),a=vn(x/2),s2='<sup>2</sup>',R=`π · ${/√/.test(r)?`(${r})`:r}${s2}`,z=(f(x)-x/2)**2;say(th<360?`<p>Miền màu xanh nằm ${ring?`giữa <b class="q">y = √x</b> và <b class="q">y = ${frac('x','2')}</b>`:'dưới đồ thị <b class="q">y = √x</b>'}, với <span class="q">0 ≤ x ≤ 4</span>.</p><p><b>Quay đủ 360°, đoạn màu cam quét ra hình gì?</b></p>`:ring?`<p>Hình <b>vành khăn</b>: <b class="q">S(${vn(x)}) = ${R} ${M} π · ${a}${s2} = ${x-x*x/4===1?'':vn(x-x*x/4,4)}π</b>.</p><p>Đừng nhầm với <span class="q">π · (${r} ${M} ${a})${s2} ${x===1?'=':'≈'} ${vn(z)}π</span>: đó là hình tròn có bán kính bằng đoạn cam.</p>`:`<p><b>Hình tròn</b> bán kính f(${vn(x)}) = ${r}: <b class="q">S(${vn(x)}) = ${R} = ${x===1?'':vn(x)}π</b>.</p><p>Cộng dồn mọi lát cắt từ x = 0 đến x = 4 bằng tích phân, ta được thể tích.</p>`);redraw()}
start((W,H)=>{const s=Math.min(W/5.4,H/4.9),P=(u,r,t)=>pr3([u-2.1,r*Math.sin(t),r*Math.cos(t)],s,W/2,H/2+8),T=th*Math.PI/180,nt=Math.max(1,Math.round(th/15)),far=pr3([1,0,0],1,0,0)[2]>0,qs=[];
  const sheet=(F,c,o)=>{for(let i=0;i<14;i++){const a=4*(i/14)**1.5,b=4*((i+1)/14)**1.5;for(let j=0;j<nt;j++){const t=T*j/nt,v=T*(j+1)/nt,p=[P(a,F(a),t),P(b,F(b),t),P(b,F(b),v),P(a,F(a),v)];qs.push({p,m:(a+b)/2,d:p.reduce((k,e)=>k+e[2],0),c,o})}}};
  const arc=(u,r,k=1)=>Array.from({length:61},(_,j)=>P(u,r,T*(k>0?j:60-j)/60)),disc=(u,o)=>poly([...arc(u,f(u)),...(ring?arc(u,g(u),-1):[P(u,0,0)])],o);
  if(th){sheet(f,C.blue,.13);if(ring)sheet(g,C.red,.13)}qs.sort((a,b)=>b.d-a.d);const draw=q=>poly(q.p,{f:q.c,fo:q.o,c:q.c==C.red?'#e3a5a5':'#a9bdea',w:.7});
  const O=P(0,0,0),E=P(4.75,0,0),Y=P(0,2.2,0);arrow(O[0],O[1],Y[0],Y[1],C.mut,1.5);txt(Y[0]-12,Y[1]+4,'y',{i:1});
  const cap=()=>{if(th&&!ring)disc(4,{f:C.blue,fo:.1,c:'#a9bdea',w:1})};
  if(far)cap();qs.filter(q=>(q.m>x)===far).forEach(draw);ln(O[0],O[1],E[0],E[1],C.mut,1.5);
  if(th){disc(x,{f:'#f59e0b',fo:.75,c:'none',w:0});poly(arc(x,f(x)),{open:1,c:C.org,w:2.5});if(ring)poly(arc(x,g(x)),{open:1,c:C.org,w:2.5})}
  qs.filter(q=>(q.m>x)!==far).forEach(draw);if(!far)cap();
  const top=[],bot=[];for(let j=0;j<=40;j++){const u=4*(j/40)**2;top.push(P(u,f(u),0));bot.unshift(P(u,g(u),0))}poly([...top,...bot],{f:C.blue,fo:th?.16:.3,c:C.blue,w:2.2});
  const a=P(x,g(x),0),b=P(x,f(x),0);ln(a[0],a[1],b[0],b[1],C.org,5);arrow(E[0]-8,E[1]-8*(E[1]-O[1])/(E[0]-O[0]||1),E[0],E[1],C.mut,1.5);txt(E[0],E[1]+15,'x',{i:1});txt(O[0]-13,O[1]+9,'O',{s:14})});upd();
