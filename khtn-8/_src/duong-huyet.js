/*{"title":"Đường huyết trong ngày","height":570,"out":64,"label":"Mạch máu chứa glucose, tuyến tuỵ, gan, tế bào và đồ thị đường huyết theo giờ; ở chế độ xét nghiệm là phiếu kết quả"}*/
// ?che-do=tuyen-tuy (Bài 38: insulin, glucagon) | xet-nghiem (Bài 36: đọc kết quả, chọn lúc lấy máu). ?co-the=khoe|t1 ; ?gio=13 ?an=7,12 ?chay=9 ?tiem=7 ; ?nguoi=1..3 ?lay=8 ?kl=...
// Mô hình rút gọn: glucose (mmol/L) đổi từng phút theo lượng gan tiết ra, lượng ăn vào, lượng tế bào dùng, insulin, glucagon và lượng thải qua thận khi trên 10 mmol/L
const XN=Q.get('che-do')==='xet-nghiem',LO={khoe:[5,1,.02,1],t1:[11,0,.044,.3],t2:[7.8,.22,.048,1]},M0=XN?300:360,M1=XN?1260:1320,ds=k=>(Q.get(k)||'').split(',').filter(Boolean).map(x=>+x*60);
const moi=k=>({k,G:LO[k][0],I:k==='t2'?.9:0,U:0,an:[],chay:[],tiem:[],H:[],t:M0});
function phut(s){const t=s.t,[,tu,pr,gl]=LO[s.k];let r=0,ex=0,q=0;for(const a of s.an){const x=t-a;if(x>0&&x<300)r+=14*x/1600*Math.exp(-x/40)}for(const a of s.chay)if(t>=a&&t<a+40)ex+=.075;for(const a of s.tiem){const x=t-a;if(x>0)q+=1.3*x/55*Math.exp(1-x/55)}
  s.I+=((tu?clamp((s.G-5)/3,0,2.5):0)-s.I)/12;s.U+=(clamp(5-s.G,0,1.5)-s.U)/10;s.r=r;s.q=q;s.ins=s.I*tu+q;s.ex=ex;s.G=Math.max(1.5,s.G+pr-.02*s.G/5+r-s.ins*.016*s.G+s.U*gl*.07-ex*Math.min(1,s.G/4)-Math.max(0,s.G-10)*.006);s.H.push(s.G);s.t++}
const gi=m=>`${Math.floor(m/60)} giờ${m%60?' '+String(m%60).padStart(2,'0'):''}`;
// ---- chế độ tuyến tuỵ ----
let s=moi(Q.get('co-the')==='t1'?'t1':'khoe'),du=0,tt=1,hang=0;
// hạt glucose hình lục giác nhỏ
function glu(x,y,r=5.5){g.beginPath();for(let i=0;i<6;i++){const a=i*TAU/6;g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}g.closePath();g.fillStyle='#fbbf24';g.fill();g.strokeStyle='#92400e';g.lineWidth=1.2;g.stroke()}
const hinh=(x,y,k,d,f,st,lw=2)=>{g.save();g.translate(x,y);g.scale(k,k);const p=new Path2D(d);g.fillStyle=f;g.fill(p);g.strokeStyle=st;g.lineWidth=lw;g.lineJoin='round';g.stroke(p);g.restore()};
const gan=(x,y,k)=>{hinh(x,y,k,'M-58 8C-62 -20 -34 -34 -4 -32C26 -32 50 -28 62 -18C48 -6 30 0 18 10C8 24 -10 34 -30 32C-46 30 -56 22 -58 8Z','#a8483a','#6b2318');line([[x+4*k,y-31*k],[x+8*k,y-8*k],[x+2*k,y+8*k]],'#6b2318',1.4)};
const tuy=(x,y,k)=>{hinh(x,y,k,'M-64 6C-66 -14 -48 -24 -34 -16C-18 -8 4 -18 26 -16C46 -14 64 -10 64 0C62 10 40 8 22 8C2 8 -14 10 -24 18C-40 30 -62 24 -64 6Z','#f1c27b','#a86b1e');line([[x-50*k,y+4*k],[x-20*k,y-2*k],[x+50*k,y-4*k]],'#c98a3a',1.6)};
function canh(x,y,w,h){const n=w<330,k=n?clamp(Math.min(w/330,h/250),.6,1.1):1.28,vy=y+h*.5,vh=n?38:64;
  // mạch máu
  box(x,vy-vh/2,w,vh,vh/2,'#f9c9c2','#b91c1c',3);const N=Math.round(s.G*3);for(let i=0;i<75;i++){const a=(i*.618+.1)%1,b=nhNg(i+3),v=.04;if(i<N)glu(x+12+((a+tt*v)%1)*(w-24),vy+(b-.5)*(vh-18),n?4.4:5.2)}
  const tx=x+w*.5,ty=y+(n?22:40),gx=x+w*.22,cx2=x+w*.78,by=y+h-(n?24:40);
  tuy(tx,ty,k*.8);n?T('tuyến tuỵ',tx-58*k,ty-2,{a:'right',s:14,min:12,w:650}):T('tuyến tuỵ',tx,ty+4,{s:14,w:700,halo:'#f1c27b'});
  gan(gx,by,k*.8);T('gan',gx,by+2,{s:14,min:12,w:700,c:'#fff'});
  hinh(cx2,by,k*.8,'M-56 0C-40 -26 40 -26 56 0C40 26 -40 26 -56 0Z','#e58a86','#9b2c2c');for(const d of[-12,0,12])line([[cx2-30*k,by+d*k*.8],[cx2+30*k,by+d*k*.8]],'rgba(155,44,44,.35)',1.4);T('tế bào cơ',cx2,by,{s:14,min:12,w:700,c:'#fff',halo:'#9b2c2c'});
  // hormone đi từ tuỵ (hoặc mũi tiêm) vào máu
  const y1=ty+18*k,y2=vy-vh/2+6,hor=(m,f,st,xx,ten,sh)=>{const c=Math.min(7,Math.ceil(m*5));for(let i=0;i<c;i++){const p=(tt*.5+i/c)%1,X=xx+Math.sin(i*2.1)*16*k,Y=lerp(y1,y2+vh*.3,p);if(sh)ball(X,Y,4.6,f,'','',st);else{g.beginPath();g.moveTo(X,Y-5.5);g.lineTo(X+5,Y+4);g.lineTo(X-5,Y+4);g.closePath();g.fillStyle=f;g.fill();g.strokeStyle=st;g.lineWidth=1;g.stroke()}}if(c)T(ten,xx+(sh?-1:1)*30*k,(y1+y2)/2,{a:sh?'right':'left',s:14,min:12,w:700,c:st,halo:true})};
  const I=s.ins>.1,U=s.U>.1&&!I;if(I&&s.q<=.1)hor(s.ins,'#34d399','#047857',tx-8,'insulin',1);if(s.q>.1){const X=x+w*.86;hor(s.q,'#34d399','#047857',X,'insulin tiêm vào',1);const yy=ty-4;box(X-6,yy-14,12,24,2,'#e0f2fe','#475569',1.5);box(X-4.5,yy-4,9,13,1,'#34d399');line([[X,yy-24],[X,yy-14]],'#475569',2.5);line([[X-6,yy-24],[X+6,yy-24]],'#475569',2.5);line([[X,yy+10],[X,yy+20]],'#475569',1.5)}if(U)hor(s.U*1.3,'#a78bfa','#6d28d9',tx+8,'glucagon',0);
  // đường đi của glucose
  const di=(a,b,m,c,t,al)=>{if(m<.02)return;line([a,b],'rgba(217,119,6,.18)',13);const c0=Math.min(5,1+Math.round(m*3));for(let i=0;i<c0;i++)glu(...along([a,b],(tt*.6+i/c0)%1),n?4:4.8);if(t)T(t,(a[0]+b[0])/2+(al==='left'?12:-12),(a[1]+b[1])/2,{a:al,s:13,min:11,w:600,c:K.org,halo:true})};
  const va=vy+vh/2,gt=by-22*k;if(I){di([gx,va],[gx,gt],s.ins,0,'cất thành glycogen','left');di([cx2,va],[cx2,gt],s.ins,0,w<420?'':'tế bào dùng','right')}else if(U)di([gx,gt],[gx,va],s.U*1.5,0,'gan thả glucose ra','left');if(s.ex&&!I)di([cx2,va],[cx2,gt],1.5,0,'',0);
  if(s.r>.02){const a=[x+16,y+4],b=[x+16,vy-vh/2+8];di(a,b,s.r*12,0,'',0);T('từ ruột',x+28,vy-vh/2-(n?14:50),{a:'left',s:13,min:11,w:600,c:K.org,halo:true})}
  if(s.G>10)T('một phần glucose theo nước tiểu ra ngoài',x+w/2,n?vy+vh/2+10:vy+vh/2+13,{s:12.5,min:11,w:600,c:K.red,halo:true})}
function bieu(x,y,w,h,S,o={}){const tr=s.k==='t1'||XN?18:12,A=axes(x,y,w,h,{x:[M0/60,M1/60,w<300?4:2],y:[0,tr,tr/6],xl:'giờ',yl:'mmol/L'});const b=o.vung||[3.9,7.8];g.fillStyle='rgba(22,163,74,.13)';g.fillRect(x,A.Y(b[1]),w,A.Y(b[0])-A.Y(b[1]));T(o.chu||'vùng thường gặp ở người khoẻ',x+w-3,A.Y(b[0])-9,{a:'right',s:12,min:11,w:600,c:K.green,halo:true});
  for(const[H,c]of S)if(H.length>1)line(H.filter((_,i)=>i%4===0||i===H.length-1).map((v,i,a)=>[A.X((M0+(i===a.length-1?H.length-1:i*4))/60),A.Y(Math.min(v,tr))]),c,3);return A}
function vesk(W,H,dt){tt+=dt;if(s.t<M1){du+=dt*22;while(du>=1&&s.t<M1){phut(s);du--}}
  const w=W>560,het=s.t>=M1;bA.disabled=bC.disabled=het;bT.disabled=het;bL.classList.toggle('p',het);
  if(w)canh(6,4,W*.5-12,H-8);else canh(4,2,W-8,H*.56);const gx=w?W*.5+40:34,gy=w?58:H*.56+26,gw=W-gx-24,gh=H-gy-(w?26:20),A=bieu(gx,gy,gw,gh,[[s.H,'#d97706']]);
  for(const[L,n,c]of[[s.an,'ăn',K.org],[s.chay,'chạy',K.blue],[s.tiem,'tiêm','#047857']])L.forEach(a=>{const X=A.X(a/60);line([[X,gy+gh],[X,gy+(n==='tiêm'?14:4)]],c,1.2,[3,4]);T(n,X,gy+(n==='tiêm'?14:4),{s:12,min:11,w:650,c,halo:true})});
  if(s.H.length)ball(A.X((s.t-1)/60),A.Y(Math.min(s.G,s.k==='t1'?18:12)),5,'#d97706');const c=s.G<3.9||s.G>10?K.red:K.ink;if(w)T(`${gi(Math.floor(s.t/10)*10)}: đường huyết ${vn(s.G,1)}`,gx+gw/2,16,{s:17,w:700,c});else T(vn(s.G,1),gx+gw,gy-11,{a:'right',s:16,min:14,w:700,c});
  const x=s.t,vua=a=>a.length&&x-a[a.length-1]<150;
  say('<p>'+(het?`Hết ngày. ${s.k==='t1'?'Thiếu insulin, glucose ở lại trong máu mà tế bào vẫn thiếu nguyên liệu.':'Insulin hạ, glucagon nâng, nên đường huyết luôn trở về quanh 5 mmol/L.'} Bấm Làm lại để thử cách khác.`:s.G<3.9&&s.k==='t1'?'<span class="no">Đường huyết quá thấp, nguy hiểm.</span> Tiêm insulin mà không ăn đủ thì phải ăn đồ ngọt ngay và báo người lớn.':s.k==='t1'?(s.q>.1?'Insulin tiêm vào giúp glucose rời máu vào gan và tế bào. Liều và giờ tiêm luôn do bác sĩ chỉ định.':s.an.length?'Tuyến tuỵ không tiết được insulin nên sau bữa ăn, glucose ở lại trong máu rất lâu.':'Tuyến tuỵ không tiết được insulin (tiểu đường type 1). Bấm Ăn cơm rồi so với người khoẻ.'):
   s.ex?'Cơ đang chạy dùng nhiều glucose nên đường huyết giảm. Tuyến tuỵ tiết <b>glucagon</b> để gan thả glucose ra bù lại.':s.U>.15?'Đường huyết thấp hơn mức cân bằng: <b>glucagon</b> khiến gan biến glycogen thành glucose, thả vào máu.':s.I>.12?'Đường huyết tăng nên tuyến tuỵ tiết <b>insulin</b>. Glucose rời máu, vào tế bào và được gan cất thành glycogen.':'Đường huyết đang ổn định. Bấm <b>Ăn cơm</b>, đợi một lúc rồi bấm <b>Chạy bộ</b> xem tuyến tuỵ tiết gì.')+'</p>')}
let bA,bC,bT,bL;
// ---- chế độ xét nghiệm ----
const NG=[['khoe',312],['t2',334],['khoe',548]],VI=NG.map(([k])=>{const p=moi(k);p.an=[420,690,1110];while(p.t<M1)phut(p);return p.H});
let ng=+(Q.get('nguoi')||1),lay=+(Q.get('lay')||8)*60,kl=Q.get('kl')||'',xong=new Set();
function vexn(W,H){const w=W>560,H0=VI[ng-1],v=H0[clamp(lay-M0,0,H0.length-1)],ua=NG[ng-1][1],doi=lay<=420,bx=4,by=6,bw=w?W*.45:W-8,bh=w?H-16:148;
  box(bx,by,bw,bh,8,'#fffdf7','#94a3b8',1.6);T('PHIẾU XÉT NGHIỆM MÁU',bx+bw/2,by+(w?26:16),{s:15,min:13,w:700});T(`Người ${ng} (nam), lấy máu lúc ${gi(lay)}`,bx+bw/2,by+(w?50:34),{s:13,min:12,c:K.mut});
  const y0=by+(w?84:64),rh=w?Math.min(66,(bh-120)/2):37,c1=bx+10,c2=bx+bw*.56,c3=bx+bw-10;T('kết quả',c2,y0-8,{s:12,min:11,c:K.mut});T('bình thường',c3,y0-8,{a:'right',s:12,min:11,c:K.mut});
  const tr=x=>vn(x,1);[['Glucose','mmol/L',tr(v),'3,9 – 6,4',v>6.4?1:v<3.9?-1:0],['Uric acid','µmol/L',String(ua),'210 – 420',ua>420?1:0]].forEach(([a,u,k,b,f],i)=>{const y=y0+6+rh*i;line([[bx+8,y],[bx+bw-8,y]],'#cbd5e1',1);T(a,c1,y+rh*.36,{a:'left',s:15,min:13,w:650});T(u,c1,y+rh*.72,{a:'left',s:12,min:11,c:K.mut});T(k+(f>0?' ↑':f<0?' ↓':''),c2,y+rh*.5,{s:18,min:15,w:700,c:f?K.red:K.green});T(b,c3,y+rh*.5,{a:'right',s:14,min:12})});
  const yn=y0+10+rh*2;if(w)line([[bx+8,yn],[bx+bw-8,yn]],'#cbd5e1',1);if(w){T('Mức bình thường của glucose ở đây dùng cho',bx+bw/2,yn+24,{s:12.5,min:11,c:K.mut});T('máu lấy khi đã nhịn ăn ít nhất 8 giờ.',bx+bw/2,yn+41,{s:12.5,min:11,c:K.mut});}
  const gx=w?W*.45+46:34,gy=w?34:bh+36,gw=W-gx-22,gh=H-gy-(w?28:20);const A=bieu(gx,gy,gw,gh,[[H0,'#d97706']],{vung:[3.9,6.4],chu:'mức lúc nhịn ăn'}),X=A.X(lay/60);for(const a of[7,11.5,18.5]){T('ăn',A.X(a),gy+6,{s:12,min:11,w:650,c:K.org,halo:true});line([[A.X(a),gy+14],[A.X(a),gy+gh]],K.org,1,[3,4])}
  line([[X,gy],[X,gy+gh]],K.blue,2);ball(X,A.Y(v),6,K.blue);hs=[{x:X,y:A.Y(v),r:34,on:x=>{lay=clamp(Math.round((x-gx)/gw*(M1-M0)/30)*30+M0,M0,M1-60);rl.put(lay);kl=''}}];
  const dung=['khoe','td','gout'][ng-1],g3={khoe:'Cả hai chỉ số đều trong mức bình thường.',td:'Nhịn ăn cả đêm mà glucose vẫn cao: cần đi khám và đo lại để bác sĩ kết luận.',gout:'Uric acid cao hơn 420 µmol/L: nguy cơ gout, nên đi khám và điều chỉnh ăn uống.'}[dung];
  if(kl&&doi&&kl===dung)xong.add(ng);
  say('<p>'+(!kl?(doi?`Máu lấy khi đã nhịn ăn qua đêm, so được với mức bình thường. Người ${ng} thế nào? Chọn kết luận.`:'Người này vừa ăn trong vòng 8 giờ nên glucose cao lên là tự nhiên. Kéo giờ lấy máu tới lúc phù hợp rồi kết luận.'):!doi&&kl!=='gout'?`<span class="no">Chưa kết luận được.</span> Bữa ăn gần nhất mới cách ${gi(lay-(lay>1110?1110:lay>690?690:420))}. Lấy máu trước bữa sáng.`:kl===dung?`<span class="ok">Hợp lí.</span> ${g3} ${xong.size===3?'Em đã đọc đúng cả ba phiếu.':'Xem người khác.'}`:`<span class="no">Xem lại phiếu.</span> So từng kết quả với cột bình thường, chú ý dấu ↑.`)+'</p>')}
let hs=[],rl;
if(XN){seg('Phiếu của',[[1,'Người 1'],[2,'Người 2'],[3,'Người 3']],ng,v=>{ng=v;kl='';sk.value=''});const sk=select('Kết luận',[['','Chọn...'],['khoe','Bình thường'],['td','Nguy cơ tiểu đường'],['gout','Nguy cơ gout']],kl,v=>kl=v);rl=range('Giờ lấy máu',M0,M1-60,30,lay,gi,v=>{lay=v;kl='';sk.value=''});nhNua(130,rl);drags(()=>hs)}
else{seg('',[['khoe','Người khoẻ'],['t1','Thiếu insulin']],s.k,v=>{s=moi(v);nhHien(v==='t1',bT)});const lam=(k,c)=>{const a=s[k];if(s.t<M1&&(!a.length||s.t-a[a.length-1]>c))a.push(s.t)};bA=button('Ăn cơm',()=>lam('an',45),true);bC=button('Chạy bộ',()=>lam('chay',40));bT=button('Tiêm insulin',()=>lam('tiem',60));bL=button('Làm lại',()=>{s=moi(s.k)});nhHien(s.k==='t1',bT);
  s.an=ds('an');s.chay=ds('chay');s.tiem=ds('tiem');const d=+(Q.get('gio')||6.1)*60;while(s.t<d)phut(s)}
start(XN?vexn:vesk,{noPause:XN});
