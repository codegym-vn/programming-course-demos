/*{"title":"Chuyển động ném xiên","height":540,"out":72,"label":"Quỹ đạo của quả bóng ném xiên, có vectơ vận tốc và hai thành phần của nó"}*/
let v0=14,a=30,t=0,old=[],run=false,done=false;
const rad=()=>a*Math.PI/180,tm=()=>2*v0*Math.sin(rad())/G,R=()=>v0*v0*Math.sin(2*rad())/G,Hm=()=>(v0*Math.sin(rad()))**2/2/G;
const goal=16;
range('Tốc độ ném',6,16,1,v0,v=>v+' m/s',v=>{v0=v;reset()});
range('Góc ném',15,75,5,a,v=>v+'°',v=>{a=v;reset()});
button('Ném',()=>{if(done||run)keep();t=0;run=true;done=false;running=true},true);
button('Xoá vết',()=>{old=[];reset()});
function keep(){if(!old.some(o=>o[0]===v0&&o[1]===a))old=[...old,[v0,a]].slice(-4)}
function reset(){if(done)old=[...old,last].slice(-4);t=0;run=false;done=false}
let last=[v0,a];
start((W,H,dt)=>{
  const pad=26,gy=H-30,s=Math.min((W-pad*2)/27.5,(gy-34)/13.5),X=x=>pad+x*s,Y=y=>gy-y*s;
  if(run){t+=dt;last=[v0,a];if(t>=tm()){t=tm();run=false;done=true}}
  ground(6,W-6,gy);
  for(let x=0;x<=25;x+=5){line([[X(x),gy],[X(x),gy+5]],K.line,1.5);T(x+(x?'':' m'),X(x),gy+17,{s:12,min:11,c:K.mut})}
  // đích
  box(X(goal)-s*.6,gy-5,s*1.2,5,2,'#b45309');T('đích',X(goal),gy-15,{s:12,c:K.org});
  const path=(v,q,c,w,dash,tt)=>{const A=q*Math.PI/180,p=[],n=48;for(let i=0;i<=n;i++){const k=tt*i/n;p.push([X(v*Math.cos(A)*k),Y(v*Math.sin(A)*k-G*k*k/2)])}line(p,c,w,dash)};
  for(const[v,q]of old){path(v,q,'#b6c0ce',1.6,[4,4],2*v*Math.sin(q*Math.PI/180)/G)}
  if(t)path(v0,a,K.blue,2.5,[],t);
  const vx=v0*Math.cos(rad()),vy=v0*Math.sin(rad())-G*t,bx=X(vx*t),by=Y(v0*Math.sin(rad())*t-G*t*t/2),k=s*.26;
  if(done){line([[X(R()/2),gy],[X(R()/2),Y(Hm())]],K.green,1.6,[5,4]);L('H',X(R()/2)+13,Y(Hm()/2),{c:K.green})}
  if(!done){vec(bx,by,vx*k,0,K.green,'v_x');vec(bx,by,0,-vy*k,K.red,'v_y');vec(bx,by,vx*k,-vy*k,K.blue,t?'v':'v_0')}
  ball(bx,by,Math.max(6,7*U),'#fbbf24');
  say(done?`<p><b>Tầm xa L = ${vn(R(),1)} m, tầm cao H = ${vn(Hm(),1)} m</b>, bay trong ${vn(tm(),2)} s. ${Math.abs(R()-goal)<=.6?'<span class="ok">Trúng đích!</span> Thử tìm một góc khác cũng trúng.':R()<goal?'Bóng rơi trước đích.':'Bóng bay quá đích.'}</p>`
   :run?`<p>v<sub>x</sub> = ${vn(vx,1)} m/s không đổi, v<sub>y</sub> = ${vn(vy,1)} m/s ${vy>0?'đang giảm vì trọng lực kéo xuống.':'hướng xuống và đang lớn dần.'}</p>`
   :`<p>Chọn tốc độ và góc rồi bấm Ném. Hãy làm bóng rơi trúng đích cách chỗ ném ${goal} m. Bỏ qua lực cản, g = 9,8 m/s².</p>`);
});
if(Q.has('t')){t=+Q.get('t');running=false;if(t>=tm()){t=tm();done=true}}
