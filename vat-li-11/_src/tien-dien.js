/*{"title":"Tiền điện trong nhà","height":600,"out":66,"label":"Danh sách thiết bị điện trong nhà với điện năng mỗi tháng, tổng tiền điện và mục tiêu giảm 20%"}*/
// ?chon=mã thiết bị ; gio=may:7,nong:0.5 ; led=1
const GIA=3000,show=(e,on)=>(e.closest('.f')||e).style.display=on?'':'none';
// mã: tên, công suất trung bình khi chạy (W), giờ đang dùng, giờ đủ nhu cầu
const D={tu:['Tủ lạnh',50,24,24],may:['Điều hoà',850,10,7],nong:['Bình nóng lạnh',2500,1,.5],den:['4 bóng đèn',240,5,5],quat:['Quạt',50,10,8],tv:['Ti vi',100,5,3],com:['Nồi cơm điện',700,1,1]},ks=Object.keys(D);
let h=Object.fromEntries(ks.map(k=>[k,D[k][2]])),led=+(Q.get('led')||0),ch=Q.get('chon')||'may',cham=false;for(const s of(Q.get('gio')||'').split(',').filter(Boolean)){const[a,b]=s.split(':');h[a]=+b;cham=true}
const W1=k=>k==='den'&&led?36:D[k][1],A=(k,x=h[k],w=W1(k))=>w*x*30/1000,tong=()=>ks.reduce((s,k)=>s+A(k),0),T00=ks.reduce((s,k)=>s+A(k,D[k][2],D[k][1]),0);
const sc=select('Thiết bị',ks.map(k=>[k,D[k][0]]),ch,k=>chon(k)),sh=range('Dùng mỗi ngày',0,24,.5,h[ch],v=>vn(v,v%1?1:0)+' giờ',v=>{h[ch]=v;cham=true}),sl=seg('Loại bóng',[[0,'sợi đốt 60 W'],[1,'LED 9 W']],led,v=>{led=v;cham=true});button('Đặt lại',()=>{for(const k of ks)h[k]=D[k][2];led=0;sl.set(0);cham=false;chon(ch)});
function chon(k){ch=k;sc.value=k;sh.put(h[k]);show(sl,k==='den')}chon(ch);
let rows=[];$('stage').addEventListener('pointerdown',e=>{const y=e.clientY-$('stage').getBoundingClientRect().top,r=rows.find(r=>y>=r[0]&&y<r[1]);if(r)chon(r[2])});$('stage').style.cursor='pointer';
const tien=v=>Math.round(v/1000).toLocaleString('vi-VN').replace(/\./g,' ')+' 000 đ';
function hinh(k,x,y,s){g.save();g.translate(x,y);g.scale(s/24,s/24);const B=(a,b,w,h,r,f,c='#334155')=>box(a,b,w,h,r,f,c,1.5);
  if(k==='tu'){B(-7,-12,14,24,2,'#cbd5e1');line([[-7,-3],[7,-3]],'#334155',1.5);line([[4,-9],[4,-6]],'#334155',2);line([[4,0],[4,4]],'#334155',2)}
  if(k==='may'){B(-12,-8,24,9,2,'#f1f5f9');line([[-9,-2],[9,-2]],'#334155',1.5);for(const i of[-6,0,6])line([[i,4],[i-2,7],[i,10]],'#38bdf8',1.8)}
  if(k==='nong'){B(-11,-10,22,14,6,'#f8fafc');ball(5,-3,2.5,'#f97316');line([[-5,4],[-5,10]],'#2563eb',2);line([[0,4],[0,10]],'#dc2626',2)}
  if(k==='den'){ball(0,-3,8,led?'#fef9c3':'#fde047');B(-3.5,5,7,6,1.5,'#94a3b8');if(!led)line([[-3,2],[-2,-3],[0,0],[2,-3],[3,2]],'#b45309',1.4)}
  if(k==='quat'){ball(0,-3,9,'#f8fafc');for(let i=0;i<3;i++){g.save();g.translate(0,-3);g.rotate(i*TAU/3);g.beginPath();g.ellipse(0,-4,2.6,4,0,0,TAU);g.fillStyle='#38bdf8';g.fill();g.restore()}ball(0,-3,1.8,'#334155');line([[0,6],[0,11]],'#334155',2);line([[-5,11],[5,11]],'#334155',2.4)}
  if(k==='tv'){B(-12,-9,24,15,2,'#1f2937');box(-10,-7,20,11,1,'#60a5fa');line([[-5,10],[5,10]],'#334155',2.4);line([[0,6],[0,10]],'#334155',2)}
  if(k==='com'){B(-10,-5,20,14,5,'#f8fafc');g.beginPath();g.ellipse(0,-5,10,4,0,Math.PI,TAU);g.fillStyle='#cbd5e1';g.fill();g.strokeStyle='#334155';g.lineWidth=1.5;g.stroke();ball(0,-10,1.6,'#334155');B(-3,2,6,4,1,'#f97316')}g.restore()}
start((W,H)=>{const w=W>560,t=tong(),giam=(1-t/T00)*100,thieu=ks.filter(k=>h[k]<D[k][3]),top=w?62:58,rh=(H-top-2)/7,nx=w?48:36,bx=w?196:152,bw=W-bx-(w?176:56),mx=Math.max(260,...ks.map(k=>A(k)));
  // tổng và mục tiêu
  T(Math.round(t)+' kWh mỗi tháng',6,13,{a:'left',s:16,min:14,w:700});T(tien(t*GIA),W-6,13,{a:'right',s:18,min:15,w:750,c:K.blue});const gw=W-12,X=v=>6+clamp(v/(T00*1.15),0,1)*gw,dat=giam>=20-1e-6;box(6,27,gw,13,6,'#e8edf4');box(6,27,Math.max(8,X(t)-6),13,6,dat?'#16a34a':'#f59e0b');line([[X(T00*.8),23],[X(T00*.8),44]],'#15803d',2.4);T('mục tiêu giảm 20%',X(T00*.8)-5,50,{s:12,min:11,a:'right',c:K.green,w:650});
  rows=[];ks.forEach((k,i)=>{const y=top+rh*i,c=y+rh/2,a=A(k),th=h[k]<D[k][3],gio=vn(h[k],h[k]%1?1:0),can=vn(D[k][3],D[k][3]%1?1:0);rows.push([y,y+rh,k]);if(k===ch)box(1,y+1,W-2,rh-2,7,'#eaf1fe','#93b4f8',1.6);hinh(k,w?24:18,c,Math.min(rh*.72,w?28:23));
    T(D[k][0],nx,c-(w?0:7),{a:'left',s:14,min:13,w:600});if(!w)T(`${gio} giờ, cần ${can}`,nx,c+8,{a:'left',s:12,min:11,c:th?K.red:K.mut});box(bx,c-6,bw,12,3,'#eef2f7');box(bx,c-6,Math.max(1,a/mx*bw),12,3,'#f59e0b');T(vn(a,a<100&&a%1>.05?1:0)+(w?' kWh':''),bx+bw+6,c,{a:'left',s:13,min:12,w:650});
    if(w)T(`${gio} giờ, cần ${can}`,W-8,c,{a:'right',s:13,c:th?K.red:K.mut})});
  const n=D[ch];say(`<p>${dat&&!thieu.length?`<span class="ok">Đạt mục tiêu!</span> Hoá đơn giảm ${vn(giam,0)}% mà cả nhà vẫn đủ dùng. Thiết bị nào giúp giảm nhiều nhất?`:dat?`Đã giảm ${vn(giam,0)}% nhưng <span class="no">${D[thieu[0]][0].toLowerCase()} chưa đủ nhu cầu</span>, cần ít nhất ${vn(D[thieu[0]][3],D[thieu[0]][3]%1?1:0)} giờ mỗi ngày.`
   :cham?`${n[0]}: ${vn(W1(ch)/1000,3).replace(/0+$/,'').replace(/,$/,'')} kW × ${vn(h[ch],h[ch]%1?1:0)} giờ × 30 ngày = <b>${vn(A(ch),1)} kWh</b>. ${giam>0.5?`Hoá đơn đã giảm ${vn(giam,0)}%.`:''}`:'<b>Nhiệm vụ:</b> giảm 20% tiền điện mà mọi thiết bị vẫn đủ giờ cần dùng. Chọn thiết bị rồi đổi số giờ.'}</p><p style="font-size:13px;color:#526074">Số liệu minh hoạ, đơn giá giả định 3 000 đ/kWh.</p>`)
},{noPause:true});
