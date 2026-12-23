/*{"title":"Hạt mang điện trong điện trường đều","height":560,"out":66,"label":"Hạt mang điện bay vào giữa hai bản phẳng song song và bị lệch theo đường parabol; chế độ thứ hai lái tia electron trúng điểm trên màn huỳnh quang"}*/
// ?che=bay|lai ; U (V), v (×10^7 m/s của electron), hat=e|p ; x = quãng đường ngang đã đi (cm)
const QE=1.6e-19,ME=9.11e-31,MP=1.673e-27,KV=Math.sqrt(MP/ME),LB=4,DB=2,DM=12,show=(e,on)=>(e.closest('.f')||e).style.display=on?'':'none',half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 130px');
let che=Q.get('che')||'bay',U0=+(Q.get('U')||100),v=+(Q.get('v')||2),hat=Q.get('hat')||'e',x=-1,run=false,done=false,old=[],bia=+(Q.get('bia')||2.2),truoc=null,ph=0;const rd=rng(5);
seg('',[['bay','Bay qua hai bản'],['lai','Lái tia']],che,k=>{che=k;ui();moi()});
const sh=seg('Hạt',[['e','electron'],['p','proton']],hat,k=>{hat=k;rv.put(v);moi()});
const rU=range('U giữa hai bản',-300,300,10,U0,u=>vn(u,0)+' V',u=>{U0=u;moi()}),rv=range('Vận tốc v₀',1.5,3,.1,v,w=>hat==='e'||che==='lai'?vn(w,1)+'·10⁷ m/s':vn(w*100/KV,1)+'·10⁵ m/s',w=>{v=w;moi()});half(rU,rv);
const bb=button('Bắn hạt',()=>{moi();run=true;if(!running)$('pause').click()},true),bm=button('Điểm khác',()=>{let n;do n=Math.round((rd()*6-3)*10)/10;while(Math.abs(n)<.8||Math.abs(n-bia)<1);bia=n});
function ui(){show(sh,che==='bay');show(bb,che==='bay');show(bm,che==='lai');rv.put(v)}
let res=null;// lần bắn vừa xong, để so với lần sau
function moi(){if(res){truoc=res;const o=[res.U0,res.v,res.hat];if(!old.some(p=>p+''===o+''))old=[...old,o].slice(-3);res=null}x=-1;run=done=false}ui();
// SI: gia tốc theo phương thẳng đứng, chiều dương hướng lên; bản trên dương thì E hướng xuống
function tinh(U,v,h){const m=h==='e'?ME:MP,q=h==='e'?-QE:QE,v0=h==='e'?v*1e7:v*1e7/KV,E=-U/(DB/100),a=q*E/m,t=LB/100/v0;return{m,q,v0,E,a,t,y:a*t*t/2*100,tan:a*t/v0}}
// độ lệch (cm) khi đã đi x cm tính từ mép trái hai bản
const yx=(k,x)=>x<=0?0:x<=LB?k.y*(x/LB)**2:k.y+k.tan*(x-LB);const cham=k=>Math.abs(k.y)>=DB/2?LB*Math.sqrt(DB/2/Math.abs(k.y)):null;
const kq=()=>tinh(U0,v,che==='lai'?'e':hat);
function ban(X,Y,s,U,w){const th=Math.max(7,s*.09),a=X(0),b=X(LB);for(const i of[1,-1]){const y=i>0?Y(DB/2)-th:Y(-DB/2),sg=U*i;box(a,y,b-a,th,2,sg>0?'#dc2626':sg<0?'#2563eb':'#94a3b8');if(sg)for(let j=0;j<7;j++){const px=lerp(a,b,(j+.5)/7),py=y+th/2,r=Math.min(3.4,th*.4);line([[px-r,py],[px+r,py]],'#fff',1.6);if(sg>0)line([[px,py-r],[px,py+r]],'#fff',1.6)}}
  if(U)for(let j=0;j<w;j++){const px=lerp(a,b,(j+.5)/w),n=U>0?1:-1;arrow(px,Y(n*(DB/2-.04)),px,Y(-n*(DB/2-.06)),'#f3b27a',1.3)}return th}
start((W,H,dt)=>{const k=kq(),w=W>560;ph+=dt;
  if(che==='bay'){const x1=LB+1.35,sx=(W-24)/(x1+.85),X=c=>12+(c+.85)*sx,sy=Math.min((H-(w?84:92))/DB,sx*(w?1:1.6)),cy=H/2-2,Y=c=>cy-c*sy,ch=cham(k),xe=ch??x1;
    if(run){x+=dt*v*1.15;if(x>=xe){x=xe;run=false;done=true;res={U0,v,hat,y:k.y}}}
    const th=ban(X,Y,sx,U0,w?9:7);line([[X(-.85),cy],[X(x1),cy]],'#94a3b8',1.2,[6,5]);
    const ve=(o,e,c,lw,d)=>{const p=[],n=60;for(let i=0;i<=n;i++){const q=lerp(-.85,e,i/n);p.push([X(q),Y(yx(o,q))])}line(p,c,lw,d)};
    for(const o of old){const t=tinh(...o);ve(t,cham(t)??x1,'#a3afc0',1.8,[5,4])}
    const xx=Math.max(x,-.85);if(x>-.85)ve(k,x,K.blue,3);
    const px=X(xx),py=Y(yx(k,xx)),R=clamp(sx*.1,8,11),vk=sx*.72/2.25,vy=xx<=0?0:xx<LB?k.tan*xx/LB:k.tan,trong=xx>=0&&xx<LB&&!ch||xx>=0&&xx<(ch??LB);
    if(!done){vec(px,py,v*vk,-v*vk*vy*sy/sx,K.green,xx<=0?'v_0':'v',{lw:2.6});if(trong&&U0)vec(px,py,0,-Math.sign(k.a)*clamp(Math.abs(U0)*sy*.0018,12,sy*.55),K.red,'F',{gap:13})}
    if(done&&!ch&&Math.abs(k.y)>.05){const a=X(LB)+4,b=Y(k.y);line([[a,cy],[a,b]],K.vio,2);line([[a-4,cy],[a+4,cy]],K.vio,2);line([[a-4,b],[a+4,b]],K.vio,2);L('y',a+13,k.y>0?cy+14:cy-14,{c:K.vio,s:16})}
    ball(px,py,R,(hat==='e')?'#2563eb':'#dc2626');line([[px-R*.5,py],[px+R*.5,py]],'#fff',2.2);if(hat==='p')line([[px,py-R*.5],[px,py+R*.5]],'#fff',2.2);
    // kích thước
    const yb=Y(-DB/2)+th+14;line([[X(0),yb],[X(LB),yb]],K.mut,1.2);line([[X(0),yb-4],[X(0),yb+4]],K.mut,1.2);line([[X(LB),yb-4],[X(LB),yb+4]],K.mut,1.2);T(w?'hai bản dài 4 cm, cách nhau 2 cm':'4 cm',X(LB/2),yb,{s:13,halo:true,c:K.mut});if(!w)T('Hai bản cách nhau 2 cm (hình phóng to theo chiều dọc)',W/2,yb+20,{s:12,min:12,c:K.mut});if(U0)L('E',X(LB*(w?.945:.93))+(w?14:12),Y(U0>0?.78:-.78),{v:true,c:'#c2410c',s:15});
    const mm=vn(Math.abs(k.y)*10,1),F=Math.abs(k.q*k.E),so=truoc&&truoc.hat===hat&&(truoc.U0!==U0)!==(truoc.v!==v)&&Math.abs(truoc.y)>.01&&!ch?`So với lần trước, độ lệch ${Math.abs(k.y)>Math.abs(truoc.y)?'tăng':'giảm'} ${vn(Math.max(Math.abs(k.y/truoc.y),Math.abs(truoc.y/k.y)),1)} lần.`:'';
    say(done?`<p>${!U0?'Không có điện trường nên hạt bay thẳng đều.':ch?'<b>Hạt đập vào bản</b> vì lệch quá 1 cm trước khi kịp bay ra. Giảm |U| hoặc tăng v₀.':`Hạt bay ra với độ lệch <b>y = ${mm} mm</b>. ${so||(truoc&&truoc.hat!==hat?`Proton nặng gấp khoảng 1840 lần electron nên phải bay chậm hơn nhiều mới lệch như thế này.`:'Đổi U gấp đôi rồi bắn lại, độ lệch đổi thế nào?')}`}</p>`
      :run?`<p>${xx<0||!U0?'Hạt bay thẳng đều.':xx<LB?'Lực điện không đổi, vuông góc với v₀: theo phương ngang hạt vẫn bay đều, theo phương đứng hạt nhanh dần.':'Ra khỏi hai bản, không còn lực điện nên hạt bay thẳng đều.'}</p>`
      :`<p>${hat==='e'?'Electron mang điện âm':'Proton mang điện dương'}. Đoán xem hạt lệch về bản nào, rồi bấm Bắn hạt. Trọng lực quá nhỏ nên bỏ qua.</p>`);
  }else{const tot=LB+DM,s=(W-58)/(tot+1.6),sy=Math.min(s*(w?1.15:1.75),(H-24)/8.6),X=c=>30+(c+1.6)*s,cy=H/2,Y=c=>cy-c*sy,xm=tot,ch=cham(k),Yt=yx(k,tot),trung=!ch&&Math.abs(Yt-bia)<=.2;
    // ống tia: cổ ống, loe, màn
    const n=sy*1.45,m=sy*4.1;g.beginPath();g.moveTo(X(-1.6)-22,cy-n);g.lineTo(X(LB+.8),cy-n);g.lineTo(X(xm)-6,cy-m);g.quadraticCurveTo(X(xm)+16,cy,X(xm)-6,cy+m);g.lineTo(X(LB+.8),cy+n);g.lineTo(X(-1.6)-22,cy+n);g.closePath();g.fillStyle='#f1f5f9';g.fill();g.strokeStyle='#94a3b8';g.lineWidth=2;g.stroke();
    box(X(xm)-3,cy-m+6,6,m*2-12,2,'#86c99a','#4d7c5c',1);for(let c=-3;c<=3;c++){line([[X(xm)-9,Y(c)],[X(xm)-3,Y(c)]],K.line,1.2);if(c%1===0)T(vn(c,0),X(xm)-17,Y(c),{s:12,min:11,c:K.mut})}T('cm',X(xm)-17,Y(-3.62),{s:12,min:11,c:K.mut});
    box(X(-1.6)-14,cy-sy*.42,s*.9+8,sy*.84,3,'#64748b','#334155',1.4);box(X(-1.6)+s*.9-6,cy-sy*.22,6+s*.2,sy*.44,2,'#334155');
    const b=X(0),e=X(LB);for(const i of[1,-1]){const y=Y(i*DB/2),sg=U0*i,th=7;box(b,i>0?y-th:y,e-b,th,2,sg>0?'#dc2626':sg<0?'#2563eb':'#94a3b8');if(sg)for(let j=0;j<3;j++){const px=lerp(b,e,(j+.5)/3),py=y-i*th/2;line([[px-3,py],[px+3,py]],'#fff',1.5);if(sg>0)line([[px,py-3],[px,py+3]],'#fff',1.5)}}
    const p=[],xe=ch??tot;for(let i=0;i<=70;i++){const q=lerp(-1.6+1.1,xe,i/70);p.push([X(q),Y(yx(k,q))])}line(p,'#93c5fd',6);line(p,K.blue,2.2);for(let i=0;i<9;i++){const q=(i/9+ph*.35)%1,[a,c]=along(p,q);ball(a,c,2.6,'#1d4ed8')}
    g.beginPath();g.arc(X(xm),Y(bia),Math.max(8,sy*.24),0,TAU);g.strokeStyle='#b45309';g.lineWidth=3;g.stroke();T('đích',X(xm)-42,Y(bia),{s:13,w:650,c:K.org,halo:true});if(!ch){ball(X(xm),Y(Yt),5,'#fde047','','','#15803d')}
    T('súng electron',X(-1.6)-16,cy+n+14,{s:13,a:'left',c:K.mut});if(!w)T('(chiều dọc phóng to)',X(-1.6)-16,H-10,{s:12,a:'left',c:K.mut});
    say(`<p>${ch?'Tia đập vào bản vì lệch quá nhiều. Giảm |U|.':`Vết sáng ở ${vn(Yt,1)} cm, đích ở ${vn(bia,1)} cm. ${trung?`<span class="ok">Trúng đích!</span> Tìm thêm một cặp U và v₀ khác cũng trúng.`:`${Math.abs(Yt)<.05?'Chưa có lực đủ mạnh để lái tia.':Yt*bia<0?'Tia lệch sai phía: đổi dấu U.':Math.abs(Yt)<Math.abs(bia)?'Tăng |U| để lực điện mạnh hơn, hoặc giảm v₀ để tia ở giữa hai bản lâu hơn.':'Tia lệch quá đích: giảm |U| hoặc tăng v₀.'}`}`}</p>`)}
});
if(Q.has('x')){x=+Q.get('x');running=false;run=true;const c=cham(kq())??LB+1.35;if(x>=c){x=c;run=false;done=true}}
