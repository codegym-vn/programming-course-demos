/*{"title":"Phân rã phóng xạ","height":600,"out":66,"label":"Mẫu hạt nhân phân rã ngẫu nhiên cạnh đồ thị số hạt nhân còn lại; máy đếm phóng xạ; hoặc đồ thị xác định tuổi gỗ bằng carbon-14"}*/
// ?che-do=mau|dem|c14 ; n0=20|100|400 ; dv=0..3 ; t: thời gian đã chạy (đơn vị chu kì bán rã, hoặc số lần đếm) ; lan: số lần chạy trước ; mv, tuoi (c14)
const show=(e,on)=>(e.closest('.f')||e).style.display=on?'':'none',rd=rng(Q.has('t')?21:Date.now()%1e6),muoi=n=>Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g,' ');
const DV=[['Radon-220',55.6,'s'],['Iodine-131',8.02,'ngày'],['Cobalt-60',5.27,'năm'],['Carbon-14',5730,'năm']],TG=5,TM=5; // 1 chu kì bán rã kéo dài TG giây trên màn hình, chạy TM chu kì
let che=['mau','dem','c14'].includes(Q.get('che-do'))?Q.get('che-do'):'mau',N0=+(Q.get('n0')||400),dv=+(Q.get('dv')||0),t=0,HN=[],cu=[];
seg('Xem',[['mau','Mẫu chất'],['dem','Máy đếm'],['c14','Tuổi gỗ']],che,v=>{che=v;ui()});
const s0=seg('Số hạt nhân ban đầu',[[20,'20'],[100,'100'],[400,'400']],N0,v=>{N0=v;cu=[];nap()}),sd=select('Đồng vị',DV.map((d,i)=>[''+i,d[0]]),''+dv,v=>{dv=+v}),bl=button('Chạy lại',()=>{if(t>.3)cu.push([HN,t]);if(cu.length>4)cu.shift();nap()},true);
const rk=range('Khoảng cách tới nguồn',2,8,1,4,v=>v+' cm',v=>{kc=v;DE=[];tn=0;dang=0}),b5=button('Đếm lại',()=>{DE=[];tn=0;dang=0}),rt=range('Tuổi ước tính',0,20000,50,0,v=>muoi(v)+' năm',v=>tuoi=v),bm=button('Mẫu khác',()=>{mv=(mv+1)%MV.length;tuoi=0;rt.put(0)});
for(const r of[rk,rt])r.closest('.f').style.flex='1 1 130px';
function ui(){for(const e of[s0,sd,bl])show(e,che==='mau');for(const e of[rk,b5])show(e,che==='dem');for(const e of[rt,bm])show(e,che==='c14')}ui();
// mỗi hạt nhân có thời điểm phân rã ngẫu nhiên theo luật mũ, tính theo đơn vị T
function nap(){t=0;HN=Array.from({length:N0},()=>-Math.log2(1-rd()))}
const con=(h,x)=>h.reduce((a,q)=>a+(q>x),0);
nap();for(let i=0;i<+(Q.get('lan')||0);i++){cu.push([HN,TM]);nap()}if(che==='mau')t=+(Q.get('t')||0);
function tron(W,H,dt){t=Math.min(TM,t+dt/TG);const w=W>560,vw=w?W*.44:W,vh=w?H:H*.5,[,T0,dvi]=DV[dv],n=con(HN,t);
  const ar=vw/(vh-24),cot=Math.max(1,Math.round(Math.sqrt(N0*ar))),hang=Math.ceil(N0/cot),s=Math.min(vw/cot,(vh-26)/hang),x0=(vw-s*cot)/2,y0=24+(vh-26-s*hang)/2,r=Math.min(s*.4,w?22:17);
  T(`còn lại ${n}`,x0+2,12,{a:'left',s:14,w:700,c:K.red});T(`đã phân rã ${N0-n}`,x0+s*cot-2,12,{a:'right',s:14,w:600,c:K.mut});
  HN.forEach((q,i)=>{const x=x0+(i%cot+.5)*s,y=y0+(Math.floor(i/cot)+.5)*s,d=(t-q)*TG;if(d<0){g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle='#ef4444';g.fill();g.beginPath();g.arc(x-r*.3,y-r*.35,r*.28,0,TAU);g.fillStyle='rgba(255,255,255,.6)';g.fill()}else{g.beginPath();g.arc(x,y,r*.8,0,TAU);g.fillStyle='#cbd5e1';g.fill();if(d<.45){g.beginPath();g.arc(x,y,r*(1+d*4),0,TAU);g.strokeStyle=`rgba(245,158,11,${1-d/.45})`;g.lineWidth=2.5;g.stroke()}}});
  const gx=w?vw+50:38,gy=w?34:vh+30,gw=W-gx-(w?18:12),gh=H-gy-(w?46:34),X=x=>gx+x/TM*gw,Y=v=>gy+gh-v/N0*gh,so=k=>{const a=k*T0;return a>=1e3?muoi(a):vn(a,a<100&&dvi!=='ngày'?1:0).replace(',0','')};
  for(const k of[0,.25,.5,.75,1]){line([[gx,Y(k*N0)],[gx+gw,Y(k*N0)]],'#e5e9f0',1);T(''+k*N0,gx-6,Y(k*N0),{a:'right',s:12,min:11,c:K.mut})}
  for(let k=0;k<=TM;k++){line([[X(k),gy],[X(k),gy+gh]],k?'#e5e9f0':'#e5e9f0',1);T(k?(k>1?k:'')+'T':'0',X(k),gy+gh+12,{s:13,w:600});if(k&&(k%2||w&&dvi==='s'))T(so(k)+' '+dvi,k===TM?Math.min(W-1,X(k)+24):X(k),gy+gh+28,{a:k===TM?'right':'center',s:12,min:11,c:K.mut})}
  arrow(gx,gy+gh,gx+gw+10,gy+gh,K.line,1.6);arrow(gx,gy+gh,gx,gy-12,K.line,1.6);T('Số hạt nhân còn lại N',gx+9,gy-12,{a:'left',s:13,w:600,halo:true});
  const A={X,Y},bac=(h,te,c,lw)=>{const p=[[X(0),Y(N0)]];let m=N0;for(const q of[...h].sort((a,b)=>a-b)){if(q>te)break;p.push([X(q),Y(m)]);m--;p.push([X(q),Y(m)])}p.push([X(te),Y(m)]);line(p,c,lw)};
  for(const[h,te]of cu)bac(h,te,'rgba(248,113,113,.38)',1.5);plot(A,x=>N0*2**-x,0,TM,'#2563eb',2.2,[7,5]);bac(HN,t,K.red,2.8);ball(X(t),Y(n),5,K.red,'','','#fff');
  const lx=gx+gw*.48,ly=gy+gh*.1;line([[lx,ly],[lx+24,ly]],'#2563eb',2.2,[7,5]);{const a=T('N = N₀·2',lx+30,ly,{a:'left',s:14,c:K.blue,w:650,halo:true});T('−t/T',lx+31+a,ly-6,{a:'left',s:11,min:10.5,c:K.blue,w:650,halo:true})}line([[lx,ly+19],[lx+24,ly+19]],K.red,2.8);T('mẫu này',lx+30,ly+19,{a:'left',s:13,c:K.red,w:600,halo:true});
  const k=Math.floor(t);say(t>=TM?`<p>Sau 5 chu kì bán rã còn <b>${n}</b> hạt nhân, theo định luật là ${vn(N0/32,1).replace(',0','')}. ${N0===20?'Mẫu quá ít hạt nên lệch nhiều; thử với 400 hạt.':N0===400?'Nhiều hạt thì kết quả sát định luật. Thử mẫu 20 hạt, chạy vài lần.':'Chạy lại vài lần xem đường đỏ thay đổi thế nào.'}</p>`:k?`<p>Sau ${k}T còn <b>${con(HN,k)}</b> hạt nhân, theo định luật là ${vn(N0/2**k,1).replace(',0','')}. Cứ mỗi chu kì bán rã lại còn khoảng một nửa.</p>`:`<p>Thử đoán hạt nào phân rã tiếp theo. Không đoán được, vì mỗi hạt phân rã <b>ngẫu nhiên</b>; hãy xem cả mẫu còn bao nhiêu sau một chu kì bán rã T.</p>`)}
// ---- máy đếm: tốc độ đếm trung bình tỉ lệ nghịch bình phương khoảng cách, 4 cm cho 8 tia mỗi 5 s
let kc=+(Q.get('kc')||4),DE=[],tn=0,dang=0,chop=0,tia=[];const tb=()=>8*16/kc/kc,MAX=24;rk.put(kc);
const poi=m=>{let L=Math.exp(-m),k=0,p=rd();while(p>L){k++;p*=rd()}return k};if(che==='dem')for(let i=0;i<+(Q.get('t')||0);i++)DE.push(poi(tb()));
function dem(W,H,dt){const w=W>560;chop-=dt;if(DE.length<MAX&&dt){tn+=dt;if(rd()<1-Math.exp(-tb()*dt/1.25)){dang++;chop=.09}if(tn>=1.25){DE.push(dang);dang=0;tn=0}}
  const vh=w?H*.4:H*.44,cy=vh*.5+(w?4:-6),sx=w?58:30,px=(w?24:13)*kc+sx+(w?20:14),pl=w?120:78;
  if(rd()<dt*26)tia.push({a:(rd()-.5)*2.4,r:0});for(const q of tia){q.r+=dt*320;const x=sx+Math.cos(q.a)*(q.r+14),y=cy+Math.sin(q.a)*(q.r+14);if(x<px||Math.abs(y-cy)>20)line([[x-Math.cos(q.a)*12,y-Math.sin(q.a)*12],[x,y]],'#f59e0b',2)}tia=tia.filter(q=>q.r<vh*.55+20);
  ball(sx,cy,w?17:13,'#facc15','','','#1f2937');g.fillStyle='#1f2937';for(let i=0;i<3;i++){const a=Math.PI/2+i*TAU/3,r=w?17:13;g.beginPath();g.arc(sx,cy,r*.82,a-.5,a+.5);g.arc(sx,cy,r*.28,a+.5,a-.5,true);g.fill()}
  box(px,cy-15,pl,30,7,'#cbd5e1','#475569',1.6);box(px-4,cy-12,8,24,3,chop>0?'#fde047':'#e2e8f0','#475569',1.4);T('ống đếm',px+pl/2,cy,{s:13,w:600});
  const mw=w?170:88,mx=W-mw-6;g.beginPath();g.moveTo(px+pl,cy);const kn=clamp((mx-px-pl)*.5,0,30);g.bezierCurveTo(px+pl+kn,cy+kn*1.6,mx-kn,cy+kn*1.6,mx,cy+kn*.5);g.strokeStyle='#334155';g.lineWidth=4;g.stroke();
  box(mx,cy-40,mw,80,9,'#dc2626','#7f1d1d',1.6);box(mx+10,cy-31,mw-20,38,4,'#1f2937','#0f172a',1);T(''+(DE.length<MAX?dang:DE.at(-1)),mx+mw/2,cy-11,{s:26,min:21,w:750,c:'#fca5a5'});T(w?'số tia trong 5 s này':'tia / 5 s',mx+mw/2,cy+24,{s:12,c:'#fff',w:600});
  line([[sx,cy+34],[px,cy+34]],K.ink,1.4);for(const x of[sx,px])line([[x,cy+29],[x,cy+39]],K.ink,1.4);T(kc+' cm',(sx+px)/2,cy+49,{s:13,w:650,halo:true});
  const gx=36,gy=vh+26,gw=W-gx-14,gh=H-gy-28,mx2=Math.max(12,Math.ceil(tb()*1.9/4)*4,...DE),st=mx2>24?10:4,Y=v=>gy+gh-v/mx2*gh,b=gw/MAX;for(let v=0;v<=mx2;v+=st){line([[gx,Y(v)],[gx+gw,Y(v)]],'#e5e9f0',1);T(''+v,gx-6,Y(v),{a:'right',s:12,min:11,c:K.mut})}
  DE.forEach((v,i)=>{if(v)box(gx+i*b+1.5,Y(v),b-3,gy+gh-Y(v),2,'#f59e0b','#b45309',1);else T('0',gx+(i+.5)*b,Y(0)-8,{s:12,min:11,c:K.org,w:700})});if(DE.length<MAX&&dang)box(gx+DE.length*b+1.5,Y(dang),b-3,gy+gh-Y(dang),2,'#fde68a');
  line([[gx,gy+gh],[gx+gw,gy+gh]],K.line,1.6);T('Số tia đếm được trong mỗi 5 s',gx-28,gy-14,{a:'left',s:13,w:600,halo:true});T('các lần đếm liên tiếp',gx+gw,gy+gh+13,{a:'right',s:12,c:K.mut});
  const m=DE.length?DE.reduce((a,x)=>a+x,0)/DE.length:0;if(DE.length>3){line([[gx,Y(m)],[gx+gw,Y(m)]],K.blue,2,[7,5]);T('trung bình '+vn(m,1),gx+gw-4,Y(m)-10,{a:'right',s:13,c:K.blue,w:650,halo:true})}
  say(DE.length<4?'<p>Đoán số tia ở lần đếm tới rồi so với máy. Chu kì bán rã của nguồn rất dài nên nguồn coi như không yếu đi (thời gian chạy nhanh gấp 4).</p>':`<p>Các lần đếm khác nhau, từ <b>${Math.min(...DE)}</b> đến <b>${Math.max(...DE)}</b>, vì phân rã là ngẫu nhiên. ${DE.length<MAX?'Nhưng giá trị trung bình ngày càng ổn định.':'Đưa ống đếm ra xa hoặc lại gần rồi so sánh giá trị trung bình.'}</p>`)}
// ---- carbon-14: gỗ tươi 13,6 phân rã mỗi phút trong 1 g carbon
const H0=13.6,TC=5730,HC=x=>H0*2**(-x/TC),MV=[['Cọc gỗ dưới bùn',3450],['Than củi trong hang',9100],['Mảnh thuyền gỗ',1200],['Khúc gỗ hoá than',14000]].map(([s,a])=>[s,a,Math.round(HC(a)*10)/10]);
let mv=+(Q.get('mv')||0),tuoi=+(Q.get('tuoi')||0);rt.put(tuoi);
function go(x,y,s,gia){const[a,b,c]=gia?['#8a7a68','#5f5245','#4b3f35']:['#b7793f','#f0c98f','#8a5526'];box(x-s*1.5,y-s*.5,s*2.6,s,s*.2,a,c,1.5);for(const k of[-.22,.02,.25])line([[x-s*1.35,y+k*s],[x-s*.2,y+k*s+(gia?3:1)],[x+s*.6,y+k*s]],c,1.1);g.beginPath();g.ellipse(x+s*1.1,y,s*.28,s*.5,0,0,TAU);g.fillStyle=b;g.fill();g.strokeStyle=c;g.lineWidth=1.5;g.stroke();for(const k of[.7,.42,.16]){g.beginPath();g.ellipse(x+s*1.1,y,s*.28*k,s*.5*k,0,0,TAU);g.lineWidth=1;g.stroke()}if(gia)line([[x-s*1.5,y-s*.1],[x-s*1.1,y+s*.06],[x-s*.7,y-s*.04]],'#2b241e',2)}
function c14(W,H,dt){const w=W>560,[ten,ta,hd]=MV[mv],vw=w?W*.32:W,vh=w?H:H*.35;
  [[0,'Gỗ vừa đốn',H0],[1,ten,hd]].forEach(([i,s,h])=>{const x=w?vw*.5:W*(.25+.5*i),y=w?H*(.13+.49*i):vh*.3,z=w?38:27;go(x,y+6,z,i);T(s,x,y-z*.5-8,{s:14,w:650});const by=y+z*.5+(w?22:15);box(x-(w?76:66),by,w?152:132,w?50:42,7,'#1f2937','#0f172a',1.5);T(vn(h,1),x,by+(w?18:15),{s:23,min:18,w:750,c:i?'#fca5a5':'#86efac'});T('phân rã / phút',x,by+(w?38:32),{s:12,c:'#e2e8f0'})});
  if(w)T('đo với 1 g carbon trong mẫu',vw*.5,H-8,{s:12,c:K.mut});
  const gx=w?vw+50:34,gy=w?36:vh+30,gw=W-gx-18,gh=H-gy-38,X=x=>gx+x/20000*gw,Y=v=>gy+gh-v/15*gh,h=HC(tuoi);for(let v=0;v<=15;v+=w?3:5){line([[gx,Y(v)],[gx+gw,Y(v)]],'#e5e9f0',1);T(''+v,gx-6,Y(v),{a:'right',s:12,min:11,c:K.mut})}for(let a=0;a<=20000;a+=5000){line([[X(a),gy],[X(a),gy+gh]],'#e5e9f0',1);T(muoi(a),X(a),gy+gh+12,{s:12,min:11,c:K.mut,a:a===20000?'right':'center'})}
  arrow(gx,gy+gh,gx+gw+10,gy+gh,K.line,1.6);arrow(gx,gy+gh,gx,gy-12,K.line,1.6);T('Phân rã mỗi phút trong 1 g carbon',gx+9,gy-12,{a:'left',s:13,w:600,halo:true});T('tuổi (năm)',gx+gw,gy+gh+28,{a:'right',s:12,c:K.mut});
  line([[gx,Y(hd)],[gx+gw,Y(hd)]],K.red,1.8,[7,5]);T('mẫu đo được '+vn(hd,1),gx+gw,Y(hd)-10,{a:'right',s:13,w:650,c:K.red,halo:true});plot({X,Y},HC,0,20000,K.blue,2.8);
  line([[X(tuoi),gy+gh],[X(tuoi),Y(h)]],'#475569',1.5,[4,4]);const ok=tuoi>0&&Math.abs(h-hd)<.12;ball(X(tuoi),Y(h),8,ok?'#22c55e':'#fff','','',K.blue);T(vn(h,1),X(tuoi)+(tuoi<1500?22:16),Y(h)-15,{s:14,w:700,c:K.blue,halo:true,a:'left'});
  hc=[{x:X(tuoi),y:Y(h),r:40,on:x=>{tuoi=clamp(Math.round((x-gx)/gw*400)*50,0,20000);rt.put(tuoi)}}];
  say(ok?`<p><span class="ok">Đạt: mẫu khoảng ${muoi(Math.round(tuoi/100)*100)} năm tuổi.</span> Khi cây chết, carbon-14 không được bổ sung nữa và cứ 5 730 năm lại giảm một nửa.</p>`:`<p>Kéo tuổi ước tính tới khi điểm trên đường cong <b>gặp vạch đỏ</b> của mẫu. ${tuoi?h>hd?'Mẫu thật phóng xạ yếu hơn thế, nên nó già hơn.':'Mẫu thật phóng xạ mạnh hơn thế, nên nó trẻ hơn.':'Chu kì bán rã của carbon-14 là 5 730 năm.'}</p>`)}
let hc=[];drags(()=>che==='c14'?hc:[]);
start((W,H,dt)=>({mau:tron,dem,c14})[che](W,H,dt));
