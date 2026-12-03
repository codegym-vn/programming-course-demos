/*{"title":"Áp suất khí quyển","height":560,"out":66,"label":"Không khí ép lên nước, giác mút, tấm bìa và màng nhĩ"}*/
// ?che-do=ong-hut|giac-mut|coc-up (buoc=0..) | len-cao (cao=m, can=độ cao lúc vòi tai mở lần cuối) ; tinh=1
const MO=['ong-hut','giac-mut','coc-up','len-cao'],SO={'ong-hut':3,'giac-mut':3,'coc-up':4};
let mode=MO.includes(Q.get('che-do'))?Q.get('che-do'):'ong-hut',b=+(Q.get('buoc')||0),k=0,cao=+(Q.get('cao')||0),can=+(Q.get('can')||0),mo=0,tt=0;
seg('',[['ong-hut','Ống hút'],['giac-mut','Giác mút'],['coc-up','Cốc úp'],['len-cao','Lên đèo']],mode,v=>{mode=v;b=0;k=0;goc=0;doi()});
const bn=button('Bước tiếp',()=>{if(b>=SO[mode]-1){b=0;k=0}else{b++;if(b===1)k=0}doi()},true),rC=range('Độ cao của xe',0,2000,100,cao,v=>v+' m',v=>cao=v),bM=button('Nuốt nước bọt',()=>mo=1.4,true);
function doi(){const l=mode==='len-cao';nhHien(!l,bn);nhHien(l,rC,bM);if(!l)bn.textContent=b>=SO[mode]-1?'Làm lại':'Bước tiếp'}doi();
const pk=h=>101.3*Math.pow(1-2.25577e-5*h,5.25588);// kPa, khí quyển chuẩn
let goc=0;const V=K.vio,tien=(x,d,dt,v=3)=>Q.has('tinh')?d:x+(d-x)*Math.min(1,dt*v);
// Đầu người nhìn nghiêng, mặt quay sang trái; môi ở (x,y), cao s
function dau(x,y,s){const p=(a,c)=>[x+(a-13)*s/100,y+(c-69)*s/100];g.beginPath();g.moveTo(...p(50,112));g.lineTo(...p(49,94));g.quadraticCurveTo(...p(30,94),...p(24,86));g.quadraticCurveTo(...p(20,78),...p(21,74));g.lineTo(...p(13,71));g.lineTo(...p(13,67));g.lineTo(...p(21,64));g.lineTo(...p(21,60));g.quadraticCurveTo(...p(9,60),...p(11,55));g.quadraticCurveTo(...p(19,46),...p(21,38));g.quadraticCurveTo(...p(20,8),...p(58,8));g.quadraticCurveTo(...p(94,12),...p(90,52));g.quadraticCurveTo(...p(86,76),...p(80,84));g.lineTo(...p(84,112));g.closePath();g.fillStyle='#f2c9a1';g.fill();g.strokeStyle='#a5673f';g.lineWidth=1.5;g.stroke();
  g.beginPath();g.moveTo(...p(22,34));g.quadraticCurveTo(...p(22,2),...p(60,3));g.quadraticCurveTo(...p(100,8),...p(94,56));g.quadraticCurveTo(...p(90,72),...p(80,78));g.quadraticCurveTo(...p(74,60),...p(62,44));g.quadraticCurveTo(...p(56,28),...p(22,34));g.fillStyle='#3b2a20';g.fill();const t=p(60,56);g.beginPath();g.ellipse(t[0],t[1],s*.05,s*.08,0,0,TAU);g.fillStyle='#e7b48a';g.fill();g.stroke();ball(...p(30,45),s*.022,K.ink);line([p(26,38),p(35,37)],'#3b2a20',2);ball(...p(36,66),s*.05,'rgba(239,120,100,.35)','','','rgba(0,0,0,0)')}
function ongHut(W,H,dt){const w=W>560,cw=w?150:112,ch=Math.min(150,H*.5),cx=w?W*.33:W*.36,x=cx-cw/2,y=H-ch-10,sx=cx,r=w?9:7,mucT=[0,.45,1][b];k=tien(k,mucT,dt,2);
  const ms=H*.3,hx=sx+(w?74:60),Y=nhCoc(x,y,cw,ch,.78,'rgba(251,146,60,.5)'),ys=lerp(Y,ms+4,k);
  // ống hút: đứng rồi gập về miệng
  const pt=[[sx,H-20],[sx,ms+20],[sx+14,ms],[hx,ms]],ve=(c,wd,p=pt)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.strokeStyle=c;g.lineWidth=wd;g.lineCap='butt';g.lineJoin='round';g.stroke()};ve('#475569',r*2+3);ve('#fff',r*2);ve('#fb923c',r*2-1,k>.96?pt:[[sx,H-20],[sx,Math.max(ys,ms+16)]]);
  dau(hx-3,ms,Math.min(ms*1.4,w?180:135));
  for(const q of[-.34,.34])arrow(cx+cw*q,Y-46,cx+cw*q,Y-4,V,3.2);T('khí quyển ép',cx+cw/2+14,Y-24,{a:'left',s:14,min:13,w:650,c:V,halo:true});
  if(k<.94){const l=b?12:34;arrow(sx,ys-l-3,sx,ys-3,b?K.red:V,2.6)}
  if(w){box(W*.7,H*.62,W*.28,66,8,'#f5f3ff');T('Không khí trong ống',W*.84,H*.62+20,{s:14,c:K.mut});T(b?'ép yếu hơn bên ngoài':'ép bằng bên ngoài',W*.84,H*.62+45,{s:15,w:700,c:b?K.red:V})}
  return['Không khí ép xuống nước trong cốc và nước trong ống như nhau nên hai mực nước ngang nhau. Đoán xem: hút thì cái gì làm nước đi lên?','Miệng hút bớt không khí trong ống, nên không khí trong ống ép yếu đi. Bên ngoài, khí quyển vẫn ép mạnh như cũ.','Khí quyển <b>ép xuống mặt nước trong cốc</b> và đẩy nước lên ống tới miệng. Miệng không "kéo" nước.'][b]}
// Bàn tay nhìn nghiêng: lòng bàn tay phẳng tại (0,0), ngửa lên trên, dài s
function tay(x,y,s,a){g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(-s*.5,0);g.lineTo(s*.35,0);g.quadraticCurveTo(s*.48,0,s*.6,s*.05);g.lineTo(s*1.05,s*.2);g.lineTo(s*1,s*.46);g.lineTo(s*.5,s*.3);g.quadraticCurveTo(s*.1,s*.28,-s*.5,s*.13);g.arc(-s*.5,s*.065,s*.065,Math.PI/2,-Math.PI/2);g.fillStyle='#f2c9a1';g.fill();g.strokeStyle='#a5673f';g.lineWidth=1.5;g.stroke();line([[-s*.18,s*.07],[s*.06,s*.11]],'#a5673f',1);V3.poly([[s*.98,s*.14],[s*1.5,s*.34],[s*1.42,s*.66],[s*.92,s*.46]],'#2563eb','#1e3a8a',1.3);g.restore()}
function giacMut(W,H,dt){const w=W>560,wx=w?W*.34:W*.3,cy=H*.46,R=Math.min(H*.3,w?100:84),sau=[56,9,30][b];k=tien(k||56,sau,dt,5);
  box(wx-18,8,18,H-16,2,'#cfe8f5','#64748b',1.5);line([[wx-13,18],[wx-13,H*.4]],'#fff',3);T('tấm kính',wx-26,H-22,{a:'right',s:13,min:12,c:K.mut});
  // khoảng khí bên trong
  g.beginPath();g.moveTo(wx,cy-R);g.bezierCurveTo(wx+k*1.33,cy-R*.7,wx+k*1.33,cy+R*.7,wx,cy+R);g.closePath();g.fillStyle='#f5f3ff';g.fill();g.save();g.clip();const n=b?5:16,q=rng(11);q();q();for(let i=0;i<n;i++){const u=.12+.76*q(),v=(i+.5)/n*2-1;ball(wx+3+u*k*(1-v*v*.75),cy+v*R*.78,2.6,V,'','',V)}g.restore();
  g.beginPath();g.moveTo(wx+3,cy-R);g.bezierCurveTo(wx+k*1.33+5,cy-R*.7,wx+k*1.33+5,cy+R*.7,wx+3,cy+R);g.strokeStyle='#14b8a6';g.lineWidth=10;g.lineCap='round';g.stroke();
  const nx=wx+k+7;box(nx,cy-9,26,18,4,'#0f766e');line([[nx+18,cy+6],[nx+18,cy+30],[nx+30,cy+36],[nx+38,cy+26]],'#64748b',4.5);
  if(b===1){tay(nx+27,cy,w?78:56,-Math.PI/2);}
  if(b===2){const x=nx+31,y=cy+36;line([[x-9,y+22],[x,y-2],[x+9,y+22]],'#92400e',3);box(x-24,y+20,48,Math.min(46,H-y-28),6,'#f59e0b','#92400e',1.5)}
  if(b!==1){const L=b===2?44:30;for(const q of[-.72,-.36]){const X=wx+k*(1-q*q)+13;arrow(X+L,cy+q*R-6,X,cy+q*R,V,3.2)}arrow(wx+k*.5+20,cy+R*.8+L,wx+k*.42+10,cy+R*.8+6,V,3.2);
    T('khí quyển ép',wx+k*.5+L+22,cy-R*.72-(w?6:8),{a:'left',s:14,min:13,w:650,c:V,halo:true})}
  if(w){box(W*.7,H*.62,W*.28,66,8,'#f5f3ff');T('Không khí bên trong',W*.84,H*.62+20,{s:14,c:K.mut});T(['nhiều, ép bằng bên ngoài','bị đẩy ra gần hết','còn ít, ép rất yếu'][b],W*.84,H*.62+45,{s:15,w:700,c:b===2?K.red:V})}
  return['Giác mút mới chạm kính: không khí bên trong và bên ngoài ép như nhau nên nó dễ rơi. Làm sao để nó bám chặt?','Ấn mạnh thì không khí bên trong bị đẩy ra ngoài gần hết. Giờ thả tay.','Giác mút phồng lại, chút khí còn lại loãng ra nên ép yếu. Khí quyển bên ngoài ép mạnh hơn, <b>giữ giác mút vào kính</b>.'][b]}
function cocUp(W,H,dt){const w=W>560,A=[0,Math.PI,Math.PI,Math.PI/2][b];goc=tien(goc,A,dt,4);const s=w?Math.min(H*.45,170):Math.min(H*.36,118),cx=w?W*.38:W*.42,cy=H*.46,r=s*.36,R=(x,y)=>[cx+x*Math.cos(goc)-y*Math.sin(goc),cy+x*Math.sin(goc)+y*Math.cos(goc)];
  // giá kẹp phía sau
  const gx=w?cx-175:20;box(gx-34+(w?0:20),H-12,68,8,3,'#475569');box(gx-3,14,7,H-26,2,'#94a3b8','#475569',1.2);line([[gx,cy],[cx,cy]],'#94a3b8',7);box(gx-9,cy-9,18,18,3,'#475569');
  V3.poly([R(-r,-s/2),R(r,-s/2),R(r*.78,s/2-5),R(-r*.78,s/2-5)],'rgba(125,190,240,.62)');line([R(-r-1,-s/2),R(-r*.8,s/2),R(r*.8,s/2),R(r+1,-s/2)],'#64748b',3.5);line([R(-r*.72,-s*.36),R(-r*.6,s*.3)],'rgba(255,255,255,.8)',4);line([R(-r*.93,0),R(r*.93,0)],'#64748b',9);
  line([R(-r*1.35,-s/2-3),R(r*1.35,-s/2-3)],'#f59e0b',6);
  const yn=-s/2-7;if(b===0){tay(...R(0,yn),s*.62,Math.PI+goc);T('tấm bìa',cx+r*1.35+10,cy-s/2+18,{a:'left',s:14,min:13,c:K.org,w:650,halo:true})}
  if(b===1)tay(...R(0,yn),s*.62,Math.PI+goc);
  if(b>=2){for(const q of[-.8,0,.8])arrow(...R(q*r,yn-46),...R(q*r,yn-3),V,3.4);for(const q of[-.4,.4])arrow(...R(q*r,-s*.2),...R(q*r,-s*.2-19),K.blue,2.4);const[a,c]=b===2?[cx+r+20,cy+s/2+30]:R(-r-18,yn-26);T('khí quyển ép',a,b===2?c:cy-r-22,{a:'left',s:14,min:13,w:650,c:V,halo:true});T('nước ép',b===2?cx+r+12:cx-s*.1,b===2?cy+s*.2:cy+r+20,{a:'left',s:14,min:13,w:650,c:K.blue,halo:true})}
  if(w&&b>=2){box(W*.64,4,W*.355,74,8,'#f5f3ff');T('Khí quyển: khoảng 100 000 Pa',W*.8175,27,{s:14,w:650,c:V});T('Nước trong cốc: khoảng 1 000 Pa',W*.8175,54,{s:14,w:650,c:K.blue})}
  return['Cốc đầy nước, đậy kín bằng tấm bìa. Đoán xem: úp ngược rồi bỏ tay ra thì nước có đổ không?','Tay đang giữ tấm bìa. Bấm bước tiếp để bỏ tay ra.','Nước không đổ! Khí quyển <b>ép từ dưới lên</b> mạnh hơn nhiều so với nước ép xuống.','Xoay ngang cốc, tấm bìa vẫn không rơi: khí quyển ép <b>theo mọi phương</b>, không chỉ từ trên xuống.'][b]}
function lenCao(W,H,dt){const w=W>560,X1=w?W*.4:W,HM=w?H:H*.36;if(mo>0){mo-=dt;can=tien(can,cao,dt,5);if(mo<=0||Math.abs(can-cao)<4)can=cao}tt+=dt;
  // núi, đường, xe
  g.save();g.beginPath();g.rect(0,0,X1-6,HM);g.clip();const gr=g.createLinearGradient(0,0,0,HM);gr.addColorStop(0,'#bfdcf5');gr.addColorStop(1,'#eef7fd');g.fillStyle=gr;g.fillRect(0,0,W,HM);const xa=34,xb=X1-50,ya=HM-16,yb=HM*(w?.42:.52),P=q=>[lerp(xa,xb,q),lerp(ya,yb,q)-Math.sin(q*TAU)*HM*.025];
  V3.poly([[X1*.1,HM],[X1*.4,HM*.28],[X1*.56,HM*.45],[X1*.74,HM*.14],[X1*1.2,HM]],'#a9c3b0');const pts=[];for(let i=0;i<=30;i++)pts.push(P(i/30));V3.poly([[0,HM],[0,ya],...pts,[X1,yb],[X1,HM]],'#5f9e6e');line([[0,ya],...pts,[X1,yb]],'#4b5563',7);line([[0,ya],...pts,[X1,yb]],'#fde68a',1.2,[7,7]);
  const q=cao/2000,c=P(q),n=P(Math.min(1,q+.02)),a=q>.97||q<.02?0:Math.atan2(n[1]-c[1],n[0]-c[0]);g.save();g.translate(c[0],c[1]-3);g.rotate(a);const z=w?1:.8;g.scale(z,z);box(-21,-19,40,15,4,'#dc4a3a','#7f1d1d',1.2);box(-14,-29,26,12,[6,6,0,0],'#dc4a3a','#7f1d1d',1.2);box(-11,-26,9,8,2,'#cfe8f7');box(1,-26,9,8,2,'#cfe8f7');for(const i of[-12,11]){ball(i,-4,5.5,'#1f2937');ball(i,-4,2.4,'#cbd5e1')}g.restore();
  T(`${cao} m`,clamp(c[0],28,X1-40),c[1]-(w?46:38),{s:15,min:14,w:700,halo:true});g.restore();
  // tai: ống tai | màng nhĩ | tai giữa | vòi tai
  const ex=w?X1+8:4,ew=W-ex-4,ey=w?8:HM+6,eh=H-ey-(w?8:2),u=Math.min(ew/400,eh/(w?290:210)),ox=ex+ew*.47,oy=ey+eh*(w?.42:.43),r=42*u;box(ex,ey,ew,eh,10,'#f6c8ad');
  const pn=pk(cao),pt=pk(can),d=pt-pn,cong=clamp(d/14,-1,1),vx=ox+116*u,vy=oy+20*u,o=mo>0?9*u:1.4;
  g.fillStyle='#fffaf5';g.strokeStyle='#b45f3c';g.lineWidth=2;g.beginPath();g.moveTo(ex,oy-r*.9);g.quadraticCurveTo(ox-90*u,oy-r*.7,ox,oy-r);g.lineTo(ox,oy+r);g.quadraticCurveTo(ox-90*u,oy+r*.7,ex,oy+r*.9);g.fill();for(const k of[-1,1]){g.beginPath();g.moveTo(ex,oy+k*r*.9);g.quadraticCurveTo(ox-90*u,oy+k*r*.7,ox,oy+k*r);g.stroke()}
  g.beginPath();g.moveTo(ox,oy-r);g.bezierCurveTo(ox+40*u,oy-r*1.5,ox+130*u,oy-r*1.2,vx+10*u,oy-4*u);g.quadraticCurveTo(vx+8*u,oy+r*.9,vx-24*u,oy+r*.95);g.quadraticCurveTo(ox+50*u,oy+r*1.15,ox,oy+r);g.fill();g.stroke();
  // vòi tai xuống họng
  const vt=[[vx-8*u,vy+16*u],[vx+26*u,vy+58*u],[Math.min(vx+70*u,ex+ew-8),Math.min(vy+96*u,ey+eh-6)]],duong=(c,l)=>{g.beginPath();g.moveTo(...vt[0]);g.quadraticCurveTo(...vt[1],...vt[2]);g.strokeStyle=c;g.lineWidth=l;g.lineCap='round';g.stroke()};duong('#b45f3c',o*2+4);duong('#fffaf5',o*2);
  if(mo>0){const v=d>=0?1:-1;for(let i=0;i<3;i++){let t=(tt*1.6+i/3)%1;if(v<0)t=1-t;const a=(1-t)*(1-t),e=2*t*(1-t),f=t*t;ball(a*vt[0][0]+e*vt[1][0]+f*vt[2][0],a*vt[0][1]+e*vt[1][1]+f*vt[2][1],3,V,'','',V)}}
  // ba xương nhỏ và màng nhĩ
  const mx=ox-cong*34*u;line([[lerp(ox,mx,.5)+3,oy+8*u],[ox+26*u,oy-24*u],[ox+54*u,oy-18*u],[ox+78*u,oy-2*u]],'#a98f5c',8*u);g.beginPath();g.moveTo(ox,oy-r);g.quadraticCurveTo(ox-cong*68*u,oy,ox,oy+r);g.strokeStyle='#dc2626';g.lineWidth=5;g.stroke();
  const ml=p=>(p-60)*.95*u;arrow(Math.min(ox,mx)-10*u-ml(pn)*1.5,oy+r*.35,Math.min(ox,mx)-8*u,oy+r*.35,V,3.4);arrow(Math.max(ox,mx)+12*u+ml(pt)*1.5,oy+r*.52,Math.max(ox,mx)+8*u,oy+r*.52,K.org,3.4);
  const f={s:14,min:w?13:12,w:650};T('ống tai',ex+(w?50:34),oy-r*1.15-8,f);T('màng nhĩ',ox-4,oy-r-(w?26:16),{...f,c:K.red});T('tai giữa',ox+92*u,oy-r*1.3-(w?14:10),f);T(mo>0?'vòi tai mở':'vòi tai khép',vt[1][0]-(w?30:22),vt[1][1]+(w?14:8),{...f,a:'right'});
  const yy=ey+eh-(w?42:16);if(w){T(`Ngoài tai: ${vn(pn,1)} kPa`,ex+14,yy,{a:'left',s:15,w:700,c:V});T(`Trong tai giữa: ${vn(pt,1)} kPa`,ex+14,yy+23,{a:'left',s:15,w:700,c:K.org})}else{T(`Ngoài: ${vn(pn,1)} kPa`,ex+8,yy-18,{a:'left',s:13,w:700,c:V});T(`Trong: ${vn(pt,1)} kPa`,ex+8,yy,{a:'left',s:13,w:700,c:K.org})}
  return mo>0?'Nuốt hoặc ngáp làm vòi tai mở ra, không khí đi qua để áp suất hai bên màng nhĩ bằng nhau.':Math.abs(d)<.6?(cao?'Áp suất hai bên màng nhĩ bằng nhau nên tai dễ chịu. Giờ cho xe xuống đèo xem màng nhĩ cong về phía nào.':'Kéo xe <b>lên đèo</b> và xem màng nhĩ. (Độ cong vẽ phóng đại.)')
   :d>0?'Lên cao, áp suất bên ngoài giảm. Không khí trong tai giữa đẩy màng nhĩ <b>cong ra ngoài</b>: ù tai, có tiếng động. Hãy nuốt nước bọt.':'Xuống thấp, áp suất bên ngoài tăng và đẩy màng nhĩ <b>cong vào trong</b>: ù tai. Hãy nuốt nước bọt.'}
start((W,H,_,dt)=>say('<p>'+({'ong-hut':ongHut,'giac-mut':giacMut,'coc-up':cocUp,'len-cao':lenCao}[mode])(W,H,dt)+'</p>'),{noPause:true});
