/*{"title":"Quỹ đạo cắt nhau thì hai vật có va chạm không?","height":560,"out":98}*/
const A=[1,1,0],U=[1,1,1],L=[{b:[0,6,2],v:[1,-1,0],e:'Hai quỹ đạo cắt nhau tại I(3; 3; 2). Nhưng vật 1 đến I lúc t = 2, vật 2 đến lúc t = 3.',I:1},{b:[1,5,0],v:[1,-1,1],e:'Cả hai vật cùng đến I(3; 3; 2) đúng lúc t = 2.',I:1,hit:1},{b:[0,6,4],v:[1,-1,0],e:'Hai quỹ đạo chéo nhau, không có điểm chung. Xoay hình để thấy chúng cách nhau.'}];
let i=clamp((+Q.get('c')||1)-1,0,2),t=0,g=null,fin=0;cam.yaw=-.35;cam.pitch=.5;orbit();
const at=(p,v,s)=>p.map((q,j)=>q+v[j]*s),co=(p,v)=>'('+p.map((q,j)=>v[j]?(q?`${q} ${v[j]>0?'+':M} t`:`${v[j]>0?'':M}t`):q).join('; ')+')';
const sg=seg('Cặp vật',[[0,'1'],[1,'2'],[2,'3']],i,v=>{i=v;t=0;g=null;fin=0;rt.put(0);upd()}),rt=range('Thời gian t',0,5,0,v=>{t=v;upd()},v=>vn(v,1),.1);
const run=k=>{g=k;const me=i;anim(3600,u=>{if(i!==me||g==null)return;t=Math.round(u*50)/10;rt.put(t);fin=u===1;upd()})},b1=button('Có va chạm',()=>run(1)),b2=button('Không va chạm',()=>run(0)),b3=button('Cặp tiếp theo',()=>{i=(i+1)%3;sg.set(i);t=0;g=null;fin=0;rt.put(0);upd()},true);
function upd(){const c=L[i];b1.hidden=b2.hidden=g!=null;b3.hidden=g==null;
  say(`<p>Vật 1 ở <b class="q" style="color:${C.blue}">${co(A,U)}</b>, vật 2 ở <b class="q" style="color:${C.red}">${co(c.b,c.v)}</b>.</p><p>${g==null?'Hai vật xuất phát cùng lúc. <b>Em đoán chúng có va chạm không?</b> Kéo hình để xoay.':fin?`${g===+!!c.hit?'<span class="ok">Đoán đúng.</span>':'<span class="no">Đoán chưa đúng.</span>'} ${c.e}`:'Quan sát hai vật bay...'}</p>`);redraw()}
start((W,H)=>{const c=L[i],s=Math.min(W/8.6,H/7.8),P=v=>pr3([v[0]-3,v[1]-3,v[2]-1.9],s,W/2,H/2-4),l=(a,b,k,w,d)=>{const p=P(a),q=P(b);ln(p[0],p[1],q[0],q[1],k,w,d)};
  poly([[0,0,0],[6,0,0],[6,6,0],[0,6,0]].map(P),{f:'#f1f5f9',c:'#cbd5e1',w:1});for(let j=1;j<6;j++){l([j,0,0],[j,6,0],'#dde4ec',1);l([0,j,0],[6,j,0],'#dde4ec',1)}
  [['x',[6.9,0,0]],['y',[0,6.9,0]],['z',[0,0,5.4]]].forEach(([n,v])=>{const o=P([0,0,0]),p=P(v);arrow(o[0],o[1],p[0],p[1],C.mut,1.5);txt(p[0]+(n==='z'?12:n==='x'?10:0),p[1]+(n==='z'?2:n==='x'?6:-11),n,{i:1})});const o=P([0,0,0]);txt(o[0]-10,o[1]+10,'O',{s:13});
  const bd=[[A,U,C.blue,'1'],[c.b,c.v,C.red,'2']];bd.forEach(([p,v,k])=>{l(p,at(p,v,5),k,1.5,'5 6');if(t)l(p,at(p,v,t),k,3.5)});
  if(c.I&&fin){const q=P([3,3,2]);circ(q[0],q[1],9,{c:C.ink,w:2});txt(q[0]+18,q[1]+2,'I',{i:1,s:17})}
  bd.forEach(([p,v,k,n])=>{const a=at(p,v,t),q=P(a),f=P([a[0],a[1],0]);ln(q[0],q[1],f[0],f[1],k,1.2,'2 4');circ(f[0],f[1],3,{f:k,fo:.45,c:'none',w:0});circ(q[0],q[1],10,{f:k,c:'#fff',w:2});svg+=`<text x="${q[0]}" y="${q[1]+.5}" font-size="13" font-weight="700" fill="#fff" text-anchor="middle" dominant-baseline="central" pointer-events="none">${n}</text>`});
  const d=Math.hypot(...at(A,U,t).map((q,j)=>q-at(c.b,c.v,t)[j]));txt(2,12,`Khoảng cách ${d<1e-9?'= 0':'≈ '+vn(d)}`,{s:14,c:C.mut,a:'start'})});upd();
