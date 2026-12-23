/*{"title":"Thanh kim loại trượt trên hai ray","height":600,"out":66,"label":"Thanh kim loại trượt trên hai ray nối điện trở trong từ trường đều, nhìn theo phối cảnh, cạnh đồ thị từ thông và suất điện động"}*/
// ?che-do=tu-thong|luc ; B (T, âm là hướng xuống) ; v (m/s) ; t: chạy sẵn t giây
// x dọc ray sang phải, y lên, z ra phía người xem. Suất điện động trong thanh = (v × B)·l tính bằng tích có hướng; ray không ma sát, bỏ qua điện trở ray và thanh.
const L0=.2,RR=.5,X0=.1,X1=.9,half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 84px');
let che=Q.get('che-do')==='luc'?'luc':'tu-thong',B=Math.abs(+(Q.get('B')||.4)),sB=(+(Q.get('B')||1))<0?-1:1,V=+(Q.get('v')||.2),h=1,x=X0,t=0,ht=[],ph=0,cham=false;
const sh=seg('Kéo thanh',[[-1,'◀ trái'],[0,'dừng'],[1,'phải ▶']],h,v=>{h=v;cham=true}),bd=button('Đảo từ trường',()=>{sB=-sB;cham=true}),sc=seg('Xem',[['tu-thong','Từ thông'],['luc','Lực']],che,v=>{che=v}),rv=range('v',.05,.4,.05,V,v=>vn(v,2)+' m/s',v=>{V=v;cham=true}),rB=range('B',.1,.5,.1,B,v=>vn(v,1)+' T',v=>{B=v;cham=true});half(rv,rB);
// trả về emf trong thanh tính theo chiều +z, dòng điện theo +z, lực từ lên thanh
function tinh(v){const b=[0,sB*B,0],e=V3.dot(V3.cross([v,0,0],b),[0,0,L0]),i=e/RR,F=V3.cross([0,0,i*L0],b);return{e,i,F:F[0]}}
const S=()=>L0*x,buoc=dt=>{if(!dt||!h)return;x=clamp(x+h*V*dt,X0,X1);t+=dt;ht.push([t,sB*B*S()*1e3,-tinh(h*V).e*1e3]);while(ht[0][0]<t-8)ht.shift();if(x===X0&&h<0||x===X1&&h>0){h=0;sh.set(0);ht.push([t,ht.at(-1)[1],0])}};
if(Q.has('t'))for(let i=0;i<+Q.get('t')*100;i++)buoc(.01);if(Q.has('t'))cham=true;
let hs=[],kx=null;drags(()=>hs);
start((W,H,dt)=>{if(dt)buoc(dt);const wide=W>560,w=wide?W*.64:W,hh=wide?H:H*.6,s=Math.min(w/8.4,hh/5),v=h*V,o=tinh(v),P=V3.cam(.22,.72,s,w*.5,hh*.5,22),K1=8,X=m=>-3.4+m*6.8,zr=wide?1.75:1.5,M=(m,y,z)=>P([X(m),y,z]);ph+=dt*o.i*14;
  const ZM=zr+.6;// mặt bàn và diện tích mạch
  V3.poly([[-.06,-ZM],[1.02,-ZM],[1.02,ZM],[-.06,ZM]].map(q=>M(q[0],-.12,q[1])),'#f1f5f9','#cbd5e1',1.2);
  V3.poly([[0,-zr],[x,-zr],[x,zr],[0,zr]].map(q=>M(q[0],0,q[1])),'rgba(134,199,155,.35)');
  // đường sức từ thẳng đứng
  const mt=(a,z)=>{const p=M(a,-sB*.5,z),q=M(a,sB*.75,z);line([p,q],'#4d9a68',1.9);arrow(p[0],p[1],q[0],q[1],'#4d9a68',1.9)};for(const a of[.1,.3,.5,.7,.9])mt(a,-.6);
  const ray=z=>{const a=M(0,0,z),b=M(1,0,z);line([a,b],'#475569',6);line([a,b],'#cbd5e1',3)};
  // điện trở và dây nối bên trái
  line([M(0,0,-zr),M(0,0,zr)],'#475569',3.5);const r0=M(0,0,0),r1=M(0,0,.42),r2=M(0,0,-.42);line([r1,r2],'#8a6a35',15);line([r1,r2],'#f3e3c3',12);L('R',r0[0]-20,r0[1]+2,{v:false,s:16});
  ray(-zr);ray(zr);
  // dòng điện chạy trong mạch
  if(o.i){const z1=zr+.0,cv=[[0,-z1],[x,-z1],[x,z1],[0,z1],[0,-z1]].map(q=>M(q[0],.03,q[1])),n=Math.max(8,Math.round(8+x*14));for(let i=0;i<n;i++){const[a,b]=along(cv,((i+ph)/n%1+1)%1);ball(a,b,3,'#ea580c','','','#fff')}}
  // thanh trượt
  const c=[X(x),.09,0],e0=P([X(x),.09,-zr-.35]),e1=P([X(x),.09,zr+.35]);line([e0,e1],'#7c2d12',12);line([e0,e1],'#d98a4a',9);line([[e0[0]-2,e0[1]],[e1[0]-2,e1[1]]],'#f5c99a',2);
  for(const a of[.2,.4,.6,.8])mt(a,.6);
  const k=che==='luc';if(o.i){const d=Math.sign(o.i);V3.arr(P,[X(x),.2,-d*.62],[0,0,d*1.24],'#ea580c','',{r:.075});const q=P([X(x),.2,d*.45]);L('I',q[0]+(h>0&&!k||k?17:-15),q[1]-2,{c:'#c2410c',s:17})}
  if(h&&!k)V3.arr(P,[X(x)+h*.12,.2,-.95],[h*(.5+V*2.2),0,0],'#1f2937','v',{r:.055,gap:13});
  if(k&&o.i){const f=Math.abs(o.F)/(.5*.5*.04*.4/RR);V3.arr(P,[X(x),.22,0],[Math.sign(o.F)*(.45+f*1.2),0,0],K.red,'F',{r:.08,gap:14});V3.arr(P,[X(x)+h*.12,.2,-.95],[h*(.5+V*2.2),0,0],'#1f2937','v',{r:.055,gap:13})}
  const bq=M(.95,sB>0?.75:-.5,-.6),bn=M(.9,.75,-.6);L('B',bn[0]+(wide?15:13),bn[1]+4,{v:true,c:K.green,s:17});
  // số đo
  const ty=wide?16:12;T(`Φ = ${vn(sB*B*S()*1e3,0)} mWb`,wide?8:4,ty,{a:'left',s:16,w:700,c:K.green,halo:true});T(`|e| = ${vn(Math.abs(o.e)*1e3,0)} mV`,wide?8:4,ty+(wide?24:19),{a:'left',s:16,w:700,c:'#c2410c',halo:true});
  T(`I = ${vn(Math.abs(o.i)*1e3,0)} mA`,wide?w*.36:W*.36,ty+(wide?24:19),{a:'left',s:16,w:700,c:'#c2410c',halo:true});if(k)T(`F = ${vn(Math.abs(o.F)*1e3,1)} mN`,wide?w*.6:W*.66,ty+(wide?24:19),{a:'left',s:16,w:700,c:K.red,halo:true});
  T('R = 0,5 Ω ; L = 20 cm ; pháp tuyến chọn hướng lên',wide?8:4,hh-8,{a:'left',s:13,min:11,c:K.mut,halo:true});
  // đồ thị
  const gx=wide?w+46:40,gw=W-gx-16,gh=wide?(H-74)/2:(H-hh-44)/2,t0=Math.max(0,t-8),dr=(y,r,j,c,yl)=>{const ax=axes(gx,y,gw,gh,{x:[0,8,2],y:[-r,r,r],yl,xl:wide?'t (s)':''});if(ht.length>1)line(ht.map(q=>[ax.X(q[0]-t0),ax.Y(clamp(q[j],-r,r))]),c,2.4)};
  dr(wide?26:hh+16,100,1,K.green,'Φ (mWb)');dr(wide?H-gh-16:H-gh-6,40,2,'#c2410c','e (mV)');
  hs=[{x:(e0[0]+e1[0])/2,y:(e0[1]+e1[1])/2,r:s*1.3,on:u=>{const m=(u-M(0,0,0)[0])/(M(1,0,0)[0]-M(0,0,0)[0]),d=m-x;const n=Math.abs(d)<.02?0:Math.sign(d);if(n!==h){h=n;sh.set(n)}cham=true}}];
  const ra=o.i>0?'ra phía em':'vào trong',ng=sB>0?'lên':'xuống';
  say(`<p>${!h?x>=X1?`Thanh đứng yên: từ thông lớn nhất nhưng không đổi nên e = 0. Kéo sang trái xem dòng điện đổi chiều.`:'Thanh đứng yên nên diện tích mạch không đổi, từ thông không đổi: e = 0, không có dòng điện.':k?`Dòng điện trong thanh hướng ${ra}, nên lực từ F <b>ngược chiều v</b> và cản thanh. Muốn thanh trượt đều phải kéo bằng lực đúng bằng ${vn(Math.abs(o.F)*1e3,1)} mN.`:!cham?'Thanh trượt đều nên diện tích mạch kín tăng dần. Đổi <b>tốc độ</b>, rồi đổi chiều kéo: suất điện động thay đổi thế nào?':`${h>0?'Diện tích tăng, từ thông tăng':'Diện tích giảm, từ thông giảm'}, nên dòng điện tạo từ trường ${h>0?'ngược chiều':'cùng chiều'} với B. |e| = BLv = ${vn(Math.abs(o.e)*1e3,0)} mV.`}</p>`)
},{noPause:true});
