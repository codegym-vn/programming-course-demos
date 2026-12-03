/*{"title":"Thang sóng điện từ","height":530,"out":84,"label":"Thang bước sóng điện từ từ sóng vô tuyến đến tia gamma, hình sóng và vật có kích thước tương đương"}*/
// s = −log10(bước sóng tính bằng m), từ −4 (10 km) đến 13 (0,1 pm)
const S0=-4,S1=13,B=[['sóng vô tuyến',-4,3,'#94a3b8'],['hồng ngoại',3,6.12,'#f87171'],['ánh sáng nhìn thấy',6.12,6.42,'#22c55e'],['tử ngoại',6.42,8,'#a78bfa'],['tia X',8,11,'#60a5fa'],['tia gamma',11,13,'#fbbf24']];
// dải con để nêu ứng dụng: [tới s, ứng dụng]
const UD=[[-1.9,'phát thanh đường dài, liên lạc với tàu biển'],[-.2,'phát thanh FM, bộ đàm'],[.8,'điện thoại di động, định vị GPS'],[2,'Wi-Fi, lò vi sóng, ra đa (dải vi ba)'],[3,'truyền hình vệ tinh, máy quét an ninh (dải vi ba)'],[5,'sưởi ấm, camera nhiệt'],[6.12,'điều khiển từ xa, cáp quang'],[6.42,'chụp ảnh, quang hợp của cây xanh'],[6.55,'phát hiện tiền giả, soi giấy tờ'],[6.8,'khử khuẩn nước và dụng cụ y tế'],[8,'chế tạo chip điện tử'],[9.5,'nghiên cứu vật liệu'],[11,'chụp X-quang xương, soi hành lí'],[13,'xạ trị khối u, khử trùng thực phẩm']];
const VAT=[[-2.6,'ngọn núi'],[-1.3,'toà nhà cao tầng'],[-.5,'ngôi nhà'],[.6,'người'],[1.9,'quả táo'],[2.6,'con kiến'],[4.3,'hạt cát'],[5.6,'tế bào'],[6.5,'vi khuẩn'],[7.7,'virus'],[9.4,'phân tử'],[10.7,'nguyên tử'],[14,'nhỏ hơn nguyên tử']];
const NV=[['chụp X-quang xương tay',4,'Tia X xuyên qua da thịt nhưng bị xương chặn lại nhiều hơn, nên xương hiện trên ảnh.'],['điều khiển ti vi từ xa',1,'Đầu điều khiển phát tia hồng ngoại, mắt người không thấy.'],['khử khuẩn nước uống bằng đèn',3,'Tia tử ngoại bước sóng ngắn phá huỷ vật chất di truyền của vi khuẩn. Không nhìn thẳng vào đèn này.'],['phát thanh cho cả tỉnh',0,'Sóng vô tuyến đi xa, ăng ten của máy thu bắt được.'],['tiêu diệt khối u nằm sâu trong cơ thể',5,'Tia gamma có năng lượng rất cao và đâm xuyên mạnh, phải chiếu đúng chỗ khối u.'],['giúp cây xanh quang hợp',2,'Lá cây hấp thụ chủ yếu ánh sáng đỏ và xanh lam.']];
let s=Q.has('s')?+Q.get('s'):-2.5,iv=+(Q.get('nv')||0),kq=0,t=0;
const sup=n=>(n<0?'⁻':'')+String(Math.abs(n)).replace(/./g,c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]),bo=s=>B.findIndex(b=>s<b[2]),loai=()=>{const i=bo(s);return i<0?5:i};
function doL(s){const l=10**-s,[k,u]=l>=1e3?[1e3,'km']:l>=1?[1,'m']:l>=.01?[.01,'cm']:l>=1e-3?[1e-3,'mm']:l>=1e-6?[1e-6,'µm']:l>=1e-9?[1e-9,'nm']:[1e-12,'pm'],q=l/k;return(q>=100?vn(Math.round(q/10)*10,0):q>=10?vn(q,0):vn(q,1))+' '+u}
function tan(s){let f=3e8*10**s,e=Math.floor(Math.log10(f)),m=f/10**e;if(m>9.95){m=1;e++}return vn(m,1)+'·10'+sup(e)+' Hz'}
const r=range('Bước sóng trong chân không',S0,S1,.02,S0+S1-s,v=>doL(S0+S1-v),v=>{s=S0+S1-v;kq=0});
button('Dùng bức xạ này',()=>{kq=loai()===NV[iv][1]?1:-1},true);button('Nhiệm vụ khác',()=>{iv=(iv+1)%NV.length;kq=0});
// vật so sánh, vẽ trong ô cao khoảng 2h quanh (x,y)
function ve(i,x,y,h){g.save();g.translate(x,y);g.scale(h/40,h/40);const P=(p,f,st)=>{g.beginPath();p.forEach((q,j)=>j?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fillStyle=f;g.fill();if(st){g.strokeStyle=st;g.lineWidth=1.6;g.stroke()}},C=(a,b,c,f,st)=>{g.beginPath();g.arc(a,b,c,0,TAU);g.fillStyle=f;g.fill();if(st){g.strokeStyle=st;g.lineWidth=1.6;g.stroke()}};
  if(i===0){P([[-52,36],[-12,-34],[8,-4],[20,-20],[54,36]],'#84a98c','#3f5f48');P([[-12,-34],[-24,-13],[-14,-18],[-7,-11],[0,-16]],'#fff')}
  else if(i===1){box(-18,-40,36,76,2,'#cbd5e1','#475569',1.6);for(let a=0;a<6;a++)for(let b=0;b<3;b++)box(-13+b*10,-34+a*11,6,7,0,'#60a5fa')}
  else if(i===2){box(-24,-4,48,40,0,'#fde68a','#92400e',1.6);P([[-34,-4],[0,-34],[34,-4]],'#dc2626','#7f1d1d');box(-7,14,14,22,0,'#92400e')}
  else if(i===3){C(0,-29,8,'#f5c99b','#7c4a12');box(-10,-19,20,28,6,'#2563eb','#1e3a8a',1.4);line([[-10,-13],[-17,6]],'#2563eb',5);line([[10,-13],[17,6]],'#2563eb',5);line([[-5,10],[-6,36]],'#334155',6.5);line([[5,10],[6,36]],'#334155',6.5)}
  else if(i===4){C(-9,6,21,'#ef4444');C(9,6,21,'#ef4444');C(-12,-1,5,'#fca5a5');line([[0,-12],[3,-27]],'#7c4a12',4);g.beginPath();g.ellipse(14,-22,10,5,-.4,0,TAU);g.fillStyle='#22c55e';g.fill()}
  else if(i===5){for(const a of[-9,0,9]){line([[a,4],[a*1.9-4,14],[a*2.2,25]],'#1f2937',2);line([[a,0],[a*1.9+2,-9],[a*2.2,-18]],'#1f2937',1.6)}C(-20,2,11,'#3f3f46');C(-1,2,7.5,'#3f3f46');C(17,1,9,'#3f3f46');line([[23,-5],[32,-16],[38,-14]],'#1f2937',1.8)}
  else if(i===6){P([[-24,10],[-18,-14],[2,-24],[22,-12],[26,10],[8,24],[-14,22]],'#eab65f','#8a5a13');P([[-18,-14],[2,-24],[6,-4],[-10,2]],'#f7dda6')}
  else if(i===7){C(0,0,31,'#fecdd3','#be123c');C(5,-3,11,'#be123c');for(const q of[[-15,-12],[-17,9],[4,20],[18,12]])C(q[0],q[1],2.6,'#fb7185')}
  else if(i===8){for(let a=-3;a<4;a++){line([[a*8,12],[a*9+3,25]],'#15803d',1.5);line([[a*8,-12],[a*9-3,-25]],'#15803d',1.5)}box(-34,-13,68,26,13,'#86efac','#15803d',1.8)}
  else if(i===9){for(let a=0;a<12;a++){const q=a*TAU/12;line([[0,0],[30*Math.cos(q),30*Math.sin(q)]],'#7c3aed',2.4);C(30*Math.cos(q),30*Math.sin(q),3.6,'#7c3aed')}C(0,0,21,'#ddd6fe','#6d28d9')}
  else if(i===10){C(-19,14,11,'#fff','#475569');C(19,14,11,'#fff','#475569');C(0,-4,18,'#ef4444','#7f1d1d')}
  else{for(const a of[0,1.05,2.1]){g.beginPath();g.ellipse(0,0,33,12,a,0,TAU);g.strokeStyle='#2563eb';g.lineWidth=1.8;g.stroke();C(33*Math.cos(a),33*Math.sin(a),4,'#2563eb')}C(0,0,6,'#dc2626')}
  g.restore()}
let hs=[];drags(()=>hs);
start((W,H,dt)=>{t+=dt;const wide=W>560,i=loai(),m=12,bw=W-2*m,X=q=>m+(S1-q)/(S1-S0)*bw,by=H-60,bh=26,nm=10**(9-s),col=i===2?`rgb(${mauSang(clamp(nm,382,758))})`:['#64748b','#dc2626','','#7c3aed','#2563eb','#b45309'][i];
  T(B[i][0][0].toUpperCase()+B[i][0].slice(1),m,16,{a:'left',s:20,min:17,w:700,c:i===2?K.ink:col});T(`λ = ${doL(s)}     f = ${tan(s)}`,m,40,{a:'left',s:15,min:13,w:600});
  // sóng: bề rộng một bước sóng vẽ theo thang logarit, chỉ để so dài ngắn
  const cy=(by-46)/2+(wide?20:18),wr=wide?W*.58:W*.6,lp=lerp(wide?230:150,7,(s-S0)/(S1-S0))**1,amp=wide?40:27,p=[],n=Math.ceil((wr-m)*1.4);for(let j=0;j<=n;j++){const x=m+(wr-m-16)*j/n;p.push([x,cy-amp*Math.sin(TAU*((x-m)/lp-t*.5))])}line(p,col,i===2?4:2.8);arrow(wr-18,cy,wr+6,cy,K.line,2);T('hình sóng không đúng tỉ lệ',m,cy+amp+15,{a:'left',s:12,c:K.mut});
  const k=VAT.findIndex(v=>s<v[0]),vx=(wr+W)/2+8;ve(k,vx,cy-8,wide?44:31);T(k>11?'nhỏ hơn nguyên tử':'λ cỡ '+VAT[k][1],vx-(wide?0:4),cy+(wide?54:42),{s:13,w:600});
  // quang phổ nhìn thấy phóng to
  const gw=wide?230:170,gx=clamp(X(6.27)-gw/2,m+60,W-m-gw),gy=by-40;for(let x=0;x<gw;x++){g.fillStyle=`rgb(${mauSang(lerp(382,758,x/gw))})`;g.fillRect(gx+x,gy,1.5,13)}
  line([[gx+gw,gy+13],[X(6.12),by]],'#94a3b8',1);line([[gx,gy+13],[X(6.42),by]],'#94a3b8',1);T('nhìn thấy',gx-6,gy+6,{a:'right',s:12,c:K.mut});if(i===2)ball(gx+gw*clamp((nm-382)/376,0,1),gy+6,6,'#fff');
  B.forEach(([n,a,b,c],j)=>{if(j===2){g.fillStyle='#fff';g.fillRect(X(b),by,X(a)-X(b),bh);for(let x=0;x<X(a)-X(b);x++){g.fillStyle=`rgb(${mauSang(lerp(400,740,x/(X(a)-X(b))))})`;g.fillRect(X(b)+x,by,1.4,bh)}}else{g.globalAlpha=j===i?1:.55;g.fillStyle=c;g.fillRect(X(b),by,X(a)-X(b),bh);g.globalAlpha=1;T(n.replace('tia ','').replace('X','tia X'),(X(a)+X(b))/2,by+bh+(wide||[0,3,5].includes(j)?12:27),{s:13,min:12,w:j===i?700:500})}});
  // dải vi ba nằm trong sóng vô tuyến: 1 m đến 1 mm
  line([[X(0),by+bh-3],[X(3),by+bh-3]],'#334155',2.2);T('vi ba',X(1.5),by+bh/2-2,{s:12,w:600});
  line([[X(s),by-7],[X(s),by+bh+4]],K.ink,3);ball(X(s),by-8,8,K.ink);hs=[{x:X(s),y:by+4,r:38,on:x=>{s=clamp(S1-(x-m)/bw*(S1-S0),S0,S1);r.put(S0+S1-s);kq=0}}];
  const[nv,d,gt]=NV[iv],u=UD.find(q=>s<q[0])||UD[UD.length-1];
  say(kq===1?`<p><span class="ok">Đúng.</span> ${gt} Thử nhiệm vụ khác.</p>`:kq===-1?`<p><span class="no">Chưa hợp.</span> ${B[i][0][0].toUpperCase()+B[i][0].slice(1)} ở bước sóng này dùng cho: ${u[1]}. Cần một bức xạ bước sóng ${d>i?'ngắn':'dài'} hơn.</p>`
   :`<p>Nhiệm vụ: tìm bức xạ để <b>${nv}</b>.</p><p>Bước sóng này dùng cho: ${u[1]}.</p>`)
});
if(Q.has('s'))running=false;
