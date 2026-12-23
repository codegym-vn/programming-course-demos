/*{"title":"Dao động điều hoà","height":560,"out":66,"label":"Con lắc lò xo dao động và đồ thị li độ theo thời gian; hoặc chất điểm quay tròn đều có hình chiếu trùng với vật dao động"}*/
// mode=ve: bút vẽ đồ thị; mode=tron: chuyển động tròn đều
const half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 130px'),show=(b,...r)=>r.forEach(e=>(e.closest('.f')||e).style.display=b?'':'none');
let mode=Q.get('mode')==='tron'?'tron':'ve',A=+(Q.get('A')||2),Tk=+(Q.get('T')||2),t=0,cham=false;
const mau=[[4,1.5],[3,3],[5,1],[1,2.5],[4,2]];let im=0;const x=s=>A*Math.cos(TAU*s/Tk),TM=6;
seg('',[['ve','Bút vẽ đồ thị'],['tron','Vòng tròn pha']],mode,v=>{mode=v;doi()}).box.style.flexBasis='100%';
const rA=range('Biên độ A',1,5,1,A,v=>v+' cm',v=>{A=v;t=0;cham=true}),rT=range('Chu kì T',1,3,.5,Tk,v=>vn(v,1)+' s',v=>{Tk=v;t=0;cham=true});
half(rA,rT);const bm=button('Đường mẫu khác',()=>{im=(im+1)%mau.length;t=0;cham=false});
// --- vòng tròn ---: pha tính theo độ, từ trục Ox, ngược chiều kim đồng hồ; chu kì quay 6 s
const VT=[[60,'li độ A/2 và đang đi theo chiều âm','Vòng tròn quay 60° = 1/6 vòng từ biên dương, nên vật đi từ biên dương tới A/2 hết T/6.'],[270,'vị trí cân bằng và đang đi theo chiều dương','Cùng ở x = 0 nhưng đi theo chiều âm thì pha là π/2, đi theo chiều dương thì pha là 3π/2 (hay −π/2).'],[120,'li độ −A/2 và đang đi theo chiều âm','Từ pha π/3 tới 2π/3 quay thêm 60°, nên đi từ A/2 sang −A/2 cũng hết T/6.'],[180,'biên âm','Từ biên dương tới biên âm quay nửa vòng, hết T/2.'],[315,'li độ A√2/2 ≈ 0,71A và đang đi theo chiều dương','Còn 45° nữa mới tới biên dương, nghĩa là còn T/8.']];
let iv=0,fi=+(Q.get('pha')||15),chay=false;
const rf=range('Pha',0,360,5,fi,v=>phaS(v),v=>{fi=v;chay=false;nut()}),bq=button('Cho quay',()=>{chay=!chay;if(chay)running=true;nut()}),bv=button('Nhiệm vụ khác',()=>{iv=(iv+1)%VT.length;chay=false;nut()});
function nut(){bq.textContent=chay?'Dừng':'Cho quay'}
function phaS(d){d=Math.round(d);const q=d%15?0:d/15,k=(a,b)=>b?k(b,a%b):a,u=k(q,12)||1,a=q/u,b=12/u;return d%15?vn(d*Math.PI/180,2)+' rad':!q?'0':(a===1?'':a)+'π'+(b===1?'':'/'+b)+' rad'}
function doi(){show(mode==='ve',rA,rT,bm);show(mode==='tron',rf,bq,bv);$('pause').style.display=mode==='ve'?'':'none';nut()}
function vat(X,Y,w,h){const q=g.createLinearGradient(X-w/2,0,X+w/2,0);q.addColorStop(0,'#93c5fd');q.addColorStop(.35,'#dbeafe');q.addColorStop(1,'#3b82f6');box(X-w/2,Y-h/2,w,h,5,q,'#1e3a8a',1.5)}
let hs=[];drags(()=>hs);
start((W,H,dt)=>{const wide=W>560;
  if(mode==='ve'){hs=[];t+=dt;const gx=wide?196:102,top=wide?84:72,M=axes(gx,top,W-gx-20,H-top-16,{x:[0,TM,1],y:[-6,6,2],xl:'t (s)',yl:'x (cm)'}),cx=wide?84:38,[ma,mT]=mau[im],e=Math.min(t,TM),X=x(t),y=M.Y(X),mh=24+6*(Tk-1),mw=wide?44:34;
    ground(cx-34,cx+34,16,true);line([[cx-(wide?44:32),M.Y(0)],[gx-28,M.Y(0)]],'#94a3b8',1.3,[4,4]);if(wide)T('VTCB',22,M.Y(0)-9,{s:12,c:K.mut});
    spring(cx,17,cx,y-mh/2,wide?11:9,11);vat(cx,y,mw,mh);
    // tay bút nối vật với giấy
    plot(M,s=>ma*Math.cos(TAU*s/mT),0,TM,'#b45309',2.2,[7,6],200);
    if(t<=TM){const p=M.X(e);line([[cx+mw/2,y],[p-10,y]],'rgba(71,85,105,.45)',1.4,[2,4]);plot(M,x,0,e,K.blue,3,[],200);g.beginPath();g.moveTo(p,y);g.lineTo(p-5,y-13);g.lineTo(p+5,y-13);g.closePath();g.fillStyle='#334155';g.fill();box(p-5,y-30,10,17,2,K.blue,'#1e3a8a',1);ball(p,y,3,K.blue)}
    else plot(M,x,0,TM,K.blue,3,[],200);
    const oa=A===ma,ot=Tk===mT,xong=t>Math.min(Tk,mT);
    say(oa&&ot&&xong?`<p><span class="ok">Trùng khít.</span> A = ${A} cm là khoảng cách từ vị trí cân bằng tới đỉnh, T = ${vn(Tk,1)} s là thời gian giữa hai đỉnh liên tiếp. Thử đường mẫu khác.</p>`
     :!cham||!xong?`<p>Đường nét đứt do một con lắc khác vẽ. Đọc biên độ và chu kì của nó, rồi chỉnh con lắc xanh để vẽ trùng.</p>`
     :!oa?`<p>Chưa trùng: đỉnh của đường mẫu ${ma>A?'cao':'thấp'} hơn, nên nó có biên độ ${ma>A?'lớn':'nhỏ'} hơn. Đọc độ cao của đỉnh trên trục x.</p>`
     :`<p>Biên độ đã đúng. Các đỉnh của đường mẫu ${mT>Tk?'thưa':'dày'} hơn nên chu kì ${mT>Tk?'dài':'ngắn'} hơn: đọc thời điểm của đỉnh kế tiếp.</p>`)}
  else{if(chay&&dt){fi=(fi+dt*60)%360;rf.put(Math.round(fi))}
    const a=fi*Math.PI/180,bh=38,R=Math.min((H-bh-66)/2,wide?W*.2:(W-60)/2*.62),cx=wide?W*.36:W/2+16,cy=R+24,px=cx+R*Math.cos(a),py=cy-R*Math.sin(a),by=H-40,gy=by+bh/2-2;
    g.beginPath();g.arc(cx,cy,R,0,TAU);g.fillStyle='#f8fafc';g.fill();g.strokeStyle='#94a3b8';g.lineWidth=1.8;g.stroke();
    arrow(cx-R-18,cy,cx+R+30,cy,K.line,1.6);L('x',cx+R+25,cy+13,{});line([[cx,cy-R],[cx,cy+R]],'#d5dbe5',1.2);
    // phần góc pha
    if(fi>1){g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,R*.3,0,-a,true);g.closePath();g.fillStyle='rgba(124,58,237,.16)';g.fill();g.beginPath();g.arc(cx,cy,R*.3,0,-a,true);g.strokeStyle=K.vio;g.lineWidth=2.2;g.stroke()}
    line([[cx,cy],[px,py]],K.ink,2);line([[px,py],[px,by]],K.blue,1.5,[5,4]);line([[cx,cy],[px,cy]],K.blue,5);
    const tw=wide?cx-R-110:10;line([[tw,gy],[cx+R+44,gy]],K.line,2.5);line([[tw,gy],[tw,gy-bh-4]],K.line,3);spring(tw,by,px-17,by,8,wide?14:9);vat(px,by,34,bh-6);
    for(const[q,s]of[[-1,'−A'],[0,'O'],[1,'A']]){line([[cx+q*R,gy-2],[cx+q*R,gy+6]],K.line,1.6);T(s,cx+q*R,gy+15,{s:12,c:K.mut})}
    ball(px,py,9,K.red,'','');const lx=Math.cos(a),ly=-Math.sin(a);T('M',px+lx*19,py+ly*17,{w:700,c:K.red,halo:true});ball(cx,cy,3.5,K.ink);
    hs=[{x:px,y:py,r:36,on:(u,v)=>{let d=Math.round(Math.atan2(cy-v,u-cx)*180/Math.PI/5)*5;if(d<0)d+=360;fi=d%360;chay=false;nut();rf.value=fi;rf.put(fi);}}];
    const D=[[`pha = ${phaS(fi)}`,K.vio],[`x = A·cos(pha) = ${vn(Math.cos(a)+1e-9,2)}A`,K.blue],[Math.abs(Math.sin(a))<.02?'đang ở biên, v = 0':Math.sin(a)>0?'đi theo chiều âm':'đi theo chiều dương',K.green]];
    if(wide)D.forEach(([s,c],i)=>T(s,cx+R+62,cy-32+i*32,{a:'left',s:16,w:650,c}));
    const[d,nv,gt]=VT[iv],ok=!chay&&Math.abs(fi-d)<=3,cu=Math.abs(Math.cos(a)-Math.cos(d*Math.PI/180))<.05;
    say(ok?`<p><span class="ok">Đúng, pha ${phaS(d)}.</span> ${gt}</p>`:chay?`<p>M quay tròn đều, còn vật chạy qua lại ngay dưới M. Hình chiếu của M trên trục x luôn trùng li độ của vật.</p>`
     :cu&&d%180?`<p>Li độ đúng rồi nhưng vật đang đi ngược chiều yêu cầu. Nửa trên vòng tròn ứng với chiều âm, nửa dưới ứng với chiều dương.</p>`
     :`<p>Kéo M trên vòng tròn để vật tới <b>${nv}</b>.${wide?'':' Pha: '+phaS(fi)+'.'}</p>`)}
});doi();
if(Q.has('t')){t=+Q.get('t');running=false;cham=true}
