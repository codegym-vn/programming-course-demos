/*{"title":"Chu trình carbon và CO₂ trong khí quyển","height":620,"out":66,"label":"Khí quyển, rừng và đất, đại dương, nhiên liệu hoá thạch trao đổi carbon qua các mũi tên; đồ thị nồng độ CO₂ từ 1960 đến 2100"}*/
// ?dot, pha, trong (tỉ tấn carbon mỗi năm) ; nam=2100 chạy sẵn tới năm đó
// Mô hình hộp đơn giản: cây + đất và đại dương hút thêm CO₂ khi khí quyển có nhiều hơn mức trước công nghiệp (592 tỉ tấn C), hút dần chậm lại khi đã chứa nhiều.
const PPM=2.124,A0=907,C=1.2,KO=2.9/(315-190/C),KL=3.2/(315-215/C),LS=[[1960,317],[1970,326],[1980,339],[1990,354],[2000,370],[2010,390],[2020,414],[2025,427]];
let F=+(Q.get('dot')||10),P=+(Q.get('pha')||1),R=+(Q.get('trong')||0),A,o,l,dO,dL,dF,nam,di=false,tr,t=0,ph=0;
const hut=()=>[KL*(A-592-l/C),KO*(A-592-o/C)];
function ve0(){A=A0;o=190;l=215;dO=dL=dF=0;nam=2025;di=false;tr=[[2025,A0/PPM]]}ve0();
function buoc(d){const[a,b]=hut();A+=(F+P-R-a-b)*d;l+=a*d;o+=b*d;dL+=(a+R-P)*d;dO+=b*d;dF-=F*d;nam=Math.min(2100,nam+d)}
const toi=n=>{while(nam<n-1e-6){buoc(.1);if(Math.round(nam*10)%10===0)tr.push([nam,A/PPM])}if(Math.abs(nam-n)<.06)nam=n};
const r1=range('Nhiên liệu',0,15,1,F,v=>v+'',v=>F=v),r2=range('Phá rừng',0,3,.5,P,v=>vn(v,v%1?1:0),v=>P=v),r3=range('Trồng rừng',0,2,.5,R,v=>vn(v,v%1?1:0),v=>R=v);nhNua(96,r1,r2,r3);
const bc=button('Chạy đến năm 2100',()=>{if(nam>=2100)ve0();di=!di;if(di&&!running)$('pause').click()},true),bl=button('Về 2025',ve0);bc.style.minWidth='158px';
if(Q.has('nam'))toi(+Q.get('nam'));
function cay(x,y,s,k=0){box(x-s*.07,y-s*.42,s*.14,s*.42,1,'#92400e');for(const[a,b,r]of[[-.2,-.5,.22],[.2,-.5,.22],[0,-.72,.27]]){g.beginPath();g.arc(x+a*s,y+b*s,r*s,0,TAU);g.fillStyle=k?'#3f9a56':'#2f8a49';g.fill()}}
function dong(x1,y1,x2,y2,v,c,so,ten,ty,o={}){if(v<.04)return;const w=1.6+Math.sqrt(v)*.55;arrow(x1,y1,x2,y2,c,w);const n=Math.hypot(x2-x1,y2-y1);for(let q=(ph*(16+v*.16))%30;q<n-10;q+=30){const k=q/n;g.beginPath();g.arc(lerp(x1,x2,k),lerp(y1,y2,k),w*.5+1.6,0,TAU);g.fillStyle='#fff';g.fill();g.strokeStyle=c;g.lineWidth=1.3;g.stroke()}
  const mx=lerp(x1,x2,(ty-y1)/(y2-y1))+(o.dx||0);T(so,mx,ty,{s:16,min:14,w:800,c,halo:true});ten.split('|').forEach((s,i)=>T(s,mx,ty+14+i*12,{s:12,min:11,w:600,halo:true}))}
start((W,H,dt)=>{t+=dt;ph+=dt;if(di&&dt){toi(Math.min(2100,nam+dt*9));if(nam>=2100-1e-6){nam=2100;di=false}}
  const w=W>560,sw=w?W*.63:W,sh=w?H:H*.64,g1=sh*(w?.74:.7),xb=sw*.68,[hl,ho]=hut(),ppm=A/PPM,f=v=>vn(v,v<9.95&&Math.abs(v-Math.round(v))>.04?1:0),dau=v=>(v>=0?'+':'−')+vn(Math.abs(v),0);
  g.save();g.beginPath();g.roundRect(0,0,sw,sh,8);g.clip();const G=g.createLinearGradient(0,0,0,g1),k=clamp((ppm-280)/420,0,1);G.addColorStop(0,`rgb(${[lerp(165,214,k),lerp(210,170,k),lerp(240,140,k)].map(Math.round)})`);G.addColorStop(1,'#eef7fd');g.fillStyle=G;g.fillRect(0,0,sw,sh);
  // đất, biển, mỏ
  V3.poly([[0,g1],[sw*.3,g1-5],[xb-14,g1],[xb+sw*.06,sh],[0,sh]],'#b98a5a');V3.poly([[0,g1],[sw*.3,g1-5],[xb-14,g1],[xb-9,g1+10],[0,g1+10]],'#7fb069');g.fillStyle='#4f9fd8';g.beginPath();g.moveTo(xb-12,g1+6);for(let x=xb-12;x<=sw+4;x+=6)g.lineTo(x,g1+6+Math.sin(x*.09+t*1.6)*1.8);g.lineTo(sw+4,sh);g.lineTo(xb+sw*.06,sh);g.closePath();g.fill();
  g.beginPath();g.ellipse(sw*.19,sh-21,Math.max(66,sw*.16),18,0,0,TAU);g.fillStyle='#292524';g.fill();
  // nhà máy
  const u=Math.min(sw/440,sh/330),fx=sw*.085;if(F)for(let i=0;i<5;i++){const q=(t*.25+i/5)%1;g.globalAlpha=(1-q)*(.2+F/22);g.beginPath();g.arc(fx-15*u+q*8*u,g1-54*u-q*26*u,(4+q*8)*u,0,TAU);g.fillStyle='#57534e';g.fill();g.globalAlpha=1}box(fx-20*u,g1-52*u,9*u,52*u,0,'#d6d3d1','#57534e',1.2);box(fx-20*u,g1-46*u,9*u,5*u,0,'#dc2626');box(fx-10*u,g1-24*u,34*u,24*u,0,'#a8a29e','#57534e',1.2);for(const a of[-5,5,15])box(fx+a*u,g1-17*u,6*u,6*u,0,'#fde68a');
  // rừng: số cây theo lượng carbon cây và đất thay đổi do trồng, phá
  const nc=clamp(Math.round(8+(R-P)*2.2*(nam-2025)/75+(R-P)*.4),5,13);for(let i=0;i<nc;i++){const a=(i*5+2)%13;cay(sw*(.265+a*.0285),g1+3+(i%3)*3,(33+(i%4)*5)*u,i%2)}
  // cá
  for(const[a,b,z]of[[.8,.62,1],[.9,.78,.8]]){const x=sw*a+Math.sin(t*.4+a*9)*7,y=lerp(g1,sh,b);g.beginPath();g.ellipse(x,y,9*z*u,4.2*z*u,0,0,TAU);g.fillStyle='#fdba74';g.fill();V3.poly([[x+7*z*u,y],[x+14*z*u,y-4*z*u],[x+14*z*u,y+4*z*u]],'#fb923c')}
  // khí quyển và các dòng
  const ya=w?58:46,yt=ya+9,n=w?0:1,m=(g1-30*u+yt)/2;
  box(8,6,sw-16,ya-8,9,'rgba(255,255,255,.88)','#94a3b8',1.2);T('Khí quyển',18,w?21:18,{a:'left',s:14,min:13,w:700});T(`${vn(A,0)} tỉ tấn carbon`,18,w?39:33,{a:'left',s:13,min:12,c:K.mut});T(`CO₂: ${vn(ppm,0)} ppm`,sw-18,w?21:18,{a:'right',s:17,min:15,w:800,c:K.red});T(`= ${vn(ppm/1e4,3)}% thể tích không khí`.replace(w?'#':' thể tích không khí',''),sw-18,w?39:33,{a:'right',s:13,min:12,c:K.mut});
  const y1=g1-56*u,yb=g1-46*u;dong(sw*.115,y1+4,sw*.115,yt,F,'#b91c1c',f(F),n?'đốt':'đốt|nhiên liệu',m-(n?8:18));
  dong(sw*.275,yt,sw*.275,yb,140+R,'#15803d',f(137+hl+R),'quang hợp',m-(n?8:10));dong(sw*.425,yb,sw*.425,yt,137,'#b45309','137',n?'hô hấp':'hô hấp,|phân huỷ',m-(n?8:18));dong(sw*.565,yb+6,sw*.565,yt,P,'#b91c1c',f(P),'phá rừng',m-(n?8:10));
  dong(sw*.725,yt,sw*.725,g1,80,'#1d4ed8',f(77+ho),'hoà tan',m-(n?8:4));dong(sw*.89,g1,sw*.89,yt,77,'#b45309','77','thoát ra',m-(n?8:4));
  // các kho: thay đổi từ 2025
  const kho=(x,y,a,d,c)=>{T(a,x,y,{s:13,min:12,w:700,c,halo:c==='#fff'?'#33415599':true});T(nam>2025?dau(d)+' tỉ tấn':'',x,y+16,{s:13,min:12,w:700,c,halo:c==='#fff'?'#33415599':true})},yk=g1+(sh-g1)*(w?.36:.33);kho(sw*.52,yk+(w?4:8),'Cây và đất',dL,'#fff');kho(sw*.86,yk+(w?18:10),'Đại dương',dO,'#fff');T('Than, dầu, khí đốt',sw*.19,sh-(nam>2025?28:21),{s:12,min:11,w:700,c:'#fff'});if(nam>2025)T(dau(dF)+' tỉ tấn',sw*.19,sh-14,{s:12,min:11,w:700,c:'#fff'});g.restore();
  // đồ thị
  const gx=w?sw+44:38,gy=w?34:sh+26,gw=W-gx-20,gh=H-gy-22,mx=Math.max(600,Math.ceil(Math.max(ppm,...tr.map(v=>v[1]))/100)*100),ax=axes(gx,gy,gw,gh,{x:[1960,2100,140],y:[300,mx,100],yl:'CO₂ (ppm)'});line([[ax.X(2025),gy],[ax.X(2025),gy+gh]],'#94a3b8',1.3,[4,3]);T('2025',ax.X(2025),gy+gh+11,{s:12,min:11,c:K.mut,halo:true});line([[ax.X(2025),ax.Y(430)],[ax.X(2100),ax.Y(430)]],'#15803d',1.8,[6,4]);T('430',ax.X(2100)-2,ax.Y(430)+11,{a:'right',s:12,min:11,w:700,c:K.green,halo:true});line(LS.map(v=>[ax.X(v[0]),ax.Y(v[1])]),'#475569',2.6);const p=[...tr,[nam,ppm]];line(p.map(v=>[ax.X(v[0]),ax.Y(v[1])]),K.red,3);ball(ax.X(nam),ax.Y(ppm),5,K.red,'','','#fff');if(nam>2030)T(Math.floor(nam)+': '+vn(ppm,0),Math.min(ax.X(nam),gx+gw-28),ax.Y(ppm)-14,{s:13,min:12,w:700,c:K.red,halo:true});
  bc.textContent=di?'Dừng lại':nam>=2100?'Chạy lại từ 2025':nam>2025?'Chạy tiếp':'Chạy đến năm 2100';const th=F+P-R,hu=hl+ho;
  say(`<p>${nam>=2100?ppm<=430?'<span class="ok">Đạt:</span> lượng thải đủ nhỏ để cây và đại dương hút kịp, nên CO₂ không tăng quá 430 ppm.':`Năm 2100 có ${vn(ppm,0)} ppm CO₂. <b>Thử thách:</b> giảm đốt nhiên liệu, giảm phá rừng, trồng thêm rừng để giữ dưới 430 ppm.`
   :`Con người thải thêm <b>${f(th)}</b>, cây và đại dương hút bớt <b>${f(hu)}</b>, nên khí quyển ${th-hu>=0?'tăng':'giảm'} <b>${f(Math.abs(th-hu))}</b> tỉ tấn mỗi năm. ${nam>2025?'':'Đoán xem năm 2100 ra sao?'}`}</p><p style="font-size:13px;color:#526074">Đơn vị: tỉ tấn carbon mỗi năm. Mô hình đơn giản.</p>`)
});
