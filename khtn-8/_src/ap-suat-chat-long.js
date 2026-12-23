/*{"title":"Áp suất chất lỏng","height":580,"out":66,"label":"Đầu dò có màng cao su trong bình chất lỏng, nối với ống chữ U cho biết áp suất"}*/
// Đầu dò nối ống chữ U: độ chênh hai nhánh (cm nước màu) = độ sâu × D chất lỏng / D nước. Bỏ qua độ cứng của màng.
// ?long=dau|nuoc|muoi, sau=độ sâu cm, ngang=0..100, huong=len|xuong|trai|phai, M=1: có điểm đã đánh dấu (Ms, Mn, Ml)
const CL={dau:['Dầu ăn',.9,'#fbe08a','#ca8a04'],nuoc:['Nước',1,'#bfe0fb','#3b82f6'],muoi:['Nước muối đặc',1.2,'#a9d8d2','#0f766e']},HU={len:['Lên',0,-1],xuong:['Xuống',0,1],trai:['Trái',-1,0],phai:['Phải',1,0]};
let cl=CL[Q.get('long')]?Q.get('long'):'nuoc',h=+(Q.get('sau')||8),nx=+(Q.get('ngang')||35),hu=HU[Q.get('huong')]?Q.get('huong'):'len',M=Q.has('M')?{h:+(Q.get('Ms')||8),nx:+(Q.get('Mn')||75),cl,hu:'trai'}:null;const thu=new Set([hu]);let thuH=h;
const doc=(h,cl)=>h*CL[cl][1];
const r1=range('Độ sâu',2,24,1,h,v=>v+' cm',v=>datH(v)),r2=range('Sang ngang',0,100,1,nx,v=>v<34?'bên trái':v>66?'bên phải':'ở giữa',v=>nx=v);nhNua(130,r1,r2);
seg('Quay màng cao su về phía',Object.entries(HU).map(([k,v])=>[k,v[0]]),hu,v=>{hu=v;thu.add(v)});select('Chất lỏng',Object.entries(CL).map(([k,v])=>[k,v[0]]),cl,v=>{cl=v;M=null;thu.clear();thu.add(hu)});
button('Đánh dấu M',()=>{M={h,nx,cl,hu}});
function datH(v){if(v!==thuH){thu.clear();thu.add(hu);thuH=v}h=v}
let hs=[];drags(()=>hs);
function dauDo(x,y,s,hu,k,mo){// hộp tròn dẹt có màng ở phía hu; tâm MÀNG nằm đúng tại (x,y); k 0..1: độ lõm
  const[,dx,dy]=HU[hu],a=Math.atan2(dy,dx),R=s;g.save();if(mo)g.globalAlpha=.4;g.translate(x,y);g.rotate(a);box(-R*1.05,-R,R*1.05,2*R,R*.3,'#e2e8f0','#334155',2);
  g.beginPath();g.moveTo(0,-R*.92);g.quadraticCurveTo(-k*R*1.7,0,0,R*.92);g.closePath();g.fillStyle=CL[cl][2];g.fill();g.beginPath();g.moveTo(0,-R*.92);g.quadraticCurveTo(-k*R*1.7,0,0,R*.92);g.strokeStyle='#dc2626';g.lineWidth=4;g.lineCap='round';g.stroke();g.restore();
  // mũi tên chất lỏng ép vuông góc vào màng, dài theo áp suất
  if(!mo)for(const t of[-.55,0,.55]){const l=9+k*24,px=-dy*t*R,py=dx*t*R;arrow(x+dx*(l+3)+px,y+dy*(l+3)+py,x+dx*3+px,y+dy*3+py,K.vio,2)}return[x-dx*R*1.05,y-dy*R*1.05]}
start((W,H)=>{const w=W>560,c=CL[cl],s=(H-40)/31,y0=28,by=y0+28*s,bx=10,bw=w?W*.52:W*.56,R=w?17:14,X=n=>bx+R*2.6+(bw-R*5.2)*n/100,Y=v=>y0+v*s,x=X(nx),y=Y(h),k=doc(h,cl)/30;
  box(bx,y0,bw,by-y0,0,c[2]);for(let v=5;v<28;v+=5){line([[bx,Y(v)],[bx+9,Y(v)]],K.line,1.3);T(v+(v===5?' cm':''),bx+13,Y(v),{a:'left',s:12,min:11,c:K.mut})}
  line([[bx,y0],[bx+bw,y0]],c[3],2);
  // ống chữ U
  const ux=w?W*.7:W*.73,ug=w?44:36,ur=w?8:6.5,ub=H-26,ut=30,um=(ut+ub-ug/2)/2,de=doc(h,cl)/30*(ub-ug/2-ut-4),q=de/2,yl=um+q,yr=um-q;
  box(ux-ur-12,12,ug+2*ur+24,H-18,6,'#f8fafc','#cbd5e1',1.3);
  const path=(a,b,wd,col)=>{g.beginPath();g.moveTo(ux,a);g.lineTo(ux,ub-ug/2);g.arc(ux+ug/2,ub-ug/2,ug/2,Math.PI,0,true);g.lineTo(ux+ug,b);g.strokeStyle=col;g.lineWidth=wd;g.lineCap='butt';g.stroke()};path(22,22,ur*2+3,'#64748b');path(21,21,ur*2,'#fff');path(yl,yr,ur*2,'#f472b6');
  // ống mềm nối đầu dò với nhánh trái
  const tam=HU[hu],e0=[x-tam[1]*R*1.05,y-tam[2]*R*1.05],ox=e0[0]+(tam[1]?0:R*1.5*(nx<50?-1:1));g.beginPath();g.moveTo(...e0);if(tam[1])g.bezierCurveTo(e0[0]-tam[1]*22,e0[1],e0[0]-tam[1]*22,y0,e0[0]-tam[1]*18,12);else if(hu==='len')g.bezierCurveTo(e0[0],e0[1]+26,e0[0]+R*2.4,e0[1]+26,e0[0]+R*2.2,y-8),g.lineTo(e0[0]+R*2.2,12);else g.lineTo(e0[0],12);
  const xe=tam[1]?e0[0]-tam[1]*18:hu==='len'?e0[0]+R*2.2:e0[0];g.quadraticCurveTo(xe,5,xe+8,5);g.lineTo(ux-8,5);g.quadraticCurveTo(ux,5,ux,22);g.strokeStyle='#92400e';g.lineWidth=5;g.lineJoin='round';g.stroke();g.strokeStyle='#e7c9a5';g.lineWidth=2.4;g.stroke();
  line([[bx,y0-12],[bx,by],[bx+bw,by],[bx+bw,y0-12]],K.line,3.5);
  if(M){const mx=X(M.nx),my=Y(M.h);line([[mx,my],[x,my]],K.org,1.3,[5,5]);ball(mx,my,9,'#fff7ed','M',K.org,K.org)}
  line([[x,y0],[x,y]],K.vio,1.4,[4,4]);dauDo(x,y,R,hu,k);
  // độ chênh
  const tx=ux+ug+ur+(w?26:12);line([[ux-ur,yl],[ux+ug+ur+9,yl]],K.vio,1.2,[4,3]);line([[ux+ug-ur,yr],[ux+ug+ur+9,yr]],K.vio,1.2,[4,3]);arrow(ux+ug+ur+6,um,ux+ug+ur+6,yr,K.vio,1.6);arrow(ux+ug+ur+6,um,ux+ug+ur+6,yl,K.vio,1.6);
  if(w){T('Độ chênh',tx,um-24,{a:'left',s:14,c:K.mut});T(vn(doc(h,cl),1)+' cm',tx,um,{a:'left',s:19,w:700,c:K.vio});T('càng lớn thì',tx,um+26,{a:'left',s:13,c:K.mut});T('áp suất càng lớn',tx,um+43,{a:'left',s:13,c:K.mut})}else T(vn(doc(h,cl),1),Math.min(tx+14,W-14),um,{s:15,min:13,w:700,c:K.vio,halo:true}),T('cm',Math.min(tx+14,W-14),um+16,{s:13,c:K.vio});
  hs=[{x,y,r:34,on:(a,b)=>{nx=clamp(Math.round((a-X(0))/(X(100)-X(0))*100),0,100);datH(clamp(Math.round((b-y0)/s),2,24));r1.put(h);r2.put(nx)}}];
  const p=doc(h,cl),pm=M&&doc(M.h,M.cl);
  say('<p>'+(M&&(Math.abs(nx-M.nx)>12||h!==M.h)?(h===M.h?'<b>Cùng độ sâu</b> với M nên áp suất bằng nhau, dù ở chỗ khác trong bình.':`Đầu dò ${h>M.h?'sâu':'nông'} hơn M nên áp suất ${h>M.h?'lớn':'nhỏ'} hơn. Đưa nó về ngang M ở chỗ khác xem sao.`):thu.size===4?'Cả bốn hướng đều cho cùng độ chênh: chất lỏng ép theo <b>mọi hướng</b> như nhau. Giờ bấm Đánh dấu M rồi rê sang chỗ khác.'
   :thu.size>1?`Đổi hướng màng mà độ chênh vẫn ${vn(p,1)} cm. Thử nốt các hướng còn lại.`:M?'Đã đánh dấu M. Rê đầu dò sang ngang, rồi rê xuống sâu hơn và so độ chênh.':h>=14?'Càng sâu, màng lõm càng nhiều và độ chênh càng lớn. Giữ độ sâu này, quay màng sang hướng khác.':'Chất lỏng ép màng cao su lõm vào. Kéo đầu dò xuống sâu hơn và xem ống chữ U.')+'</p>')},{noPause:true});
