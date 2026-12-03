/*{"title":"Người nhảy dù và vận tốc giới hạn","height":600,"out":70,"label":"Người nhảy dù đang rơi, vectơ trọng lực, lực cản và đồ thị vận tốc theo thời gian"}*/
// Lực cản F = k.v²: không dù k = 0,25 kg/m; dù diện tích A thì k = 0,9.A. Dù phồng dần trong 4 giây.
let m=+(Q.get('m')||70),A=+(Q.get('A')||40),t=0,v=0,y=0,mo=-1,run=false,tr=[[0,0]],old=[];
const K0=.25,KD=()=>.9*A,TM=40,NH=3,DUP=4,kk=()=>mo<0?K0:K0*Math.pow(KD()/K0,clamp((t-mo)/DUP,0,1)),vgh=k=>Math.sqrt(m*G/k),gia=()=>G-kk()*v*v/m;
const half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 130px');
half(range('Khối lượng',50,100,5,m,v=>v+' kg',v=>{m=v;moi()}),range('Cỡ dù',20,50,5,A,v=>v+' m²',v=>{A=v;moi()}));
const bN=button('Nhảy',()=>{if(t>=TM)moi();run=true;if(!running)$('pause').click()},true),bD=button('Bung dù',()=>{if(run&&mo<0)mo=t});
button('Làm lại',()=>moi());
function moi(){if(tr.length>20){old.push(tr);old=old.slice(-2)}t=v=y=0;mo=-1;run=false;tr=[[0,0]]}
function buoc(dt){for(let i=0;i<10&&run;i++){const h=dt/10;v+=gia()*h;y+=v*h;t+=h;if(t>=TM){t=TM;run=false}}if(t-tr[tr.length-1][0]>.12||!run)tr.push([t,v])}
function nguoi(x,y,s,dung){// dung: đang treo dưới dù
  g.lineCap='round';const C='#1e3a8a',D='#f2c9a1';
  if(dung){line([[x-3*s,y+9*s],[x-5*s,y+26*s]],C,5*s);line([[x+3*s,y+9*s],[x+5*s,y+26*s]],C,5*s);line([[x-5*s,y-6*s],[x-11*s,y-21*s]],'#dc6803',4*s);line([[x+5*s,y-6*s],[x+11*s,y-21*s]],'#dc6803',4*s);box(x-6.5*s,y-9*s,13*s,20*s,5*s,'#f59e0b','#92400e',1);ball(x,y-16*s,6*s,D);g.beginPath();g.arc(x,y-17*s,6.3*s,Math.PI,0);g.fillStyle='#dc2626';g.fill()}
  else{line([[x-13*s,y+1*s],[x-24*s,y-4*s],[x-27*s,y-13*s]],'#dc6803',4.5*s);line([[x+13*s,y+1*s],[x+24*s,y-4*s],[x+27*s,y-13*s]],'#dc6803',4.5*s);line([[x-6*s,y+5*s],[x-13*s,y-3*s],[x-12*s,y-17*s]],C,5*s);line([[x+6*s,y+5*s],[x+13*s,y-3*s],[x+12*s,y-17*s]],C,5*s);box(x-14*s,y-6*s,28*s,14*s,7*s,'#f59e0b','#92400e',1);ball(x,y+7*s,7*s,D);g.beginPath();g.arc(x,y+5.5*s,7.3*s,Math.PI,0);g.fillStyle='#dc2626';g.fill();box(x-7*s,y+4*s,14*s,4*s,2*s,'#1f2937')}}
start((W,H,dt)=>{
  if(run)buoc(dt*NH);
  const sw=W>560?W*.42:W*.4,k=W>560?1.25:.85,cx=sw*.46,cy=H*.6,f=mo<0?0:clamp((t-mo)/DUP,0,1);
  const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#bfdcf7');gr.addColorStop(1,'#eaf4fd');box(0,0,sw,H,8,gr);g.save();g.beginPath();g.roundRect(0,0,sw,H,8);g.clip();
  for(let i=0;i<5;i++){const c=((i*97-y*2.2)%(H+80)+H+80)%(H+80)-40,X=sw*[.16,.8,.45,.9,.1][i];g.fillStyle='rgba(255,255,255,.85)';for(const[a,b,r]of[[-13,2,9],[0,-3,13],[14,2,9]]){g.beginPath();g.arc(X+a*k,c+b*k,r*k,0,TAU);g.fill()}}
  if(f>0){const w=(14+(40+A*.45)*f)*k,h=w*.55,ty=cy-(52+52*f)*k;for(const q of[-1,-.5,0,.5,1])line([[cx+q*w,ty],[cx+(q<0?-9:9)*k,cy-20*k]],'#64748b',1);g.beginPath();g.moveTo(cx-w,ty);g.quadraticCurveTo(cx-w*.8,ty-h,cx,ty-h);g.quadraticCurveTo(cx+w*.8,ty-h,cx+w,ty);for(let i=3;i>=0;i--){const a=cx-w+w*i/2;g.quadraticCurveTo(a+w/4,ty-7*f*k,a,ty)}g.fillStyle='#f87171';g.fill();g.strokeStyle='#991b1b';g.lineWidth=1.4;g.stroke()}
  nguoi(cx,cy,k,f>.12);
  const s=(W>560?42:30)/686,Fc=kk()*v*v,cl=Math.min(Fc*s,cy-24);vec(cx,cy,0,m*G*s*1,K.green,'P',{gap:13});vec(cx,cy,0,-cl,K.org,'F_c',{gap:13,ox:16,oy:14});
  g.restore();T(`t = ${vn(t,1)} s`,8,14,{a:'left',s:14,w:650});T(`v = ${vn(v,1)} m/s`,8,32,{a:'left',s:14,w:650,c:K.blue});T(`đã rơi ${Math.round(y)} m`,8,H-12,{a:'left',s:12,c:K.mut});
  const x0=sw+36,B=axes(x0,36,W-x0-22,H-62,{x:[0,TM,W>560?5:10],y:[0,70,10],xl:'t (s)',yl:'v (m/s)'}),P=a=>a.map(q=>[B.X(q[0]),B.Y(q[1])]);
  for(const o of old)line(P(o),'#b6c0ce',2);
  if(mo>=0)line([[B.X(mo),B.Y(0)],[B.X(mo),B.Y(70)]],'#94a3b8',1.3,[4,4]);if(mo>=0)T('bung dù',B.X(mo)+(mo>30?-4:4),B.Y(66),{a:mo>30?'right':'left',s:12,c:K.mut,halo:true});
  line(P(tr.concat([[t,v]])),K.blue,3);ball(B.X(t),B.Y(v),5,K.blue);
  const on=v>1&&Math.abs(gia())<.12&&(mo<0||f>=1);
  if(on){line([[B.X(0),B.Y(v)],[B.X(TM),B.Y(v)]],K.vio,1.4,[6,4])}
  bD.disabled=!run||mo>=0;bN.disabled=run;
  say(!t?`<p>Bấm Nhảy rồi xem vận tốc có tăng mãi không. Sau đó bấm Bung dù và so sánh hai lực. Phim chạy nhanh gấp ${NH} lần.</p>`
   :on?`<p><b>Vận tốc giới hạn khoảng ${vn(v,1)} m/s.</b> Lực cản đã lớn bằng trọng lực (${Math.round(m*G)} N) nên người rơi đều.${t>=TM&&mo<0?' Làm lại và thử bung dù nhé.':''}</p>`
   :f>0&&gia()<0?`<p>Dù làm lực cản (${Math.round(Fc)} N) lớn hơn trọng lực (${Math.round(m*G)} N), nên người vẫn rơi xuống nhưng chậm dần.</p>`
   :t>=TM?`<p>Hết ${TM} giây theo dõi. Làm lại, đổi khối lượng hoặc cỡ dù để so hai đường đồ thị.</p>`
   :`<p>Lực cản ${Math.round(Fc)} N còn nhỏ hơn trọng lực ${Math.round(m*G)} N nên vận tốc vẫn tăng, nhưng tăng chậm dần.</p>`);
});
if(Q.has('t')){const d=+(Q.get('du')||99);run=true;while(run&&t<+Q.get('t')){if(t>=d&&mo<0)mo=t;buoc(.05)}running=false}
