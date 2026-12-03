/*{"title":"Quang hợp ở lá cây","height":600,"out":70,"label":"Lá cắt ngang: nước tới từ gân lá, khí carbon dioxide vào qua khí khổng, lục lạp nhận ánh sáng tạo ra glucose và khí oxygen"}*/
// ?che-do=yeu-to ; ?thieu=sang|nuoc|co2 ; ?yt=as|co|nd ; ?do=1 có sẵn điểm đo ; ?dem=1 đang đếm
let cd=Q.get('che-do')==='yeu-to'?1:0,tg=0;
// ---- công thức: số bọt khí mỗi phút theo ánh sáng (nghìn lux), CO₂ hoà tan (mg/L), nhiệt độ (°C) ----
const fAS=l=>l/(l+10)/(1+(l/90)**4),fCO=c=>c/(c+12),fND=t=>t<=2||t>=47?0:((t-2)/30)**2*(47-t)/15,bot=(l,c,t)=>66*fAS(l)*fCO(c)*fND(t);
const M=[['as','Ánh sáng',0,100,5,40,'nghìn lux',20],['co','CO₂ trong nước',0,60,5,30,'mg/L',10],['nd','Nhiệt độ nước',0,50,2.5,30,'°C',10]],V=M.map(m=>m[5]),D=[[],[],[]],KL=['Sáng hơn thì quang hợp mạnh hơn, nhưng ánh sáng quá gắt lại làm quang hợp giảm.','Thêm CO₂ thì quang hợp mạnh lên, tới một mức thì hầu như không tăng nữa.','Quang hợp mạnh nhất ở khoảng 25 đến 35 °C. Lạnh quá hoặc nóng quá đều làm quang hợp giảm.'];
let y=Math.max(0,M.findIndex(m=>m[0]===Q.get('yt'))),dem=null,nh=0,bb=[],rd=rng(Date.now()%99991+3);for(let i=0;i<9;i++)rd();
const doi=()=>{dem=null;hien()},dat=()=>Math.max(0,Math.round(bot(...V)+(rd()-.5)*2.4*(bot(...V)>1?1:0)));
if(Q.get('do'))for(const k of[0,.2,.4,.6,.8,1]){V[y]=M[y][3]*k;D[y].push([V[y],dat()])}V[y]=M[y][5];
// ---- điều khiển ----
const sc=seg('',[[0,'Bên trong lá'],[1,'Đếm bọt khí']],cd,v=>{cd=v;doi()}),th=Q.get('thieu'),B=[shBat('Ánh sáng',th!=='sang',()=>{}),shBat('Nước',th!=='nuoc',()=>{}),shBat('CO₂',th!=='co2',()=>{})];
const sy=seg('',[[0,'Ánh sáng'],[1,'CO₂'],[2,'Nhiệt độ']],y,v=>{y=v;M.forEach((m,i)=>{V[i]=m[5];R[i].put(m[5])});doi()}),R=M.map((m,i)=>range(m[1],m[2],m[3],m[4],m[5],v=>vn(v,v%1?1:0)+' '+m[6],v=>{V[i]=v;dem=null;hien()}));
const bd=button('Đếm trong 1 phút',()=>{if(!dem){const n=dat();dem={n,t:0,x:0};hien()}},true),bx=button('Xoá',()=>{D[y]=[];doi()});if(Q.get('dem'))dem={n:dat(),t:2.2,x:0};
function hien(){nhHien(!cd,...B);nhHien(cd,sy,bd,bx);R.forEach((r,i)=>nhHien(cd&&i===y,r));bd.disabled=!!dem}hien();
// ---- dòng chất trong lá: mỗi hạt đi hết đường của nó trong 3 giây ----
let P=[],kho={CO2:2,H2O:2},ra=0,nhip=0,sinh=0,du=0;
const buoc=dt=>{const[s,n,c]=B.map(b=>b.on);sinh+=dt;nhip+=dt;if(sinh>.75){sinh=0;for(const[k,o]of[['CO2',c],['H2O',n]])if(o&&P.filter(p=>p.k===k).length+kho[k]<6)P.push({k,s:0})}
  for(const p of P)p.s+=dt/3;P=P.filter(p=>{if(p.s<1)return true;if(p.k==='CO2'||p.k==='H2O')kho[p.k]++;return false});
  du=s&&kho.CO2&&kho.H2O?1:Math.max(0,du-dt);if(nhip>.75&&s&&kho.CO2&&kho.H2O){nhip=0;kho.CO2--;kho.H2O--;P.push({k:'O2',s:0});if(++ra===6){ra=0;P.push({k:'duong',s:0})}}};
for(let i=0;i<220;i++)buoc(.05);
function tb(x,y,w,h,r,n,sd){box(x,y,w,h,r,'#d9f0b8','#7fae55',1.4);for(let i=0;i<n;i++){const u=x+w*(i%2?.74:.26)+(nhNg(sd+i)-.5)*w*.1,v=y+h*(.5+(Math.floor(i/2)-(Math.ceil(n/2)-1)/2)*(.8/Math.ceil(n/2)));g.beginPath();g.ellipse(u,v,Math.min(w*.17,8),Math.min(w*.11,5),Math.PI/2+(nhNg(sd+i+9)-.5),0,TAU);shTo('#4c9f38','#2f6f22',1)}}
function la(W,H){const w=W>520,S=B[0].on,Y=k=>H*k,e=Math.max(16,H*.055),sx=W*(w?.27:.22),r=Math.max(9,11.5*U),lx=W*(w?.5:.47),ly=Y(.5),LR=Math.min(H*.2,W*.17);
  // trời, nắng
  const a=g.createLinearGradient(0,0,0,Y(.22));a.addColorStop(0,S?'#bfe3fb':'#26324d');a.addColorStop(1,S?'#eaf6fe':'#475569');g.fillStyle=a;g.fillRect(0,0,W,Y(.22));g.fillStyle=S?'#eef7fd':'#cbd5e1';g.fillRect(0,Y(.88),W,H);
  // mô lá
  g.fillStyle='#f3fae6';g.fillRect(0,Y(.2),W,Y(.7));const n=Math.round(W/(w?46:38)),c=W/n;for(let i=0;i<n;i++){box(i*c+1,Y(.2),c-2,e,5,'#eef6dc','#94b573',1.3);tb(i*c+1.5,Y(.2)+e+2,c-3,Y(.26),10,8,i*7)}line([[0,Y(.2)],[W,Y(.2)]],'#b7c98e',3);
  const m=Math.round(W/(w?62:54)),q=W/m;for(let j=0;j<2;j++)for(let i=0;i<=m;i++){const x=(i+(j?.5:0))*q,u=Y(.6+j*.12);if(Math.abs(x-sx)<q*(j?.75:.35)||x>W*(w?.68:.7)&&j<2&&u<Y(.78))continue;g.save();g.translate(x,u);g.rotate(nhNg(i+j*9)-.5);tb(-q*.34,-Y(.047),q*.68,Y(.094),Y(.045),4,i+j*20);g.restore()}
  // biểu bì dưới và khí khổng
  const yb=Y(.88)-e,go=Math.max(13,r*1.25);for(let i=0,x=0;i<n+1;i++){x=i*c;if(x+c>sx-go-20&&x<sx+go+20)continue;box(x+1,yb,c-2,e,5,'#eef6dc','#94b573',1.3)}
  const L0=Math.floor((sx-go-20)/c)*c,L1=Math.ceil((sx+go+20)/c)*c;box(L0+1,yb,sx-go-18-L0,e,5,'#eef6dc','#94b573',1.3);box(sx+go+17,yb,L1-sx-go-18,e,5,'#eef6dc','#94b573',1.3);
  for(const d of[-1,1]){g.beginPath();g.ellipse(sx+d*(go+8),yb+e*.5,9.5,e*.62,0,0,TAU);shTo('#8ccf5e','#2f6f22',1.6);ball(sx+d*(go+9),yb+e*.3,2.6,'#3b8a2a');ball(sx+d*(go+8),yb+e*.72,2.6,'#3b8a2a')}
  // gân lá cắt dọc: mạch gỗ trên, mạch rây dưới
  const gx=W*(w?.72:.74),g1=Y(.62),g2=Y(.74),gh=Y(.085);box(gx,g1-gh/2-6,W-gx+20,g2-g1+gh+12,12,'#e3efc4','#94b573',1.4);box(gx+6,g1-gh/2,W,gh,gh/2,'#dff3fd','#0284c7',1.8);box(gx+6,g2-gh/2,W,gh,gh/2,'#fff3d1','#d97706',1.8);for(let x=gx+22;x<W;x+=18)line([[x,g1-gh/2+2],[x-5,g1+gh/2-2]],'#bae0f5',1.3);
  // ánh sáng
  if(S){shTroi(W*(w?.1:.12),Y(.075)+4,Math.max(11,17*U),tg);for(let i=0;i<4;i++){const k=(tg*.5+i/4)%1,x=lx+(i-1.5)*LR*.45,p=[[x-Y(.2),-4],[x-LR*.1,ly-LR*.5]];line(p,'rgba(245,158,11,.35)',2.5,[7,6]);const z=along(p,k);ball(z[0],z[1],3.4,'#fbbf24','','','#d97706')}}
  // lục lạp phóng to
  ball(lx,ly,LR,'#f4fbe9','','','#475569');g.beginPath();g.ellipse(lx,ly,LR*.86,LR*.6,0,0,TAU);shTo(du?'#7cc65a':'#9dbd88','#2f6f22',2.2);for(const[u,v,k]of[[-.5,-.1,4],[-.16,.22,4],[-.14,-.32,3],[.2,-.3,3],[.5,.06,4],[.2,.24,3]])for(let i=0;i<k;i++)box(lx+u*LR-LR*.12,ly+v*LR+(i-k/2)*LR*.075,LR*.24,LR*.062,2,'#2f8a25','#1f5f17',.7);
  if(ra)shHat('duong',lx,ly,r*(.35+ra*.13));
  // đường đi
  const E={CO2:[[sx-70*U-10,H+8],[sx-5,Y(.93)],[sx-4,Y(.8)],[lx-LR*1.15,ly+LR*.62]],O2:[[lx-LR*.2,ly+LR*.5],[lx-LR*.35,ly+LR*1.25],[sx+9,Y(.81)],[sx+6,Y(.93)],[sx+85*U+10,H+10]],H2O:[[W+12,g1],[gx+14,g1],[lx+LR*1.12,ly+LR*.1]],duong:[[lx+LR*.3,ly+LR*.2],[lx+LR*1.1,ly+LR*.75],[gx+14,g2],[W+12,g2]]};
  for(const k in E)line(E[k],{CO2:'rgba(168,102,60,.45)',O2:'rgba(37,99,235,.4)',H2O:'rgba(2,132,199,.35)',duong:'rgba(217,119,6,.4)'}[k],2,[3,6]);
  for(let i=0;i<kho.CO2;i++)shHat('CO2',lx-LR-r*.9-(i%2)*r*1.7,ly+LR*.5-Math.floor(i/2)*r*1.9,r*.85);for(let i=0;i<kho.H2O;i++)shHat('H2O',lx+LR+r*.9+(i%2)*r*1.8,ly+LR*.05-Math.floor(i/2)*r*2.3,r*.8);
  for(const p of P)shHat(p.k,...along(E[p.k],p.s),r);
  const t={s:14,min:12,w:650,halo:true};T('Lục lạp (phóng to)',lx,ly-LR-8,t);T(w?'Gân lá: nước vào, glucose ra':'Gân lá',W-6,g2+gh/2+17,{...t,a:'right'});T('Khí khổng',sx-go-24,yb-9,{...t,a:w?'right':'center'});{const z=T('Glucose',W-8,Y(.94),{...t,a:'right'});shHat("duong",W-14-z-r*.8,Y(.94),r*.8)}if(!S)T('Trời tối',W/2,Y(.1),{s:15,w:650,c:'#fff'});else T('Ánh sáng',w?W*.17:W*.2,Y(.075)+4,{...t,a:'left',c:'#92400e'});
  const x=B.map(b=>b.on),mui=`<span style="display:inline-block;vertical-align:middle;text-align:center;font-size:11px;line-height:1.1;font-weight:600;color:#526074;margin:0 3px">ánh sáng<br><span style="display:block;border-top:2px solid #1f2937;margin:1px 0"></span>diệp lục</span><span style="margin-left:-8px">▸</span>`;
  say(`<p class="eq" style="${w?'':'font-size:13px'}">Nước + Carbon dioxide${mui} Glucose + Oxygen</p><p>${x.every(Boolean)?'Lá đang quang hợp. <b>Tắt thử từng thứ</b> xem chuyện gì xảy ra.':x.filter(v=>!v).length>1?'Thiếu nhiều thứ cùng lúc nên lá không quang hợp được. Bật lại từng thứ một.':!x[0]?'<span class="no">Quang hợp dừng:</span> không có ánh sáng thì thiếu năng lượng, dù nước và CO₂ vẫn đủ.':!x[1]?'<span class="no">Quang hợp dừng:</span> hết nước là thiếu một nguyên liệu. Ngoài ra, thiếu nước còn làm khí khổng khép lại.':'<span class="no">Quang hợp dừng:</span> không có CO₂ thì thiếu nguyên liệu để tạo glucose.'}</p>`)}
// ---- rong đuôi chó trong ống nghiệm úp ngược ----
function rong(x,y1,y2,r){const X=y=>x+Math.sin((y-y1)*.035)*r*.16;line(Array.from({length:14},(_,i)=>{const y=lerp(y1+5,y2,i/13);return[X(y),y]}),'#4d7c2f',2.8);for(let i=0,y=y1+5;y<y2-12;i++){const k=(y-y1)/(y2-y1),l=r*(.5+.45*Math.min(1,k*4));for(const[u,h]of[[.98,.2],[.8,.62],[.42,.95]])for(const d of[-1,1]){const a=X(y),b=a+d*l*u,c=y-l*h,m=[lerp(a,b,.6),lerp(y,c,.42)],L=['#3b8a2c','#58a53f','#79bf57'][(i+(u>.9?0:u>.5?1:2))%3];for(const f of[-.16,.16]){g.beginPath();g.moveTo(a,y);g.quadraticCurveTo(m[0],m[1]+2,b+f*l*.5*h,c+f*l);g.strokeStyle=L;g.lineWidth=1.6;g.lineCap='round';g.stroke()}}y+=lerp(7,13,Math.min(1,k*3))}}
function tn(W,H,dt){const w=W>520,aw=w?W*.44:W*.39,m=M[y],cx=w?aw*.6:aw*.6,bw=w?132:88,bh=H*.42,by=H-bh-(w?26:20),ty=w?34:40,tw=w?44:34,tb0=by+bh*.78,L=V[0]/100,N=bot(...V);
  // đèn và quầng sáng
  const dx=w?34:21,dy=ty+(tb0-ty)*.45,s=w?1:.62;if(L>0){const q=g.createRadialGradient(dx,dy,4,dx,dy,aw*.8);q.addColorStop(0,`rgba(253,224,71,${.25+.6*L})`);q.addColorStop(1,'rgba(253,224,71,0)');g.fillStyle=q;g.fillRect(0,0,aw,H)}
  line([[dx-8*s,dy],[dx-18*s,dy+20*s],[dx-14*s,H-24]],'#475569',4*s+1);box(Math.max(1,dx-30*s),H-28,40*s,8,3,'#475569');g.save();g.translate(dx,dy);ball(10*s,0,11*s,L>0?'#fef08a':'#e2e8f0','','','#a16207');V3.poly([[-12*s,-8*s],[12*s,-19*s],[12*s,19*s],[-12*s,8*s]],'#dc2626','#7f1d1d',1.4);g.restore();
  // cốc, ống nghiệm, rong
  nhCoc(cx-bw/2,by,bw,bh,.82,`rgba(125,200,235,.4)`);box(cx-tw/2,ty,tw,tb0-ty,[tw/2,tw/2,2,2],'rgba(186,228,247,.75)');const kh=Math.min(16,3+D.flat().length*1.1);g.save();g.beginPath();g.roundRect(cx-tw/2,ty,tw,tb0-ty,[tw/2,tw/2,2,2]);g.clip();g.fillStyle='#fff';g.fillRect(cx-tw/2,ty,tw,kh);line([[cx-tw/2,ty+kh],[cx+tw/2,ty+kh]],'#0284c7',1.3);g.restore();rong(cx,ty+30,tb0-12,tw*.46);
  // bọt khí: khi đếm, 5 giây ứng với 1 phút
  const ph=(b)=>bb.push({x:cx+(rd()-.5)*tw*.5,y:tb0-12,r:1.8+rd()*1.6});
  if(dem){const t0=dem.t;dem.t+=dt;const k=Math.min(dem.n,Math.floor(dem.n*dem.t/5+.5));while(dem.x<k){dem.x++;ph()}if(dem.t>=5){D[y]=D[y].filter(p=>p[0]!==V[y]);D[y].push([V[y],dem.n]);D[y].sort((a,b)=>a[0]-b[0]);dem=null;hien()}}else{nh+=dt*N/60*2.5;if(nh>1){nh=0;ph()}}
  bb=bb.filter(b=>{b.y-=dt*(dem?150:80);ball(b.x+Math.sin(b.y*.15)*1.5,b.y,b.r,'#fff','','','#0284c7');return b.y>ty+kh+3});
  box(cx-tw/2,ty,tw,tb0-ty,[tw/2,tw/2,2,2],null,'#64748b',2);
  const nx=cx+bw/2-(w?17:13);nhNhietKe(nx,by-(w?46:34),bh*.62+(w?46:34),V[2]/50,w?4.5:3.8);T(vn(V[2],V[2]%1?1:0)+' °C',nx+2,by-(w?58:46),{s:14,min:12,w:700,c:K.org,halo:true});
  const z=dem?`${dem.x} bọt`:'';T(dem?z:w?'Rong đuôi chó':'Rong',cx,w?18:20,{s:dem?20:14,min:dem?17:12,w:700,c:dem?K.blue:K.ink,halo:true});if(dem)T(vn(Math.min(60,dem.t*12),0)+' s',cx+tw/2+8,ty+14,{a:'left',s:13,w:600,c:K.mut});
  if(w)T(`CO₂: ${vn(V[1],0)} mg/L`,cx,H-11,{s:13,c:K.mut,w:600});
  // đồ thị
  const gx=aw+(w?52:34),gw=W-gx-(w?28:16),gy=36,gh=H-gy-(w?44:40),A=axes(gx,gy,gw,gh,{x:[0,m[3],m[7]*(w?1:y===2?1:2)],y:[0,50,10],yl:w?'Số bọt khí trong 1 phút':'Bọt khí / phút'});T(w?`${m[1]} (${m[6]})`:`${['Ánh sáng','CO₂','Nhiệt độ'][y]} (${m[6]})`,gx+gw/2,gy+gh+(w?30:27),{s:14,min:12,w:600});
  line([[A.X(V[y]),gy],[A.X(V[y]),gy+gh]],'#93b4f8',1.5,[4,4]);const d=D[y];if(d.length>2){shMuot(d.map(p=>[A.X(p[0]),A.Y(p[1])]));shTo(null,K.green,2.4)}for(const p of d)ball(A.X(p[0]),A.Y(p[1]),5,K.green,'','','#fff');
  const last=d.find(p=>p[0]===V[y]),rong2=d.length>=5&&d[d.length-1][0]-d[0][0]>=m[3]*.6;
  say(`<p>${dem?'Đang đếm. Ở đây 5 giây ứng với 1 phút thật.':rong2?`<span class="ok">Đồ thị cho thấy:</span> ${KL[y]}`:!d.length?`Chọn mức ${['ánh sáng','CO₂','nhiệt độ'][y]}, bấm đếm bọt khí oxygen, rồi đổi mức và đếm tiếp. <b>Đo ít nhất 5 mức</b>, trải từ thấp đến cao.`:`${last?`Được ${last[1]} bọt. `:''}Chỉ đổi ${['ánh sáng','CO₂','nhiệt độ'][y]}, giữ nguyên hai yếu tố kia thì mới so sánh được. ${d.length>=5?'Đo thêm ở mức xa hơn.':`Cần thêm ${5-d.length} mức nữa.`}`}</p>`)}
start((W,H,dt,ui)=>{tg+=dt;if(cd)tn(W,H,dt||(dem?ui:0));else{buoc(dt);la(W,H)}});
