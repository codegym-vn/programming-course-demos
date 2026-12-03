/*{"title":"Tán xạ hạt alpha trên lá vàng","height":600,"out":66,"label":"Hạt alpha bắn vào lá vàng, màn huỳnh quang quanh lá vàng và biểu đồ số hạt theo góc lệch"}*/
// ?xem=la|gan ; mh=hn|td ; b (fm) ; s: số giây đã bắn sẵn ; chum=1
// Hạt alpha 4,8 MeV, lá vàng dày 1 µm. D0 = 2·79·ke²/E: khoảng cách gần nhất khi bắn thẳng (fm).
const D0=158*1.44/4.8,NT=5.9e22,hon=th=>{const c=1/Math.tan(th/2);return NT*Math.PI*(D0/2*1e-15)**2*c*c},goc=b=>2*Math.atan(D0/2/Math.abs(b||1e-9)),RAD=Math.PI/180,BIN=12,TOC=6000;
const show=(e,on)=>(e.closest('.f')||e).style.display=on?'':'none';
let xem=Q.get('xem')||'la',mh=Q.get('mh')||'hn',b=+(Q.get('b')||60),tr=[],ch=[],rays=[],C,N;const rd=rng(5);
const xoa=()=>{C={hn:Array(BIN).fill(0),td:Array(BIN).fill(0)};N={hn:0,td:0};rays=[];ch=[]};xoa();
seg('Nhìn',[['la','Cả lá vàng'],['gan','Sát tâm nguyên tử']],xem,v=>{xem=v;ui()});seg('Điện tích dương của nguyên tử',[['hn','dồn ở hạt nhân'],['td','trải đều']],mh,v=>{mh=v;tr=[];rays=[];ch=[];if(xem==='gan')ban(b)});
const rb=range('Đường bắn lệch tâm',-120,120,2,b,v=>vn(v,0)+' fm',v=>b=v),b1=button('Bắn một hạt',()=>{tr=tr.filter(q=>!q.chum);ban(b)},true),b2=button('Bắn cả chùm',()=>{tr=[];for(let i=-7;i<=7;i++)ban(i*17-3,1)}),b3=button('Đếm lại từ đầu',xoa);
function ui(){for(const e of[rb,b1,b2])show(e,xem==='gan');show(b3,xem==='la')}ui();
// quỹ đạo: bước thời gian co theo khoảng cách, đơn vị fm và v0 = 1
function quy(b0){const p=[];let x=-2500,y=b0,u=1,v=0;for(let i=0;i<9000;i++){const r=Math.hypot(x,y),h=clamp(r*.012,.25,6),a=D0/2/r**3;u+=x*a*h/2;v+=y*a*h/2;x+=u*h;y+=v*h;const r2=Math.hypot(x,y),a2=D0/2/r2**3;u+=x*a2*h/2;v+=y*a2*h/2;if(Math.abs(x)<420&&Math.abs(y)<320)p.push([x,y,h]);else if(p.length)break}return{p,th:Math.atan2(Math.hypot(0,v),u)/RAD}}
function ban(b0,chum){const o=mh==='td'?{p:Array.from({length:211},(_,i)=>[-420+i*4,b0,4]),th:0}:quy(b0);tr.push({b:b0,...o,i:0,k:0,chum});if(tr.length>16)tr.shift()}
// số hạt rơi vào mỗi khoảng góc: kì vọng nhỏ thì lấy theo Poisson
const poi=m=>{if(m>60)return Math.max(0,Math.round(m+Math.sqrt(m)*Math.sqrt(-2*Math.log(rd()+1e-12))*Math.cos(TAU*rd())));let L=Math.exp(-m),k=0,p=rd();while(p>L){k++;p*=rd()}return k};
function dem(n){const c=C[mh];N[mh]+=n;let s=0;if(mh==='hn')for(let i=1;i<BIN;i++){const k=poi(n*(hon(i*15*RAD)-(i<BIN-1?hon((i+1)*15*RAD):0)));c[i]+=k;s+=k;for(let j=0;j<Math.min(k,3);j++)rays.push({th:(i*15+rd()*15)*(rd()<.5?-1:1),t:0,back:i>=6})}c[0]+=n-s}
let du=0;const nghin=n=>Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g,' ');
if(Q.has('s')){dem(TOC*+Q.get('s'));rays=rays.filter(r=>r.back).slice(0,3);rays.forEach((r,i)=>r.t=.4+i*.5)}
for(let i=0;i<60;i++)ch.push({th:(rd()+rd()+rd()-1.5)*(mh==='hn'?5:2),t:i/50});
if(Q.has('chum'))b2.onclick();else ban(b);if(Q.has('xong'))tr.forEach(q=>q.i=Math.round((q.p.length-1)*+Q.get('xong')));
const alpha=(x,y,r=6)=>{const k=r*.5;for(const[i,j,c]of[[-k,-k,'#ef4444'],[k,-k,'#94a3b8'],[-k,k,'#94a3b8'],[k,k,'#ef4444']])ball(x+i,y+j,k*1.15,c,'','','#334155')};
let hs=[];drags(()=>hs);
function la(W,H,dt){const w=W>560,vw=w?W*.5:W,vh=w?H:H*.6,R=Math.min(vw/2-14,vh/2-8),cx=w?vw/2-4:W/2,cy=vh/2;
  if(dt){du+=dt*TOC;const n=Math.floor(du);du-=n;dem(n);for(let i=0;i<2;i++)ch.push({th:(rd()+rd()+rd()-1.5)*(mh==='hn'?5:2),t:0})}
  g.beginPath();g.arc(cx,cy,R,0,TAU);g.fillStyle='#f8fafc';g.fill();g.lineWidth=9;g.strokeStyle='#cfe8d4';g.stroke();g.lineWidth=1.3;g.strokeStyle='#64748b';for(const r of[R-5,R+5]){g.beginPath();g.arc(cx,cy,r,0,TAU);g.stroke()}
  // nguồn alpha trong hộp chì
  const sx=cx-R+12;line([[sx+30,cy],[cx-3,cy]],'rgba(220,38,38,.28)',5);
  for(const q of ch){q.t+=dt*2.2;const a=q.t<.5;if(a)ball(lerp(sx+30,cx,q.t*2),cy+q.th*.5,2,K.red,'','',K.red);else{const r=lerp(0,R,Math.min(1,q.t*2-1)),x=cx+r*Math.cos(q.th*RAD),y=cy+r*Math.sin(q.th*RAD);if(q.t<1)ball(x,y,2,K.red,'','',K.red);else ball(x,y,4.5,'rgba(34,197,94,.55)','','','rgba(34,197,94,0)')}}ch=ch.filter(q=>q.t<1.25).slice(-120);
  for(const q of rays){q.t+=dt*1.6;const k=Math.min(1,q.t),r=R*k,x=cx+r*Math.cos(q.th*RAD),y=cy+r*Math.sin(q.th*RAD),f=q.back?clamp(2.6-q.t*.5,0,1):clamp(1.5-q.t,0,1);g.globalAlpha=f;line([[cx,cy],[x,y]],q.back?K.red:'#f59e0b',q.back?2.6:1.2);if(k>=1)ball(x,y,q.back?6:3.5,'#22c55e','','','#166534');g.globalAlpha=1}rays=rays.filter(q=>q.t<(q.back?5.2:1.5)).slice(-90);
  box(sx-6,cy-17,36,34,4,'#64748b','#334155',1.5);g.fillStyle='#f8fafc';g.fillRect(sx+8,cy-3,23,6);ball(sx+9,cy,5.5,'#facc15');box(cx-2.5,cy-R*.36,5,R*.72,2,'#eab308','#854d0e',1);
  T('nguồn α',sx+14,cy+29,{s:13,w:600,halo:true});T('lá vàng',cx,cy-R*.36-12,{s:13,w:600,halo:true});T('màn huỳnh quang',cx,cy+R-18,{s:13,c:K.green,halo:true,w:600});
  // biểu đồ: trục đứng theo luỹ thừa 10
  const gx=w?vw+44:36,gy=w?44:vh+26,gw=W-gx-10,gh=H-gy-36,c=C[mh],Y=v=>gy+gh-(v<1?0:(Math.log10(v)+.35)/6.6*gh),bw=gw/BIN;
  for(let i=0;i<=6;i+=w?1:2){line([[gx,Y(10**i)],[gx+gw,Y(10**i)]],'#e5e9f0',1);T(['1','10','100','1000','10⁴','10⁵','10⁶'][i],gx-5,Y(10**i),{s:12,min:11,a:'right',c:K.mut})}
  c.forEach((n,i)=>{if(n){const y=Y(n);box(gx+i*bw+1.5,y,bw-3,gy+gh-y,2,i>=6?'#dc2626':i?'#f59e0b':'#94a3b8');if(w&&i>=6&&n<1000)T(''+n,gx+(i+.5)*bw,y-8,{s:11,min:11,c:K.red,w:700})}});
  line([[gx,gy+gh],[gx+gw,gy+gh]],K.line,1.6);for(let i=0;i<=BIN;i+=w?2:3)T(i*15+'°',gx+i*bw,gy+gh+11,{s:12,min:11,c:K.mut,a:i===BIN?'right':'center'});
  T('Số hạt (mỗi vạch gấp '+(w?'10':'100')+' lần)',gx-(w?30:26),gy-(w?18:14),{a:'left',s:13,c:K.mut});T('góc lệch',gx+gw,gy+gh+26,{a:'right',s:13,c:K.mut});
  const k=c.slice(6).reduce((a,x)=>a+x,0),n=nghin(N[mh]);
  say(mh==='hn'?`<p>Đã bắn <b class="num">${n}</b> hạt, <b class="an">${k} hạt bật ngược</b> (lệch quá 90°). ${N.hn<60000?'Theo dõi các vệt đỏ rồi đổi sang "trải đều" để so sánh.':'Rất ít hạt gặp hạt nhân ở gần, vì hạt nhân quá nhỏ so với nguyên tử.'}</p>`:`<p>Đã bắn <b class="num">${n}</b> hạt, không hạt nào lệch nhiều, vì điện tích trải loãng đẩy rất yếu. Thí nghiệm thật lại <b>có hạt bật ngược</b>, nên mô hình này sai.</p>`)}
function gan(W,H,dt){const s=Math.min(W/300,H/270),cx=W*.52,cy=H/2,X=x=>cx+x*s,Yy=y=>cy-y*s;
  g.save();g.beginPath();g.roundRect(0,0,W,H,8);g.clip();g.fillStyle=mh==='td'?'#fdecec':'#f8fafc';g.fillRect(0,0,W,H);
  if(mh==='td')for(let i=0;i<W/70;i++)for(let j=0;j<H/60;j++)T('+',35+i*70+(j%2)*30,28+j*60,{s:16,c:'#f3b4b4',w:700});else{const r=g.createRadialGradient(cx,cy,4,cx,cy,90*s);r.addColorStop(0,'rgba(239,68,68,.30)');r.addColorStop(1,'rgba(239,68,68,0)');g.fillStyle=r;g.fillRect(0,0,W,H)}
  line([[0,Yy(0)],[W,Yy(0)]],'#cbd5e1',1.2,[4,5]);line([[0,Yy(b)],[W,Yy(b)]],'#93a4bb',1.4,[7,6]);
  if(mh==='hn'){const n=rng(3),q=7*s;for(let i=0;i<46;i++){const a=i*2.4,r=q*Math.sqrt((i+.5)/46);ball(cx+r*Math.cos(a),cy+r*Math.sin(a),Math.max(1.9,q*.2),n()<.4?'#ef4444':'#8a9bb0','','','rgba(31,41,55,.3)')}T('hạt nhân vàng',cx+14,cy+q+15,{a:'left',s:13,w:650,c:K.red,halo:true})}
  let last=tr[tr.length-1];
  for(const q of tr){let t=dt*170;while(t>0&&q.i<q.p.length-1){q.k+=t;t=0;while(q.i<q.p.length-1&&q.k>=q.p[q.i][2]){q.k-=q.p[q.i][2];q.i++}}
    const p=q.p.slice(0,q.i+1).map(a=>[X(a[0]),Yy(a[1])]);line(p,q.th>90?K.red:q===last||q.chum?'#ea580c':'#fdba74',q===last?2.6:1.8)}
  for(const q of tr){const[x,y]=q.p[q.i];if(q.i<q.p.length-1&&(q.chum||q===last)){alpha(X(x),Yy(y),7);const r=Math.hypot(x,y);if(mh==='hn'&&!q.chum){const f=52*Math.min(1,(D0/r)**2);vec(X(x),Yy(y),x/r*f,-y/r*f,K.red,f>16?'F':'')}}}
  arrow(8,Yy(b),42,Yy(b),K.org,3);hs=[{x:24,y:Yy(b),r:34,on:(m,n)=>{b=clamp(Math.round((cy-n)/s/2)*2,-120,120);rb.put(b)}}];
  const e=Math.min(50*s,W*.2);line([[W-e-12,H-14],[W-12,H-14]],K.ink,2.2);T(`${Math.round(e/s)} fm`,W-12-e/2,H-26,{s:12,halo:'#fff'});g.restore();
  const xong=last&&last.i>=last.p.length-1,a=last?last.th:0;
  say(mh==='td'?'<p>Ô này chỉ rộng bằng vài phần nghìn nguyên tử. Điện tích dương trải đều nên ở đây rất loãng, lực đẩy quá yếu: hạt alpha <b>đi gần như thẳng</b>.</p>':last&&last.chum?'<p>Chỉ hạt nào bay sát hạt nhân mới lệch mạnh, vì lực đẩy điện tăng rất nhanh khi lại gần. <b>1 fm = 10⁻¹⁵ m</b>; nguyên tử rộng gấp hàng trăm lần ô này.</p>':!xong?`<p>Hạt alpha và hạt nhân cùng tích điện dương nên đẩy nhau; càng gần, lực càng mạnh.</p>`:a>90?`<p><span class="ok">Đạt: hạt lệch ${vn(a,0)}° và bật ngược lại.</span> Muốn vậy phải bay lệch tâm không quá 23 fm, trong khi nguyên tử có bán kính khoảng 135 000 fm.</p>`:`<p>Hạt lệch <b>${vn(a,0)}°</b>. Chỉnh đường bắn rồi bắn lại sao cho hạt <b>bật ngược</b> (lệch quá 90°).</p>`)}
start((W,H,dt)=>{(xem==='la'?la:gan)(W,H,dt)});
