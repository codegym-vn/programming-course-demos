/*{"title":"Chặn bệnh lây lan","height":600,"out":66,"label":"Cộng đồng một trăm người đi lại, bệnh do virus lây khi tiếp xúc gần; đồ thị số người đang bệnh theo ngày"}*/
// Mô hình minh hoạ: 100 người, mỗi người bệnh khoảng 8 ngày. ?v=% tiêm vaccine ; ?k=% rửa tay, đeo khẩu trang ; ?t=ngày ; ?truoc=1 vẽ sẵn lần chạy 0%
//---mo-hinh
const N=100,NGAY=60,RB=.052,BETA=.85,BENH=8;
function Dich(v,k,seed){const r=rng(seed*7907+11);for(let i=0;i<5;i++)r();const tron=()=>{const a=Array.from({length:N},(_,i)=>i);for(let i=N-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},A=tron(),B=tron(),P=Array.from({length:N},(_,i)=>{const a=r()*TAU;return{x:.02+.96*((i%10)+.2+.6*r())/10,y:.03+.94*(Math.floor(i/10)+.2+.6*r())/10,a,f:r(),s:0,t:0,hv:A[i],hk:B[i]}}),D={P,t:0,H:[2],tong:2,v,k,
 vc:p=>p.hv<D.v,kt:p=>p.hk<D.k,benh:()=>P.filter(p=>p.s===1).length};P.forEach(p=>{if(p.hv>=N-2)p.s=1});
 D.buoc=dt=>{D.t+=dt;for(const p of P){p.a+=(r()-.5)*3.2*Math.sqrt(dt);const v=.085*(.6+p.f*.8);p.x+=Math.cos(p.a)*v*dt;p.y+=Math.sin(p.a)*v*dt;if(p.x<.02||p.x>.98){p.a=Math.PI-p.a;p.x=clamp(p.x,.02,.98)}if(p.y<.03||p.y>.97){p.a=-p.a;p.y=clamp(p.y,.03,.97)}}
  for(const p of P)if(p.s===1){p.t+=dt;for(const q of P)if(q.s===0&&(p.x-q.x)**2+(p.y-q.y)**2<RB*RB){const b=BETA*(D.vc(q)?.1:1)*(D.kt(p)?.45:1)*(D.kt(q)?.6:1);if(r()<b*dt){q.s=1;q.t=-1e-9;D.tong++}}if(p.t>BENH*(.75+p.f*.5))p.s=2}
  while(D.H.length<=D.t)D.H.push(D.benh())};return D}
//---het
let v=+(Q.get('v')||0),k=+(Q.get('k')||0),seed=3,chay=false,D=Dich(v,k,seed),cu=null,tg=0;const {p,e}=SVat;
const rv=range('Đã tiêm vaccine',0,90,10,v,x=>x+'%',x=>{v=x;lai()}),rk=range('Rửa tay, khẩu trang',0,100,10,k,x=>x+'%',x=>{k=x;lai()}),bc=button('Xem bệnh lan',()=>{const h=het();if(h)lai();chay=h||!chay},true),bl=button('Làm lại',()=>lai());nhNua(150,rv,rk);
const het=()=>D.t>0&&(D.benh()===0||D.t>=NGAY);
function lai(){if(D.t>3)cu={H:D.H.slice(),tong:D.tong,v:D.v,k:D.k,xong:het()};seed++;D=Dich(v,k,seed);chay=false}
if(Q.get('truoc')){D=Dich(0,0,3);while(!het())D.buoc(.05);lai()}for(let t=+(Q.get('t')||0);t>0&&!het();t-=.05)D.buoc(.05);
const MAU=[['#60a5fa','#1e40af'],['#ef4444','#7f1d1d'],['#cbd5e1','#64748b']];
function nguoi(x,y,s,q){const[f,d]=MAU[q.s];g.save();g.translate(x,y);g.scale(s/20,s/20);g.lineJoin='round';if(q.s===1){e(0,0,15+Math.sin(tg*5+q.f*9)*1.5,15+Math.sin(tg*5+q.f*9)*1.5,0,'rgba(239,68,68,.16)')}p('M-8,11C-8,2 -5,0 0,0C5,0 8,2 8,11Z',f,d,1.4);e(0,-5,5,5.4,0,'#f6d3ae',d,1.4);if(D.kt(q)){p('M-4.6,-5L4.6,-5L3.8,-1C2,.6 -2,.6 -3.8,-1Z','#fff','#0e7490',1)}else if(q.s===1)p('M-2.2,-2C-1,-3.6 1,-3.6 2.2,-2',0,d,1.1);if(D.vc(q)){p('M3.4,3L8,1.6L12.6,3C12.6,9 11,11.6 8,13C5,11.6 3.4,9 3.4,3Z','#16a34a','#fff',1);line([[5.8,7],[7.4,8.8],[10.4,5]],'#fff',1.5)}g.restore()}
start((W,H,dt,ui)=>{tg+=ui;const w=W>560;if(chay){for(let i=0;i<2;i++)D.buoc(Math.min(.06,ui*1.5));if(het())chay=false}
 bc.textContent=chay?'Dừng':het()?'Chạy lại':D.t>0?'Chạy tiếp':'Xem bệnh lan';
 const cw=w?W*.57:W,ch=w?H:H*.58,s=w?21:15;box(1,1,cw-2,ch-2,12,'#eef7ee','#a9c4ab',1.6);for(let i=0;i<26;i++)line([[cw*(.04+.92*nhNg(i)),ch*(.05+.9*nhNg(i+50))],[cw*(.04+.92*nhNg(i))+4,ch*(.05+.9*nhNg(i+50))-5]],'#b9d8ba',1.6);
 for(const q of[...D.P].sort((a,b)=>a.y-b.y))nguoi(12+q.x*(cw-24),12+q.y*(ch-26),s,q);
 const gx=w?cw+46:34,gy=w?118:ch+(w?30:46),gw=W-gx-10,gb=H-(w?38:20),X=t=>gx+gw*t/NGAY,Y=n=>gb-(gb-gy)*n/80;
 const n1=D.benh(),L=[['Chưa mắc',D.P.filter(q=>q.s===0).length,0],['Đang bệnh',n1,1],['Đã khỏi',D.P.filter(q=>q.s===2).length,2]];
 L.forEach(([t,n,i],j)=>{const x=w?cw+14+(W-cw-14)*(j+.5)/3:W*(j+.5)/3,y=w?30:ch+14;if(w){ball(x,y-12,6,MAU[i][0],'','',MAU[i][1]);T(t,x,y+8,{s:13,w:600});T(n,x,y+32,{s:22,w:800,c:MAU[i][1]})}else{ball(x-44,y,5,MAU[i][0],'','',MAU[i][1]);T(t+': '+n,x-35,y,{s:14,min:12.5,w:700,a:'left',c:MAU[i][1]})}});
 for(let n=0;n<=80;n+=w?20:40){line([[gx,Y(n)],[gx+gw,Y(n)]],'#e5e9f0',1);T(n,gx-6,Y(n),{s:12,min:11,a:'right',c:K.mut})}for(let t=0;t<=NGAY;t+=10)T(t,X(t),gb+11,{s:12,min:11,c:K.mut});line([[gx,gy-6],[gx,gb],[gx+gw,gb]],K.line,1.6);T('Số người đang bệnh',gx+6,gy-(w?13:9),{s:13,min:12,w:600,a:'left'});T(w?'Số ngày':'ngày',w?gx+gw/2:gx+gw,w?gb+27:gb-8,{s:13,min:11,a:w?'center':'right',c:K.mut});
 const ve=(h,c,lw,ds)=>line(h.map((n,t)=>[X(Math.min(t,NGAY)),Y(n)]),c,lw,ds);if(cu){ve(cu.H,'#94a3b8',2.4,[6,5]);const m=cu.H.indexOf(Math.max(...cu.H));T(`Lần trước: ${cu.tong} người mắc`,clamp(X(m)+(w?12:8),gx+90,gx+gw-85),Math.max(gy+8,Y(cu.H[m])-11),{s:12,min:11.5,w:600,c:'#64748b',halo:true})}if(D.H.length>1)ve(D.H,'#dc2626',3.2);if(D.t<=NGAY)ball(X(D.t),Y(n1),4.5,'#dc2626','','','#fff');
 const bv=v||k;say(`<p>${het()?`Sau ${Math.round(D.t)} ngày có <b>${D.tong}/100</b> người mắc bệnh. ${D.tong>50?'Gần như ai cũng tiếp xúc được với nguồn bệnh. Tăng tỉ lệ tiêm vaccine hoặc đeo khẩu trang rồi thử lại.':v?'Người được bảo vệ chặn đường lây của virus, nên <b>cả người chưa tiêm</b> cũng ít bị lây hơn.':'Rửa tay, đeo khẩu trang chặn bớt đường lây. Kết hợp với <b>tiêm vaccine</b> còn tốt hơn.'}`:D.t>0?`Người đang bệnh (đỏ) truyền virus cho người ở gần. ${bv?'Người có <b>khiên xanh</b> đã tiêm vaccine, rất khó bị lây.':'Chưa ai được bảo vệ nên bệnh lan nhanh.'}`:cu?`Thử thách: chỉnh hai thanh trượt để <b>dưới 15 người</b> mắc bệnh. (Mô hình minh hoạ.)`:'100 người, 2 người đang bệnh do virus. Bấm <b>Xem bệnh lan</b>, rồi tăng tỉ lệ bảo vệ và so sánh hai đường.'}</p>`)
},{noPause:true});
