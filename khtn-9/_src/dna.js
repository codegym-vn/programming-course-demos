/*{"title":"Phân tử DNA","height":560,"out":66,"label":"Mô hình chuỗi xoắn kép DNA xoay được, hoặc hai mạch duỗi thẳng để ghép nucleotide theo nguyên tắc bổ sung"}*/
// ?che-do=xoan|ghep ; n: số cặp nucleotide (xoan) ; goc: góc xoay độ ; xong: số nucleotide đã ghép sẵn (ghep)
const rd=rng(Q.has('n')||Q.has('xong')||Q.has('goc')?12:Date.now()%1e6),AT='ATGC',muoi=n=>n.toString().replace(/\B(?=(\d{3})+$)/g,' '),mu=n=>(''+n).replace(/./g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
let che=Q.get('che-do')==='ghep'?'ghep':'xoan',n=clamp(+(Q.get('n')||10),1,20),goc=+(Q.get('goc')||20),seq=[],doi=0;
const moi=m=>Array.from({length:m},()=>AT[rd()*4|0]);seq=moi(20);
seg('',[['xoan','Xoắn kép'],['ghep','Ghép mạch mới']],che,v=>{che=v;ui()});
const rn=range('Độ dài đoạn',1,20,1,n,v=>v+' cặp',v=>{n=v;doi++}),rg=range('Xoay',0,360,1,goc,v=>v+'°',v=>{goc=v;tu=false}),bm=button('Trình tự khác',()=>{seq=moi(20);doi++});
const br=document.createElement('i');br.style.cssText='flex-basis:100%;height:0;margin-top:-8px';if(innerWidth<480)ctl.append(br);const nb=[...AT].map(k=>{const b=button(k,()=>dat(k,con()));b.style.cssText=`min-width:44px;color:#fff;font-weight:700;background:${DTM[k]};border-color:${DTM[k]}`;b.setAttribute('aria-label','Ghép nucleotide '+k);return b}),bl=button('Mạch khác',()=>lam());
const hien=(b,...e)=>{for(const x of e)(x.closest('.f')||x).style.display=b?'':'none'};let tu=!Q.has('goc'),M=[],B=[],loi='',keo=null,moiDat=-1,tg=0;
for(const r of[rn,rg])r.closest('.f').style.flex='1 1 130px';
function lam(){do M=moi(10);while(new Set(M).size<4);B=Array(10).fill('');loi='';moiDat=-1}lam();for(let i=0;i<+(Q.get('xong')||0);i++)B[i]=dtBu[M[i]];
const con=()=>B.indexOf('');
function dat(k,i){if(i<0||B[i])return;if(dtBu[M[i]]===k){B[i]=k;loi='';moiDat=i;tg=.35}else loi=[M[i],k,i]}
function ui(){hien(che==='xoan',rn,rg,bm,$('pause'));hien(che==='ghep',bl,br,...nb)}
const dem=a=>[...AT].map(k=>a.filter(q=>q===k).length);
// bảng đếm bốn loại nucleotide, mỗi ô rộng c
function bangDem(x,y,c,h,D){[...AT].forEach((k,i)=>{const X=x+c*i;box(X+2,y,c-4,h,7,'#f8fafc','#d5dbe5',1.2);ball(X+c*.3,y+h/2,Math.min(12,h*.36),DTM[k],k,'#fff');T(''+D[i],X+c*.68,y+h/2,{s:18,min:15,w:750})})}
function xoan(W,H,dt){if(tu&&dt){goc=(goc+dt*18)%360;rg.put(Math.round(goc))}const w=W>560,hb=36,dai=w?W-30:H-hb-26,Rm=w?(H-hb-34)/2:W*.36,b=Math.min(dai/Math.max(n,10),Rm*.34),R=b/.34,cx=W/2,cy=(H-hb)/2;
  // trục xoắn phải: u dọc trục; mỗi vòng 10 cặp; mạch thứ hai lệch nửa vòng
  const P=(u,s)=>{const th=(w?u:-u)*TAU/10+goc*Math.PI/180+(s?Math.PI:0),a=R*Math.cos(th),c=R*Math.sin(th);return w?[cx+(u-(n-1)/2)*b,cy-a,c]:[cx+c,cy+(u-(n-1)/2)*b,a]},V=[],sh=z=>.5+.5*z/R;
  for(const s of[0,1]){const st=.25;for(let u=-.5;u<n-.5-1e-6;u+=st){const p=P(u,s),q=P(u+st,s);V.push([(p[2]+q[2])/2,()=>{const k=sh(p[2]);line([p,q],V3.sh(s?'#64748b':'#1e3a8a',lerp(.62,0,k)),lerp(4,8,k)*(w?1:.75))}])}}
  for(let i=0;i<n;i++){const p=P(i,0),q=P(i,1),k=seq[i],f=k==='A'||k==='G'?.56:.44,m=[0,1,2].map(j=>lerp(p[j],q[j],f));
    for(const[a,t]of[[p,k],[q,dtBu[k]]])V.push([(a[2]+m[2])/2,()=>{const d=sh((a[2]+m[2])/2),lw=b*.6;g.lineCap='butt';g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(m[0],m[1]);g.strokeStyle=V3.sh(DTM[t],lerp(.5,0,d));g.lineWidth=lw;g.stroke();
      const ll=Math.hypot(a[0]-m[0],a[1]-m[1]);if(ll>lw*1.15){const f=Math.min(lw*.92,19);g.font=`700 ${f}px system-ui,Arial`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText(t,a[0]*.45+m[0]*.55,a[1]*.45+m[1]*.55+.5)}}])}
  V.sort((a,b)=>a[0]-b[0]).forEach(v=>v[1]());const d=dem([...seq.slice(0,n),...seq.slice(0,n).map(k=>dtBu[k])]),c=w?86:(W-4)/4;bangDem(w?(W-c*4)/2:2,H-hb,c,hb-2,d);
  say(n<3?`<p>Đoạn ${n} cặp có <b>4${mu(n)} = ${4**n}</b> trình tự khác nhau. Kéo dài đoạn DNA xem con số này tăng nhanh thế nào.</p>`:doi||n!==10?`<p>Chỉ 4 loại nucleotide, nhưng đoạn ${n} cặp đã có <b>4${mu(n)} = ${muoi(4**n)}</b> trình tự khác nhau. Vì thế DNA rất đa dạng.</p>`:`<p>Xoay phân tử để xem hai mạch xoắn quanh một trục. So số A với số T, số G với số C rồi đổi trình tự: điều gì không đổi?</p>`)}
let vt=[],tay=[],xg=con()<0?1:0;const ganh=()=>{const b=vt.filter(v=>!B[v.i]).sort((a,b)=>Math.hypot(a.x-keo.x,a.y-keo.y)-Math.hypot(b.x-keo.x,b.y-keo.y))[0];return b&&Math.hypot(b.x-keo.x,b.y-keo.y)<60?b:null};
function ghep(W,H,dt,rt){tg=Math.max(0,tg-rt);const w=W>560,m=10,c=Math.min(60,(W-8)/m),x0=(W-c*m)/2,nw=c*.82,h=Math.min(w?180:150,H*.45),y1=lerp(w?32:28,(H-40-h)/2,ease(xg=clamp(xg+(con()<0?rt:-rt)*2.5,0,1))),y2=y1+h,i0=con(),D=dem([...M,...B]);vt=[];
  box(x0-3,y1-9,c*m+6,10,4,'#1e3a8a');T('mạch gốc',x0,y1-19,{a:'left',s:13,min:12,c:'#1e3a8a',w:650});
  const X=i=>x0+c*(i+.5);B.forEach((k,i)=>{if(k)box(X(i)-c/2-1,y2-1,c+2,10,3,'#64748b')});
  M.forEach((k,i)=>{dtNuc(k,X(i),y1,nw,h);if(B[i])dtNuc(B[i],X(i),y2+(i===moiDat?ease(tg/.35)*40:0),nw,h,-1);else{g.setLineDash([5,4]);const L=h*(k==='A'||k==='G'?.36:.48);box(X(i)-nw/2,y2-L,nw,L,4,i===i0?'#fff7d6':'#f8fafc',i===i0?'#d97706':'#cbd5e1',i===i0?2:1.3);g.setLineDash([]);if(i===i0)T('?',X(i),y2-L/2,{s:18,w:700,c:K.org})}vt.push({x:X(i),y:y2-h*.25,i})});
  if(i0<0)T('mạch mới',x0,y2+21,{a:'left',s:13,min:12,c:K.mut,w:650});
  const hb=36,ky=y2+(H-hb-y2)/2,kh=Math.min(66,H-hb-y2-22),kc=Math.min(90,W/4.4);tay=[];
  if(i0>=0)[...AT].forEach((k,i)=>{const kx=W/2+(i-1.5)*kc,L=kh*(k==='A'||k==='G'?1.12:.88)/2;tay.push({x:kx,y:ky,r:30,on:(px,py)=>{keo={k,x:px,y:py}}});if(!keo||keo.k!==k)dtNuc(k,kx,ky+L,nw,kh*2,-1)});
  if(keo){const b=ganh();if(b)box(b.x-c/2,y1-9,c,h+18,6,'rgba(217,119,6,.14)','#d97706',1.5);dtNuc(keo.k,keo.x,keo.y+h*.25,nw,h,-1)}
  bangDem(w?(W-344)/2:2,H-hb,w?86:(W-4)/4,hb-2,D);
  say(i0<0?`<p><span class="ok">Ghép xong.</span> A luôn đi với T, G luôn đi với C nên A = T = ${D[0]} và G = C = ${D[2]}. Biết một mạch là suy ra được mạch kia.</p>`:loi?`<p><span class="no">${loi[1]} không khớp với ${loi[0]}.</span> Hãy nhìn hình đầu nối: ${'AT'.includes(loi[0])?'đầu nhọn khớp với khe nhọn':'đầu tròn khớp với khe tròn'}.</p>`:`<p>Kéo nucleotide vào ô trống, hoặc bấm nút A, T, G, C để ghép vào ô có dấu hỏi. Loại nào khớp với <b>${M[i0]}</b>?</p>`)}
drags(()=>che==='ghep'?tay:[]);
{const c=$('stage').firstElementChild;let p=null;c.addEventListener('pointerdown',e=>{if(che==='xoan'){p=[e.clientX,e.clientY];c.setPointerCapture(e.pointerId)}});c.addEventListener('pointermove',e=>{if(p){tu=false;goc=(goc+(c.clientWidth>560?p[1]-e.clientY:e.clientX-p[0])*.7+3600)%360;rg.put(Math.round(goc));p=[e.clientX,e.clientY]}});
  const tha=e=>{p=null;if(keo){const b=ganh();if(e.type==='pointerup'&&b)dat(keo.k,b.i);keo=null}};c.addEventListener('pointerup',tha);c.addEventListener('pointercancel',tha)}
start((W,H,dt,rt)=>che==='xoan'?xoan(W,H,dt):ghep(W,H,dt,rt));$('pause').addEventListener('click',()=>{if(running)tu=true});ui();
