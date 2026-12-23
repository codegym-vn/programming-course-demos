/*{"title":"Công của một lực","height":600,"out":66,"label":"Xe goòng chạy trên ray, sợi dây kéo xe hợp với đường đi một góc, và đồ thị lực theo quãng đường"}*/
let F=+(Q.get('F')||50),a=+(Q.get('a')||0),s=+(Q.get('s')||0),run=false;const D=10,V=2.5;
if(!Q.has('a'))a=30;
const Fs=()=>{const x=F*Math.cos(a*Math.PI/180);return Math.abs(x)<1e-9?0:x},half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 130px');
const r1=range('Lực kéo F',20,100,10,F,v=>v+' N',v=>F=v),r2=range('Góc α',0,180,15,a,v=>v+'°',v=>a=v);half(r1,r2);
button('Chạy 10 m',()=>{s=0;run=true;if(!running)$('pause').click()},true);button('Về đầu ray',()=>{s=0;run=false});
let hs=[];drags(()=>hs);
start((W,H,dt)=>{
  if(run){s+=V*dt;if(s>=D){s=D;run=false}}
  const wide=W>560,sh=H*.5,gy=sh-26,q=a*Math.PI/180,k=wide?1.15:.8,mg=wide?118:78,X=x=>mg+x/D*(W-2*mg),x=X(s),cy=gy-34*k,ty0=cy-44*k;
  line([[4,gy],[W-4,gy]],'#64748b',4);for(let i=10;i<W-6;i+=22)box(i,gy+3,11,5,1,'#a78057');for(let i=0;i<=D;i+=2)T(i+(i?'':' m'),X(i),gy+18,{s:12,min:11,c:K.mut});
  // xe goòng chở than
  for(let i=-2;i<=2;i++)ball(x+i*12*k,cy-17*k-(i%2?1:5)*k,9*k,'#374151','','','#111827');
  g.beginPath();g.moveTo(x-40*k,cy-17*k);g.lineTo(x+40*k,cy-17*k);g.lineTo(x+30*k,cy+18*k);g.lineTo(x-30*k,cy+18*k);g.closePath();g.fillStyle='#93a7c0';g.fill();g.strokeStyle='#334155';g.lineWidth=1.8;g.stroke();for(const i of[-16,0,16])line([[x+i*1.15*k,cy-14*k],[x+i*.9*k,cy+15*k]],'#6b809b',1.5);
  for(const i of[-18,18]){ball(x+i*k,gy-9*k,8*k,'#475569');ball(x+i*k,gy-9*k,2.5*k,'#e2e8f0')}
  line([[x,cy-22*k],[x,ty0]],'#334155',4);
  const f=Math.min(wide?.92:.52,(ty0-26)/100),tx=x+F*f*Math.cos(q),ty=ty0-F*f*Math.sin(q),C=Fs()>0?'#2563eb':K.org;
  if(a%180&&Fs()){line([[tx,ty],[tx,ty0]],'#94a3b8',1.4,[4,4])}
  if(a%180)vec(x,ty0,Fs()*f,0,C,'F_s',{oy:13,ox:-4*Math.sign(Fs())});vec(x,ty0,tx-x,ty-ty0,K.red,'F');
  if(a>=30&&a<=150){g.beginPath();g.arc(x,ty0,17,-q,0);g.strokeStyle=K.ink;g.lineWidth=1.3;g.stroke();T(a+'°',x+33*Math.cos(q/2),ty0-29*Math.sin(q/2),{s:12,halo:true})}ball(x,ty0,3.5,K.ink);
  const vx=wide?W-118:W-72;arrow(vx,14,vx+(wide?60:40),14,K.mut,2);T('chiều chạy',vx-6,14,{a:'right',s:12,c:K.mut});
  const gy0=sh+26,gh=H-gy0-22,A=axes(46,gy0,W-46-(wide?190:24),gh,{x:[0,D,2],y:[-100,100,50],xl:'s (m)',yl:'F_s (N)'.replace('_s','ₛ')}),Y0=A.Y(0);
  if(s>0){box(A.X(0),Math.min(Y0,A.Y(Fs())),A.X(s)-A.X(0),Math.abs(A.Y(Fs())-Y0),0,Fs()>0?'rgba(37,99,235,.2)':'rgba(180,83,9,.22)');if((Fs()>=25||Fs()<=-70)&&s>3)T(`A = ${vn(Fs()*s,0)} J`,(A.X(0)+A.X(s))/2,(Y0+A.Y(Fs()))/2,{s:14,w:700,halo:true})}
  line([[A.X(0),A.Y(Fs())],[A.X(D),A.Y(Fs())]],C,1.6,[5,4]);if(s)line([[A.X(0),A.Y(Fs())],[A.X(s),A.Y(Fs())]],C,3.2);
  if(wide){const u=W-160;T('A = F·s·cos α',u,gy0+16,{a:'left',s:15,w:650});T(`F·cos α = ${vn(Fs(),0)} N`,u,gy0+42,{a:'left',s:14,c:C});T(`s = ${vn(s,1)} m`,u,gy0+66,{a:'left',s:14});T(`A = ${vn(Fs()*s,0)} J`,u,gy0+92,{a:'left',s:16,w:700})}
  hs=[{x:tx,y:ty,r:32,on:(px,py)=>{a=clamp(Math.round(Math.atan2(Math.max(0,ty0-py),px-x)*12/Math.PI)*15,0,180);F=clamp(Math.round(Math.hypot(px-x,py-ty0)/f/10)*10,20,100);r1.put(F);r2.put(a)}}];
  const J=vn(Fs()*s,0);
  say(!s?`<p>Xe đang có đà chạy sang phải, dây kéo xe với lực F. Bấm Chạy, rồi tìm góc và lực để công sau 10 m đúng bằng 250 J.</p>`
   :s>=D&&Math.abs(Fs()*s-250)<1?`<p><span class="ok">Đúng 250 J!</span> Chỉ thành phần của lực dọc theo đường đi mới sinh công. Thử kéo mạnh hơn mà công vẫn nhỏ hơn xem.</p>`
   :!Fs()?`<p><b>Công bằng 0</b> vì lực vuông góc với đường đi, không có thành phần nào kéo xe tới hay giữ xe lại.</p>`
   :Fs()>0?`<p><b>Công dương</b>, đang là ${J} J: thành phần F<sub>s</sub> cùng chiều chuyển động nên giúp xe chạy. Diện tích tô màu chính là công.</p>`
   :`<p><b>Công âm</b>, đang là ${J} J: thành phần F<sub>s</sub> ngược chiều chuyển động nên cản xe lại.</p>`);
});
if(Q.has('s'))running=false;
