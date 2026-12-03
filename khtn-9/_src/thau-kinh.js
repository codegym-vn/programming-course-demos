/*{"title":"Ảnh của vật qua thấu kính","height":520,"out":64,"label":"Vật AB trước thấu kính, hai tia đặc biệt và ảnh A'B' trên lưới ô 1 cm, hoặc thấu kính ghép từ các lăng kính nhỏ"}*/
// ?che-do=anh | lang-kinh-nho ; loai=ht (hội tụ) | pk (phân kì) ; d, f (cm) ; man=1 ; n = số mảnh. Vật cao 3 cm, thấu kính mỏng.
let cd=Q.get('che-do')==='lang-kinh-nho'?'lk':'anh',pk=Q.get('loai')==='pk',d=+(Q.get('d')||15),f=+(Q.get('f')||6),man=Q.get('man')==='1',N=+(Q.get('n')||5),dx=0;const h=3,R=21.5;
seg('',[['anh','Tạo ảnh'],['lk','Ghép lăng kính']],cd,k=>{cd=k;ui()});seg('Thấu kính',[[false,'hội tụ'],[true,'phân kì']],pk,k=>pk=k);
const sm=seg('Màn',[[false,'Cất'],[true,'Đặt']],man,k=>man=k),cm=x=>vn(x,x%1?1:0)+' cm',r1=range('Vật cách',2,20,.5,d,cm,x=>{d=x;dx=1}),r2=range('Tiêu cự',4,10,.5,f,cm,x=>f=x),r3=range('Số mảnh',1,13,2,N,x=>x+'',x=>N=x);nhNua(104,r1,r2,r3);for(const r of[r1,r2,r3])r.closest('.f').style.flexBasis='max(104px,32vw)';
function ui(){nhHien(cd==='anh',r1,r2,sm);nhHien(cd==='lk',r3)}ui();let hs=[];drags(()=>hs);
const anh=(d,f)=>{const q=f*d/(d-f);return{q,m:-q/d}};// q > 0: ảnh thật bên kia thấu kính; m: độ phóng đại có dấu
function tia(p,c,w,dash){line(p,c,w,dash);if(dash)return;for(let i=1;i<p.length;i++){const[a,b]=[p[i-1],p[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l>40){const t=.5;arrow(lerp(a[0],b[0],t-.05),lerp(a[1],b[1],t-.05),lerp(a[0],b[0],t),lerp(a[1],b[1],t),c,w)}}}
function kinh(x,y,r,t,k){const a=pk?t*.9:t*1.5,b=pk?t*2:0;g.beginPath();g.moveTo(x-b/2-1,y-r);g.lineTo(x+b/2+1,y-r);g.quadraticCurveTo(x+(pk?-a*.3:a),y,x+b/2+1,y+r);g.lineTo(x-b/2-1,y+r);g.quadraticCurveTo(x-(pk?-a*.3:a),y,x-b/2-1,y-r);g.fillStyle='rgba(147,197,253,.45)';g.fill();g.strokeStyle='#3b82c4';g.lineWidth=1.6;g.stroke();
  if(k){line([[x,y-r-8],[x,y+r+8]],K.ink,2);for(const s of[-1,1]){const e=y+s*(r+8),u=(pk?1:-1)*s*8;line([[x-6,e+u],[x,e],[x+6,e+u]],K.ink,2)}}}
function manh(W,H){// mỗi mảnh là lăng kính cụt, góc lệch tỉ lệ với khoảng cách tới trục: mọi tia qua cùng tiêu điểm F
  const wd=W>560,cx=W*(pk?.46:.34),cy=H/2,r=Math.min(H*.4,W*.36),Fd=Math.min(W*.4,wd?260:150),s=pk?-1:1,T0=wd?34:24,mn=wd?9:6,day=y=>pk?mn+T0*(y/r)**2*1.6:mn+T0*(1-(y/r)**2)*1.5,bc=2*r/N,gap=N>1?Math.min(5,bc*.16):0;
  box(0,0,W,H,10,'#101828');line([[6,cy],[W-6,cy]],'#64748b',1.3,[8,5]);T('trục chính',W-10,cy+14,{a:'right',s:13,c:'#94a3b8'});
  for(let i=0;i<N;i++){const y1=-r+i*bc+gap/2,y2=y1+bc-gap,m=(y1+y2)/2,giua=i===(N-1)/2,t1=day(giua?0:y1),t2=day(giua?0:y2);V3.poly([[cx-t1/2,cy+y1],[cx+t1/2,cy+y1],[cx+t2/2,cy+y2],[cx-t2/2,cy+y2]],giua?'rgba(148,197,240,.35)':'rgba(125,200,255,.55)','#bfe3ff',1.4);
    if(!giua){const y=Math.abs(y1)<Math.abs(y2)===!pk?y1:y2,t=day(y);line([[cx-t/2,cy+y],[cx+t/2,cy+y]],'#fde047',3)}
    const x2=W-8,y=cy+m,e=giua?y:y-s*m*(x2-cx)/Fd;tia([[8,y],[cx,y],[x2,e]],'#ff5d5d',wd?2.4:1.8);if(pk&&!giua)line([[cx,y],[cx-Fd,cy]],'rgba(255,130,130,.6)',1.3,[5,5])}
  if(N>1){ball(cx+s*Fd,cy,5,'#fde047');T('F',cx+s*Fd,cy+(wd?20:18),{s:17,w:700,c:'#fde047'})}T('vạch vàng: đáy lăng kính',10,H-14,{a:'left',s:13,c:'#fde047'});
  say(`<p>${N===1?'Một khối có hai mặt song song không làm tia sáng đổi hướng. <b>Tăng số mảnh</b> để ghép thêm các lăng kính nhỏ.':pk?'Đáy các lăng kính quay ra ngoài rìa nên tia sáng lệch ra xa trục: chùm ló phân kì, kéo dài gặp nhau tại F.':'Đáy các lăng kính quay về trục chính nên tia sáng lệch vào trong và gặp nhau tại F.'}${N>2?' Mảnh càng gần rìa làm tia lệch càng nhiều.':''}</p>`)}
start((W,H)=>{if(cd==='lk')return manh(W,H);const wd=W>560,k=(W-8)/(2*R),cx=W/2,cy=H*.5,X=x=>cx+x*k,Y=y=>cy-y*k,F=pk?-f:f,xa=d!==f||pk,{q,m}=xa?anh(d,F):{q:1e6,m:0},that=q>0&&xa,hh=m*h,tr=that&&q>R-1.2||!that&&xa&&-q>R-.5;
  g.save();g.beginPath();g.rect(0,0,W,H);g.clip();
  for(let i=-Math.ceil(cx/k);i<=cx/k;i++)line([[X(i),0],[X(i),H]],i%5?'#eef1f6':'#d5dce8',1);for(let i=-Math.ceil(cy/k);i<=cy/k;i++)line([[0,Y(i)],[W,Y(i)]],i%5?'#eef1f6':'#d5dce8',1);
  line([[0,cy],[W,cy]],K.line,1.6);kinh(cx,cy,Math.min(6.2*k,H*.42),wd?11:7,1);
  const B=[X(-d),Y(h)],I=[cx,Y(h)],xe=R+2;// hai tia từ B
  const c1='#dc2626',c2='#c2410c';tia([B,I],c1,2.2);tia([I,[X(xe),Y(h-h*xe/F)]],c1,2.2);tia([B,[cx,cy]],c2,2.2);tia([[cx,cy],[X(xe),Y(-h*xe/d)]],c2,2.2);
  if(!that&&xa){const u=Math.min(-q,R+6);line([I,[X(-u),Y(h+h*u/F)]],c1,1.5,[6,5]);if(-q>d)line([B,[X(-u),Y(h*u/d)]],c2,1.5,[6,5])}
  // màn
  if(man){const s=that&&!tr?q:13,w=wd?9:6;box(X(s)-w/2,Y(6.6),w,13.2*k,2,'rgba(241,245,249,.92)','#64748b',1.5);T('màn',X(s),Math.max(12,Y(6.6)-10),{s:13,c:K.mut,halo:true});if(!that||tr)box(X(s)-w/2+1,Y(5),w-2,10*k,3,'rgba(220,38,38,.14)')}
  for(const s of[-1,1]){ball(X(s*f),cy,wd?4:3.2,K.ink);T(s*(pk?-1:1)>0?'F':'F′',X(s*f)-(s<0&&(Math.abs(d-f)<.6||xa&&Math.abs(q+f)<.6)?13:0),cy+((s<0&&Math.abs(d-f)<(wd?1.2:2)||xa&&Math.abs(q-s*f)<(wd?1.2:2)&&hh>0)?-1:1)*(wd?17:15),{s:15,w:700,halo:true})}T('O',cx+(wd?13:10),cy+(wd?17:15),{s:15,w:700,halo:true});
  arrow(X(-d),cy,...B,K.blue,wd?4:3);T('A',X(-d),cy+(wd?17:15),{s:15,w:700,c:K.blue,halo:true});T('B',X(-d),B[1]-(wd?13:11),{s:15,w:700,c:K.blue,halo:true});
  if(xa&&!tr){const x=X(q),y=Y(hh),s=Math.sign(hh),lx=!that&&Math.abs(q+d)<(wd?1.3:2.2)?(-q<d?14:-14):0;if(that)arrow(x,cy,x,y,K.green,wd?4:3);else{line([[x,cy],[x,y]],K.green,wd?3.4:2.6,[6,5]);line([[x-6,y+9*s],[x,y],[x+6,y+9*s]],K.green,wd?3:2.4)}T('A′',x+lx,cy+(s>0?1:-1)*(wd?17:15),{s:15,w:700,c:K.green,halo:true});T('B′',x+lx,clamp(y-(lx?-4:s*(wd?13:11)),10,H-10),{s:15,w:700,c:K.green,halo:true})}
  g.restore();const dc=x=>vn(Math.abs(x),1).replace(',0','')+' cm';T(`d = ${cm(d)}`,wd?10:4,14,{a:'left',s:15,w:700,c:K.blue,halo:true});T(`AB = 3 cm`,wd?10:4,wd?34:30,{a:'left',s:14,c:K.blue,halo:true});
  if(xa){T(`d′ = ${dc(q)}`,W-(wd?10:4),14,{a:'right',s:15,w:700,c:K.green,halo:true});T(`A′B′ = ${dc(hh)}`,W-(wd?10:4),wd?34:30,{a:'right',s:14,c:K.green,halo:true})}T('ô nhỏ 1 cm',W-(wd?10:4),H-12,{a:'right',s:12,c:K.mut,halo:true});
  hs=[{x:X(-d),y:(B[1]+cy)/2,r:34,on:x=>{d=clamp(Math.round((cx-x)/k*2)/2,2,20);r1.put(d);dx=1}}];
  const lon=Math.abs(Math.abs(m)-1)<.01?'bằng vật':Math.abs(m)>1?'lớn hơn vật':'nhỏ hơn vật',pz=man?(that&&!tr?' Màn đặt đúng chỗ ảnh nên hứng được ảnh rõ nét.':!that?' Màn chỉ có vệt sáng nhoè vì các tia ló không gặp nhau: ảnh ảo không hứng được.':''):'';
  say(`<p>${!dx&&!pk&&!man&&!Q.has('d')?'Kéo vật AB lại gần thấu kính. <b>Tìm chỗ mà ảnh từ ngược chiều đổi thành cùng chiều</b> với vật.'
   :!xa?'Vật đặt đúng tiêu điểm (d = f): hai tia ló song song nhau nên không cho ảnh ở gần. Qua chỗ này, ảnh đổi loại.'
   :`${pk?'':d>f?'Vật ở ngoài khoảng tiêu cự (d > f): ':'Vật ở trong khoảng tiêu cự (d < f): '}<b>${that?'ảnh thật, ngược chiều':(pk?'Ả':'ả')+'nh ảo, cùng chiều'}, ${lon}</b>.${tr?' Ảnh ở ngoài khung hình.':''}${pz||(that?' Hai tia ló gặp nhau tại B′.':' Hai tia ló xoè ra, chỉ đường kéo dài (nét đứt) gặp nhau tại B′.')}`}</p>`)
},{noPause:true});
