/*{"title":"Mắt nhìn vật gần và xa","height":570,"out":64,"label":"Mắt cắt dọc: ánh sáng từ cái cây đi qua giác mạc và thể thuỷ tinh tới màng lưới; bên cạnh là hình người đó nhìn thấy"}*/
// Mắt rút gọn, tính theo dioptre: cần = 1/d + R - P ; mắt tự phồng thêm được 0..A ; phần còn thiếu e làm ảnh lệch màng lưới
// ?che-do=thuong|can|vien|loan ; ?kinh=0|pk|ht|tru ; ?xa=0..100
const MAT={thuong:['Thường',0,10],can:['Cận thị',-3,10],vien:['Viễn thị',2,4],loan:['Loạn thị',0,10]},KINH={0:['Không đeo',0],pk:['Kính phân kì',-3],ht:['Kính hội tụ',2],tru:['Kính loạn thị',0]};
let m=MAT[Q.get('che-do')]?Q.get('che-do'):'thuong',k=KINH[Q.get('kinh')]?Q.get('kinh'):'0',u=+(Q.get('xa')??45),thay={gan:0,xa:0},xd=u,ac=-1;
const kc=u=>.25*20**(u/100),chu=u=>{const d=kc(u);return d<.995?Math.round(d*100)+' cm':vn(d,1)+' m'};
const tinh=(m,k,d)=>{const[,R,A]=MAT[m],P=KINH[k][1],c=1/d+R-P,a=clamp(c,0,A);return{a,e:c-a,l:(m==='loan')!==(k==='tru')?2:0}},ro=q=>Math.abs(q.e)<.3&&!q.l;
const moi=()=>{thay={gan:0,xa:0}};
seg('Mắt',Object.entries(MAT).map(([a,b])=>[a,b[0]]),m,v=>{m=v;moi()});const sk=select('Đeo kính',Object.entries(KINH).map(([a,b])=>[a,b[0]]),k,v=>{k=v;moi()});
const rg=range('Vật cách mắt',0,100,1,u,chu,v=>u=v);nhNua(140,rg);
// cảnh nhìn thấy, vẽ một lần rồi nhoè bằng cách lấy trung bình nhiều bản lệch nhau
let canh;function taoCanh(){canh=document.createElement('canvas');canh.width=canh.height=300;const g0=g;g=canh.getContext('2d');g.fillStyle='#dff0fc';g.fillRect(0,0,300,300);g.fillStyle='#b7d99a';g.fillRect(0,214,300,90);svVe('thong',150,140,170);svVe('tho',232,232,48);g=g0}
function nhin(x,y,r,b,doc){if(!canh)taoCanh();g.save();g.beginPath();g.arc(x,y,r,0,TAU);g.clip();const n=b<.4?1:26;for(let i=0;i<n;i++){const q=Math.sqrt(i/n)*b,a=i*2.39996;g.globalAlpha=1/(i+1);g.drawImage(canh,x-r+(doc?0:Math.cos(a)*q),y-r+(doc?(i/(n-1||1)*2-1)*b*((i%2)*2-1):Math.sin(a)*q),2*r,2*r)}g.restore();g.beginPath();g.arc(x,y,r,0,TAU);g.lineWidth=3;g.strokeStyle='#475569';g.stroke()}
let hs=[];drags(()=>hs);
start((W,H,_,dt)=>{const w=W>560,r=w?Math.min(H*.34,124):Math.min(H*.24,W*.185),ex=w?W*.55:W*.66,cy=w?H*.5:H*.66,x1=w?34:20,x2=ex-r*1.12-(w?66:38);xd+=(u-xd)*Math.min(1,dt*9);if(Q.has('tinh'))xd=u;
  const q=tinh(m,k,kc(u)),ox=lerp(x2,x1,xd/100),h=r*.36,co=ex-r*1.13,lx=ex-r*.74,nx=ex-r*.62,rr=r*.95;if(ac<0)ac=q.a;ac+=(q.a-ac)*Math.min(1,dt*8);
  hs=[{x:ox,y:cy,r:40,on:x=>{u=clamp(Math.round((x2-x)/(x2-x1)*100),0,100);rg.put(u)}}];
  // cầu mắt
  const A=-.02;g.lineCap='round';line([[ex+r*.9,cy+r*.36],[ex+r*1.32,cy+r*.5]],'#b98a2c',r*.27);line([[ex+r*.9,cy+r*.36],[ex+r*1.32,cy+r*.5]],'#f2cf6b',r*.2);
  g.beginPath();g.arc(ex,cy,r,0,TAU);g.fillStyle='#f8fafc';g.fill();g.strokeStyle='#64748b';g.lineWidth=1.6;g.stroke();
  g.beginPath();g.arc(ex,cy,r*.95,-2.45,2.45);g.strokeStyle='#b4433a';g.lineWidth=r*.045;g.stroke();g.beginPath();g.arc(ex,cy,r*.9,-2.2,2.2);g.strokeStyle='#f0b429';g.lineWidth=r*.06;g.stroke();
  g.beginPath();g.arc(ex,cy,r*.87,0,TAU);g.fillStyle='#fff6e6';g.fill();
  // giác mạc phồng ra trước, khoang thuỷ dịch
  const gy=r*.5,gx=ex-r*.86;g.beginPath();g.moveTo(gx,cy-gy);g.bezierCurveTo(ex-r*1.1,cy-r*.34,ex-r*1.2,cy-r*.16,ex-r*1.2,cy);g.bezierCurveTo(ex-r*1.2,cy+r*.16,ex-r*1.1,cy+r*.34,gx,cy+gy);g.quadraticCurveTo(ex-r*.7,cy,gx,cy-gy);g.fillStyle='#dcf0fb';g.fill();g.beginPath();g.moveTo(gx,cy-gy);g.bezierCurveTo(ex-r*1.1,cy-r*.34,ex-r*1.2,cy-r*.16,ex-r*1.2,cy);g.bezierCurveTo(ex-r*1.2,cy+r*.16,ex-r*1.1,cy+r*.34,gx,cy+gy);g.strokeStyle='#3b82c4';g.lineWidth=3;g.stroke();
  // thể thuỷ tinh: nhìn gần thì phồng; dây treo
  const day=r*lerp(.105,.2,clamp(ac/5,0,1)),cao=r*lerp(.4,.355,clamp(ac/5,0,1));for(const s of[-1,1]){line([[lx,cy+s*cao],[ex-r*.72,cy+s*r*.5]],'#94a3b8',1.5);line([[ex-r*.9,cy+s*r*.47],[ex-r*.885,cy+s*r*.2]],'#7a4b22',r*.06)}
  const tt=()=>{g.beginPath();g.ellipse(lx,cy,day,cao,0,0,TAU);g.fillStyle='rgba(125,190,240,.55)';g.fill();g.strokeStyle='#2563eb';g.lineWidth=2;g.stroke()};
  // tia sáng từ ngọn (cam) và gốc cây (tím)
  const lech=clamp((m==='loan'&&q.l?-1.6:q.e)*.125*r,-r*.42,r*.36),RR=r*.885;
  const cat=(a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],fx=a[0]-ex,fy=a[1]-cy,A=dx*dx+dy*dy,B=2*(fx*dx+fy*dy),C=fx*fx+fy*fy-RR*RR,t=(-B+Math.sqrt(Math.max(0,B*B-4*A*C)))/(2*A);return[a[0]+dx*t,a[1]+dy*t]};
  const gl=k==='0'?0:co-(w?24:15),vet=[];
  for(const[s,c]of[[-1,'#ea580c'],[1,'#7c3aed']]){const t=[ox,cy+s*h],F=cat([nx,cy],[nx+(nx-ox),cy-s*h]),d=Math.hypot(F[0]-nx,F[1]-cy),I=[F[0]+(F[0]-nx)/d*lech,F[1]+(F[1]-cy)/d*lech],e=[];
    for(const a of[-1,1]){const p1=[co-r*.02,cy+a*r*.17],p2=[lx,cy+a*r*.145],p=[t];if(gl){const f=(gl-ox)/(p1[0]-ox),yt=lerp(t[1],cy,f),yy=lerp(t[1],p1[1],f);p.push([gl,yt+(yy-yt)*(1+KINH[k][1]*.07)])}p.push(p1,p2);const z=cat(p2,I);p.push(z);line(p,c,1.7);if(lech>2)line([z,I],c,1.3,[4,4]);e.push(z)}
    vet.push([e,c]);if(Math.abs(lech)>2)ball(I[0],I[1],3.2,c)}
  tt();for(const[e,c]of vet){const b=Math.hypot(e[0][0]-e[1][0],e[0][1]-e[1][1]);line(e,c,b<3?6:4.5)}
  // kính
  if(gl){const G=r*.42,a=w?5:3.4;g.beginPath();if(k==='pk'){g.moveTo(gl-a*1.8,cy-G);g.lineTo(gl+a*1.8,cy-G);g.quadraticCurveTo(gl-a*.8,cy,gl+a*1.8,cy+G);g.lineTo(gl-a*1.8,cy+G);g.quadraticCurveTo(gl+a*.8,cy,gl-a*1.8,cy-G)}else if(k==='ht'){g.moveTo(gl,cy-G);g.quadraticCurveTo(gl+a*3.4,cy,gl,cy+G);g.quadraticCurveTo(gl-a*3.4,cy,gl,cy-G)}else{g.moveTo(gl-a,cy-G);g.lineTo(gl+a*.8,cy-G);g.quadraticCurveTo(gl+a*2.8,cy,gl+a*.8,cy+G);g.lineTo(gl-a,cy+G);g.closePath()}g.fillStyle='rgba(148,210,235,.6)';g.fill();g.strokeStyle='#0f766e';g.lineWidth=2;g.stroke();T(KINH[k][0].toLowerCase(),gl,cy-G-(w?14:11),{s:13,min:11,w:650,c:'#0f766e',halo:true})}
  svVe('thong',ox,cy+h*.05,h*2.05);
  // nhãn
  const N=(t,tx,ty,px,py,a)=>{line([[tx+(a==='left'?-3:a==='right'?3:0),ty+(a?0:ty<py?8:-8)],[px,py]],'#94a3b8',1.2);T(t,tx,ty,{a,s:13,min:11,c:K.ink,halo:true})};
  if(w){N('giác mạc',ex-r*1.35,cy+r*.86,ex-r*1.13,cy+r*.2,'right');N('thể thuỷ tinh',ex-r*.95,cy+r*1.2,lx,cy+cao,'');N('màng lưới',ex+r*.5,cy-r*1.2,ex+r*.5,cy-r*.74,'');N('mống mắt',ex-r*.95,cy-r*1.2,ex-r*.89,cy-r*.3,'');N('dây thần kinh thị giác',ex+r*.95,cy+r*1.17,ex+r*1.15,cy+r*.5,'')}
  else{N('thể thuỷ tinh',ex-r*.8,cy+r*1.25,lx,cy+cao,'');N('màng lưới',ex+r*.55,cy+r*1.25,ex+r*.5,cy+r*.74,'')}
  // người đó nhìn thấy
  const R=w?62:44,sx=w?W-R-8:W-R-6,sy=w?R+26:R+5,b=q.l?R*.13:Math.min(R*.24,Math.abs(q.e)*R*.085);T(w?'Người này thấy':'Người này thấy:',w?sx:sx-R-12,w?12:26,{s:14,min:12,w:650,a:w?'center':'right'});const r0=ro(q);T(r0?'rõ nét':'bị mờ',w?sx:sx-R-12,w?sy+R+16:46,{s:15,w:700,a:w?'center':'right',c:r0?K.green:K.red});nhin(sx,sy,R,r0?0:b,!!q.l);
  if(w)T('Khoảng cách, độ lệch của ảnh vẽ không theo tỉ lệ',10,H-8,{a:'left',s:12,min:11,c:K.mut});
  if(r0){if(kc(u)<=.36)thay.gan=1;if(kc(u)>=2.8)thay.xa=1}const du=thay.gan&&thay.xa,ten=k==='0'?'':KINH[k][0];
  say('<p>'+(q.l?(m==='loan'?'Giác mạc cong không đều nên tia sáng hội tụ ở nhiều điểm, ảnh bị nhoè theo một hướng. Tìm kính giúp mắt này nhìn rõ.':'Mắt này không loạn thị, kính loạn thị lại làm ảnh nhoè. Chọn kính khác.'):
   q.e<-.3?(k==='ht'?'Kính hội tụ làm tia sáng chụm sớm, ảnh nằm <b>trước</b> màng lưới.':'Thể thuỷ tinh đã dẹt hết mức mà ảnh vẫn nằm <b>trước</b> màng lưới nên vật ở xa bị mờ. '+(m==='can'?'Đeo kính nào thì ảnh lùi về đúng chỗ?':'')):
   q.e>.3?'Thể thuỷ tinh đã phồng hết mức mà ảnh vẫn nằm <b>sau</b> màng lưới nên vật ở gần bị mờ. '+(m==='vien'?(k==='0'?'Đeo kính nào để kéo ảnh về?':'Kính này chưa đúng.'):''):
   m!=='thuong'&&k!=='0'&&du?`<span class="ok">Đúng kính rồi.</span> ${ten} đưa ảnh về màng lưới, nên cả vật gần và vật xa đều rõ.`:
   m==='thuong'&&k==='0'?(u<35?'Vật ở gần: thể thuỷ tinh <b>phồng lên</b> để ảnh hiện đúng trên màng lưới. Giờ kéo cây ra xa.':u>75?'Vật ở xa: thể thuỷ tinh <b>dẹt lại</b>, ảnh vẫn ở đúng màng lưới. Thử mắt cận thị ở cùng khoảng cách này.':'Kéo cây mô hình lại gần rồi ra xa, nhìn thể thuỷ tinh đổi độ phồng. Ảnh trên màng lưới ngược chiều, não giúp ta thấy vật đứng thẳng.'):
   m==='thuong'?'Vẫn thấy rõ, nhưng mắt thường đeo kính này phải điều tiết nhiều hơn nên dễ mỏi.':
   `Ở ${chu(u)} ảnh hiện đúng trên màng lưới. Kéo cây ${thay.gan?'ra xa':thay.xa?'lại gần':'lại gần rồi ra xa'} xem còn rõ không.`)+'</p>')
},{noPause:true});
