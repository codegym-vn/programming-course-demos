/*{"title":"Khúc xạ ánh sáng","height":570,"out":64,"label":"Tia laser chiếu vào bản bán trụ đặt trên bảng chia độ, hoặc người ngắm con cá dưới nước"}*/
// ?che-do=do (đo góc) | cho-ca ; do: i, chat=thuy-tinh|nuoc|kim-cuong|x, ghi=20,40,60 ; cho-ca: ngam (cm), phong=1
// Góc khúc xạ đọc trên bảng chia độ, làm tròn 0,5°. Chiết suất: thuỷ tinh 1,50; nước 1,33; kim cương 2,42; chất X 1,65.
const D2=Math.PI/180,CH={'thuy-tinh':['Thuỷ tinh',1.5,'rgba(147,197,253,.5)'],nuoc:['Nước',1.333,'rgba(103,213,240,.38)'],'kim-cuong':['Kim cương',2.419,'rgba(196,181,253,.45)'],x:['Chất X',1.65,'rgba(134,239,172,.42)']};
let cd=Q.get('che-do')==='cho-ca'?'cho-ca':'do',ch=Q.get('chat')||'thuy-tinh',i=+(Q.get('i')||40),ghi=[];
const R=a=>Math.asin(Math.sin(a*D2)/CH[ch][1])/D2,doc=a=>Math.round(R(a)*2)/2,so=a=>vn(a,a%1?1:0);
seg('',[['do','Đo góc'],['cho-ca','Ngắm cá']],cd,k=>{cd=k;doi()});
const sc=select('Bản bán trụ',Object.entries(CH).map(([k,v])=>[k,v[0]]),ch,v=>{ch=v;ghi=[]}),ri=range('Góc tới i',0,80,5,i,x=>x+'°',x=>i=x),
 bg=button('Ghi số liệu',()=>them(i),true),bx=button('Xoá',()=>ghi=[]);ri.closest('.f').style.flex='1 1 150px';
function them(a){if(ghi.includes(a))return;if(ghi.length>4)ghi.shift();ghi.push(a)}if(Q.has('ghi'))Q.get('ghi').split(',').forEach(a=>them(+a));
// ---- ngắm cá ----
const HE=1.28;let xf=1.55,df=1.05,ng=+(Q.get('ngam')||0)/100,ph=Q.has('phong')?1:-1,tg=0;const rd=rng(Date.now()%99991);rd();
function kx(){let a=0,b=xf;for(let k=0;k<50;k++){const x=(a+b)/2;Math.sin(Math.atan(x/HE))>1.333*Math.sin(Math.atan((xf-x)/df))?b=x:a=x}return a}
const rn=range('Ngắm thấp hơn chỗ nhìn thấy',0,80,5,ng*100,x=>x+' cm',x=>{ng=x/100;ph=-1}),bp=button('Phóng lao',()=>ph=0,true),bk=button('Cá khác',()=>{xf=1.2+rd()*.8;df=.75+rd()*.45;ph=-1;ng=0;rn.put(0)});
function doi(){const d=cd==='do';nhHien(d,sc,ri,bg,bx);nhHien(!d,rn,bp,bk)}doi();
function tia(p,c,w=3,dash){line(p,c,w,dash);if(!dash)for(let k=1;k<p.length;k++){const[a,b]=[p[k-1],p[k]],m=[lerp(a[0],b[0],.56),lerp(a[1],b[1],.56)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l>34)arrow(lerp(a[0],b[0],.5),lerp(a[1],b[1],.5),...m,c,w)}}
let hs=[];drags(()=>hs);
function ca(x,y,k,al,c='#f97316'){g.save();g.globalAlpha=al;g.translate(x,y);g.beginPath();g.moveTo(15*k,0);g.lineTo(26*k,-8*k);g.lineTo(23*k,0);g.lineTo(26*k,8*k);g.closePath();g.fillStyle=c;g.fill();g.strokeStyle='#7c2d12';g.lineWidth=1.3;g.stroke();g.beginPath();g.ellipse(0,0,19*k,9*k,0,0,TAU);g.fill();g.stroke();g.beginPath();g.moveTo(-2*k,-8.5*k);g.quadraticCurveTo(4*k,-15*k,9*k,-7.5*k);g.fill();g.stroke();g.beginPath();g.arc(-5*k,0,7*k,-.9,.9);g.stroke();ball(-12*k,-2*k,2*k,'#fff','','','#1f2937');g.restore()}
function cho(W,H,dt){tg+=dt;if(ph>=0)ph=Math.min(1,ph+dt*1.7);const k=Math.min(W/2.85,H/2.95),ws=W>560,sy=HE*k+Math.max(26,(H-2.95*k)*.5)+10,e0=ws?W*.28:W*.17,X=x=>e0+x*k,Y=h=>sy-h*k,x=kx(),da=(xf-x)*HE/x,E=[X(0),Y(HE)],A=[X(xf),Y(-da)],F=[X(xf),Y(-df)],lo=ph>=1;
  box(0,0,W,H,10,'#eaf4fb');g.save();g.beginPath();g.roundRect(0,0,W,H,10);g.clip();const q=g.createLinearGradient(0,sy,0,H);q.addColorStop(0,'#a5dcf3');q.addColorStop(1,'#4fa9d1');g.fillStyle=q;g.fillRect(0,sy,W,H);
  const bo=X(.16);g.beginPath();g.moveTo(0,sy-3);g.lineTo(bo,sy-3);g.quadraticCurveTo(bo+10,sy+30,bo+6,H);g.lineTo(0,H);g.fillStyle='#b99a6b';g.fill();box(0,sy-7,bo+2,9,4,'#7fae5c');const day=Y(-1.48);g.beginPath();g.moveTo(0,H);for(let u=0;u<=20;u++)g.lineTo(W*u/20,Math.min(H-6,day)+Math.sin(u*1.7)*4);g.lineTo(W,H);g.fillStyle='#d8c08d';g.fill();
  for(let u=0;u<3;u++)line(Array.from({length:30},(_,j)=>[bo+6+(W-bo)*j/29,sy+u*4+Math.sin(j*.9+tg*1.6+u)*1.4]),u?'rgba(255,255,255,.35)':'#e0f5fd',u?1.2:2.4);
  // người cầm lao, mắt ở E
  const m=HE*k/93,bx=E[0]-4*m,P=(a,b)=>[bx+a*m,sy-4-b*m];for(const[a,c]of[[-7,'#334155'],[6,'#475569']]){line([P(-3,46),P(a,24),P(a-1,4)],c,9*m);line([P(a-1,3),P(a+6,3)],'#1f2937',6*m)}line([P(-3,47),P(-3,75)],'#16a34a',17*m);
  ball(E[0]-4*m,E[1],10*m,'#f0b98f','','','#c98a62');g.beginPath();g.arc(E[0]-4*m,E[1]-2*m,10.5*m,Math.PI,TAU);g.fillStyle='#3f2a1d';g.fill();ball(E[0]+2*m,E[1]+m,1.5*m,'#1f2937');
  // lao: bay từ ngang vai theo đường thẳng qua mắt tới điểm ngắm
  const tgd=[X(xf),Y(-da-ng)],S=[lerp(E[0],tgd[0],.06),lerp(E[1],tgd[1],.06)],l=Math.hypot(tgd[0]-E[0],tgd[1]-E[1]),ux=(tgd[0]-E[0])/l,uy=(tgd[1]-E[1])/l,dl=.62*k,s=lerp(dl*.8,l+6,clamp(ph,0,1)),tip=[E[0]+ux*s,E[1]+uy*s+(ph<0?6:0)],tail=[tip[0]-ux*dl*1.3,tip[1]-uy*dl*1.3];
  line([P(-2,72),P(9,62),[E[0]+12*m,E[1]+12*m]],'#f0b98f',6*m);
  if(ph<0)line([tip,tgd],'rgba(124,58,237,.75)',1.6,[6,6]);ca(...A,k/(ws?95:78),lo?.35:.85);
  if(lo){ca(...F,k/(ws?95:78),1);tia([F,[X(x),sy],E],K.red,2.6);line([[X(x),sy],A],K.red,1.6,[5,5]);line([[X(x),sy-46],[X(x),sy+46]],K.line,1.4,[4,4]);T('cá thật',Math.min(F[0],W-32),F[1]+25,{s:14,w:700,halo:true});T('ảnh của cá',Math.min(A[0]+34,W-42),A[1]-24,{s:14,w:650,c:K.mut,halo:true})}else T('chỗ em nhìn thấy cá',Math.min(A[0],W-70),A[1]-26,{s:14,w:650,halo:true});
  arrow(...tail,...tip,'#57534e',3.5);if(ph<0)ball(...tgd,4,'#7c3aed','','','#fff');T('không khí',W-10,sy-13,{a:'right',s:13,c:K.mut});T('nước',W-10,sy+17,{a:'right',s:13,c:'#0c4a6e'});g.restore();
  const gp=df-da,tr=Math.abs(da+ng-df)<.07;hs=[{x:tgd[0],y:tgd[1],r:28,on:(_,y)=>{ng=clamp(Math.round(((y-sy)/k-da)*20)/20,0,.8);ph=-1;rn.put(ng*100)}}];
  say(`<p>${ph<0?'Phóng lao thẳng vào chỗ nhìn thấy cá có trúng không? Đoán rồi bấm Phóng lao.':!lo?'Lao bay thẳng theo hướng em ngắm...':tr?`<span class="ok">Trúng!</span> Ánh sáng từ cá bị khúc xạ khi ra khỏi nước, nên mắt thấy ảnh cao hơn cá thật ${vn(gp*100,0)} cm.`:`<span class="no">Trượt.</span> Tia sáng từ cá gãy khúc ở mặt nước, còn mắt tưởng nó đi thẳng nên thấy cá ở chỗ khác. Ngắm ${da+ng<df?'thấp hơn':'cao lên một chút'} nhé.`}</p>`)}
start((W,H,dt)=>{if(cd!=='do')return cho(W,H,dt);
  const w=W>560,rh=w?30:19,bh=rh*5,dh=w?H:H-bh-8,r=Math.min((w?W*.53:W)/2-18,dh/2-(w?6:4)),cx=w?r+20:W/2,cy=dh/2,rr=R(i),p=(a,q)=>[cx+Math.sin(a*D2)*q,cy-Math.cos(a*D2)*q],c=CH[ch];
  ball(cx,cy,r,'#f8fafc','','','#94a3b8');
  g.beginPath();g.arc(cx,cy,r*.8,0,Math.PI);g.closePath();g.fillStyle=c[2];g.fill();g.strokeStyle='#3b82c4';g.lineWidth=2;g.stroke();T(c[0],cx-r*.4,cy+r*.2,{s:14,w:650,c:'#1e3a8a'});T('không khí',cx+r*(i>50?.3:.46),cy-r*(i>50?.62:.12),{s:13,c:K.mut});
  const b=r*D2>2.1?1:5;for(let a=0;a<360;a+=b){const l=a%10?a%5?.965:.95:.93;line([p(a,r),p(a,r*l)],'#64748b',a%10?.8:1.3)}
  for(let a=0;a<360;a+=10){const t=a%180,v=t>90?180-t:t;if(v%(w?10:20)===0||v===90)T(v,...p(a,r*.87),{s:12,min:10.5,c:K.ink})}
  line([p(0,r*.8),p(180,r*.8)],K.line,1.4,[6,5]);T('N',cx+11,cy-r*.75,{s:13});T('N′',cx+12,cy+r*.72,{s:13});
  const S=p(-i,r*.99),Kx=p(180-rr,r*.99);if(i)tia([[cx,cy],p(i,r*.8)],'rgba(220,38,38,.28)',2);tia([S,[cx,cy],Kx],'#dc2626',3);
  // đèn laser
  g.save();g.translate(...p(-i,r*.8));g.rotate(i*-D2);box(-9,-r*.2-4,18,r*.2,4,'#334155','#0f172a',1.4);box(-5,-5,10,6,1,'#94a3b8','#0f172a',1);g.restore();
  if(i>=10){for(const[a,b2,q,t]of[[-i,0,.36,'i'],[180-rr,180,.42,'r']]){g.beginPath();g.arc(cx,cy,r*q,(a-90)*D2,(b2-90)*D2);g.strokeStyle=t==='i'?K.vio:K.green;g.lineWidth=2.2;g.stroke();if(Math.abs(a-b2)>4)L(t,...p((a+b2)/2,r*(q+.08)),{c:t==='i'?K.vio:K.green,s:16})}}
  ball(cx,cy,3.5,K.ink);T('I',cx-11,cy+13,{s:14,w:700});
  hs=[{x:p(-i,r*.75)[0],y:p(-i,r*.75)[1],r:34,on:(x,y)=>{i=clamp(Math.round(Math.atan2(cx-x,Math.max(1,cy-y))/D2/5)*5,0,80);ri.put(i)}}];
  const s=a=>Math.sin(a*D2),f=k=>ghi.map(k),x0=w?cx+r+26:2,y0=w?cy-bh/2-6:H-bh-1;
  nhBang(x0,y0,W-x0-2,rh,w?100:80,5,[['góc tới i',K.vio,f(a=>a+'°')],['góc khúc xạ r',K.green,f(a=>so(doc(a))+'°')],['sin i',K.ink,f(a=>vn(s(a),3))],['sin r',K.ink,f(a=>vn(s(doc(a)),3))],['sin i : sin r',K.red,f(a=>a?vn(s(a)/s(doc(a)),2):'–')]]);
  const gg=ghi.filter(a=>a),tb=gg.reduce((a,b)=>a+s(b)/s(doc(b)),0)/gg.length;
  say(`<p>${i===0&&!ghi.length?'Tia sáng vuông góc với mặt phân cách thì truyền thẳng, không bị gãy khúc.':gg.length<3?`Đọc góc khúc xạ r trên bảng chia độ rồi bấm <b>Ghi số liệu</b>. Cần ít nhất 3 góc tới khác nhau${gg.length?`, còn ${3-gg.length}`:''}.`
   :ch==='x'?`Tỉ số gần bằng ${vn(tb,2)}. Chất X là chất nào: nước (1,33), thuỷ tinh flint (1,65) hay muối ăn (1,54)?`:`Góc đổi nhưng tỉ số sin i : sin r luôn gần bằng <b>${vn(tb,2)}</b>; sai lệch nhỏ là do đọc góc. Đổi chất xem tỉ số có đổi không.`}</p>`)
},{noPause:true});
