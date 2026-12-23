/*{"title":"Lực từ tác dụng lên dây dẫn mang dòng điện","height":620,"out":66,"label":"Đoạn dây có dòng điện treo bằng hai lò xo giữa cực Bắc và cực Nam của nam châm, nhìn theo phối cảnh, có các vectơ cảm ứng từ, lực từ và bàn tay trái"}*/
// ?che-do=kham-pha|cau-do ; I (A) ; a (độ) ; B (T) ; dI=1 đảo dòng điện ; dB=1 đảo cực ; c số thứ tự câu đố ; tl câu trả lời
// Hệ trục: x sang phải, y lên trên, z ra phía người xem. F = I L × B tính bằng tích có hướng.
const LD=.1,X3=[1,0,0],half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 calc(28% + 20px)'),show=(e,on)=>(e.closest('.f')||e).style.display=on?'':'none';
let che=Q.get('che-do')==='cau-do'?'cau-do':'kham-pha',I=+(Q.get('I')??3),al=+(Q.get('a')??90),Bm=+(Q.get('B')||.4),dI=+(Q.get('dI')||0),dB=+(Q.get('dB')||0),y=0,vy=0,ph=0,cham=Q.has('I'),dung=0,tong=0,tl=null;
const TEN=[['phai','phải',[1,0,0]],['trai','trái',[-1,0,0]],['len','lên',[0,1,0]],['xuong','xuống',[0,-1,0]],['ra','ra phía em',[0,0,1]],['vao','vào trong',[0,0,-1]]],huong=v=>{const l=V3.len(v);return l<1e-6?['khong','không có lực']:TEN.find(t=>V3.dot(t[2],v)/l>.9)},rd=rng(+(Q.get('c')||Date.now()%9973));
// câu đố: từ trường theo phương x hoặc y, dòng điện theo một trong sáu hướng (hiếm khi song song với B)
let cau;const moi=()=>{const k=(n)=>Math.floor(rd()*n);let b,i;do{b=TEN[k(4)][2];i=TEN[k(6)][2]}while(Math.abs(V3.dot(b,i))>.5&&rd()>.12||cau&&V3.dot(b,cau.b)>.5&&V3.dot(i,cau.i)>.5);cau={b,i};tl=null;sa&&sa.set('')};let sa;
const sm=seg('',[['kham-pha','Khám phá'],['cau-do','Câu đố']],che,v=>{che=v;ui()}),bm=button('Câu khác',()=>moi(),true),b1=button('Đảo dòng điện',()=>{dI=1-dI;cham=true}),b2=button('Đảo cực',()=>{dB=1-dB;cham=true}),rI=range('I',0,5,.5,I,v=>vn(v,1)+' A',v=>{I=v;cham=true}),rB=range('B',.1,.5,.1,Bm,v=>vn(v,1)+' T',v=>{Bm=v;cham=true}),rA=range('Góc α',0,90,15,al,v=>v+'°',v=>{al=v;cham=true});half(rI,rB,rA);
sa=seg('Lực từ kéo đoạn dây về phía nào?',[...TEN.map(t=>[t[0],t[1]]),['khong','không có lực']],'',v=>{if(tl===null){tl=v;tong++;if(v===huong(V3.cross(cau.i,cau.b))[0])dung++}else sa.set(tl)});
function ui(){const q=che==='cau-do';for(const e of[b1,b2,rI,rB,rA])show(e,!q);show(sa,q);show(bm,q)}ui();moi();if(Q.has('tl')){tl=Q.get('tl');sa.set(tl);tong=1;dung=+(tl===huong(V3.cross(cau.i,cau.b))[0])}
// bàn tay trái: ngón tay theo u, ngón cái theo w, lòng bàn tay quay về phía m
function tay(P,o,k,u,w,m){const A=(a,b)=>P(V3.add(V3.add(o,u,a*k),w,b*k)),v=V3.front([A(0,0),A(1,0),A(1,1)].map(q=>q))===(V3.dot(V3.cross(u,w),m)>0),sk=v?'#fcd9bd':'#eab68f',st='#8a5a3a';
  const p0=A(0,0),p1=A(0,.27),f0=A(1,0),dx=f0[0]-p0[0],dy=f0[1]-p0[1],dl=Math.hypot(dx,dy)||1,wd=clamp(Math.abs((p1[0]-p0[0])*dy-(p1[1]-p0[1])*dx)/dl,4,18)*.97;
  const cap=(a,b,c)=>{line([a,b],st,c+2.4);line([a,b],sk,c)};cap(A(-.75,.3),A(-.25,1.02),wd*1.15);
  [[.78,-.4],[.95,-.13],[1,.14],[.86,.41]].forEach(([l,b])=>cap(A(-.1,b),A(l,b),wd));
  const pal=[[-1.05,-.36],[-.9,-.5],[0,-.52],[0,.53],[-.45,.62],[-.95,.4],[-1.05,.3]].map(q=>A(...q));V3.poly(pal,sk);line(pal.slice(0,3),st,1.2);line(pal.slice(3,6),st,1.2);
  if(v){line([A(-.1,.42),A(-.35,.05),A(-.8,.02)],'#c98f6b',1.4);line([A(-.12,-.45),A(-.22,0),A(-.15,.2)],'#c98f6b',1.4)}else[[.78,-.4],[.95,-.13],[1,.14],[.86,.41]].forEach(([l,b])=>line([A(l-.06,b),A(l+.02,b)],'#fdebdd',wd*.5));return A(-.4,0)}
const tam=(x,y,s,P0)=>{const P=V3.cam(P0[0],P0[1],s,x,y,30);for(const[t,v,ox,oy]of[['phải',[1,0,0],18,2],['lên',[0,1,0],0,-9],['ra phía em',[0,0,1],2,11]]){const a=P([0,0,0]),b=P(v);arrow(a[0],a[1],b[0],b[1],'#64748b',1.8);T(t,b[0]+ox,b[1]+oy,{s:12,min:11,c:K.mut,halo:true})}};
start((W,H,dt)=>{const wide=W>560,q=che==='cau-do',YP=[.5,.36],s=Math.min(W/(wide?11.4:8.7),H/(wide?8.5:8.6)),dq=q&&Math.abs(cau.b[1])>.5,cx=W*(wide?.39:dq?.4:.48),cy=H*(q?wide?.5:dq?.55:.46:.58),P=V3.cam(...YP,s,cx,cy,22),bl=(c,h,k,t)=>{const f=V3.box(P,c,h,k);const m=f.F||f.T;if(t&&m){const x=m.reduce((a,v)=>a+v[0],0)/4,yy=m.reduce((a,v)=>a+v[1],0)/4;T(t,x,yy,{s:24,w:800,c:'#fff'})}},do_=K.red,xa='#2563eb';
  const sB=dB?-1:1,bh=q?cau.b:V3.mul(X3,sB),a=al*Math.PI/180,r=q?cau.i:[Math.cos(a),0,Math.sin(a)],ih=q?cau.i:V3.mul(r,dI?-1:1),Iq=q?3:I,Bq=q?.4:Bm,Fv=V3.mul(V3.cross(ih,bh),Bq*Iq*LD),F=V3.len(Fv);
  vy+=(-60*(y-(q?0:Fv[1]/.25*.62))-9*vy)*dt;y+=vy*dt;if(Q.has('I')&&!ph)y=Fv[1]/.25*.62;ph+=dt+1e-9;const o=[0,q?0:y,0],doc=Math.abs(bh[1])>.5;
  if(!q){V3.box(P,[0,-1.95,0],[3.9,.35,1.35],'#94a3b8')}
  const cuc=e=>{const N=V3.dot(bh,doc?[0,e,0]:[e,0,0])<0;doc?bl([0,e*2.15,0],[1.75,.5,1.35],N?do_:xa,N?'N':'S'):bl([e*3.1,-.2,0],[.8,1.4,1.35],N?do_:xa,N?'N':'S')};
  cuc(-1);
  // đường sức giữa hai cực
  const ds=doc?[[-1.3,-.9],[0,-.9],[1.3,-.9],[-1.3,.9],[0,.9],[1.3,.9]]:[[.8,-.9],[-.1,-.9],[-1,-.9],[.8,.9],[-.1,.9],[-1,.9]];
  for(const[u,z]of ds){const e=V3.dot(bh,doc?[0,1,0]:X3),A=doc?[u,-1.62*e,z]:[-2.25*e,u,z],C=doc?[u,1.62*e,z]:[2.25*e,u,z],m=V3.add(A,V3.add(C,A,-1),.2),p=P(A),c=P(C),t=P(m);line([p,c],'#86c79b',1.6);arrow(p[0],p[1],t[0],t[1],'#4d9a68',1.7)}
  cuc(1);
  // đoạn dây, lò xo treo
  const e0=V3.add(o,r,-1.45),e1=V3.add(o,r,1.45),p0=P(e0),p1=P(e1);
  if(!q){const y1=3.05;const t0=P([e0[0],y1,e0[2]]),t1=P([e1[0],y1,e1[2]]);for(const[p,t]of p0[3]<p1[3]?[[p0,t0],[p1,t1]]:[[p1,t1],[p0,t0]]){const m=[lerp(t[0],p[0],.62),lerp(t[1],p[1],.62)];spring(t[0],t[1],m[0],m[1],5.5,9,'#64748b',1.8);line([m,p],'#475569',1.8)}
    const g0=P(V3.add([0,y1,0],r,-1.9)),g1=P(V3.add([0,y1,0],r,1.9));line([g0,g1],'#7c5a34',9);line([g0,g1],'#b98b4e',6)}
  // thanh đồng: to dần về phía người xem
  const nn=24;for(let i=0;i<nn;i++){const u=P(V3.add(e0,r,2.9*i/nn)),v=P(V3.add(e0,r,2.9*(i+1)/nn));line([u,v],'#8a4b12',u[2]*.2+2)}for(let i=0;i<nn;i++){const u=P(V3.add(e0,r,2.9*i/nn)),v=P(V3.add(e0,r,2.9*(i+1)/nn));line([u,v],'#e19a4f',u[2]*.2)}
  const hien=!q||tl!==null,sh=V3.add(o,[0,0,0]);
  const vB=()=>V3.arr(P,sh,V3.mul(bh,doc?1.3:1.55),K.green,'B',{r:.08,ox:doc?14:0,oy:doc?0:-15,gap:4}),vI=()=>Iq&&V3.arr(P,V3.add(o,ih,.25),V3.mul(ih,1.75),'#ea580c','I',{r:.13,v:0,gap:16}),vF=()=>hien&&F>1e-9&&V3.arr(P,sh,V3.mul(Fv,(q?1.9:2.6)/(q?.12:.25)),K.red,'F',{r:.1});
  [[bh,vB],[ih,vI],[Fv,vF]].sort((a,b)=>V3.dot(V3.nrm(a[0]),[.4,.35,.85])-V3.dot(V3.nrm(b[0]),[.4,.35,.85])).forEach(v=>v[1]());
  tam(wide?W-118:44,wide?H-42:q?H-28:62,wide?34:24,YP);
  // bàn tay trái
  const coF=F>1e-9&&hien;if(coF){const bx=wide?W-188:W-104,w=wide?182:100,h=wide?176:104,iu=V3.nrm(ih),fu=V3.nrm(Fv),m=V3.mul(V3.cross(fu,iu),-1);box(bx,4,w,h,9,'#f8fafc','#cbd5e1',1.2);const k2=wide?36:19,q0=V3.cam(...YP,k2,0,0,30)(V3.add(V3.mul(iu,.5),fu,.5)),P2=V3.cam(...YP,k2,bx+w*.5-q0[0],4+h*.46-q0[1],30),sau=V3.dot(m,[.43,.35,.82])<0,bb=()=>V3.arr(P2,V3.add(V3.mul(iu,-.4),m,1.35),V3.mul(m,-1.2),K.green,wide?'':'',{r:.07});
    if(sau)bb();tay(P2,V3.mul(iu,.0),1,iu,fu,m);if(!sau)bb();V3.arr(P2,V3.mul(iu,1.12),V3.mul(iu,.75),'#ea580c','I',{r:.07,v:0,s:15,gap:12});V3.arr(P2,V3.add(V3.mul(iu,-.2),fu,1.2),V3.mul(fu,.65),K.red,'F',{r:.07,s:15,gap:wide?13:11});T('bàn tay trái',bx+w/2,h-7,{s:12,min:11,c:K.mut,halo:true})}
  if(!q){T(`F = ${vn(F,3)} N`,wide?W-97:8,wide?206:15,{s:18,w:750,c:K.red,a:wide?'center':'left',halo:true});const hf=huong(Fv)[1];say(`<p>${!cham?'Đoạn dây dài 10 cm nằm trong từ trường. Bấm <b>Đảo dòng điện</b>, rồi <b>Đảo cực</b>: lực từ đổi chiều thế nào?':!I?'Không có dòng điện thì không có lực từ, dù từ trường vẫn còn.':al===0?'Dây song song với đường sức từ nên sin α = 0: không có lực từ.':`Dòng điện hướng ${al===90?huong(ih)[1]:'chéo so với đường sức'}, đường sức từ hướng sang ${huong(bh)[1]}, nên lực từ hướng <b>${hf}</b>. <span style="white-space:nowrap">F = BIL sin α</span>${al<90?`, chỉ còn ${Math.round(Math.sin(a)*100)}% so với khi vuông góc`:''}.`}</p>`)}
  else{const d=huong(Fv);say(tl===null?`<p>Dòng điện (mũi tên cam) hướng ${huong(ih)[1]}, đường sức từ đi từ cực N sang cực S. Dùng bàn tay trái để đoán.${tong?` Đã đúng ${dung}/${tong}.`:''}</p>`:`<p>${tl===d[0]?'<span class="ok">Đúng.</span>':`<span class="no">Chưa đúng</span>, đáp án: <b>${d[1]}</b>.`} ${F<1e-9?'Dòng điện song song với đường sức từ nên không có lực từ.':`Đường sức từ xuyên vào lòng bàn tay, bốn ngón theo dòng điện, ngón cái chỉ ${d[1]}.`} Đúng ${dung}/${tong}.</p>`)}
},{noPause:true});
