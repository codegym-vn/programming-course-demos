/*{"title":"Lực hướng tâm","height":610,"out":68,"label":"Quả bóng quay bằng dây nhìn từ trên, hoặc ô tô vào cua, với lực hướng về tâm"}*/
let mode=Q.get('mode')||'day',v=+(Q.get('v')||2),r=+(Q.get('r')||1.2),m=+(Q.get('m')||.4),fi=+(Q.get('fi')||.5),cat=null,tc=0;
let vx=+(Q.get('vx')||40),R=+(Q.get('R')||40),mu=+(Q.get('mu')||.7),s=0,run=false,het=false,dt0=0;const MX=1200;
const half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 125px'),show=(b,...r)=>r.forEach(e=>(e.closest('.f')||e).style.display=b?'':'none');
seg('',[['day','Quay bằng dây'],['xe','Ô tô vào cua']],mode,k=>{mode=k;doi()});
const sM=seg('Mặt đường',[[.7,'Khô'],[.5,'Ướt'],[.1,'Băng']],mu,k=>{mu=k;moi()}),a1=range('Tốc độ v',1,4,.5,v,q=>vn(q,1)+' m/s',q=>v=q),a2=range('Bán kính r',.8,1.5,.1,r,q=>vn(q,1)+' m',q=>r=q),a3=range('Khối lượng m',.1,.4,.1,m,q=>vn(q,1)+' kg',q=>m=q),
 b1=range('Tốc độ xe',10,80,5,vx,q=>q+' km/h',q=>{vx=q;moi()}),b2=range('Bán kính cua',20,60,5,R,q=>q+' m',q=>{R=q;moi()});half(a1,a2,a3,b1,b2);
const bC=button('Thả dây',()=>{if(cat)cat=null;else{cat=[r*Math.cos(fi),r*Math.sin(fi),-Math.sin(fi)*v,Math.cos(fi)*v];tc=0}},true),bX=button('Vào cua',()=>{moi();run=true;if(!running)$('pause').click()},true);
function moi(){s=0;run=het=false}function doi(){cat=null;show(mode==='day',a1,a2,a3,bC);show(mode==='xe',sM,b1,b2,bX);moi()}doi();
const Fht=()=>m*v*v/r,V=()=>vx/3.6,can=()=>MX*V()**2/R,co=()=>mu*MX*G,truot=()=>can()>co(),Rt=()=>truot()?V()**2/(mu*G):R;// bán kính quỹ đạo khi trượt
function day(W,H,dt){
  const wide=W>560,S=Math.min((H-30)/3.2,W/3.5),cx=wide?W*.4:W/2,cy=H/2+(wide?0:8),X=q=>cx+q*S,Y=q=>cy-q*S;
  g.beginPath();g.arc(cx,cy,r*S,0,TAU);g.strokeStyle='#a3afbf';g.lineWidth=1.6;g.setLineDash([5,5]);g.stroke();g.setLineDash([]);
  if(cat)tc+=dt;else fi+=v/r*dt;const F=Fht(),p=cat?[cat[0]+cat[2]*tc,cat[1]+cat[3]*tc]:[r*Math.cos(fi),r*Math.sin(fi)],u=cat?[cat[2],cat[3]]:[-Math.sin(fi)*v,Math.cos(fi)*v],x=X(p[0]),y=Y(p[1]);
  // tay cầm dây ở tâm
  if(cat){line([[X(cat[0]),Y(cat[1])],[x,y]],K.blue,1.6,[5,4]);ball(X(cat[0]),Y(cat[1]),4,'#94a3b8');line([[cx,cy],[cx+14,cy-13],[cx+7,cy-24],[cx+22,cy-34]],'#8a5a33',1.8)}else line([[cx,cy],[x,y]],'#8a5a33',2.2);
  ball(cx,cy,10,'#f2c9a1');if(cat||F*.11<r*.62)T('tay giữ dây',cx,cy+22,{s:12,min:11,c:K.mut,halo:true});
  const kv=S*.2,kf=F*S*.11;ball(x,y,7+m*14,'#fbbf24');vec(x,y,u[0]*kv,-u[1]*kv,K.blue,'v');if(!cat)vec(x,y,-Math.cos(fi)*kf,Math.sin(fi)*kf,K.red,'T',{ox:-Math.sin(fi)*13,oy:-Math.cos(fi)*13-2});
  const t=cat?'lực căng T = 0':`T = m·v² : r = ${vn(F,1)} N`;T(t,wide?W-14:W/2,14,{a:wide?'right':'center',s:16,w:700,c:K.red,halo:true});T('mặt bàn trơn, nhìn từ trên',wide?W-14:W/2,wide?38:H-9,{a:wide?'right':'center',s:12,min:11,c:K.mut,halo:true});
  bC.textContent=cat?'Nối lại dây':'Thả dây';
  say(cat?`<p>Không còn lực căng kéo về tâm, quả bóng đi thẳng theo tiếp tuyến. Nó không bay ra theo phương bán kính.</p>`
   :`<p>Dây kéo bóng về tâm với lực ${vn(F,1)} N, nhờ vậy vận tốc đổi hướng liên tục. Tăng v gấp đôi: lực căng tăng mấy lần? Rồi đoán hướng bay khi thả dây.</p>`)}
function oto(x,y,a,k){g.save();g.translate(x,y);g.rotate(a);for(const[i,j]of[[-11,-9],[11,-9],[-11,9],[11,9]])box((i-4)*k,(j-2)*k,8*k,4*k,1,'#111827');box(-19*k,-9*k,38*k,18*k,5*k,'#ef4444','#7f1d1d',1.3);box(3*k,-7*k,6*k,14*k,2*k,'#bfdbfe');box(-13*k,-7*k,4.5*k,14*k,2*k,'#bfdbfe');box(16*k,-7*k,3*k,4*k,1,'#fef08a');box(16*k,3*k,3*k,4*k,1,'#fef08a');g.restore()}
function xe(W,H,dt){
  const wide=W>560,S=Math.min((wide?H-58:H-92)/66,(wide?W*.55:W-40)/72),rw=9*S,ex=wide?30:14,y0=H-8,bx=ex+rw/2,by=y0-Math.max(12,(H-16-62*S-(wide?0:38)-rw)*.5);// đường đi lên rồi cua phải quanh tâm O
  const O=[bx+R*S,by],dS=(c,w)=>{g.beginPath();g.moveTo(bx,H+5);g.lineTo(bx,by);g.arc(O[0],O[1],R*S,Math.PI,1.5*Math.PI);g.lineTo(W+10,by-R*S);g.strokeStyle=c;g.lineWidth=w;g.lineCap='butt';g.stroke()};
  box(0,0,W,H,8,'#dcebd3');dS('#fff',rw+5);dS(mu===.7?'#7b8794':mu===.5?'#5b6b80':'#b9d7ea',rw);g.setLineDash([9,8]);dS('#f8fafc',1.6);g.setLineDash([]);
  const v1=V(),Ls=7,q1=Rt(),cua=R*Math.PI/2;if(run){s+=v1*dt;}
  // vị trí: đoạn thẳng Ls, rồi cung bán kính q1 (lớn hơn R khi trượt)
  let x,y,a,o=null;if(s<=Ls){x=bx;y=by+(Ls-s)*S;a=-Math.PI/2}else{const f=(s-Ls)/q1,fm=Math.PI/2;if(f<=fm){x=bx+q1*S*(1-Math.cos(f));y=by-q1*S*Math.sin(f);a=-Math.PI/2+f;o=[Math.cos(f),Math.sin(f)]}else{x=bx+q1*S+(s-Ls-q1*fm)*S;y=by-q1*S;a=0}}
  const lech=truot()&&o?Math.hypot(x-O[0],y-O[1])-R*S:0,ra=lech>rw*.75;if(run&&(ra||x>W-24&&!truot()||x>W*.97||y<6)){run=false;het=true}
  line([[O[0],O[1]],[O[0]-R*S*.707,O[1]-R*S*.707]],'#7b8794',1.3,[4,4]);ball(O[0],O[1],3.5,K.ink);T(`R = ${R} m`,O[0]-R*S*.3,O[1]-R*S*.3+14,{a:'left',s:13,halo:true});
  if(truot()&&s>Ls){const p=[];for(let i=0;i<=20;i++){const f=Math.min(1.57,(s-Ls)/q1)*i/20;p.push([bx+q1*S*(1-Math.cos(f)),by-q1*S*Math.sin(f)])}line(p,'#1f2937',4,[7,4])}
  const sl=truot()&&o?.28:0;if(o){const F=Math.min(can(),co())/8232*Math.min(52,R*S*.6);vec(x,y,o[0]*F,o[1]*F,K.org,'F_ms')}oto(x,y,a+sl,Math.max(.62,S*.16));
  const W0=wide?W*.3:W*.5,px=wide?W-W0-12:8,py=8,w=wide?W0:W-16;box(px,py,w,wide?74:62,8,'rgba(255,255,255,.93)','#cbd5e1',1);const M=Math.max(8400,can()),bw=w-(wide?24:20);
  [['cần',can(),truot()?K.red:K.blue],['đường cho tối đa',co(),K.org]].forEach(([n,q,c],i)=>{const yy=py+(wide?14:11)+i*(wide?34:28);T(`${n}: ${vn(q/1000,1)} kN`,px+10,yy,{a:'left',s:13,w:600,c});box(px+10,yy+8,Math.max(2,bw*q/M),wide?8:7,2,c)});
  const ten=mu===.7?'khô':mu===.5?'ướt':'đóng băng',vm=Math.sqrt(mu*G*R)*3.6;
  say(het&&truot()?`<p><span class="no">Xe trượt ra ngoài cua.</span> Lực ma sát chỉ có ${vn(co()/1000,1)} kN, không đủ ${vn(can()/1000,1)} kN để giữ xe trên đường tròn.</p>`
   :het?`<p><span class="ok">Qua cua an toàn.</span> Lực ma sát hướng về tâm đủ để đổi hướng xe. Tìm tốc độ lớn nhất còn an toàn trên đường ${ten}.</p>`
   :`<p>Lực ma sát nghỉ của mặt đường đóng vai trò lực hướng tâm. Đoán xem ${vx} km/h có qua được cua khi đường ${ten} không, rồi bấm Vào cua.</p>`)}
start((W,H,dt)=>(mode==='day'?day:xe)(W,H,dt));
if(Q.has('cat')){cat=[r*Math.cos(fi),r*Math.sin(fi),-Math.sin(fi)*v,Math.cos(fi)*v];tc=+Q.get('cat')}if(Q.has('s')){s=+Q.get('s');run=true}if(Q.has('fi')||Q.has('cat')||Q.has('s'))running=false;
