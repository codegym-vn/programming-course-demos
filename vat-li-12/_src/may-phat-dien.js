/*{"title":"Nguyên tắc của máy phát điện xoay chiều","height":590,"out":66,"label":"Khung dây quay giữa hai cực nam châm, nối bóng đèn qua hai vành khuyên và chổi quét; đồ thị từ thông và suất điện động theo thời gian"}*/
// ?a góc α (độ, dừng hình) ; f (vòng/s) ; N
// B hướng từ N sang S (+x), khung quay quanh trục z. Từ thông mỗi vòng Φ = BS cos α; e = NBSω sin α; chiều dòng điện lấy theo tích có hướng.
const B=.2,S=.01,half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 calc(15% + 85px)');
let f=+(Q.get('f')||.5),N=+(Q.get('N')||200),al=(+(Q.get('a')||20))*Math.PI/180,cham=0;if(Q.has('a'))running=false;
const dung=()=>{if(running)$('pause').click()},rf=range('Tốc độ quay',.25,1,.25,f,v=>vn(v,2)+' vòng/s',v=>{const g=al%TAU;f=v;al=g;cham=1}),rn=range('Số vòng dây N',50,200,50,N,v=>v,v=>{N=v;cham=1}),ra=range('Góc α',0,359,1,0,v=>v+'°',v=>{dung();al=v*Math.PI/180;cham=2});half(rf,rn,ra);
const tinh=a=>{const n=[Math.cos(a),Math.sin(a),0],u=V3.cross(n,[0,0,1]),w=TAU*f;return{n,u,phi:B*S*n[0],e:N*B*S*w*Math.sin(a),dl:V3.cross(n,u)}};
start((W,H,dt)=>{al=(al+TAU*f*dt)%(TAU*Math.round(4*f));const wide=W>560,w=wide?W*.6:W,h=wide?H:H*.58,s=Math.min(w/(wide?6.4:6.8),h/5.9),P=V3.cam(.36,.46,s,w*.53,h*(wide?.45:.41),20),o=tinh(al),R=1.15,ZL=1.25,ZB=.95,M=(v,r,z)=>P([v[0]*r,v[1]*r,z]),deg=Math.round(al%TAU*180/Math.PI)%360,I=Math.abs(o.e)<1e-3?0:Math.sign(o.e);
  ra.put(deg);
  // cực nam châm có mặt lõm
  const cuc=(k,col,t)=>{const p=[];for(let i=0;i<=10;i++){const q=(i/10-.5)*1.2;p.push([k*1.5*Math.cos(q),1.5*Math.sin(q)])}p.push([k*2.6,1.5*Math.sin(.6)],[k*2.6,-1.5*Math.sin(.6)]);if(k<0)p.reverse();const n=p.length,F=[];for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n],q=[[a[0],a[1],ZB],[a[0],a[1],-ZB],[b[0],b[1],-ZB],[b[0],b[1],ZB]].map(P);if(V3.front(q)||V3.front(q.slice().reverse())){const nx=-(b[1]-a[1])*1,ny=(b[0]-a[0]),l=Math.hypot(nx,ny);F.push([q,Math.abs(ny/l)>.9?(a[1]+b[1]>0?.25:-.3):-.14-.1*Math.abs(nx/l),(q[0][3]+q[1][3]+q[2][3]+q[3][3])/4])}}
    F.sort((a,b)=>a[2]-b[2]).forEach(v=>V3.poly(v[0],V3.sh(col,v[1]),V3.sh(col,v[1]-.06),.8));const c=p.map(v=>P([v[0],v[1],ZB]));V3.poly(c,col,'rgba(15,23,42,.55)',1.2);const m=P([k*2.08,0,ZB]);T(t,m[0],m[1],{s:25,w:800,c:'#fff'})};
  cuc(-1,'#dc2626','N');
  for(const y of[-.55,0,.55])for(const z of[-.7]){const x=Math.sqrt(2.25-y*y),a=P([-x,y,z]),b=P([x,y,z]),m=P([-x*.35,y,z]);line([a,b],'#86c79b',1.5);arrow(a[0],a[1],m[0],m[1],'#4d9a68',1.6)}
  // khung dây: cạnh 1 (cam đậm) ở phía u, cạnh 2 (vàng) ở phía -u; xếp theo độ gần
  const c1='#ea580c',c2='#eab308',un=V3.mul(o.u,-1),st='#5b2b0a',th=(p,c,lw)=>{line(p,st,lw+2);line(p,c,lw)};
  const A1=M(o.u,R,ZL),A2=M(o.u,R,-ZL),B1=M(un,R,ZL),B2=M(un,R,-ZL),c0=P([0,0,-ZL]),z1=2,z2=2.7,zt=3.15;
  const canh=(v,c)=>()=>{th([M(v,R,-ZL),M(v,R,ZL)],c,4.6)},noi=(v,c,z)=>()=>{th([M(v,R,ZL),M(v,.2,ZL),M(v,.2,z)],c,4)};
  th([A2,c0],c1,4.4);th([B2,c0],c2,4.4);
  const ve=[[A1[3]+A2[3],canh(o.u,c1)],[B1[3]+B2[3],canh(un,c2)]].sort((a,b)=>a[0]-b[0]);ve[0][1]();line([P([0,0,-1.9]),P([0,0,-ZL])],'#64748b',5);line([P([0,0,-ZL]),P([0,0,zt])],'#64748b',5);ve[1][1]();noi(o.u,c1,z1)();noi(un,c2,z2)();
  // pháp tuyến và góc α
  V3.arr(P,[0,0,0],V3.mul(o.n,1.25),'#475569','n',{r:.05,gap:12,s:16});
  // chiều dòng điện trong hai cạnh
  if(I)for(const[v,k]of[[o.u,1],[un,-1]]){const d=o.dl[2]*k*I;V3.arr(P,[v[0]*R,v[1]*R,-d*.5],[0,0,d],'#7c2d12','',{r:.065})}
  cuc(1,'#2563eb','S');


  // vành khuyên, chổi quét, bóng đèn
  const vong=(z,c)=>{const q=r=>Array.from({length:28},(_,i)=>P([r*Math.cos(i/28*TAU),r*Math.sin(i/28*TAU),z]));const q2=Array.from({length:28},(_,i)=>P([.42*Math.cos(i/28*TAU),.42*Math.sin(i/28*TAU),z-.16]));V3.poly(q2,V3.sh(c,-.35),st,1);V3.poly(q(.42),c,st,1.3);V3.poly(q(.2),'#f8fafc',st,1);const u=P([0,0,z]);ball(u[0],u[1],3.2,'#64748b')};
  const lx=w*.5,ly=h-25,den=(z,x1)=>{const a=P([0,-.43,z-.08]),b=[a[0],a[1]+13];line([b,[b[0],ly],[x1,ly]],'#334155',2.2);box(a[0]-5,a[1]-1,10,15,2,'#475569','#0f172a',1.2)};
  const e1=P([0,-.43,z1-.08]),e2=P([0,-.43,z2-.08]);
  vong(z1,c1);
  // dây ra: chổi trước đi xuống rồi vòng dưới, chổi sau đi thẳng
  line([[e1[0],e1[1]+12],[e1[0],ly-17],[lx-0,ly-17],[lx,ly-9]],'#334155',2.2);line([[e2[0],e2[1]+12],[e2[0],ly+13],[lx,ly+13],[lx,ly+5]],'#334155',2.2);box(e1[0]-5,e1[1]-1,10,15,2,'#475569','#0f172a',1.2);vong(z2,c2);box(e2[0]-5,e2[1]-1,10,15,2,'#475569','#0f172a',1.2);
  const sang=clamp((o.e/1.6)**2,0,1);if(sang>.02){const gr=g.createRadialGradient(lx,ly-2,4,lx,ly-2,34);gr.addColorStop(0,`rgba(250,204,21,${.25+sang*.7})`);gr.addColorStop(1,'rgba(250,204,21,0)');g.fillStyle=gr;g.beginPath();g.arc(lx,ly-2,34,0,TAU);g.fill()}ball(lx,ly-2,11,sang>.02?`rgb(254,${240-sang*10|0},${190-sang*130|0})`:'#f8fafc','','','#475569');line([[lx-7,ly-10],[lx+7,ly+6]],'#475569',1.6);line([[lx+7,ly-10],[lx-7,ly+6]],'#475569',1.6);
  // dòng điện ngoài đi từ cạnh nào ra: cạnh có chiều +z đẩy dòng điện ra vành của nó
  if(I){const ra1=o.dl[2]*I>0,x1=lerp(e1[0],lx,.42),x2=lerp(e1[0],lx,.8),y=ly-17;ra1?arrow(x1,y,x2,y,'#c2410c',3):arrow(x2,y,x1,y,'#c2410c',3);L('i',lx+18,y+2,{c:'#c2410c',s:16})}
  if(wide){T('vành khuyên',e2[0]-34,e2[1]-13,{a:'right',s:13,c:K.mut,halo:true});T('chổi quét',e2[0]-12,e2[1]+9,{a:'right',s:13,c:K.mut,halo:true})}
  // đồ thị, hai vạch thời điểm thẳng hàng
  const gx=wide?w+46:38,gw=W-gx-18,gh=wide?(H-76)/2:(H-h-46)/2,t=al/(TAU*f),w0=TAU*f,E0=N*B*S*w0,dr=(y,r,st_,fn,c,yl,v,d)=>{const ax=axes(gx,y,gw,gh,{x:[0,4,1],y:[-r,r,st_],yl,xl:wide?'t (s)':'',yd:d});plot(ax,fn,0,4,c,2.4);line([[ax.X(t),y-4],[ax.X(t),y+gh+4]],'#64748b',1.5,[5,4]);ball(ax.X(t),ax.Y(v),5,c,'','','#fff')};
  dr(wide?26:h+16,2,wide?1:2,q=>B*S*Math.cos(w0*q)*1e3,K.green,'Φ (mWb)',o.phi*1e3);dr(wide?H-gh-16:H-gh-6,3,wide?1:3,q=>E0*Math.sin(w0*q),'#c2410c','e (V)',o.e);
  T(`α = ${deg}°`,wide?8:4,14,{a:'left',s:17,w:700,c:'#334155'});T(`e = ${vn(Math.abs(o.e)<5e-3?0:o.e,2)} V`,wide?8:4,wide?38:33,{a:'left',s:17,w:700,c:'#c2410c'});
  const sn=Math.abs(Math.sin(al)),cs=Math.abs(Math.cos(al));
  say(`<p>${!running&&cham!==1||Q.has('a')&&!running?sn>.985?'<span class="ok">Mặt khung song song với đường sức từ:</span> từ thông bằng 0 nhưng đang biến thiên nhanh nhất, nên suất điện động lớn nhất.':cs>.985?'Mặt khung vuông góc với đường sức từ: từ thông lớn nhất về độ lớn nhưng tức thời không đổi, nên e = 0 và dòng điện sắp đổi chiều.':'Kéo góc α tìm vị trí suất điện động lớn nhất, rồi vị trí e = 0. Từ thông lúc đó ra sao?':cham===1?`E₀ = NBSω = ${vn(E0,2)} V. ${f>.25?'Quay nhanh hơn thì đồ thị vừa dày hơn vừa cao hơn.':'Số vòng dây làm thay đổi E₀ nhưng không làm thay đổi chu kì.'}`:'Khung quay làm từ thông biến thiên, nên dòng điện qua đèn đổi chiều liên tục. <b>Tạm dừng</b> rồi kéo góc α tìm vị trí suất điện động lớn nhất.'}</p>`)
});
