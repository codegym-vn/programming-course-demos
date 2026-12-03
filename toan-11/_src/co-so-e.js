/*{"title":"Cơ số nào làm hàm số mũ trùng với đạo hàm của nó?","height":520,"out":74}*/
let a=+Q.get('a')||2,x=1;
const ra=range('Cơ số a',.5,4,a,v=>{a=v;upd()},v=>vn(v),.02),rx=range('x',-1.5,1.5,x,v=>{x=v;upd()},v=>vn(v),.1);
const f2=v=>{const t=Math.abs(v).toFixed(2);return(v<0&&+t?M:'')+t.replace('.',',')};
function upd(){const r=Math.log(a),y=a**x,e=Math.abs(a-2.72)<.005;let t;
  if(Math.abs(a-1)<.005)t='a = 1 thì y = 1 là hàm hằng, hệ số góc luôn bằng 0. Đây không phải hàm số mũ.';
  else if(e)t='<span class="ok">Hai đồ thị gần như trùng nhau.</span> Trùng khít khi a = e ≈ 2,71828: khi đó ln a = 1.';
  else if(a<1)t='Hàm số nghịch biến nên đạo hàm âm. Tăng a lên trên 1 rồi tìm tiếp.';
  else if(Math.abs(a-Math.E)<.12)t=`Rất gần rồi. ${a<Math.E?'Tăng':'Giảm'} a thêm một chút.`;
  else t=a<Math.E?`Đạo hàm còn thấp hơn hàm số. <b>Chỉnh a để hai đồ thị trùng nhau.</b>`:'Đạo hàm vượt lên trên hàm số. <b>Chỉnh a để hai đồ thị trùng nhau.</b>';
  say(`<p>${t}</p><p>Tại x = ${vn(x)}: giá trị <span class="q">≈ ${f2(y)}</span>, hệ số góc <span class="q">≈ ${f2(y*r)}</span>, tỉ số <b class="q">≈ ${f2(r)}</b>. Đổi x, tỉ số này có đổi không?</p>`);redraw()}
start((W,H)=>{const m=W<480,p=plane(W,H,{x:m?[-2,2]:[-3.2,3.2],y:[-1.4,5.4],sx:1,sy:1}),r=Math.log(a),y=a**x,s=y*r,k=p.u,ky=p.Y(0)-p.Y(1),d=52/Math.hypot(k,s*ky);
  p.fn(t=>a**t,C.blue,{w:3.2});p.fn(t=>a**t*r,C.red,{w:3,d:'8 6'});p.clip(()=>{ln(p.X(x-d),p.Y(y-s*d),p.X(x+d),p.Y(y+s*d),C.org,2.5);ln(p.X(x),p.Y(0),p.X(x),p.Y(Math.max(y,s)),C.line,1.3,'3 4')});
  const lx=p.X(p.xa)+(m?6:10);ln(lx,26,lx+26,26,C.blue,3.2);txt(lx+32,26,'y = a^x',{c:C.blue,a:'start'});ln(lx,50,lx+26,50,C.red,3,'8 6');txt(lx+32,50,"(a^x)'",{c:C.red,a:'start'});
  if(s<p.yb&&s>p.ya)dot(p.X(x),p.Y(s),C.red,5);if(y<p.yb)grip(p.X(x),p.Y(y),q=>{x=clamp(Math.round(p.ix(q)*10)/10,-1.5,1.5);rx.put(x);upd()},C.blue)});upd();
