/*{"title":"Bảo toàn cơ năng","height":600,"out":66,"label":"Tàu lượn trên đường ray hoặc con lắc, cùng các cột động năng, thế năng và nhiệt"}*/
let mode=Q.get('mode')||'tau',h1=+(Q.get('h1')||16),h2=+(Q.get('h2')||10),ms=Q.get('ms')==='1',a0=+(Q.get('a0')||50),run=false,het='';
const M=500,MU=.06,X1=12,X2=23,X3=33,X4=46,HC=21,ML=.5,DL=1,XB=.05;// tàu 500 kg; con lắc 0,5 kg, dây 1 m
let x=XB,v=0,q=0,E0=0,th=0,om=0,maxH=0;
const half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 calc(167px - 8vw)'),show=(b,...r)=>r.forEach(e=>(e.closest('.f')||e).style.display=b?'':'none');
seg('',[['tau','Tàu lượn'],['cl','Con lắc']],mode,k=>{mode=k;doi()});
seg('Ma sát',[[0,'Không'],[1,'Có']],+ms,k=>{ms=!!k;moi()});
const r1=range('Nơi thả A cao',6,20,1,h1,v=>v+' m',v=>{h1=v;moi()}),r2=range('Đỉnh B cao',3,20,1,h2,v=>v+' m',v=>{h2=v;moi()}),r3=range('Góc kéo lệch',10,60,5,a0,v=>v+'°',v=>{a0=v;moi()});half(r1,r2,r3);
const bT=button('Thả',()=>{moi();run=true;if(!running)$('pause').click()},true);
// độ cao đường ray theo x
const hh=x=>{const P=Math.PI;if(x<=X1)return h1*(1-Math.sin(clamp(x,0,X1)/X1*P/2));if(x<=X2)return h2*(1-Math.cos((x-X1)/(X2-X1)*P))/2;if(x<=X3)return h2*(1+Math.cos((x-X2)/(X3-X2)*P))/2;return HC*(1-Math.cos(Math.min(1,(x-X3)/(X4-X3))*P/2))},dd=x=>(hh(x+.01)-hh(x-.01))/.02;
function moi(){x=XB;v=0;q=0;run=false;het='';E0=M*G*hh(XB);th=a0*Math.PI/180;om=0;maxH=0;if(mode==='cl')E0=ML*G*DL*(1-Math.cos(th))}function doi(){show(mode==='tau',r1,r2);show(mode==='cl',r3);moi()}doi();
function buocTau(T){const n=Math.ceil(T/.002);for(let i=0;i<n&&run;i++){const h=T/n,s=dd(x),c=1/Math.sqrt(1+s*s),f=ms?MU*G*c*Math.sign(v):0,u=v;v+=(-G*s*c-f)*h;
   if(ms&&u*v<0&&Math.abs(s)<MU){v=0;run=false;het='dung'}
   const dx=v*c*h;x+=dx;if(ms)q+=MU*M*G*Math.abs(dx);const K2=2*((E0-q)/M-G*hh(x));if(Math.abs(v)>.4&&K2>0)v=Math.sign(v)*Math.sqrt(K2);if(x<.05){x=.05;v=Math.abs(v)}}}
function buocCL(T){const n=Math.ceil(T/.002);for(let i=0;i<n;i++){const h=T/n;om+=(-G/DL*Math.sin(th)-(ms?.18*om:0))*h;th+=om*h;const E=ML*G*DL*(1-Math.cos(th))+ML*(om*DL)**2/2;if(ms)q=Math.max(q,E0-E);else if(Math.abs(om)>.3)om=Math.sign(om)*Math.sqrt(Math.max(0,2*(E0-ML*G*DL*(1-Math.cos(th)))/ML/DL/DL))}}
let hs=[];drags(()=>hs);
start((W,H,dt)=>{
  if(run)(mode==='tau'?buocTau:buocCL)(dt);
  const wide=W>560,tau=mode==='tau',cw=wide?185:W,ch=wide?H:96,sw=wide?W-cw-8:W,sh=wide?H:H-ch-4;let Wd,Wt;
  if(tau){const s=Math.min((sw-34)/X4,(sh-44)/22.5),ox=(sw-X4*s)/2+6,gy=sh-20,X=u=>ox+u*s,Y=u=>gy-6-u*s*Math.min(1.6,(sh-60)/(22*s));
    ground(2,sw-2,gy);for(let i=1;i<24;i++){const u=i*X4/24,y=Y(hh(u));if(gy-y>9)line([[X(u),y],[X(u),gy]],'#cbd5e1',2)}
    const p=[];for(let u=0;u<=X4;u+=.4)p.push([X(u),Y(hh(u))]);line(p,'#7c8aa0',6);line(p,'#e2e8f0',2);
    line([[X(0),Y(hh(XB))],[X(X4),Y(hh(XB))]],K.vio,1.3,[5,5]);
    for(const[u,nm,h]of[[0,'A',h1],[X2,'B',h2]]){if(u)ball(X(u),Y(hh(u)),5,'#fff','','',K.vio);T(`${nm}: ${h} m`,X(u)+(u?0:-14),Y(h)-(u?18:34),{a:u?'center':'left',s:13,w:650,halo:true})}
    const a=Math.atan2(Y(hh(x+.3))-Y(hh(x-.3)),X(x+.3)-X(x-.3)),k=wide?1:.74;g.save();g.translate(X(x),Y(hh(x)));g.rotate(a);for(const i of[-8,8])ball(i*k,-5*k,4*k,'#1f2937');g.beginPath();g.moveTo(-17*k,-8*k);g.lineTo(-17*k,-23*k);g.lineTo(-12*k,-23*k);g.lineTo(-10*k,-15*k);g.lineTo(9*k,-15*k);g.quadraticCurveTo(18*k,-14*k,18*k,-8*k);g.closePath();g.fillStyle='#ef4444';g.fill();g.strokeStyle='#7f1d1d';g.lineWidth=1.3;g.stroke();for(const i of[-4,5]){box((i-3)*k,-22*k,6*k,8*k,2,'#3b82f6');ball(i*k,-26*k,4.2*k,'#f2c9a1')}g.restore();
    Wt=M*G*hh(x);Wd=Math.max(0,E0-q-Wt);maxH=Math.max(maxH,x);hs=[{x:X(0),y:Y(h1),r:30,on:(_,y)=>{h1=clamp(Math.round((gy-6-y)/(Y(0)-Y(1))),6,20);r1.put(h1);moi()}},{x:X(X2),y:Y(h2),r:30,on:(_,y)=>{h2=clamp(Math.round((gy-6-y)/(Y(0)-Y(1))),3,20);r2.put(h2);moi()}}];
    T(`v = ${vn(Math.sqrt(2*Wd/M),1)} m/s`,sw/2+10,sh>240?14:11,{s:15,w:650,c:K.blue,halo:true})}
  else{const l=Math.min(sh-64,(sw/2-30)/.87),cx=sw/2,cy=Math.max(22,(sh-l)/2-30),X=cx+l*Math.sin(th),Y=cy+l*Math.cos(th),r=wide?15:12;ground(cx-50,cx+50,cy,true);line([[cx,cy],[cx,cy+l+16]],'#cbd5e1',1.4,[4,4]);const A=a0*Math.PI/180;g.beginPath();g.arc(cx,cy,l,Math.PI/2-A,Math.PI/2+A);g.strokeStyle='#cbd5e1';g.lineWidth=1.4;g.setLineDash([4,4]);g.stroke();g.setLineDash([]);
    const yA=cy+l*Math.cos(A);line([[cx-l*Math.sin(A)-24,yA],[cx+l*Math.sin(A)+24,yA]],K.vio,1.3,[5,5]);T('độ cao lúc thả',cx-(W>560?0:0),yA-9,{s:12,c:K.vio,halo:true});line([[cx,cy],[X,Y]],K.ink,2);vec(X,Y,om*DL*Math.cos(th)*l*.2,-om*DL*Math.sin(th)*l*.2,K.blue,'v');ball(X,Y,r,'#fbbf24');ball(cx,cy,3.5,K.ink);
    hs=[{x:X,y:Y,r:32,on:(px,py)=>{a0=clamp(Math.round(Math.abs(Math.atan2(px-cx,py-cy))*36/Math.PI)*5,10,60);r3.put(a0);moi()}}];Wt=ML*G*DL*(1-Math.cos(th));Wd=ML*(om*DL)**2/2;if(!ms)Wd=Math.max(0,E0-Wt)}
  // cột năng lượng
  const top=E0*1.0,D=[['động',Wd,K.blue],['thế',Wt,K.green],['cơ năng',Wd+Wt,K.vio],['nhiệt',Math.max(0,E0-Wd-Wt),K.org]],f=u=>tau?vn(u/1000,0):vn(u,2);
  if(wide){const x0=sw+16,b=gy=>gy,by=H-26,bh=H-66;T(tau?'Năng lượng (kJ)':'Năng lượng (J)',x0+84,10,{s:13,c:K.mut});line([[x0-6,by],[W,by]],K.line,1.6);D.forEach(([n,e,c],i)=>{const w=34,X=x0+i*43,h=bh*Math.min(1,e/top);if(i===2&&0);box(X,by-h,w,h,2,c);T(n,X+w/2,by+13,{s:12,min:11});T(f(e),X+w/2,by-h-9,{s:12,w:650,c,halo:true})});line([[x0-6,by-bh],[W,by-bh]],'#a3afbf',1.2,[4,4])}
  else{const y0=sh+6,x0=56,bw=W-x0-44;D.forEach(([n,e,c],i)=>{const y=y0+i*23,w=bw*Math.min(1,e/top);T(n,x0-6,y+8,{a:'right',s:12});box(x0,y,Math.max(1,w),16,2,c);T(f(e)+(tau?' kJ':' J'),x0+w+5,y+8,{a:'left',s:12,min:11,w:650,c})})}
  const di=run||het||maxH>XB+.1||Math.abs(om)>1e-6;
  say(tau?(!di?`<p>Kéo đỉnh B hoặc nơi thả A, đoán xem tàu có vượt được B không, rồi bấm Thả. Tàu nặng 500 kg, luôn bám ray.</p>`
     :het?`<p><b>Tàu dừng hẳn.</b> Toàn bộ phần cơ năng mất đi đã thành nhiệt ở ray và bánh xe.</p>`
     :maxH<X2&&v<=0?`<p><span class="no">Tàu không vượt được B.</span> ${ms?'Một phần cơ năng đã thành nhiệt nên tàu không lên cao bằng lúc thả.':'Cơ năng chỉ đủ đưa tàu lên cao bằng chỗ thả.'} Hạ B xuống hoặc thả từ chỗ cao hơn.</p>`
     :ms?`<p>Cơ năng giảm dần vì ma sát biến một phần thành nhiệt. Cộng cả bốn loại lại, tổng năng lượng vẫn không đổi.</p>`
     :`<p>${maxH>=X2?'<span class="ok">Tàu đã vượt B!</span> ':''}Xuống dốc, thế năng chuyển thành động năng; lên dốc thì ngược lại. Cột cơ năng không đổi.</p>`)
   :!di?`<p>Kéo quả nặng lệch đi rồi bấm Thả. Nó có lên cao hơn vạch tím ở phía bên kia không?</p>`
   :ms?`<p>Lực cản lấy bớt cơ năng biến thành nhiệt, nên mỗi lần quả nặng lên thấp hơn vạch tím một chút.</p>`:`<p>Quả nặng lên đúng vạch tím rồi quay lại, vì cơ năng không đổi. Ở điểm thấp nhất, động năng lớn nhất nên nó nhanh nhất.</p>`);
});
if(Q.has('t')){run=true;let n=+Q.get('t')/.02;while(n-->0){(mode==='tau'?buocTau:buocCL)(.02);maxH=Math.max(maxH,x)}running=false}
