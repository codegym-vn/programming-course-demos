/*{"title":"Cân bằng nhiệt","height":600,"out":62,"label":"Khối kim loại nóng và cốc nước, hai nhiệt kế, đồ thị hai nhiệt độ tiến tới nhau"}*/
// Cốc cách nhiệt: C1 dT1 = -k(T1 - T2)dt = -C2 dT2, k = 12 W/K. Nước ban đầu 20 °C.
// ?che-do=tinh (đòi sai số 0,5 °C) ; chat=nhom|sat|dong ; m1, t1, m2, doan ; t=giây đã thả
const CHAT={nhom:['nhôm',880,'#cbd5e1','#64748b',2700],sat:['sắt',460,'#94a3b8','#334155',7870],dong:['đồng',380,'#d08a52','#7c3f12',8930]},TI=Q.get('che-do')==='tinh',TN=20,TM=180;
let ch=Q.get('chat')||'dong',m1=+(Q.get('m1')||.5),t1=+(Q.get('t1')||90),m2=+(Q.get('m2')||.3),doan=+(Q.get('doan')||50),t=Q.has('t')?+Q.get('t'):-1,ha=t>=0?1:0,tg=0;
const cb=()=>{const a=m1*CHAT[ch][1],b=m2*4200;return(a*t1+b*TN)/(a+b)},hai=s=>{const a=m1*CHAT[ch][1],b=m2*4200,f=cb(),e=Math.exp(-12*(1/a+1/b)*Math.max(0,s));return[f+(t1-f)*e,f+(TN-f)*e]};
const moi=()=>{t=-1;ha=0;nt.textContent='Thả vật'};
select('Vật bằng',Object.entries(CHAT).map(([k,v])=>[k,`${v[0]}, c = ${v[1]}`]),ch,v=>{ch=v;moi()});
const nt=button(t<0?'Thả vật':'Làm lại',()=>{if(t<0){t=0;nt.textContent='Làm lại'}else moi()},true);
const a=range('Vật',.1,.6,.1,m1,v=>vn(v,1)+' kg',v=>{m1=v;moi()}),b=range('Vật nóng',40,95,5,t1,v=>v+' °C',v=>{t1=v;moi()}),c=range('Nước 20 °C',.2,.6,.1,m2,v=>vn(v,1)+' kg',v=>{m2=v;moi()}),d=range('Em đoán',20,95,.5,doan,v=>vn(v,1)+' °C',v=>{if(t<0)doan=v;else d.put(doan)});nhNua(130,a,b,c,d);
start((W,H,dt)=>{tg+=dt;if(t>=0){ha=Math.min(1,ha+dt*1.8);if(ha===1)t=Math.min(TM,t+dt*15)}
  const w=W>560,[u,v]=hai(t),f=cb(),C=CHAT[ch],cw=w?W*.44:W,ch0=w?H:H*.47,bw=w?170:130,bh=w?Math.min(210,H*.5):ch0*.62,bx=cw/2-bw/2,by=ch0-bh-(w?46:10),yb=by+bh,ma=v=>(v-15)/85,xong=u-v<.4&&t>0;
  // cốc cách nhiệt và nước
  box(bx-13,by+4,bw+26,bh+10,12,'#f8ecd8','#b08d57',1.6);g.fillStyle='#fff';g.fillRect(bx,by,bw,bh);line([[bx-12,by+4],[bx+bw+12,by+4]],'#fff',4);
  const k=.36+m2*.62,e=(w?66:44)*Math.cbrt(m1/C[4]/2.2e-4),Y0=by+bh-3-(bh-6)*k,xc=cw/2,yv=lerp(by-e/2-(w?22:2),Math.max(yb-e/2-7,Y0+e/2+3),ease(ha));
  const q=.35*ha*e*e*.75/(bw*bh),Y=nhCoc(bx,by,bw,bh,Math.min(.97,k+q),nhMau(ma(v)*.9,.38));
  line([[xc,yv-e/2],[xc,w?6:0]],'#78716c',1.8);box(xc-e/2,yv-e/2,e,e,5,C[2],C[3],1.8);box(xc-e/2,yv-e/2,e,e,5,nhMau(.45+ma(u)*.55,clamp(ma(u)*.75-.05,0,.7)));T(C[0],e<34?xc+e/2+16:xc,yv,{s:14,min:12,w:700,halo:'rgba(255,255,255,.75)'});
  // năng lượng truyền từ vật sang nước
  if(ha===1&&!xong){const p=(u-v)/75,L0=(bw-e)/2-12,l=clamp(L0*(.45+p*.6),10,L0);for(const s of[-1,1])arrow(xc+s*(e/2+3),yv,xc+s*(e/2+3+l),yv,K.red,2+p*5)}
  const nk=(x,tt,t0,c)=>{const h=w?bh*.95:bh*.82,y=w?yb-h:yb-h+4;nhNhietKe(x,y,h,ma(tt),5,c);T(vn(tt,1)+' °C',x,y-11,{s:15,min:13,w:700,c,halo:true});T(t0,x,y-(w?30:26),{s:13,min:12,c:K.mut})};nk(bx-(w?42:46),u,'vật','#ea580c');nk(bx+bw+(w?42:46),v,'nước',K.blue);
  // đồ thị
  const gx=w?cw+50:38,gy=w?30:ch0+26,gw=W-gx-26,gh=H-gy-24,A=axes(gx,gy,gw,gh,{x:[0,TM,30],y:[0,100,w?10:20],xl:'thời gian (s)',yl:'t (°C)'});
  line([[gx,A.Y(doan)],[gx+gw,A.Y(doan)]],K.vio,1.8,[6,5]);T('em đoán',gx+gw-2,A.Y(doan)-9,{s:13,a:'right',w:650,c:K.vio,halo:true});
  if(t>=0){plot(A,s=>hai(s)[0],0,t,'#ea580c',3);plot(A,s=>hai(s)[1],0,t,K.blue,3)}ball(A.X(Math.max(0,t)),A.Y(u),5,'#ea580c');ball(A.X(Math.max(0,t)),A.Y(v),5,K.blue);
  const s=TI?.5:2,l=Math.abs(doan-f),sx=(t>=0&&xong);
  say(`<p>${t<0?(TI?`Tính nhiệt độ cân bằng (nước: c = 4200 J/(kg·K)), đặt vào ô <b>Em đoán</b> chính xác tới 0,5 °C rồi thả vật.`:'Nhiệt độ cuối gần nhiệt độ của vật hay của nước hơn? Kéo <b>Em đoán</b> rồi thả vật.'):!sx?'Năng lượng nhiệt truyền từ vật nóng hơn sang nước lạnh hơn. Chênh lệch càng nhỏ, truyền càng chậm.':l<=s?`<span class="ok">Đoán tốt.</span> Hai nhiệt độ bằng nhau ở <b>${vn(f,1)} °C</b> nên không còn truyền năng lượng nhiệt: cân bằng nhiệt.`:`Cân bằng ở <b>${vn(f,1)} °C</b>, em lệch ${vn(l,1)} °C. ${m2*4200>m1*C[1]?`Để nóng thêm 1 °C, lượng nước này cần nhiều năng lượng hơn khối ${C[0]}, nên nước đổi nhiệt độ ít hơn.`:`Để nóng thêm 1 °C, khối ${C[0]} cần nhiều năng lượng hơn lượng nước này, nên vật đổi nhiệt độ ít hơn.`}`}</p>`)
});
