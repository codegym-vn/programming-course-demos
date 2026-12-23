/*{"title":"Vật trên mặt phẳng nghiêng","height":580,"out":66,"label":"Thùng gỗ trên tấm ván nghiêng với các lực: trọng lực và hai thành phần, phản lực, lực ma sát"}*/
let a=+(Q.get('a')||20),mu=+(Q.get('mu')||.5),m=+(Q.get('m')||4),s=0,v=0,t=0,run=false;const DAI=1.5;
const R=()=>a*Math.PI/180,P=()=>m*G,Px=()=>P()*Math.sin(R()),N=()=>P()*Math.cos(R()),truot=()=>Math.tan(R())>mu+1e-9,Fms=()=>truot()?mu*N():Px(),gt=()=>truot()?(Px()-Fms())/m:0;
const half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 130px'),moi=()=>{s=v=t=0;run=false};
half(range('Góc nghiêng',0,45,1,a,v=>v+'°',v=>{a=v;moi()}),range('Hệ số ma sát µ',0,.8,.05,mu,v=>vn(v,2),v=>{mu=v;moi()}),range('Khối lượng',2,5,.5,m,v=>vn(v,1)+' kg',v=>{m=v;moi()}));
const bT=button('Thả',()=>{moi();run=true;if(!running)$('pause').click()},true);button('Làm lại',()=>moi());
start((W,H,dt)=>{
  if(run&&truot()){t+=dt;s=gt()*t*t/2;v=gt()*t;if(s>=DAI){s=DAI;t=Math.sqrt(2*DAI/gt());v=gt()*t;run=false}}
  const c=Math.cos(R()),n=Math.sin(R()),wide=W>560,L0=Math.min(wide?W*.6:W-14,(H-118)/.707),k=Math.min(2.05,(H-40)/150)*(wide?1:.85),gy=H-14-clamp(49*k+26-L0*.76*n-20,0,110),x0=wide?26:8,bx=x0+L0*Math.cos(R()),top=gy-L0*n;
  ground(2,W-2,gy);
  g.beginPath();g.moveTo(x0,gy);g.lineTo(x0,top);g.lineTo(bx,gy);g.closePath();g.fillStyle='#f4ead9';g.fill();line([[x0,gy],[x0,top]],'#b08a5c',3);line([[x0,top],[bx,gy]],'#8a5a2b',6);
  if(a>=5){g.beginPath();g.arc(bx,gy,44,Math.PI,Math.PI+R());g.strokeStyle=K.ink;g.lineWidth=1.5;g.stroke();T(a+'°',bx-58*Math.cos(R()/2),gy-58*Math.sin(R()/2)+(a<14?-9:0),{s:13,halo:true})}
  // thùng: tâm trên mặt ván
  const b=Math.min(54,L0*.17),u=L0*.24+s/DAI*(L0*.76-b*.6),cx=x0+u*c+b*.42*n,cy=top+u*n-b*.42*c-3;
  g.save();g.translate(cx,cy);g.rotate(R());box(-b/2,-b*.42,b,b*.84,3,'#e0ad6c','#7c4a15',1.6);line([[-b/2+4,-b*.42+4],[b/2-4,b*.42-4]],'#b9803f',3);line([[-b/2+4,b*.42-4],[b/2-4,-b*.42+4]],'#b9803f',3);box(-b/2+3,-b*.42+3,b-6,b*.84-6,2,null,'#b9803f',2);g.restore();
  const V=(f,dx,dy,col,nm,o)=>vec(cx,cy,dx*f*k,dy*f*k,col,nm,o);
  if(s<DAI){if(a>=8){const p=Px()*k,q=N()*k;line([[cx+p*c,cy+p*n],[cx,cy+P()*k],[cx-q*n,cy+q*c]],'#86b894',1.3,[4,4]);
    g.globalAlpha=.75;V(Px(),c,n,'#3f9a5c','P_x',{lw:2.2});V(N(),-n,c,'#3f9a5c','P_y',{lw:2.2,ox:-6});g.globalAlpha=1}
  V(P(),0,1,K.green,'P',{ox:a<25?9:4});V(N(),n,-c,K.line,'N');V(Fms(),-c,-n,K.org,'F_ms',{oy:-5});ball(cx,cy,3,K.ink)}
  // bảng số
  const rows=[['P_x',Px(),K.green],['F_ms',Fms(),K.org],['N',N(),K.line]],tx=wide?W-146:W-112;
  {rows.forEach(([q,x,col],i)=>{const y=16+i*21;L(q,tx,y,{c:col,a:'left',s:15});T(`= ${vn(x,1)} N`,tx+(wide?36:30),y,{a:'left',s:14})});T(`a = ${vn(gt(),2)} m/s²`,tx,16+63,{a:'left',s:14,c:K.vio,w:650});if(t)T(`v = ${vn(v,2)} m/s`,tx,16+84,{a:'left',s:14,c:K.blue,w:650})}
  say(s>=DAI?`<p><b>Trượt ${vn(DAI,1)} m hết ${vn(t,2)} s</b> với gia tốc ${vn(gt(),2)} m/s². Đổi khối lượng rồi thả lại: gia tốc có đổi không?</p>`
   :truot()?`<p>P<sub>x</sub> = ${vn(Px(),1)} N thắng lực ma sát ${vn(Fms(),1)} N nên thùng ${t?'trượt nhanh dần':'sẽ trượt khi thả'}. ${t?'':'Gia tốc tính từ phần lực còn dư.'}</p>`
   :!a?`<p>Mặt ván nằm ngang: phản lực cân bằng trọng lực, không cần lực ma sát. Nâng dần góc nghiêng lên.</p>`
   :`<p>Thùng đứng yên vì lực ma sát nghỉ vừa đúng bằng P<sub>x</sub> = ${vn(Px(),1)} N. Với µ = ${vn(mu,2)}, tìm góc nhỏ nhất để thùng bắt đầu trượt.</p>`);
});
if(Q.has('t')){t=+Q.get('t');run=true;running=false}
