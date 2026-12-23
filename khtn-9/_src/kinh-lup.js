/*{"title":"Dùng kính lúp","height":550,"out":66,"label":"Kính lúp đặt trên nhãn hộp sữa in chữ rất nhỏ, bên cạnh là vị trí của mắt, kính và chữ"}*/
// ?G = 2|5|10 ; d = khoảng cách kính tới chữ (cm) ; soi = 0..2 ; dap = chỉ số phương án đã chọn
// Mắt nhìn xuống, cách nhãn 25 cm. f = 25/G. Độ phóng to = 25/(25 - d(25 - d)/f), bằng đúng G khi d = f.
const LO=['7294','7249','1294','7264'];let G0=+(Q.get('G')||5),d=+(Q.get('d')||.5),soi=+(Q.get('soi')||0),P=null,dap=Q.has('dap')?LO[+Q.get('dap')]:'',dx=Q.has('d');const dung=LO[Math.floor(rng(Date.now()%9973)()*4)];const ma=Q.has('dap')?'7294':dung;
const sG=seg('Số bội giác',[[2,'2×'],[5,'5×'],[10,'10×']],G0,v=>{G0=v;dx=true}),rd0=range('Kính cách chữ',0,15,.1,d,v=>vn(v,1)+' cm',v=>{d=v;dx=true}),ss=seg('Soi vào',[[0,'tên'],[1,'bảng'],[2,'số lô']],soi,v=>{soi=v;P=null}),
 sl=select('Số lô là',[['','?'],...LO.map(x=>[x,x])],dap,v=>dap=v);rd0.closest('.f').style.flex='1 1 180px';
let hs=[];drags(()=>hs);
const SF='px system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif';
// nhãn hộp sữa, vẽ bằng toạ độ 0..w, 0..h ; chữ thân 5,5 px, số lô 3,6 px
function nhan(w,h){g.fillStyle='#fffdf5';g.fillRect(-400,-400,w+800,h+800);g.fillStyle='#dbeafe';g.fillRect(0,0,w,h*.27);g.strokeStyle='#93b4d8';g.lineWidth=1.2;g.strokeRect(0,0,w,h);
  const t=(s,x,y,z,c,b,a)=>{g.save();g.translate(x,y);g.scale(z/40,z/40);g.font=(b||500)+' 40'+SF;g.textAlign=a||'left';g.textBaseline='middle';g.fillStyle=c||'#1f2937';g.fillText(s,0,0);g.restore()};
  t('SỮA TƯƠI',w/2,h*.1,Math.min(26,w*.085),'#1d4ed8',800,'center');t('tiệt trùng, có đường',w/2,h*.2,9,'#1d4ed8',600,'center');
  const L=['Thành phần: sữa tươi 96%, đường 3,8%,','chất ổn định.','Lắc đều trước khi uống. Bảo quản nơi khô,','tránh ánh nắng. Sau khi mở, giữ lạnh','và dùng trong 2 ngày.'],x=w*.07,k=h*.052;L.forEach((s,i)=>t(s,x,h*.335+i*k,5.5));
  const y0=h*.335+5*k+h*.02;[['Trong 100 ml',''],['Năng lượng','75 kcal'],['Chất đạm','3,0 g'],['Chất béo','3,2 g'],['Calcium','105 mg']].forEach(([a,b],i)=>{const y=y0+i*k;g.strokeStyle='#94a3b8';g.lineWidth=.4;g.beginPath();g.moveTo(x,y+k*.5);g.lineTo(x+w*.42,y+k*.5);g.stroke();t(a,x,y,5.5,'#1f2937',i?500:700);t(b,x+w*.42,y,5.5,'#1f2937',600,'right')});
  const gx=w*.75,gy=h*.34,u=Math.min(w*.11,h*.12);g.beginPath();g.moveTo(gx-u*.8,gy+u*.5);g.lineTo(gx-u*.62,gy+u*2.6);g.lineTo(gx+u*.62,gy+u*2.6);g.lineTo(gx+u*.8,gy+u*.5);g.fillStyle='#fff';g.fill();g.beginPath();g.moveTo(gx-u,gy);g.lineTo(gx-u*.7,gy+u*2.7);g.lineTo(gx+u*.7,gy+u*2.7);g.lineTo(gx+u,gy);g.strokeStyle='#7aa5cf';g.lineWidth=2.2;g.stroke();g.beginPath();g.ellipse(gx,gy+u*.5,u*.86,u*.14,0,0,TAU);g.fillStyle='#e8f1fb';g.fill();g.lineWidth=1;g.stroke();
  t('Số lô: '+ma,w*.75,h*.81,3.6,'#1f2937',600,'center')}
start((W,H)=>{const wd=W>560,f=25/G0,e=25-d,M=clamp(1/Math.max(1e-6,Math.abs(1-d*e/f/25))*Math.sign(1-d*e/f/25||1),-30,30),cw=wd?170:74,w=W-cw-(wd?18:8),h=H-4,r=(G0===2?1:G0===5?.82:.62)*(wd?98:72);
  // độ nhoè (điôp): mắt học sinh điều tiết được tới khoảng 10 cm, không nhìn rõ được khi ảnh rơi ra sau mắt
  const q=Math.abs(d-f)<1e-9?1e9:f*d/(d-f),D=e-q;let nh=0;if(d>f+1e-6)nh=D>0&&q<e?Math.max(0,100/D-10):100/Math.max(.5,q-e);nh=Math.min(nh,11);
  if(!P){const s=[[w*.42,h*.19],[w*.49-10,h*.667],[w*.75,h*.81]][soi];P=[s[0]/w,s[1]/h]}const X=2+P[0]*w,Y=2+P[1]*h;
  g.save();g.beginPath();g.rect(1,1,w+2,h+2);g.clip();g.translate(2,2);nhan(w,h);g.restore();
  // tay cầm rồi nhìn qua kính
  const ta=X>w*.55?Math.PI*.75:Math.PI*.25,hx=Math.cos(ta)*(Y>h*.6?1:1),hy=Math.sin(ta)*(Y>h*.6?-1:1);g.save();g.beginPath();g.rect(0,0,W-cw-4,H);g.clip();line([[X+hx*(r+5),Y+hy*(r+5)],[X+hx*(r+(wd?82:54)),Y+hy*(r+(wd?82:54))]],'#334155',wd?15:11);line([[X+hx*(r+8),Y+hy*(r+8)],[X+hx*(r+20),Y+hy*(r+20)]],'#94a3b8',wd?15:11);
  g.beginPath();g.arc(X,Y,r,0,TAU);g.clip();const bl=nh*.75*(wd?3.6:3)*.9,K0=nh<.05?1:Math.min(44,8+Math.round(bl*1.8));for(let j=0;j<K0;j++){const s=K0===1?0:Math.sqrt((j+.5)/K0)*bl,a=j*2.39996;g.save();g.globalAlpha=1/(j+1);g.translate(X+Math.cos(a)*s,Y+Math.sin(a)*s);g.scale(M,M);g.translate(-(X-2),-(Y-2));nhan(w,h);g.restore()}
  g.restore();const gl=g.createRadialGradient(X-r*.35,Y-r*.4,r*.1,X,Y,r);gl.addColorStop(0,'rgba(255,255,255,.12)');gl.addColorStop(1,'rgba(147,197,253,.22)');ball(X,Y,r,gl,'','','#334155');g.beginPath();g.arc(X,Y,r+2,0,TAU);g.strokeStyle='#334155';g.lineWidth=5;g.stroke();T(G0+'×',X,Y-r-(Y-r<24?-2*r-14:13),{s:14,w:700,halo:true});
  hs=[{x:X,y:Y,r:r,on:(x,y)=>{P=[clamp((x-2)/w,.04,.96),clamp((y-2)/h,.04,.96)]}}];
  // mắt, kính, chữ nhìn từ bên cạnh
  const x0=W-cw/2+(wd?-18:0),yp=H-36,k=(yp-(wd?52:46))/25,yk=yp-d*k,hw=wd?40:24,ye=yp-25*k,fx=x0+hw+4;T('mắt',x0,ye-(wd?25:22),{s:14,w:650});g.beginPath();g.moveTo(x0-16,ye);g.quadraticCurveTo(x0,ye-13,x0+16,ye);g.quadraticCurveTo(x0,ye+16,x0-16,ye);g.fillStyle='#fff';g.fill();g.strokeStyle='#b77a52';g.lineWidth=2.4;g.stroke();ball(x0,ye+3,6,'#7c4a1d');
  const yf=Math.min(yp+12,yk+f*k);box(x0-hw,yk,2*hw,Math.max(2,yf-yk),0,'rgba(34,197,94,.17)');line([[x0-hw,yf],[x0+hw,yf]],K.green,1.6,[4,3]);if(wd)T('F',x0+hw+10,yf,{s:14,w:700,c:K.green});
  line([[x0-hw-4,yp],[x0+hw+4,yp]],'#1f2937',4);T('chữ',x0,yp+25,{s:14,w:650});g.beginPath();g.ellipse(x0,yk,hw,wd?7:5,0,0,TAU);g.fillStyle='rgba(147,197,253,.85)';g.fill();g.strokeStyle='#2563eb';g.lineWidth=2;g.stroke();
  if(wd){T('kính',x0-hw-8,yk,{a:'right',s:14,w:650,c:K.blue,halo:true});T('f = '+vn(f,1)+' cm',x0,Math.max(ye+44,yk-22),{s:14,w:650,c:K.green,halo:true})}else T('f='+vn(f,1),x0,Math.max(ye+30,yk-14),{s:12,min:11,w:700,c:K.green,halo:true});
  const ok=dap===ma;
  say(`<p>${dap?(ok?'<span class="ok">Đúng số lô rồi!</span> Chữ nằm trong khoảng tiêu cự của kính nên mắt thấy ảnh ảo lớn hơn và cùng chiều.':'<span class="no">Chưa đúng số lô.</span> Chọn soi vào số lô và chỉnh kính cho chữ to, rõ rồi đọc lại.')
   :!dx?'Số lô in rất nhỏ ở góc dưới nhãn. Đặt kính sát chữ, <b>từ từ đưa kính ra xa</b> tới khi đọc được.'
   :d<f*.2?'Kính sát chữ nên ảnh chỉ to hơn vật một chút. Đưa kính ra xa dần.'
   :d<=f+1e-6?`Chữ nằm trong khoảng tiêu cự: mắt thấy ảnh ảo, cùng chiều, to gấp <b>${vn(M,1)}</b> lần so với khi không có kính.`
   :M>0?'Chữ đã ra ngoài tiêu điểm F: kính không còn cho ảnh ảo nên mắt thấy nhoè. Hạ kính xuống.':`Chữ ở xa ngoài tiêu điểm F: ảnh lộn ngược${nh>.3?' và nhoè':''}. Hạ kính xuống cho chữ nằm trong vùng xanh.`}</p>`)
},{noPause:true});
