/*{"title":"Phản xạ toàn phần","height":550,"out":64,"label":"Tia laser đi từ bản bán trụ ra không khí trên bảng chia độ, hoặc tia sáng truyền trong sợi quang uốn cong"}*/
// ?che-do=goc | soi-quang ; goc: i, chat=thuy-tinh|nuoc|kim-cuong|nguoc, chot=1 ; soi-quang: goc (góc chiếu), cong (độ uốn)
// Độ sáng hai tia tính theo công thức Fresnel. Sợi quang: lõi 1,50, vỏ 1,35 nên góc tới hạn 64°; lõi vẽ to hơn thật rất nhiều.
const D2=Math.PI/180,CH={'thuy-tinh':['Thuỷ tinh',1.5,1,'rgba(147,197,253,.5)'],nuoc:['Nước',1.333,1,'rgba(103,213,240,.38)'],'kim-cuong':['Kim cương',2.419,1,'rgba(196,181,253,.45)'],nguoc:['Thuỷ tinh',1,1.5,'rgba(147,197,253,.5)']};
let cd=Q.get('che-do')==='soi-quang'?'soi-quang':'goc',ch=Q.get('chat')||'thuy-tinh',i=+(Q.get('i')||20),chot=Q.has('chot'),th=+(Q.get('goc')||10),cg=+(Q.get('cong')||60),hs=[];
const gh=()=>{const[,a,b]=CH[ch];return a>b?Math.asin(b/a)/D2:NaN},kx=(i,a,b)=>{const s=a*Math.sin(i*D2)/b;return s>=1?NaN:Math.asin(s)/D2},
 FR=(i,a,b)=>{const r=kx(i,a,b);if(isNaN(r))return 1;if(!i)return((a-b)/(a+b))**2;const p=i*D2,q=r*D2;return((Math.sin(p-q)/Math.sin(p+q))**2+(Math.tan(p-q)/Math.tan(p+q))**2)/2};
seg('',[['goc','Góc tới hạn'],['soi-quang','Sợi quang']],cd,k=>{cd=k;doi()});
const sc=select('Ánh sáng đi từ',[['thuy-tinh','thuỷ tinh ra không khí'],['nuoc','nước ra không khí'],['kim-cuong','kim cương ra không khí'],['nguoc','không khí vào thuỷ tinh']],ch,v=>{ch=v;chot=false}),
 ri=range('Góc tới i',0,80,1,i,x=>x+'°',x=>{i=x;chot=false}),bc=button('Chốt',()=>chot=true,true),rt=range('Góc chiếu',0,60,2,th,x=>x+'°',x=>{th=x;tr=0}),rc=range('Uốn cong',0,150,10,cg,x=>x+'°',x=>{cg=x;tr=0});ri.closest('.f').style.flex='1 1 120px';nhNua(130,rt,rc);
function doi(){const d=cd==='goc';nhHien(d,sc,ri,bc);nhHien(!d,rt,rc)}doi();drags(()=>hs);
function tia(p,c,w=3,a=1){if(a<.02)return;g.save();g.globalAlpha=a;line(p,c,w);const[u,v]=p,l=Math.hypot(v[0]-u[0],v[1]-u[1]);if(l>34)arrow(lerp(u[0],v[0],.45),lerp(u[1],v[1],.45),lerp(u[0],v[0],.56),lerp(u[1],v[1],.56),c,w);g.restore()}
function den(x,y,a,k){g.save();g.translate(x,y);g.rotate(a);box(-8*k,0,16*k,34*k,4,'#94a3b8','#e2e8f0',1.4);box(-5*k,-6*k,10*k,7*k,1,'#e2e8f0','#64748b',1);g.restore()}
// ---- sợi quang: đường tâm dài 1, hai đầu thẳng, giữa là cung tròn bẻ hướng một góc b ; bán kính lõi RO
const RO=.016,N1=1.5,N2=1.35,IT=Math.asin(N2/N1)/D2;let tr=0;
function soi(b){const n=240,hg=s=>b*D2*clamp(s*2-.5,0,1),P=[[0,0,0]];let x=0,y=0;for(let k=1;k<=n;k++){const s=(k-.5)/n,a=hg(s);x+=Math.cos(a)/n;y+=Math.sin(a)/n;const s1=k/n;P.push([x,y,hg(s1)])}return P}
function lan(o=0){const P=soi(cg),W=[1,-1].map(q=>P.map(p=>[p[0]-Math.sin(p[2])*RO*q,p[1]+Math.cos(p[2])*RO*q])),e=P[P.length-1],a0=Math.asin(Math.sin(th*D2)/N1),pt=[[0,o*RO]];let x=0,y=o*RO,dx=Math.cos(a0),dy=Math.sin(a0),n=0,kq='',goc=0,ra=null,nho=90;
  for(let b=0;b<120&&!kq;b++){let T0=1e9,hit=null;for(let q=0;q<2;q++){const w=W[q];for(let k=1;k<w.length;k++){const ax=w[k-1][0],ay=w[k-1][1],ex=w[k][0]-ax,ey=w[k][1]-ay,d=dx*ey-dy*ex;if(Math.abs(d)<1e-12)continue;const t=((ax-x)*ey-(ay-y)*ex)/d,u=((ax-x)*dy-(ay-y)*dx)/d;if(t>1e-6&&u>=0&&u<=1&&t<T0&&(dx*-Math.sin(lerp(P[k-1][2],P[k][2],u))+dy*Math.cos(lerp(P[k-1][2],P[k][2],u)))*(q?-1:1)>0){T0=t;hit=[q,lerp(P[k-1][2],P[k][2],u)]}}}
    const tE=((e[0]-x)*Math.cos(e[2])+(e[1]-y)*Math.sin(e[2]))/(dx*Math.cos(e[2])+dy*Math.sin(e[2]));if(tE>0&&tE<T0&&Math.hypot(x+dx*tE-e[0],y+dy*tE-e[1])<RO*1.05){x+=dx*tE;y+=dy*tE;pt.push([x,y]);const C=Math.cos(e[2]),S=Math.sin(e[2]),s=clamp(N1*(dy*C-dx*S),-1,1),q=Math.sqrt(1-s*s);ra=[q*C-s*S,q*S+s*C];kq='toi';break}
    if(!hit){kq='mat';break}x+=dx*T0;y+=dy*T0;pt.push([x,y]);const s=hit[0]?-1:1,nx=-Math.sin(hit[1])*s,ny=Math.cos(hit[1])*s,c=dx*nx+dy*ny;goc=Math.acos(clamp(c,0,1))/D2;nho=Math.min(nho,goc);
    if(goc<IT){const tx=dx-c*nx,ty=dy-c*ny,k=N1/N2,q=Math.sqrt(Math.max(0,1-k*k*(tx*tx+ty*ty)));ra=[tx*k+nx*q,ty*k+ny*q];kq='lot'}else{n++;dx-=2*c*nx;dy-=2*c*ny}}
  return{P,pt,n,kq,goc,ra,nho}}
function sq(W,H){if(!tr)tr=[0,.62,-.62].map(lan);const P=tr[0].P,z=P[P.length-1],ys=[...P.map(p=>p[1]),z[1]+Math.sin(z[2])*.12,-.07],xs=[...P.map(p=>p[0]),z[0]+Math.cos(z[2])*.12,-.15],mi=Math.min,ma=Math.max,wd=W>560,k=mi((W-(wd?40:16))/1.27,(H-70)/.66),ox=(W-k*(mi(...xs)+ma(...xs)))/2+(wd?10:4),oy=H/2+k*(mi(...ys)+ma(...ys))/2,X=p=>[ox+p[0]*k,oy-p[1]*k];
  box(0,0,W,H,10,'#111b2e');const c=P.map(X);g.lineCap='butt';for(const[m,u]of[['#475d80',wd?14:9],['#b9dcf7',0]]){g.beginPath();c.forEach((q,j)=>j?g.lineTo(...q):g.moveTo(...q));g.strokeStyle=m;g.lineWidth=k*RO*2+u;g.lineCap='butt';g.lineJoin='round';g.stroke()}
  const a=th*D2,E=X([0,0]),l=wd?56:34,hp=P[P.length-1],F=X(hp),co=Math.cos(hp[2]),si=Math.sin(hp[2]),ml=wd?44:28,toi=tr.filter(t=>t.kq==='toi').length,lot=tr.find(t=>t.kq!=='toi');den(E[0]-Math.cos(a)*l,E[1]+Math.sin(a)*l,Math.PI/2-a,wd?1:.7);
  hs=[{x:E[0]-Math.cos(a)*l*1.2,y:E[1]+Math.sin(a)*l*1.2,r:34,on:(x,y)=>{th=clamp(Math.round(Math.atan2(y-E[1],ma(1,E[0]-x))/D2/2)*2,0,60);rt.put(th);tr=0}}];
  for(const t of tr){const p0=X(t.pt[0]),e=X(t.pt[t.pt.length-1]),r=t.ra||[1,0];line([[E[0]-Math.cos(a)*l+(p0[0]-E[0]),E[1]+Math.sin(a)*l+(p0[1]-E[1])],p0],'#f87171',wd?2:1.4);line(t.pt.map(X),'#dc2626',wd?2:1.4);
    if(t.kq==='toi'){const d=ml/ma(.3,r[0]*co+r[1]*si);line([e,[e[0]+r[0]*d,e[1]-r[1]*d]],'#f87171',wd?2:1.4)}else{const q=[e[0]+r[0]*(wd?60:38),e[1]-r[1]*(wd?60:38)];arrow(...e,...q,'#f87171',2);ball(...e,wd?4.5:3.5,'#fde047')}}
  if(lot){const e=X(lot.pt[lot.pt.length-1]),q=lot.ra;T(`i = ${Math.min(Math.round(lot.goc),Math.round(IT)-1)}°`,clamp(e[0]+q[0]*(wd?86:56),34,W-34),clamp(e[1]-q[1]*(wd?86:56)+(q[1]<0?8:-8),34,H-50),{s:15,w:700,c:'#fde047',halo:'#111b2e'})}
  const m=[F[0]+co*ml,F[1]-si*ml];if(toi){const q=g.createRadialGradient(...m,2,...m,34);q.addColorStop(0,`rgba(248,113,113,${toi/3*.9})`);q.addColorStop(1,'rgba(248,113,113,0)');g.fillStyle=q;g.fillRect(m[0]-34,m[1]-34,68,68)}
  g.save();g.translate(...m);g.rotate(-hp[2]);box(0,-26,7,52,2,toi?'#fecaca':'#64748b','#e2e8f0',1.3);g.restore();T('màn',Math.min(W-20,m[0]+si*46),m[1]+co*42,{s:13,c:'#cbd5e1'});
  T('góc tới hạn '+vn(IT,0)+'°',12,16,{a:'left',s:14,c:'#fde047',w:650});T(`tới màn ${toi}/3 tia`,W-12,16,{a:'right',s:14,w:650,c:toi===3?'#86efac':'#fca5a5'});T('chiết suất: lõi 1,50, vỏ 1,35',12,H-14,{a:'left',s:13,c:'#b9dcf7'});T('lõi vẽ to hơn thật',W-12,H-14,{a:'right',s:12,c:'#94a3b8'});
  say(`<p>${toi===3?`<span class="ok">Cả ba tia tới màn.</span> Mỗi lần gặp vỏ, góc tới đều lớn hơn góc tới hạn nên tia phản xạ toàn phần. ${cg<60?'Uốn cong thêm xem còn giữ được không.':''}`
   :`<span class="no">Tia lọt ra vỏ</span> ở chỗ góc tới chỉ ${Math.min(Math.round(lot.goc),Math.round(IT)-1)}°, nhỏ hơn góc tới hạn ${vn(IT,0)}°. ${th<4||cg>90&&th<16?'Sợi bị uốn gập quá, giảm độ uốn cong.':'Giảm góc chiếu vào sợi hoặc uốn cong ít hơn.'}`}</p>`)}
start((W,H)=>{if(cd!=='goc')return sq(W,H);
  const w=W>560,C=CH[ch],ng=ch==='nguoc',bh=w?0:70,dh=H-bh,r=Math.min((w?W*.58:W)/2-16,dh/2-(w?5:3)),cx=w?r+24:W/2,cy=dh/2,rr=kx(i,C[1],C[2]),f=FR(i,C[1],C[2]),t=1-f,p=(a,q)=>[cx+Math.sin(a*D2)*q,cy-Math.cos(a*D2)*q];
  ball(cx,cy,r,'#0f1a2c','','','#94a3b8');g.beginPath();g.arc(cx,cy,r*.8,ng?Math.PI:0,ng?TAU:Math.PI);g.closePath();g.fillStyle=C[3].replace(/[\d.]+\)$/,'.28)');g.fill();g.strokeStyle='#7dc0f5';g.lineWidth=2;g.stroke();
  const b=r*D2>2.1?1:5;for(let a=0;a<360;a+=b){const l=a%10?a%5?.965:.95:.93;line([p(a,r),p(a,r*l)],'#94a3b8',a%10?.8:1.3)}for(let a=0;a<360;a+=10){const u=a%180,v=u>90?180-u:u;if(v%(w?10:20)===0||v===90)T(v,...p(a,r*.87),{s:12,min:10.5,c:'#e2e8f0'})}
  line([p(0,r*.8),p(180,r*.8)],'#94a3b8',1.4,[6,5]);const q0=i>40?[-.27,.63]:[-.48,.17];T('không khí',cx+r*(ng?q0[0]:-.42),cy+r*(ng?q0[1]:-.16),{s:13,c:'#cbd5e1'});T(C[0],cx+r*(ng?-.4:q0[0]),cy+r*(ng?-.2:q0[1]),{s:14,w:650,c:'#bfdbfe'});
  const S=p(180+i,r*.8),c='#ff4d4d',I=[cx,cy];tia([S,I],c,3.2);tia([I,p(180-i,r*.99)],c,3.2,.12+.88*Math.sqrt(f));if(!isNaN(rr))tia([I,p(rr,r*.99)],c,3.2,Math.min(1,.1+.95*Math.sqrt(t)));
  den(...S,i*D2,r/170);const ve=(a,b2,q,n,m)=>{if(Math.abs(a-b2)<5)return;g.beginPath();g.arc(cx,cy,r*q,(Math.min(a,b2)-90)*D2,(Math.max(a,b2)-90)*D2);g.strokeStyle=m;g.lineWidth=2.2;g.stroke();const[x,y]=p((a+b2)/2,r*(q+.09));T(n,x,y,{s:17,w:700,c:m})};ve(180,180+i,.34,'i','#fde047');if(!isNaN(rr))ve(0,rr,.34,'r','#86efac');ball(cx,cy,3.5,'#fff');
  hs=[{x:p(180+i,r*.9)[0],y:p(180+i,r*.9)[1],r:34,on:(x,y)=>{i=clamp(Math.round(Math.atan2(cx-x,Math.max(1,y-cy))/D2),0,80);ri.put(i);chot=false}}];
  // độ sáng hai tia
  const x0=w?cx+r+40:8,y0=w?cy-74:dh+12,bw=w?W-x0-14:W-16,row=(n,v,y,m)=>{if(w){T(n,x0,y,{a:'left',s:14});T(vn(v*100,0)+'%',x0+bw,y,{a:'right',s:15,w:700});box(x0,y+12,bw,16,3,'#eef2f7','#cbd5e1',1);box(x0,y+12,bw*v,16,3,m)}else{T(n,x0,y,{a:'left',s:13,min:12});box(x0+96,y-7,bw-140,14,3,'#eef2f7','#cbd5e1',1);box(x0+96,y-7,(bw-140)*v,14,3,m);T(vn(v*100,0)+'%',x0+bw,y,{a:'right',s:13,min:12,w:700})}};
  row('tia khúc xạ',t,y0,'#f97316');row('tia phản xạ',f,y0+(w?56:24),'#dc2626');T(isNaN(rr)?'không còn tia khúc xạ':`i = ${i}°, r = ${vn(rr,0)}°`,w?x0:W/2,y0+(w?118:46),{a:w?'left':'center',s:15,w:700,c:isNaN(rr)?K.red:K.ink});
  const G=gh(),dg=!isNaN(G)&&i-G>=0&&i-G<1.2;
  say(`<p>${ng?(chot?'<span class="no">Không có góc tới hạn.</span> ':'')+'Vào môi trường chiết suất lớn hơn, góc khúc xạ luôn nhỏ hơn góc tới nên lúc nào cũng còn tia khúc xạ.'
   :chot?(dg?`<span class="ok">Đúng: góc tới hạn khoảng ${vn(G,1)}°.</span> Khớp với sin i<sub>th</sub> = 1 : ${vn(C[1],2)} = ${vn(1/C[1],3)}.`:`<span class="no">Chưa đúng.</span> ${i<G?'Vẫn còn tia khúc xạ ló ra, tăng góc tới thêm.':'Tia khúc xạ đã mất từ trước đó, giảm góc tới lại.'}`)
   :i<G?(i<G*.6?'Tăng dần góc tới. Tìm góc nhỏ nhất làm <b>tia khúc xạ biến mất</b>, rồi bấm <b>Chốt</b>.':'Tia khúc xạ ngả sát mặt phân cách và mờ dần, tia phản xạ sáng dần lên.')
   :'<b>Phản xạ toàn phần:</b> toàn bộ ánh sáng bị hắt trở lại. Đây đã là góc nhỏ nhất chưa?'}</p>`)
},{noPause:true});
if(Q.has('log'))for(const b of[0,20,40,60,80,100,120,150])console.log(b+': '+[0,4,8,12,16,20,24,28,32,34].map(a=>{cg=b;th=a;return a+':'+[0,.62,-.62].map(lan).filter(r=>r.kq==='toi').length}).join(' '));
