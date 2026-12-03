/*{"title":"Vì sao diện tích hình thang cong là F(b) − F(a)?","height":560,"out":74}*/
const f=x=>4*x-x*x,S=x=>2*x*x-x**3/3;let x=1,h=.8;
const rx=range('x',0,3,x,v=>{x=v;upd()},vn,.1),rh=range('h',.02,1,h,v=>{h=v;upd()},vn,.02);button('Thu nhỏ h',()=>{const a=h;anim(1600,t=>{h=Math.round((a+(.02-a)*t)*50)/50;rh.put(h);upd()})},true);
const near=(v,d=3)=>(Math.abs(v*10**d-Math.round(v*10**d))<1e-7?'= ':'≈ ')+vn(v,d);
function upd(){const d=S(x+h)-S(x);say(`<p>Dải màu cam có diện tích ΔS ${near(d)}, nên <b class="q">ΔS : h ${near(d/h,2)}</b>; còn <b class="q">f(x) = ${vn(f(x))}</b>.</p><p>${h>.1?'<b>Kéo h về gần 0 và so sánh hai số này.</b>':'h càng nhỏ, ΔS : h càng gần f(x), nên <b>S′(x) = f(x)</b>. Vì S(0) = 0 nên <b class="q">S(b) = F(b) − F(0)</b>, với F là nguyên hàm bất kì của f.'}</p>`);redraw()}
start((W,H)=>{const g=H*.5,X=[-.35,4.4],p=plane(W,H,{x:X,y:[-.7,4.7],box:[8,14,W-20,g-26],sx:1,sy:1}),area=(a,b,o)=>{const q=[[p.X(a),p.Y(0)]];for(let j=0;j<=60;j++){const t=a+(b-a)*j/60;q.push([p.X(t),p.Y(f(t))])}q.push([p.X(b),p.Y(0)]);poly(q,o)};
  area(0,x,{f:C.blue,fo:.22,c:'none',w:0});area(x,x+h,{f:'#f59e0b',fo:.7,c:'none',w:0});p.fn(f,C.ink,{from:0,to:4});
  poly([[p.X(x),p.Y(0)],[p.X(x),p.Y(f(x))],[p.X(x+h),p.Y(f(x))],[p.X(x+h),p.Y(0)]],{c:C.org,w:1.6,d:'4 4'});grip(p.X(x),p.Y(0),px=>{x=clamp(Math.round(p.ix(px)*10)/10,0,3);rx.put(x);upd()},C.blue);
  txt(p.X(3.2),p.Y(f(3.2))-14,'y = f(x)',{s:14,a:'start'});if(x>=.8)txt(p.X(x*.66),p.Y(f(x*.66)*.42),'S(x)',{s:15,c:C.blue});
  const q=plane(W,H,{x:X,y:[-1.3,11.8],box:[8,g+14,W-20,g-22],sx:1,sy:5,yl:'S'}),x0=q.X(x),y0=q.Y(S(x)),x1=q.X(x+h),y1=q.Y(S(x+h));q.fn(S,C.blue,{from:0,to:x});q.fn(S,'#f59e0b',{from:x,to:x+h,w:4});
  ln(x0,y0,x1,y0,C.org,1.6,'4 4');ln(x1,y0,x1,y1,C.org,2);if(y0-y1>16)txt(x1+8,(y0+y1)/2,'ΔS',{s:14,c:C.org,a:'start'});dot(x0,y0,C.blue,5.5);ln(x0,p.Y(0)+14,x0,y0-7,'#9db4ea',1.3,'3 5');txt(x0-10,y0-13,'S(x)',{s:14,c:C.blue,a:x0<60?'start':'end'})});upd();
