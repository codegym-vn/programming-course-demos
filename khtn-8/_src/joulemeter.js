/*{"title":"Đo năng lượng nhiệt bằng joulemeter","height":620,"out":62,"label":"Nguồn điện 12 V, joulemeter và nhiệt lượng kế đựng nước có dây đốt, nhiệt kế, que khuấy; đồ thị nhiệt độ theo năng lượng"}*/
// ?m=100|200|300 ; giay=số giây thí nghiệm đã chạy ; mau=1 (đã đo xong 100 g) ; doan=J
// Dây đốt 20 W. Nước 4180 J/(kg·K), bình + que khuấy 25 J/K, toả ra phòng 0,12 W/K.
const P=20,T0=25,nhiet=(m,s)=>{const C=m*4.18+25,h=.12;return P/h*(1-Math.exp(-h*s/C))},tgian=(m,d)=>-(m*4.18+25)/.12*Math.log(1-d*.12/P);
let m=+(Q.get('m')||100),s=0,chay=false,t=0,doan=+(Q.get('doan')||4000),D={},B={};const KL=[100,200,300],MAU={100:'#ea580c',200:'#2563eb',300:'#15803d'};
const sm=seg('Lượng nước',KL.map(v=>[v,v+' g']),m,v=>{if(!(B[m]||[])[2]){delete B[m];delete D[m]}m=v;s=(B[m]||[])[2]?tgian(m,9.3):0;chay=false;ui()}),bk=button('',()=>{if(s>=tgian(m,9.3))lai();else chay=!chay;ui()},true),bl=button('Đo lại',()=>{lai();ui()});
const rd=range('Em đoán 200 g cần',1000,14000,500,doan,v=>vn(v/1000,1)+' kJ để tăng 9 °C',v=>doan=v);
function lai(){s=0;chay=false;delete D[m];delete B[m]}
function ui(){const x=s>=tgian(m,9.3);bk.textContent=chay?'Tắt nguồn':x?'Đo lại':'Bật nguồn';nhHien(!x&&s>0,bl);nhHien(m===200&&s===0&&!(B[200]||[])[2]&&!!(B[100]||[])[2],rd)}
// ghi: mỗi phút một điểm trên đồ thị, và năng lượng khi tăng 3, 6, 9 °C
function buoc(dt){const s1=Math.min(tgian(m,9.3),s+dt);D[m]??=[[0,0]];B[m]??=[];for(let k=Math.floor(s/60)+1;k*60<=s1;k++)D[m].push([k*60*P,nhiet(m,k*60)]);[3,6,9].forEach((d,i)=>{const x=tgian(m,d);if(s<x&&s1>=x)B[m][i]=Math.round(x*P/10)*10});s=s1}
if(Q.has('mau')){const c=m;m=100;buoc(9e3);m=c;if(m!==100)s=0}if(Q.has('giay'))buoc(+Q.get('giay'));ui();
start((W,H,dt)=>{t+=dt;if(chay){buoc(dt*40);if(s>=tgian(m,9.3)){chay=false;ui()}}
  const w=W>560,d=nhiet(m,s),td=T0+d,ch=w?H*.54:H*.47,yb=ch-8,nw=w?112:72,nh=w?86:60,jw=w?140:92,bw=w?128:86,bh=w?ch*.6:ch*.56,xn=w?W*.12:nw/2+3,xj=w?W*.42:W*.46,xb=w?W*.78:W-bw/2-26,by=yb-bh-6,on=chay;
  line([[0,yb+1],[W,yb+1]],'#a8a29e',2);
  // dây nối (vẽ trước)
  const noi=(x1,y1,x2,y2,c,v)=>{g.beginPath();g.moveTo(x1,y1);g.bezierCurveTo(x1+v,y1+(w?26:16),x2-v,y2+(w?26:16),x2,y2);g.strokeStyle=c;g.lineWidth=2.6;g.stroke()};
  const yn=yb-nh,yj=yb-nh*.82;
  // bình nhiệt lượng kế
  box(xb-bw/2-11,by+6,bw+22,bh+2,9,'#f8ecd8','#b08d57',1.6);g.fillStyle='#fff';g.fillRect(xb-bw/2,by,bw,bh-5);const k=.3+m/300*.48,Y=nhCoc(xb-bw/2,by,bw,bh-5,k,nhMau(d/14,.34));
  const yr=yb-(w?26:20),r1=xb-bw*.3,r2=xb+bw*.12;line([[r1,yr],[r1,by-13]],'#b91c1c',2.4);line([[r2,yr],[r2,by-13]],'#1f2937',2.4);const p=[];for(let i=0;i<=60;i++)p.push([lerp(r1,r2,i/60),yr+Math.sin(i/60*TAU*6)*(w?7:5)]);if(on)line(p,'rgba(251,146,60,.45)',8);line(p,on?'#ea580c':'#92400e',3);
  // que khuấy và nhiệt kế
  const ky=on?Math.sin(t*5)*(w?9:6):0,xk=xb+bw*.3;line([[xk,by-(w?26:18)+ky],[xk,yr-14+ky]],'#64748b',2.4);g.beginPath();g.ellipse(xk-4,yr-13+ky,w?13:9,3.5,0,0,TAU);g.strokeStyle='#64748b';g.lineWidth=2.4;g.stroke();
  box(xb-bw/2-7,by-11,bw+14,10,3,'#a16207','#713f12',1.2);const xt=xb-bw*.02,tw=w?76:60;line([[xt,by-(w?34:26)],[xt,yr-(w?16:12)]],'#94a3b8',3.4);box(xt-tw/2,by-(w?62:48),tw,w?30:24,5,'#1f2937','#0f172a',1);box(xt-tw/2+5,by-(w?57:44),tw-10,w?20:16,2,'#d9e8d4');T(vn(td,1)+' °C',xt,by-(w?47:36),{s:15,min:12,w:700});
  // joulemeter
  const jy=yb-nh*.82;box(xj-jw/2,jy,jw,nh*.82,6,'#dbe3ec','#475569',1.8);box(xj-jw/2+8,jy+7,jw-16,nh*.36,3,'#d9e8d4','#64748b',1.2);T(vn(Math.round(s*P/10)*10,0)+' J',xj,jy+7+nh*.18,{s:20,min:14,w:750});T('joulemeter',xj,jy+nh*.62,{s:13,min:11.5,w:650});
  // nguồn
  box(xn-nw/2,yn,nw,nh,6,'#475569','#1f2937',1.8);box(xn-nw*.36,yn+8,nw*.72,nh*.3,3,'#111827');T(on?'12,0 V':'0,0 V',xn,yn+8+nh*.15,{s:16,min:12,w:700,c:on?'#f87171':'#7f1d1d'});T('nguồn',xn,yn+nh*.56,{s:13,min:11.5,w:650,c:'#fff'});ball(xn-nw*.32,yn+nh*.8,4,on?'#4ade80':'#166534');
  const cx=[[xn+nw*.1,xj-jw*.36,'#b91c1c'],[xn+nw*.32,xj-jw*.22,'#1f2937']];for(const[a,b,c]of cx){const ya=yn+nh*.8,y2=jy;ball(a,ya,4,c,'','','#fff');g.beginPath();g.moveTo(a,ya);g.bezierCurveTo(a+nw*.5,ya-nh*.2,b-jw*.1,y2-nh*.75,b,y2);g.strokeStyle=c;g.lineWidth=2.6;g.stroke();box(b-4,y2-5,8,7,2,c)}
  for(const[a,b,c]of[[xj+jw*.2,r1,'#b91c1c'],[xj+jw*.36,r2,'#1f2937']]){box(a-4,jy-5,8,7,2,c);g.beginPath();g.moveTo(a,jy-4);g.bezierCurveTo(a,jy-nh*.8,b-(w?50:24),by-(w?26:20),b,by-12);g.strokeStyle=c;g.lineWidth=2.6;g.stroke()}
  T(`${m} g nước`,w?xn-nw/2:4,w?38:29,{s:15,min:12,w:650,a:'left'});T(`${Math.floor(s/60)} phút ${String(Math.floor(s%60)).padStart(2,'0')} s`,w?xn-nw/2:4,w?16:11,{s:15,min:12,w:650,a:'left'});
  // đồ thị và bảng
  const gx=34,gy=ch+30,gw=(w?W*.5:W*.47)-gx,gh=H-gy-24,A=axes(gx,gy,gw,gh,{x:[0,12,w?2:4],y:[0,10,w?2:5],xl:w?'năng lượng (kJ)':'kJ',yl:'độ tăng nhiệt độ (°C)'});
  for(const q of KL)if(D[q]){const S0=q===m?s:tgian(q,9.3);plot({X:A.X,Y:A.Y},e=>nhiet(q,e*1000/P),0,Math.max(.001,S0*P/1000),MAU[q],2);for(const[x,y]of D[q])if(x<=S0*P+1)ball(A.X(x/1000),A.Y(y),w?4:3.2,MAU[q],'','','#fff');const x=S0*P/1000;if(x>1)T(q+' g',A.X(x)+(x>10?-16:8),A.Y(nhiet(q,S0))+(x>10?20:5),{s:13,min:11,w:700,c:MAU[q],halo:true,a:'left'})}
  const bx=w?W*.56:W*.52,cwb=W-bx-4,rh=Math.min(w?30:25,(H-ch-26)/4),y0=w?ch+30:ch+26;T('Năng lượng cần (J)',bx+cwb/2,y0-13,{s:14,min:11.5,w:700});box(bx,y0,cwb,rh*4,3,'#f8fafc','#cbd5e1',1);['Tăng','3 °C','6 °C','9 °C'].forEach((q,i)=>T(q,bx+cwb*(i+.5)/4,y0+rh/2,{s:13,min:11.5,w:700}));
  KL.forEach((q,j)=>{const yy=y0+rh*(j+1);if(q===m)box(bx+1,yy+1,cwb-2,rh-1,2,'#fef3c7');line([[bx,yy],[bx+cwb,yy]],'#cbd5e1',1);T(q+' g',bx+cwb/8,yy+rh/2,{s:13,min:11.5,w:700,c:MAU[q]});(B[q]||[]).forEach((v,i)=>T(v,bx+cwb*(i+1.5)/4,yy+rh/2,{s:14,min:11.5}))});
  const x=s>=tgian(m,9.3),b1=(B[100]||[])[2],b2=(B[200]||[])[2],b3=(B[300]||[])[2];
  say(`<p>${chay?'Dây đốt đổi năng lượng điện thành năng lượng nhiệt. Joulemeter đếm tổng số jun, que khuấy giúp nước nóng đều. (Chạy nhanh hơn thật 40 lần.)':x&&m===200&&b1?`200 g nước cần ${vn(b2/1000,1)} kJ, em đoán ${vn(doan/1000,1)} kJ. ${Math.abs(doan-b2)<=800?'<span class="ok">Đoán tốt.</span>':''} Nước nhiều gấp đôi thì cần năng lượng gần gấp đôi.`:x?`Tăng 3, 6, 9 °C cần ${B[m].join(', ')} J: càng nóng thêm nhiều càng tốn năng lượng. ${b1&&b2&&b3?'Lượng nước càng nhiều cũng càng tốn.':'Đổi lượng nước rồi đo tiếp.'}`:s>0?'Đang tạm ngừng cấp điện. Bật nguồn để đo tiếp.':m===200&&b1&&!b2?`100 g nước cần ${vn(b1/1000,1)} kJ để tăng 9 °C. Đoán cho 200 g rồi bật nguồn.`:`Bật nguồn để đun ${m} g nước. Bảng ghi năng lượng khi nước nóng thêm 3, 6, 9 °C.`}</p>`)
},{noPause:true});
