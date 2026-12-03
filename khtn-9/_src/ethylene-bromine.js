/*{"title":"Khí nào làm mất màu nước bromine?","height":540,"out":76,"label":"Khí được sục vào nước bromine, bên cạnh là hình phóng to phân tử"}*/
// ?che-do=dot-chay, ?khi=methane|ethylene, ?p=0..1 tiến độ (đứng yên ở đó)
// Cảnh phân tử: R, P là vị trí trước và sau (đơn vị bán kính kính lúp); rb, pb là liên kết [i,j,số nét].
const w3=(x,y)=>[[x,y],[x-.15,y+.13],[x+.15,y+.13]],o2=(x,y)=>[[x-.17,y],[x+.17,y]];
const ET={e:['C','C','H','H','H','H'],p:[[-.2,0],[.2,0],[-.4,-.28],[-.4,.28],[.4,-.28],[.4,.28]],b:[[0,1,2],[0,2,1],[0,3,1],[1,4,1],[1,5,1]]},ME={e:['C','H','H','H','H'],p:[[0,0],[0,-.31],[0,.31],[-.31,0],[.31,0]],b:[[0,1,1],[0,2,1],[0,3,1],[0,4,1]]};
const dich=(p,x,y)=>p.map(q=>[q[0]+x,q[1]+y]);
const CANH={
 'br-ethylene':{e:[...ET.e,'Br','Br'],R:[...dich(ET.p,0,.28),[-.15,-.58],[.15,-.58]],P:[[-.2,.08],[.2,.08],[-.54,.08],[-.2,.42],[.54,.08],[.2,.42],[-.2,-.33],[.2,-.33]],rb:[...ET.b,[6,7,1]],pb:[[0,1,1],[0,2,1],[0,3,1],[1,4,1],[1,5,1],[0,6,1],[1,7,1]]},
 'br-methane':{e:[...ME.e,'Br','Br'],R:[...dich(ME.p,0,.3),[-.15,-.58],[.15,-.58]],lui:.24,rb:[...ME.b,[5,6,1]]},
 'ch-ethylene':{e:[...ET.e,'O','O','O','O','O','O'],R:[...dich(ET.p,0,-.34),...o2(-.5,.42),...o2(.5,.42),...o2(0,.68)],P:[[0,-.64],[0,-.2],[-.55,.46],[-.25,.46],[.25,.46],[.55,.46],[-.31,-.64],[.31,-.64],[-.31,-.2],[.31,-.2],[-.4,.33],[.4,.33]],rb:[...ET.b,[6,7,2],[8,9,2],[10,11,2]],pb:[[0,6,2],[0,7,2],[1,8,2],[1,9,2],[10,2,1],[10,3,1],[11,4,1],[11,5,1]]},
 'ch-methane':{e:[...ME.e,'O','O','O','O'],R:[...dich(ME.p,0,-.32),...o2(-.4,.45),...o2(.4,.45)],P:[[0,-.35],[-.55,.4],[-.25,.4],[.25,.4],[.55,.4],[-.31,-.35],[-.4,.27],[.4,.27],[.31,-.35]],rb:[...ME.b,[5,6,2],[7,8,2]],pb:[[0,5,2],[0,8,2],[6,1,1],[6,2,1],[7,3,1],[7,4,1]]}};
let mode=Q.get('che-do')==='dot-chay'?'ch':'br',khi=Q.get('khi')==='ethylene'?'ethylene':'methane',p=+Q.get('p')||0,chay=false,t=0,da={};
seg('',[['br','Nước bromine'],['ch','Đốt cháy']],mode,v=>{mode=v;p=0;chay=false;info()});
seg('Khí',[['methane','Methane'],['ethylene','Ethylene']],khi,v=>{khi=v;p=0;chay=false;info()});
const nut=button('Sục khí',()=>{p=0;chay=true;running||$('pause').click();info()},true);
function info(){nut.textContent=mode==='br'?'Sục khí':'Châm lửa';const e=khi==='ethylene',x=p>=1;if(x)da[mode+khi]=1;
 say(mode==='br'?(x?(e?'<p><b>Màu vàng nâu biến mất.</b> Một liên kết kém bền của C=C mở ra, mỗi C gắn thêm một Br.</p><span class="eq">CH₂=CH₂ + Br₂ → CH₂Br–CH₂Br</span>':'<p><b>Màu vàng nâu còn nguyên.</b> Methane chỉ có liên kết đơn bền nên không phản ứng với nước bromine.</p>'+(da.brethylene?'':'<p>Thử với ethylene.</p>')):chay?`<p>Khí ${khi} đang đi vào nước bromine. Nhìn màu trong ống và phân tử trong kính.</p>`:'<p><b>Dự đoán trước:</b> khí nào làm nước bromine mất màu? Nhìn loại liên kết trong phân tử rồi bấm Sục khí.</p>')
 :x?`<p><b>Thành cốc có giọt nước, khí sinh ra có CO₂.</b> Các liên kết cũ đứt, nguyên tử ghép lại thành chất mới, toả nhiều nhiệt.</p><span class="eq">${e?'C₂H₄ + 3O₂ → 2CO₂ + 2H₂O':'CH₄ + 2O₂ → CO₂ + 2H₂O'}</span>`:chay?'<p>Khí đang cháy. Nhìn thành cốc úp phía trên.</p>':'<p><b>Đốt khí thoát ra ở đầu ống.</b> Đoán xem carbon và hydrogen trong phân tử đi đâu.</p>')}info();
function lua(x,y,s,c){c.forEach(([k,m])=>{const h=s*k*(1+.05*Math.sin(t*11+k*5)),w=s*.26*k;g.beginPath();g.moveTo(x,y-h);g.bezierCurveTo(x+w*.6,y-h*.6,x+w*1.3,y-h*.3,x,y);g.bezierCurveTo(x-w*1.3,y-h*.3,x-w*.6,y-h*.6,x,y-h);g.fillStyle=m;g.fill()})}
start((W,H,dt)=>{t+=dt;if(chay&&p<1){p=Math.min(1,p+dt/6);if(p===1){chay=false;info()}}const on=chay||p>0&&p<1,e=khi==='ethylene';
 const R=Math.min(H*.46,W*.32),mx=W-R-6,my=H*.5,ax=(W-2*R-6)/2,mix=(a,b,k)=>`rgb(${a.map((v,i)=>Math.round(lerp(v,b[i],k)))})`;let dau;
 if(mode==='br'){const w=Math.min(64*Math.max(.9,U),W*.14),h=H*.68,y=H*.2,k=e?ease(clamp((p-.2)/.7,0,1)):0,x=Math.max(ax,W*.2),c=mix([232,150,44],[238,243,245],k);
  const Y=hhOng(x,y,w,h,.5,c,(Y,Yb)=>{if(on)hhBot([[x-2,Yb-16],[x+2,Yb-16]],Y,t,14,.9,4)});
  const tb=[[0,y-H*.1],[x,y-H*.1],[x,y+h-18]];line(tb,'#64748b',8);line(tb,'#f1f6fb',4.5);if(on)for(let i=0;i<7;i++){const q=along(tb,(t*.35+i/7)%1);ball(q[0],q[1],1.8,'#94a3b8','','','#64748b')}
  T(e?'C₂H₄':'CH₄',4,y-H*.1-15,{a:'left',w:700,s:15});arrow(W<480?36:48,y-H*.1-15,W<480?54:76,y-H*.1-15,K.ink,1.8);T('Nước bromine',x,H-9,{s:14,w:600});dau=[x+w/2,y+h*.75]}
 else{const x=Math.max(ax,W*.18),y=H*.66,s=H*.2*(e?1.15:1),bw=Math.min(H*.36,W*.25),bh=H*.36,by=y-s-bh*.72;
  g.beginPath();g.moveTo(x-bw/2,by+bh);g.lineTo(x-bw/2,by+9);g.quadraticCurveTo(x-bw/2,by,x-bw/2+9,by);g.lineTo(x+bw/2-9,by);g.quadraticCurveTo(x+bw/2,by,x+bw/2,by+9);g.lineTo(x+bw/2,by+bh);g.fillStyle=`rgba(219,234,246,${.25+.5*p})`;g.fill();g.strokeStyle='#64748b';g.lineWidth=2.4;g.stroke();
  for(let i=0;i<34*p;i++){const u=nhNg(i)*2-1;ball(x+u*(bw/2-7),by+8+nhNg(i+60)*(bh-22),1.6+2*nhNg(i+5),'#7db7e8','','','#3b82c4')}
  const tb=[[0,H*.86],[x,H*.86],[x,y+14]];line(tb,'#64748b',9);line(tb,'#f1f6fb',5);line([[x-3.5,y+14],[x-1.5,y]],'#64748b',2);line([[x+3.5,y+14],[x+1.5,y]],'#64748b',2);
  if(on||p===1)lua(x,y,s,e?[[1,'#fb923c'],[.75,'#fde047'],[.4,'#fffbe0']]:[[1,'#60a5fa'],[.7,'#93c5fd'],[.4,'#e0f2fe']]);
  T(e?'C₂H₄':'CH₄',4,H*.86-16,{a:'left',w:700,s:15});T('Cốc lạnh, khô',x,by-12,{s:13,c:K.mut});dau=[x+12,y-s*.4]}
 // kính phóng to
 line([dau,[mx-R*.94,my-R*.34]],'#94a3b8',1.2,[4,4]);line([dau,[mx-R*.94,my+R*.34]],'#94a3b8',1.2,[4,4]);ball(mx,my,R,'#f8fafc','','','#64748b');g.lineWidth=4;g.stroke();
 const s=CANH[mode+'-'+khi],k=s.P?ease(clamp((p-.25)/.5,0,1)):0,d=s.lui?s.lui*Math.sin(Math.PI*clamp((p-.1)/.8,0,1)):0,pos=s.R.map((q,i)=>{let x=q[0],y=q[1];if(s.P){x=lerp(x,s.P[i][0],k);y=lerp(y,s.P[i][1],k)}if(d&&s.e[i]==='Br')y+=d*.75;const j=on?.012:0;return[mx+(x+j*Math.sin(t*17+i*2))*R,my+(y+j*Math.cos(t*19+i))*R]});
 if(mode==='ch'&&k>0&&k<1){const G=g.createRadialGradient(mx,my,5,mx,my,R*.95);G.addColorStop(0,`rgba(251,146,60,${.75*Math.sin(Math.PI*k)})`);G.addColorStop(1,'rgba(251,146,60,0)');g.fillStyle=G;g.beginPath();g.arc(mx,my,R*.96,0,TAU);g.fill()}
 const cung=(b,L)=>(L||[]).find(q=>q[0]===b[0]&&q[1]===b[1]),lw=Math.max(3,R*.032),gap=R*.075;
 const chu=(b,a,c)=>{if(a<=0)return;g.globalAlpha=a;hhLk(pos[b[0]],pos[b[1]],b[2],lw,c||'#475569',gap);g.globalAlpha=1};
 for(const b of s.rb){const q=cung(b,s.pb);if(q&&q[2]===b[2]||!s.P)chu(b,1);else if(q){const A=pos[b[0]],B=pos[b[1]],o=gap/2*(1-k);line([[A[0],A[1]+o],[B[0],B[1]+o]],'#475569',lw);if(k<1){g.globalAlpha=1-k;line([[A[0],A[1]-gap/2-k*8],[B[0],B[1]-gap/2-k*8]],'#dc2626',lw);g.globalAlpha=1}}else chu(b,1-clamp(k*3,0,1))}
 for(const b of s.pb||[])if(!cung(b,s.rb))chu(b,clamp(k*3-2,0,1));
 const RD={C:.125,H:.08,O:.115,Br:.14};pos.forEach((q,i)=>hhNt(q[0],q[1],R*RD[s.e[i]],s.e[i]))
});
