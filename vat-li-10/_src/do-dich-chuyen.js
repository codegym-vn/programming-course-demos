/*{"title":"Quãng đường và độ dịch chuyển","height":560,"out":70,"label":"Bản đồ ô phố nhìn từ trên xuống: người đi theo đường phố để lại vết đường đi, mũi tên độ dịch chuyển nối điểm đầu với vị trí hiện tại"}*/
const NX=7,NY=innerWidth<480?6:4,S=[3,NY===4?1:3],D={B:[0,1],N:[0,-1],Đ:[1,0],T:[-1,0]};
let path=[S],pos=[...S],ch=0,won=false;
const CH=[['Đi 400 m mà độ dịch chuyển bằng 0.',(s,x,y)=>s===4&&!x&&!y,'Em đi 400 m rồi về đúng chỗ cũ, vị trí không đổi nên d = 0.'],
 ['Đi 300 m sao cho độ dịch chuyển cũng dài 300 m.',(s,x,y)=>s===3&&Math.hypot(x,y)===3,'Đi thẳng, không đổi chiều thì độ lớn độ dịch chuyển bằng quãng đường.'],
 ['Đi 700 m để có độ dịch chuyển dài 500 m.',(s,x,y)=>s===7&&Math.hypot(x,y)===5,'Hai cạnh 300 m và 400 m vuông góc, nên d là cạnh huyền 500 m.']];
const at=()=>path[path.length-1],ds=()=>[at()[0]-S[0],at()[1]-S[1]];
function go(v){const[x,y]=at(),n=[x+v[0],y+v[1]];if(n[0]<0||n[1]<0||n[0]>NX||n[1]>NY||path.length>30)return;if(won)won=false;path.push(n);const d=ds();won=CH[ch][1](path.length-1,d[0],d[1])}
function reset(){path=[S];won=false}
for(const[k,t]of[['T','Tây'],['B','Bắc'],['N','Nam'],['Đ','Đông']])button(t,()=>go(D[k])).setAttribute('aria-label','Đi 100 m về phía '+t);
button('Làm lại',reset,true);
const cs=select('',[[0,'Thử thách 1'],[1,'Thử thách 2'],[2,'Thử thách 3']],0,v=>{ch=+v;reset()});cs.setAttribute('aria-label','Chọn thử thách');
let hand={x:0,y:0},geo;
drags(()=>[{x:hand.x,y:hand.y,r:34,on(px,py){const[x,y]=at(),dx=(px-geo.X(x))/geo.c,dy=(geo.Y(y)-py)/geo.c;if(Math.max(Math.abs(dx),Math.abs(dy))>.62)go(Math.abs(dx)>Math.abs(dy)?[Math.sign(dx),0]:[0,Math.sign(dy)])}}]);
const dirName=(x,y)=>!x?(y>0?'hướng Bắc':'hướng Nam'):!y?(x>0?'hướng Đông':'hướng Tây'):(a=>a===45?`hướng ${x>0?'Đông':'Tây'} ${y>0?'Bắc':'Nam'}`:`lệch ${vn(a,0)}° từ ${x>0?'Đông':'Tây'} về phía ${y>0?'Bắc':'Nam'}`)(Math.atan2(Math.abs(y),Math.abs(x))*180/Math.PI);
start((W,H,dt)=>{const c=Math.min((W-28)/(NX+.3),(H-40)/(NY+.2)),x0=(W-c*NX)/2,y0=(H+c*NY)/2-5,X=x=>x0+x*c,Y=y=>y0-y*c,rw=Math.max(11,c*.2);geo={X,Y,c};
  const q=at(),k=Math.min(1,dt*10);pos[0]+=(q[0]-pos[0])*k;pos[1]+=(q[1]-pos[1])*k;
  box(X(0)-rw/2,Y(NY)-rw/2,c*NX+rw,c*NY+rw,6,'#e2e6ec');
  for(let i=0;i<NX;i++)for(let j=0;j<NY;j++){const a=X(i)+rw/2,b=Y(j+1)+rw/2,w=c-rw,t=(i*5+j*3)%7;
    if(t===0){box(a,b,w,w,5,'#d5efd3');for(const[u,v]of[[.28,.3],[.68,.35],[.45,.7]])ball(a+w*u,b+w*v,w*.13,'#86c98a',0,0,'#5da564')}
    else if(t===3&&i<5){box(a,b,w,w,5,'#eaf1e4');box(a+w*.16,b+w*.22,w*.68,w*.56,w*.25,'#b9dcf5','#8fbfe0',1)}
    else{box(a,b,w,w,5,'#f7f4ee');const f=['#f3cfb4','#e7d7a8','#d9d3e8'][t%3];box(a+w*.1,b+w*.1,w*.36,w*.36,2,f,'#c9b79c',1);box(a+w*.55,b+w*.1,w*.35,w*.5,2,'#e9dccb','#c9b79c',1);box(a+w*.1,b+w*.57,w*.36,w*.32,2,'#e9dccb','#c9b79c',1);box(a+w*.55,b+w*.69,w*.35,w*.2,2,f,'#c9b79c',1)}}
  // vết đi lệch sang lề phải của người đi để lượt về không đè lượt đi
  const o=Math.min(4.5,rw*.28);for(let i=1;i<path.length;i++){const a=path[i-1],last=i===path.length-1,b=last?pos:path[i],p=path[i],u=p[0]-a[0],v=p[1]-a[1],ox=v*o,oy=u*o;
    line([[X(a[0])+ox,Y(a[1])+oy],[X(b[0])+ox,Y(b[1])+oy]],K.org,3.2)}
  ball(X(S[0]),Y(S[1]),5.5,'#fff',0,0,K.ink);T('xuất phát',X(S[0]),Y(S[1])+rw/2+9,{s:12,min:11,halo:true});
  const d=ds(),dx=X(pos[0])-X(S[0]),dy=Y(pos[1])-Y(S[1]),l=Math.hypot(dx,dy),px=X(pos[0]),py=Y(pos[1]);hand={x:px,y:py};
  // người nhìn từ trên xuống
  g.save();g.translate(px,py);const f=Math.max(.85,c/75);g.scale(f,f);g.beginPath();g.ellipse(0,0,13,7,0,0,TAU);g.fillStyle='#dc2626';g.fill();g.strokeStyle='#7f1d1d';g.lineWidth=1.4;g.stroke();ball(-12,0,3.4,'#f3c9a5');ball(12,0,3.4,'#f3c9a5');ball(0,0,6.6,'#4b3527');g.restore();
  if(l>8){arrow(X(S[0]),Y(S[1]),px,py,K.blue,4);const m=dx*-dy>=0?1:-1;L('d',X(S[0])+dx*.5-dy/l*16*(dy>0?-1:1),Y(S[1])+dy*.5+(Math.abs(dx)>1?-Math.abs(dx)/l*17:0),{c:K.blue,v:true,s:18})}
  // la bàn, tỉ lệ
  const cx=X(NX)-c*.5,cy=Y(NY)+c*.5,r=Math.min(c*.36,30);g.beginPath();g.arc(cx,cy,r+3,0,TAU);g.fillStyle='rgba(255,255,255,.95)';g.fill();g.strokeStyle=K.line;g.lineWidth=1.2;g.stroke();
  arrow(cx,cy+r*.45,cx,cy-r*.45,K.red,2);for(const[t,a,b]of[['B',0,-1],['N',0,1],['Đ',1,0],['T',-1,0]])T(t,cx+a*r*.76,cy+b*r*.76,{s:11,min:10,w:700});
  line([[X(0),Y(0)+rw/2+7],[X(1),Y(0)+rw/2+7]],K.ink,2);T('100 m',X(1)+6,Y(0)+rw/2+8,{s:12,min:11,a:'left'});
  const s=(path.length-1)*100,m=Math.hypot(...d)*100;
  say(`<p><b>Quãng đường <span style="color:${K.org}">s = ${s} m</span>, độ dịch chuyển <span style="color:${K.blue}">d = ${vn(m,0)} m</span></b>${m?' '+dirName(...d):''}.</p><p>${won?'<span class="ok">Đạt!</span> '+CH[ch][2]:`<b>Thử thách:</b> ${CH[ch][0]} ${s?(s>(ch?ch===1?300:700:400)?'Đã đi quá quãng đường cho phép, bấm Làm lại.':''):'Kéo người hoặc bấm các hướng.'}`}</p>`);
},{noPause:true});
if(Q.has('ch')){ch=+Q.get('ch');cs.value=ch}for(const k of Q.get('p')||'')go(D[k==='D'?'Đ':k]);pos=[...at()];
