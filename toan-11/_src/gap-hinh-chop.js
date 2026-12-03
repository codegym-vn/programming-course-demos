/*{"title":"Lưới này có gấp được thành hình chóp tứ giác đều không?","height":540,"out":74}*/
// Đáy vuông cạnh x, bốn tam giác cân có đường cao (trung đoạn) d. Gấp tới khi các đỉnh chụm nhau, hoặc nằm bẹt xuống đáy.
let x=+Q.get('x')||12,d=+Q.get('d')||5,f=+Q.get('f')||0;
const rf=range('Gấp',0,100,f*100,v=>{f=v/100;upd()},v=>v+'%'),rx=range('Cạnh đáy x',6,16,x,v=>{x=v;upd()},v=>v+' cm',2),rd=range('Trung đoạn d',3,14,d,v=>{d=v;upd()},v=>v+' cm');
orbit();cam.yaw=.5;cam.pitch=.62;
const can=()=>d>x/2,top_=()=>can()?Math.acos(-x/2/d):Math.PI;
function upd(){const h2=d*d-x*x/4,h=Math.sqrt(Math.max(0,h2)),done=f>.995;let t;
  if(!done)t=f<.02?`<p>Lưới có đáy vuông cạnh ${x} cm, trung đoạn mỗi mặt bên là ${d} cm.</p><p><b>Đoán xem bốn đỉnh có chụm lại được không?</b> Kéo thanh Gấp để kiểm tra.</p>`:`<p>Mỗi tam giác quay quanh cạnh đáy của nó.</p><p>Gấp tiếp tới 100% xem bốn đỉnh có gặp nhau không.</p>`;
  else t=can()?`<p><span class="ok">Khép kín.</span> Vì d = ${d} lớn hơn x/2 = ${x/2} nên bốn đỉnh gặp nhau phía trên tâm đáy.</p><p>Chiều cao <b class="q">h = √(${d}<sup>2</sup> ${M} ${x/2}<sup>2</sup>) ${Number.isInteger(h)?'= '+h:'≈ '+vn(h)} cm</b>, ngắn hơn trung đoạn.</p>`:d===x/2?`<p><span class="no">Không thành hình chóp.</span> d = x/2 = ${d} nên bốn đỉnh gặp nhau ngay trên mặt đáy.</p><p>Hình bị bẹt, chiều cao bằng 0. Tăng d hoặc giảm x.</p>`:`<p><span class="no">Không khép được.</span> d = ${d} nhỏ hơn x/2 = ${x/2}: gấp hết cỡ mà đỉnh chưa tới tâm đáy.</p><p>Tăng d hoặc giảm x rồi gấp lại.</p>`;
  say(t);redraw()}
start((W,H)=>{const R=x/2+d,k=Math.min((W-24)/(R*2.05),(H-28)/(R*1.5),24),cx=W/2,cy=H/2+k*R*.12,P=v=>pr3(v,k,cx,cy),a=x/2,g=f*top_(),o=a+d*Math.cos(g),z=d*Math.sin(g),rot=([p,q],i)=>[[p,q],[-q,p],[-p,-q],[q,-p]][i],T=[];
  for(let i=0;i<4;i++){const v=[[a,-a,0],[a,a,0],[o,0,z]].map(([p,q,r])=>[...rot([p,q],i),r]),p=v.map(P);T.push({p,z:(p[0][2]+p[1][2]+p[2][2])/3,i,m:P([...rot([a,0],i),0])})}
  const B=[[-a,-a],[a,-a],[a,a],[-a,a]].map(q=>P([...q,0]));poly(B,{f:'#fde68a',fo:1,c:C.ink,w:2});const O=P([0,0,0]);
  T.sort((p,q)=>q.z-p.z).forEach(t=>{poly(t.p,{f:['#93c5fd','#bfdbfe','#93c5fd','#bfdbfe'][t.i],fo:.72,c:C.blue,w:2});if(t.i===0)ln(t.m[0],t.m[1],t.p[2][0],t.p[2][1],C.red,2.4)});
  dot(O[0],O[1],C.ink,4);T.forEach(t=>dot(t.p[2][0],t.p[2][1],C.blue,5));const q=T.find(t=>t.i===0),mx=(q.m[0]+q.p[2][0])/2,my=(q.m[1]+q.p[2][1])/2;txt(mx+12,my-8,'d',{c:C.red,i:1,s:17});
  if(f>.995&&can()){const S=P([0,0,z]);ln(O[0],O[1],S[0],S[1],C.green,2.6,'6 4');txt((O[0]+S[0])/2-12,(O[1]+S[1])/2,'h',{c:C.green,i:1,s:17})}
  const e=P([...rot([a,0],3),0]);if(f<.3)txt(e[0],e[1]-13,'x',{i:1,s:17})});upd();
