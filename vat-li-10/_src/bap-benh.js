/*{"title":"Moment lực: bập bênh và cờ lê","height":540,"out":66,"label":"Hai người ngồi trên bập bênh hoặc cờ lê vặn ốc, có cánh tay đòn và moment lực"}*/
let mode=Q.get('mode')||'bb',m1=60,d1=+(Q.get('d1')||1),m2=+(Q.get('m2')||30),d2=+(Q.get('d2')||1.5),th=0,F=+(Q.get('F')||60),al=+(Q.get('al')||40),ph=0;
const half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 130px'),show=(b,...r)=>r.forEach(e=>e.closest('.f').style.display=b?'':'none');
const LC=.3,MOC=15;// cờ lê dài 0,3 m; ốc cần 15 N.m
seg('',[['bb','Bập bênh'],['cl','Cờ lê']],mode,v=>{mode=v;doi()});
const r1=range('Bố ngồi cách trục',.5,2,.1,d1,v=>vn(v,1)+' m',v=>d1=v),r2=range('Con ngồi cách trục',.5,2,.1,d2,v=>vn(v,1)+' m',v=>d2=v),r3=range('Khối lượng con',20,50,5,m2,v=>v+' kg',v=>m2=v),
 r4=range('Lực F',20,100,5,F,v=>v+' N',v=>F=v),r5=range('Góc giữa lực và cán',0,180,5,al,v=>v+'°',v=>al=v);
half(r1,r2,r3,r4,r5);function doi(){show(mode==='bb',r1,r2,r3);show(mode==='cl',r4,r5)}doi();
let hs=[];drags(()=>hs);
function ngoi(x,y,s,ao,dir){// ngồi trên ván tại (x,y), mặt hướng vào trục
  line([[x,y-5*s],[x+dir*17*s,y-6*s],[x+dir*19*s,y+13*s]],'#334155',8*s);line([[x+dir*18*s,y+14*s],[x+dir*25*s,y+14*s]],'#1f2937',4.5*s);
  box(x-8*s,y-39*s,16*s,38*s,7*s,ao,'rgba(31,41,55,.5)',1);line([[x,y-31*s],[x+dir*11*s,y-20*s],[x+dir*23*s,y-21*s]],'#f2c9a1',5*s);
  ball(x+dir*1*s,y-50*s,10.5*s,'#f2c9a1');g.beginPath();g.arc(x,y-52*s,11*s,Math.PI*(dir>0?.85:.95),Math.PI*(dir>0?2.02:2.15));g.fillStyle='#3b2a20';g.fill();ball(x+dir*6*s,y-50*s,1.2*s,K.ink);
  line([[x+dir*25*s,y+1*s],[x+dir*25*s,y-21*s]],'#475569',3*s)}
function bb(W,H,dt){
  const s=Math.min((W-36)/4.7,150),gy=H-52,hp=s*.56,cx=W/2,py=gy-hp,M1=m1*G*d1,M2=m2*G*d2,cb=Math.abs(M1-M2)<1,mx=Math.asin(Math.min(.9,hp/(2.25*s)))*.93,goal=cb?0:M1>M2?-mx:mx;
  th+=(goal-th)*Math.min(1,dt*3);if(Q.has('tinh'))th=goal;
  const c=Math.cos(th),n=Math.sin(th);ground(4,W-4,gy);
  g.beginPath();g.moveTo(cx,py+2);g.lineTo(cx-hp*.42,gy);g.lineTo(cx+hp*.42,gy);g.closePath();g.fillStyle='#94a3b8';g.fill();g.strokeStyle=K.line;g.lineWidth=1.6;g.stroke();
  g.save();g.translate(cx,py);g.rotate(th);box(-2.25*s,-5,4.5*s,10,4,'#f59e0b','#92400e',1.5);for(let i=-20;i<=20;i+=5)if(i)line([[i/10*s,-4],[i/10*s,4]],'#92400e',1.2);
  const k=s/122*(W>560?1:1.45);ngoi(-d1*s,-5,k*1.18,'#3b82f6',1);ngoi(d2*s,-5,k*(.62+m2/120),'#f472b6',-1);g.restore();ball(cx,py,5,'#e2e8f0');
  const q=(d,sg)=>[cx+sg*d*s*c,py+sg*d*s*n],A=q(d1,-1),B=q(d2,1),f=(W>560?62:36)/588;
  vec(A[0],A[1],0,m1*G*f,K.green,'P_1',{ox:-15,oy:-15});vec(B[0],B[1],0,m2*G*f,K.green,'P_2',{ox:W>560?16:14,oy:-17});
  const dim=(x,t)=>{const y=gy+27;line([[x,gy+10],[x,gy+33]],'#94a3b8',1.2);arrow((x+cx)/2,y,x,y,K.vio,1.6);arrow((x+cx)/2,y,cx,y,K.vio,1.6);T(t,(x+cx)/2,y+(W>560?14:13),{s:13,c:K.vio,halo:true})};line([[cx,gy+10],[cx,gy+33]],'#94a3b8',1.2);dim(A[0],`d₁ = ${vn(d1,1)} m`);dim(B[0],`d₂ = ${vn(d2,1)} m`);
  const sm=W>560?14:13,w=W>560?190:146;box(6,4,w,46,8,M1>M2+1?'#dbeafe':'#f1f5f9');box(W-6-w,4,w,46,8,M2>M1+1?'#fce7f3':'#f1f5f9');
  T('Bố 60 kg',14,17,{a:'left',s:sm,w:650});T(`M₁ = ${Math.round(M1)} N·m`,14,37,{a:'left',s:sm});T(`Con ${m2} kg`,W-14,17,{a:'right',s:sm,w:650});T(`M₂ = ${Math.round(M2)} N·m`,W-14,37,{a:'right',s:sm});
  hs=[{x:A[0],y:A[1]-25,r:40,on:x=>{d1=clamp(Math.round((cx-x)/s*10)/10,.5,2);r1.put(d1)}},{x:B[0],y:B[1]-25,r:40,on:x=>{d2=clamp(Math.round((x-cx)/s*10)/10,.5,2);r2.put(d2)}}];
  say(cb?`<p><span class="ok">Cân bằng!</span> Người nhẹ ngồi xa trục nên hai moment bằng nhau: ${Math.round(M1)} N·m. Đổi khối lượng con rồi tìm lại chỗ ngồi.</p>`
   :M1>M2?`<p>Bên bố hạ xuống vì moment M<sub>1</sub> lớn hơn. Hãy đổi chỗ ngồi để bập bênh cân bằng.</p>`:`<p>Con nhẹ hơn mà bên con vẫn hạ xuống, vì cánh tay đòn d<sub>2</sub> dài làm moment M<sub>2</sub> lớn hơn. Hãy làm bập bênh cân bằng.</p>`)}
function cl(W,H,dt){
  const a=al*Math.PI/180,d=LC*Math.sin(a),M=F*d,q=M>=MOC-1e-6;ph+=((q?.42:0)-ph)*Math.min(1,dt*2.5);if(Q.has('tinh'))ph=q?.42:0;
  const wide=W>560,Lp=Math.min(wide?310:W*.5,H*.8),ox=wide?W*.28:74,oy=H*.47,co=Math.cos(ph),si=Math.sin(ph),R=(x,y)=>[ox+x*co-y*si,oy+x*si+y*co],k=Math.min(1.1,(H*.36)/100)*(wide?1:.9);
  // tấm gỗ + ốc + cờ lê
  box(ox-38,oy-50,76,100,8,'#ead3b0','#b08a5c',1.4);g.save();g.translate(ox,oy);g.rotate(ph);
  g.beginPath();g.moveTo(14,-9);g.lineTo(Lp-12,-8);g.arc(Lp-6,0,10,-1.9,1.9);g.lineTo(14,9);g.closePath();g.fillStyle='#cbd5e1';g.fill();g.strokeStyle=K.line;g.lineWidth=1.6;g.stroke();
  g.beginPath();g.arc(0,0,27,.35,TAU-.35);g.lineTo(0,0);g.closePath();g.fillStyle='#cbd5e1';g.fill();g.beginPath();g.arc(0,0,27,0,TAU);g.fill();g.stroke();
  g.beginPath();for(let i=0;i<6;i++)g.lineTo(15*Math.cos(i*Math.PI/3),15*Math.sin(i*Math.PI/3));g.closePath();g.fillStyle='#64748b';g.fill();g.stroke();g.restore();
  const E=R(Lp-6,0),fx=Math.cos(a),fy=Math.sin(a),D=R(0,0),Lq=Lp-6,ft=R(Lq*fy*fy,-Lq*fx*fy),tip=R(Lq+F*k*fx,F*k*fy);
  const g1=R(Lq-fx*2000,-fy*2000),g2=R(Lq+fx*2000,fy*2000);line([g1,g2],'#a3afbf',1.4,[6,5]);
  if(d>.005){line([D,ft],K.vio,3);const ux=(D[0]-ft[0]),uy=(D[1]-ft[1]),u=Math.hypot(ux,uy),e=[ux/u*9,uy/u*9],s0=fx>0?1:-1,w=R(Lq*fy*fy+9*s0*fx,-Lq*fx*fy+9*s0*fy),wv=[w[0]-ft[0],w[1]-ft[1]];if(u>22)line([[ft[0]+e[0],ft[1]+e[1]],[ft[0]+e[0]+wv[0],ft[1]+e[1]+wv[1]],w],K.vio,1.4);
    const px=lerp(D[0],ft[0],.55),py=lerp(D[1],ft[1],.55),up=al>90?1:-1;L('d',px+(al>70&&al<110?0:-13),py+(al>70&&al<110?-22:up*12),{c:K.vio})}
  vec(E[0],E[1],tip[0]-E[0],tip[1]-E[1],K.red,tip[0]>W-26?'':'F');if(tip[0]>W-26)L('F',Math.min(tip[0],W-14)-6,tip[1]-17,{c:K.red,v:true});ball(E[0],E[1],3.5,K.ink);ball(ox,oy,3,'#fff');
  T(`M = F·d = ${F} N × ${vn(d,2)} m = ${vn(M,1)} N·m`,W/2,16,{s:15,w:650,c:q?K.green:K.ink,halo:true});
  hs=[{x:tip[0],y:tip[1],r:30,on:(x,y)=>{const u=(x-ox)*co+(y-oy)*si-Lq,v=-(x-ox)*si+(y-oy)*co;al=clamp(Math.round(Math.atan2(Math.max(0,v),u)*180/Math.PI/5)*5,0,180);F=clamp(Math.round(Math.hypot(u,v)/k/5)*5,20,100);r4.put(F);r5.put(al)}}];
  say(q?`<p><span class="ok">Ốc quay!</span> Moment đạt ${vn(M,1)} N·m, ốc này chỉ cần ${MOC} N·m. Giảm lực dần: góc nào vặn được bằng lực nhỏ nhất?</p>`
   :al===0||al===180?`<p>Lực hướng dọc theo cán, giá của lực đi qua ốc nên cánh tay đòn bằng 0. Kéo mạnh mấy ốc cũng không quay.</p>`
   :`<p>Ốc cần moment ${MOC} N·m mới quay, hiện mới có ${vn(M,1)} N·m. ${al===90?'Cánh tay đòn đã dài nhất, hãy tăng lực.':`Giữ nguyên lực ${F} N, hãy đổi góc để cánh tay đòn d dài ra.`}</p>`)}
start((W,H,_,dt)=>(mode==='bb'?bb:cl)(W,H,dt),{noPause:true});
