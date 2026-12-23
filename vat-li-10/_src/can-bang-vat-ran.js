/*{"title":"Cân bằng của vật rắn","height":600,"out":68,"label":"Chiếc thang tựa tường với các lực tác dụng, hoặc vô lăng chịu ngẫu lực"}*/
// Thang đồng chất dài 4 m, nặng 100 N, người nặng 500 N, tường nhẵn.
let mode=Q.get('mode')||'thang',b=+(Q.get('b')||1.2),f=+(Q.get('f')||50)/100,mu=.4,sl=0;const DL=4,PT=100,PN=500;
let F=+(Q.get('F')||3),tay=Q.get('tay')||'hai',x=0,vx=0,ph=0,om=0,t=0,run=false;const RV=.19,MV=1.5,IV=MV*RV*RV*.8,TD=.4;
const half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 130px'),show=(b,...r)=>r.forEach(e=>(e.closest('.f')||e).style.display=b?'':'none');
seg('',[['thang','Thang tựa tường'],['nl','Ngẫu lực']],mode,v=>{mode=v;doi()});
const sM=seg('Nền nhà',[[.4,'Khô'],[.2,'Ướt']],mu,v=>mu=v),r1=range('Chân cách tường',.6,3,.1,b,v=>vn(v,1)+' m',v=>b=v),r2=range('Người leo được',0,100,5,f*100,v=>v+'%',v=>f=v/100);
const sT=seg('Đẩy vô lăng bằng',[['hai','Hai tay'],['mot','Một tay']],tay,v=>{tay=v;moi()}),r3=range('Lực mỗi tay',1,5,.5,F,v=>vn(v,1)+' N',v=>{F=v;moi()}),bD=button('Đẩy',()=>{moi();run=true},true);
half(r1,r2,r3);function moi(){x=vx=ph=om=t=0;run=false}function doi(){show(mode==='thang',sM,r1,r2);show(mode==='nl',sT,r3,bD);moi()}doi();
let hs=[];drags(()=>hs);
const can=(b,f)=>(PT*b/2+PN*f*b)/Math.sqrt(DL*DL-b*b);// lực ma sát cần có = phản lực của tường
function thang(W,H,dt){
  const N1=PT+PN,Fc=can(b,f),Fm=mu*N1,tr=Fc>Fm+.5;sl=tr?Math.min(1,sl+dt*1.1):Math.max(0,sl-dt*4);if(Q.has('tinh'))sl=0;
  const s=Math.min((H-72)/4.05,W/4.7),gy=H-34,wx=W>560?W*.24:34,bb=lerp(b,3.9,sl*sl),h=Math.sqrt(DL*DL-bb*bb),X=q=>wx+q*s,Y=q=>gy-q*s;
  box(0,0,wx,gy,0,'#e7ddd3');for(let y=gy-18,i=0;y>0;y-=18,i++){line([[0,y],[wx,y]],'#cdbfb1',1);for(let q=wx-(i%2?14:30);q>0;q-=32)line([[q,y],[q,y+18]],'#cdbfb1',1)}line([[wx,0],[wx,gy]],'#8a7868',2.5);ground(wx,W-4,gy);if(mu<.3)box(wx+4,gy-3,W-wx-12,4,2,'rgba(59,130,246,.35)');
  // thang nhìn nghiêng: hai thanh hơi lệch và bậc
  const ux=-bb/DL,uy=h/DL,pt=q=>[X(bb+ux*q),Y(uy*q)],nx=uy*4,ny=-ux*4;line([pt(0),pt(DL)],'#b45309',6);line([[pt(0)[0]+nx*2,pt(0)[1]-ny*2+0],[pt(DL)[0]+nx*2,pt(DL)[1]-ny*2]],'#d97706',4);for(let q=.35;q<DL;q+=.42){const p=pt(q);line([[p[0],p[1]],[p[0]+nx*2,p[1]-ny*2]],'#92400e',3)}
  // người đứng trên thang
  const p=pt(f*DL*.94+.06),k=s/72,A=[p[0]+11*k,p[1]],C='#1e3a8a';line([[A[0]+4*k,A[1]-3*k],[A[0]+9*k,A[1]-22*k],[A[0]+7*k,A[1]-38*k]],C,7*k);line([[A[0]-1*k,A[1]-11*k],[A[0]+2*k,A[1]-26*k],[A[0]+7*k,A[1]-38*k]],C,6*k);box(A[0]-1*k,A[1]-68*k,16*k,33*k,7*k,'#f59e0b','#92400e',1);line([[A[0]+6*k,A[1]-62*k],[A[0]-4*k,A[1]-52*k],[A[0]-14*k,A[1]-56*k]],'#f2c9a1',4.5*k);ball(A[0]+7*k,A[1]-78*k,9*k,'#f2c9a1');g.beginPath();g.arc(A[0]+7*k,A[1]-80*k,9.6*k,Math.PI,0);g.fillStyle='#facc15';g.fill();line([[A[0]-5*k,A[1]-80*k],[A[0]+17*k,A[1]-80*k]],'#ca8a04',2);
  if(sl<.05){const kk=s*1.15/600,c=pt(DL/2),o=pt(0),e=pt(DL),q=pt(f*DL);vec(o[0],o[1],0,-N1*kk,K.line,'N_1',{ox:10,oy:6});vec(e[0],e[1],Math.max(Fc*kk,0),0,K.line,'N_2',{ox:-16,oy:-15});vec(o[0],o[1],-Fc*kk,0,K.org,'F_ms',{oy:-14,ox:10});vec(c[0],c[1],0,PT*kk,K.green,'P_1',{ox:-13,oy:-8});vec(A[0]+3*k,q[1],0,PN*kk,K.green,'P_2',{ox:14,oy:-10});ball(o[0],o[1],3,K.ink)}
  T('tường rất nhẵn',4,H-11,{a:'left',s:12,c:K.mut});const bx=W>560?W-236:W-168,bw=W>560?170:122,M=Math.max(400,Fm);T('Lực ma sát',bx,14,{a:'left',s:14,w:650});[['cần',Fc,tr?K.red:K.org],['tối đa',Fm,K.mut]].forEach(([n,v,c],i)=>{const y=26+i*22;box(bx,y,bw*Math.min(v/500,1),15,3,c);T(`${n} ${Math.round(v)} N`,bx+Math.min(v/500,1)*bw+(v>260?-6:6),y+8,{a:v>260?'right':'left',s:12,c:v>260?'#fff':K.ink,w:600})});
  hs=[{x:X(b),y:gy,r:34,on:x=>{b=clamp(Math.round((x-wx)/s*10)/10,.6,3);r1.put(b)}},{x:A[0],y:A[1]-30*k,r:34,on:(x,y)=>{f=clamp(Math.round((gy-y-30*k)/(s*Math.sqrt(DL*DL-b*b))*20)/20,0,1);r2.put(f*100)}}];
  say(tr?`<p><span class="no">Thang trượt!</span> Muốn đứng yên phải có lực ma sát ${Math.round(Fc)} N, mà nền chỉ giữ được tối đa ${Math.round(Fm)} N. Kéo chân thang lại gần tường.</p>`
   :f>=1?`<p><span class="ok">Lên tới đỉnh an toàn.</span> Chân thang càng gần tường, moment của trọng lực càng nhỏ. Đẩy chân thang ra xa xem tới đâu thì trượt.</p>`
   :`<p>Thang cân bằng vì các lực triệt tiêu nhau và các moment cũng vậy. Cho người leo dần lên đỉnh: lực ma sát cần có đổi ra sao?</p>`)}
function nl(W,H,dt){
  const s=tay==='hai'?Math.min(H/.8,W/.72):Math.min(H/.85,W/1.1),x0=tay==='hai'?W/2:Math.max(RV*s+16,W*.25),cy=H*.53,hai=tay==='hai';
  if(run){const h=dt/4;for(let i=0;i<4;i++){t+=h;if(t<TD){om+=F*RV*(hai?2:Math.cos(ph))/IV*h;if(!hai)vx+=F/MV*h}x+=vx*h;ph+=om*h}if(x0+x*s>W-RV*s-12||t>6)run=false}
  box(2,24,W-4,H-30,10,'#f1f5f9','#cbd5e1',1.4);T('Vô lăng tháo rời, đặt trên mặt bàn rất trơn, nhìn từ trên xuống',W/2,11,{s:13,min:11,c:K.mut});
  const cx=x0+x*s,r=RV*s;line([[x0,cy],[cx,cy]],'#94a3b8',1.5,[5,4]);if(x>.01)ball(x0,cy,4,'#94a3b8');
  g.save();g.translate(cx,cy);g.rotate(ph);g.beginPath();g.arc(0,0,r,0,TAU);g.strokeStyle='#1f2937';g.lineWidth=r*.17;g.stroke();g.strokeStyle='#475569';g.lineWidth=r*.05;g.stroke();for(const q of[Math.PI/2,Math.PI*1.13,Math.PI*1.87])line([[0,0],[r*.93*Math.cos(q),r*.93*Math.sin(q)]],'#334155',r*.15);box(-r*.3,-r*.2,r*.6,r*.42,r*.14,'#334155','#0f172a',1.4);box(-r*.05,-r*1.07,r*.1,r*.15,2,'#facc15');g.restore();ball(cx,cy,4,'#fff');
  if(t<TD){const k=Math.min(17,r*.2),a=[cx+r*Math.sin(ph),cy-r*Math.cos(ph)],c=[cx-r*Math.sin(ph),cy+r*Math.cos(ph)],tb=([x,y])=>{ball(x,y,8,'#f2c9a1')};tb(a);/* hai tay: lực theo phương tiếp tuyến nên d luôn bằng đường kính */const co=hai?Math.cos(ph):1,si=hai?Math.sin(ph):0;vec(a[0],a[1],F*k*co,F*k*si,K.red,hai?'F_1':'F');if(hai){tb(c);vec(c[0],c[1],-F*k*co,-F*k*si,K.red,'F_2');const w=r+18,P=(u,v)=>[cx+u*co-v*si,cy+u*si+v*co];line([P(-w-5,-r),P(-w+5,-r)],K.vio,1.6);line([P(-w-5,r),P(-w+5,r)],K.vio,1.6);line([P(-w,-r),P(-w,r)],K.vio,1.6);const q=P(-w-12,-8);L('d',q[0],q[1],{c:K.vio})}}
  if(hai)T(`M = F·d = ${vn(F,1)} × ${vn(2*RV,2)} = ${vn(F*2*RV,2)} N·m`,W/2,H-18,{s:14,w:650});
  say(!run&&!t?`<p>${hai?'Hai lực ngược chiều, bằng nhau, có giá song song tạo thành ngẫu lực.':'Chỉ một tay đẩy vào vành.'} Bấm Đẩy và nhìn tâm vô lăng: nó có dời chỗ không?</p>`
   :hai?`<p>Vô lăng quay mà tâm đứng yên: hợp lực bằng 0 nhưng moment của ngẫu lực khác 0. Thử đẩy bằng một tay để so sánh.</p>`:`<p>Một lực vừa làm vô lăng quay, vừa đẩy tâm đi vì hợp lực khác 0. Muốn chỉ quay tại chỗ phải có hai lực.</p>`)}
start((W,H,_,dt)=>(mode==='thang'?thang:nl)(W,H,dt),{noPause:true});
if(Q.has('t')){run=true;const T0=+Q.get('t');while(t<T0){const h=.002;t+=h;if(t<TD){om+=F*RV*(tay==='hai'?2:Math.cos(ph))/IV*h;if(tay!=='hai')vx+=F/MV*h}x+=vx*h;ph+=om*h}run=false}
