/*{"title":"Năng lượng trong dao động điều hoà","height":620,"out":66,"label":"Con lắc lò xo nằm ngang, cột động năng, thế năng và đồ thị năng lượng"}*/
// k = 20 N/m; A tính bằng cm; năng lượng tính bằng mJ: W = 1/2 k x^2. mode=x | t; nv = số thứ tự nhiệm vụ
const half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 130px'),show=(b,...r)=>r.forEach(e=>(e.closest('.f')||e).style.display=b?'':'none');
const kk=20,E=x=>.5*kk*x*x*1e-4*1e3,CD=K.green,CT='#b45309';let mode=Q.get('mode')==='t'?'t':'x',A=10,p=Q.has('x')?Math.acos(+Q.get('x')/10)/TAU:Q.has('t')?+Q.get('t')/24:.07,cham=Q.has('x')||Q.has('t'); // p: phần chu kì đã qua, x = A cos(2πp)
const gan=(a,b)=>Math.abs(a-b)<.028;
// nhiệm vụ: điều kiện theo tỉ lệ thế năng/cơ năng f (và p nếu theo thời gian)
const NV={x:[[f=>gan(f,.5),'động năng bằng thế năng','Mỗi dạng chiếm nửa cơ năng, nên x² = A²/2 và |x| = A/√2 ≈ 0,71A, không phải A/2.'],[f=>gan(f,.25),'động năng gấp 3 thế năng','Thế năng chiếm 1/4 cơ năng, nên x² = A²/4 và |x| = A/2.'],[f=>gan(f,.75),'thế năng gấp 3 động năng','Thế năng chiếm 3/4 cơ năng, nên |x| = A√3/2 ≈ 0,87A.']],
 t:[[(f,p)=>p<.2&&gan(f,.5),'lúc đầu tiên động năng bằng thế năng','Từ biên, sau T/8 thì hai năng lượng bằng nhau. Hai đường còn cắt nhau thêm 3 lần trong một chu kì, cách đều T/4.'],[(f,p)=>p<.3&&f<.01,'lúc đầu tiên thế năng bằng 0','Sau T/4 vật từ biên về vị trí cân bằng, toàn bộ cơ năng là động năng.'],[(f,p)=>Math.abs(p-.5)<.02,'lúc thế năng cực đại trở lại lần đầu','Chỉ sau T/2, vì ở cả hai biên thế năng đều cực đại. Năng lượng biến thiên với chu kì T/2.']]};
let iv=clamp(+(Q.get('nv')||0),0,2);
seg('Đồ thị năng lượng',[['x','Theo li độ'],['t','Theo thời gian']],mode,v=>{mode=v;iv=0;doi()});
button('Nhiệm vụ khác',()=>{iv=(iv+1)%3;cham=false});
const stop=()=>{cham=true;if(running)$('pause').click()};
const ts=q=>{const k=(a,b)=>b?k(b,a%b):a,u=k(q,24)||24,a=q/u,b=24/u;return!q?'0':(a===1?'':a)+'T'+(b===1?'':'/'+b)};
const rx=range('Li độ x',-10,10,.1,0,v=>vn(v,1)+' cm',v=>{stop();datX(v)}),rA=range('Biên độ A',5,10,1,A,v=>v+' cm',v=>{const c=Math.cos(TAU*p);A=v;rx.put(A*c)}),rt=range('Thời điểm t',0,24,1,0,ts,v=>{stop();p=v/24});half(rx,rA);
function datX(v){v=clamp(v,-A,A);p=Math.acos(v/A)/TAU;rx.put(Math.round(v*10)/10)}
function doi(){show(mode==='x',rx,rA);show(mode==='t',rt)}
let hs=[];drags(()=>hs);
start((W,H,dt)=>{if(dt){p=(p+dt/4.5)%1;cham=false;rx.put(Math.round(A*Math.cos(TAU*p)*10)/10);rt.put(Math.round(p*24))}
  const wide=W>560,x=A*Math.cos(TAU*p),Wt=E(x),W0=E(A),Wd=W0-Wt,f=Wt/W0,gy=60,s=(wide?150:84)/10,cx=W/2+(wide?30:26),px=cx+x*s,wl=wide?50:6,y=gy-19;
  line([[wl,gy],[cx+10*s+34,gy]],K.line,2.5);line([[wl,gy],[wl,gy-44]],K.line,3.5);spring(wl,y,px-20,y,9,wide?16:10);
  for(const[q,n]of[[-A,'−A'],[0,'O'],[A,'A']]){line([[cx+q*s,gy],[cx+q*s,gy+6]],K.line,1.6);T(n,cx+q*s,gy+16,{s:12,c:K.mut})}
  const gr=g.createLinearGradient(0,gy-38,0,gy);gr.addColorStop(0,'#dbeafe');gr.addColorStop(1,'#93c5fd');box(px-20,gy-37,40,36,5,gr,'#1e3a8a',1.5);
  hs=mode==='x'?[{x:px,y,r:34,on:u=>{stop();datX(Math.round((u-cx)/s*10)/10)}}]:[];
  // cột năng lượng
  const top=gy+62,bot=H-26,ky=(bot-top)/100,bw=wide?46:30,b0=wide?34:12,gap=wide?24:12;
  [['Wđ',Wd,CD],['Wt',Wt,CT]].forEach(([n,v,c],i)=>{const X=b0+i*(bw+gap);box(X,bot-v*ky,bw,Math.max(v*ky,.5),0,c);T(n,X+bw/2,bot+13,{w:700,s:14,c});T(vn(v,0),X+bw/2,bot-v*ky-10,{s:13,w:650,c,halo:true})});
  const be=b0+2*bw+gap+8;line([[b0-8,bot],[be,bot]],K.line,2);line([[b0-8,bot-W0*ky],[be,bot-W0*ky]],K.ink,1.6,[5,4]);T(wide?`cơ năng ${vn(W0,0)} mJ`:`W = ${vn(W0,0)}`,(b0+be)/2-4,top-(wide?26:26),{s:13,w:650});
  // đồ thị
  const gx=be+(wide?66:40),gw=W-gx-(wide?34:18),byx=mode==='x',X=v=>byx?gx+(v+10)/20*gw:gx+v*gw,Y=v=>bot-v*ky;
  for(const v of[0,50,100]){line([[gx,Y(v)],[gx+gw,Y(v)]],'#e5e9f0',1);T(v+'',gx-6,Y(v),{s:12,min:11,a:'right',c:K.mut})}
  for(const[v,n]of byx?[[-10,'−10'],[-5,'−5'],[0,'0'],[5,'5'],[10,'10']]:[[0,'0'],[.25,'T/4'],[.5,'T/2'],[.75,'3T/4'],[1,'T']]){line([[X(v),top],[X(v),bot]],'#e5e9f0',1);T(n,X(v),bot+12,{s:12,min:11,c:K.mut})}
  const ax=byx?X(0):gx;arrow(gx-4,bot,gx+gw+14,bot,K.line,1.6);arrow(ax,bot+2,ax,top-18,K.line,1.6);T('W (mJ)',ax+10,top-17,{s:13,a:'left',halo:true});const tr=byx?'x (cm)':'t';
  const ve=(F,c,dash)=>{const q=[];for(let i=0;i<=120;i++){const u=i/120,v=byx?lerp(-A,A,u):u;q.push([X(v),Y(F(byx?v:A*Math.cos(TAU*u)))])}line(q,c,2.8,dash)};
  ve(()=>W0,K.ink,[6,5]);ve(v=>W0-E(v),CD);ve(E,CT);T(tr,gx+gw+(wide?30:16),bot-13,{s:13,a:'right',halo:true});const u=X(byx?x:p);line([[u,bot],[u,Y(W0)]],'#94a3b8',1.5);ball(u,Y(Wd),5.5,CD);ball(u,Y(Wt),5.5,CT);
  const[fn,de,gt]=NV[mode][iv],ok=cham&&fn(f,p);
  say(ok?`<p><span class="ok">Đúng.</span> ${gt}</p>`:`<p>${byx?'Kéo vật tới nơi':'Kéo thanh thời điểm tới'} <b>${de}</b>. ${!cham?'Cơ năng không đổi vì bỏ qua ma sát, chỉ chia lại giữa hai cột.':f>.99?'Ở biên vật dừng lại, toàn bộ là thế năng.':f<.01?'Qua vị trí cân bằng vật nhanh nhất, toàn bộ là động năng.':`Thế năng đang chiếm ${vn(f*100,0)}% cơ năng.`}</p>`)
});doi();rx.put(Math.round(A*Math.cos(TAU*p)*10)/10);rt.put(Math.round(p*24));
if(Q.has('x')||Q.has('t'))running=false;
