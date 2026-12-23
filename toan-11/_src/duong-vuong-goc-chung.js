/*{"title":"Tìm đoạn ngắn nhất nối hai đường thẳng chéo nhau","height":540,"out":74}*/
// a: (s; 0; 3), b: (t·cos60°; t·sin60°; 0). Đường vuông góc chung ứng với s = t = 0, khoảng cách 3.
const D=3,th=60*Math.PI/180,u=[Math.cos(th),Math.sin(th),0];let s=+(Q.get('s')??1.8),t=+(Q.get('t')??-1.4);
const rs=range('M trên a',-12,28,Math.round(s*10),v=>{s=v/10;upd()},v=>'vị trí '+vn((v+12)/10,1)),rt=range('N trên b',-26,14,Math.round(t*10),v=>{t=v/10;upd()},v=>'vị trí '+vn((v+26)/10,1));
orbit();cam.yaw=-.4;cam.pitch=.35;
function geo(){const m=[s,0,D],n=[t*u[0],t*u[1],0],d=m.map((v,i)=>v-n[i]),l=Math.hypot(...d),an=w=>Math.acos(clamp(Math.abs(d[0]*w[0]+d[1]*w[1]+d[2]*w[2])/l,0,1))*180/Math.PI;return{m,n,l,A:an([1,0,0]),B:an(u)}}
const dg=v=>Math.abs(v-90)<1e-6?'90°':(v>89.5?'≈ '+vn(v,1):'≈ '+Math.round(v))+'°';
function upd(){const g=geo(),pa=Math.abs(g.A-90)<1e-6,pb=Math.abs(g.B-90)<1e-6;
  say(`<p>MN <b class="q">${pa&&pb?'= 3':'≈ '+g.l.toFixed(2).replace('.',',')}</b>; góc với a: <b class="q">${dg(g.A)}</b>; góc với b: <b class="q">${dg(g.B)}</b>.</p><p>${pa&&pb?'<span class="ok">Ngắn nhất rồi.</span> MN vuông góc với cả a và b: đó là đoạn vuông góc chung.':pa||pb?`MN mới vuông góc với ${pa?'a':'b'}. Dời ${pa?'N':'M'} thì MN còn ngắn hơn được.`:'<b>Dời M và N để MN ngắn nhất.</b> Để ý hai góc khi MN ngắn lại.'}</p>`);redraw()}
start((W,H)=>{const k=Math.min((H-44)/5,(W-16)/6.6),cx=W/2,cy=H/2,P=v=>pr3([v[0]-.75,v[1]+.4,v[2]-1.5],k,cx,cy),g=geo(),at=(w,r,z)=>[w[0]*r,w[1]*r,z],line=(w,z,r0,r1,c,wd,d)=>{const p=P(at(w,r0,z)),q=P(at(w,r1,z));ln(p[0],p[1],q[0],q[1],c,wd,d);return[p,q]};
  const ux=[1,0,0];poly([[-1.7,-2.75],[3.2,-2.75],[3.2,1.95],[-1.7,1.95]].map(q=>P([...q,0])),{f:'#16a34a',fo:.1,c:'#86b89a',w:1.3});const c=P([2.75,-2.35,0]);txt(c[0],c[1],'(Q)',{s:13,c:C.green});
  line(ux,0,-1.6,3,C.blue,1.6,'6 5');line(u,0,-2.95,2.05,C.red,3.2);const ea=line(ux,D,-1.6,3.1,C.blue,3.2),A=P([3.1,0,D]),B=P(at(u,2.05,0)),A1=P([3,0,0]);txt(A[0]+10,A[1]-9,'a',{c:C.blue,i:1,s:17});txt(B[0]+11,B[1]-7,'b',{c:C.red,i:1,s:17});txt(A1[0]+12,A1[1]+3,"a'",{c:C.blue,i:1,s:15});
  const m=P(g.m),n=P(g.n),h=P([s,0,0]);ln(m[0],m[1],h[0],h[1],C.mut,1.8,'5 5');dot(h[0],h[1],C.mut,4);if(Math.hypot(h[0]-n[0],h[1]-n[1])>20)txt(h[0]+(h[0]<n[0]||s>1.9?-13:13),h[1]+12,'H',{c:C.mut,s:14});
  const ok=Math.abs(g.A-90)<1e-6,ob=Math.abs(g.B-90)<1e-6;ln(m[0],m[1],n[0],n[1],ok&&ob?C.green:C.org,3.6);
  const sq=(o,w,e)=>{const r=.42,l=g.l,d=e.map((v,i)=>(v-o[i])/l*r),x=w.map(v=>v*r),a=o.map((v,i)=>v+d[i]),b=a.map((v,i)=>v+x[i]),z=o.map((v,i)=>v+x[i]);poly([a,b,z].map(P),{open:1,c:C.green,w:2})};if(ok)sq(g.m,ux,g.n);if(ob)sq(g.n,u,g.m);
  const drag=(w,z,f)=>(px,py)=>{const o=P([0,0,z]),e=P(at(w,1,z)),dx=e[0]-o[0],dy=e[1]-o[1],L=dx*dx+dy*dy;if(L>60)f(Math.round(((px-o[0])*dx+(py-o[1])*dy)/L*10)/10)};
  txt(m[0],m[1]-20,'M');txt(n[0],n[1]+21,'N');
  grip(m[0],m[1],drag(ux,D,v=>{s=clamp(v,-1.2,2.8);rs.put(Math.round(s*10));upd()}),C.blue);grip(n[0],n[1],drag(u,0,v=>{t=clamp(v,-2.6,1.4);rt.put(Math.round(t*10));upd()}),C.red)});upd();
