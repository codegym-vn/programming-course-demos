/*{"title":"Dòng năng lượng và hiệu suất","height":580,"out":66,"label":"Sơ đồ dòng năng lượng vào, năng lượng có ích và năng lượng hao phí của thiết bị"}*/
// [tên, năng lượng vào, có ích, hao phí, hiệu suất điển hình, thấp nhất, cao nhất]
const TB={day:['Đèn dây tóc','điện năng','quang năng','nhiệt',5,2,8],led:['Đèn LED','điện năng','quang năng','nhiệt',40,30,50],xang:['Động cơ xăng','hoá năng','cơ năng','nhiệt',28,20,40],dien:['Động cơ điện','điện năng','cơ năng','nhiệt',85,70,95],bep:['Bếp từ','điện năng','nhiệt của nồi','nhiệt toả ra',85,78,90],
 pmt:['Pin mặt trời','quang năng','điện năng','nhiệt',20,15,24],nd:['Nhà máy nhiệt điện','hoá năng','điện năng','nhiệt',38,32,45],td:['Nhà máy thuỷ điện','cơ năng','điện năng','nhiệt',90,85,95]};
let mode=Q.get('mode')||'mot',A=Q.get('A')||'day',B=Q.get('B')||'led',N=Q.get('N')||'nd',Hs=TB[A][4],E=1000,ti=0;
const show=(b,...r)=>r.forEach(e=>e.closest('.f').style.display=b?'':'none'),half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 130px');
seg('',[['mot','Một thiết bị'],['hai','Ghép hai thiết bị']],mode,v=>{mode=v;doi()});
const op=a=>a.map(k=>[k,TB[k][0]]),sA=select('Thiết bị',op(Object.keys(TB)),A,k=>{A=k;dat()}),sN=select('Nguồn điện',op(['nd','td','pmt']),N,k=>N=k),sB=select('Dùng điện cho',op(['led','day','dien','bep']),B,k=>B=k),
 rH=range('Hiệu suất',1,99,1,Hs,v=>v+'%',v=>Hs=v),rE=range('Năng lượng đưa vào',200,2000,100,E,v=>v+' J',v=>E=v);half(rH,rE);
function dat(){Hs=TB[A][4];rH.min=TB[A][5];rH.max=TB[A][6];rH.put(Hs)}function doi(){show(mode==='mot',sA,rH);show(mode==='hai',sN,sB)}dat();if(Q.has('H')){Hs=+Q.get('H');rH.put(Hs)}doi();
const VA='#f5c542',CO='#4fae6a',HP='#e8835a';
function hinh(k,x,y,r){g.save();g.translate(x,y);const s=r/22;g.scale(s,s);ball(0,0,22,'#fff','','',K.line);g.lineWidth=1.6;const l=(p,c=K.ink,w=1.8)=>line(p,c,w);
  if(k==='day'||k==='led'){g.beginPath();g.arc(0,-4,10,.75*Math.PI,2.25*Math.PI);g.lineTo(5,9);g.lineTo(-5,9);g.closePath();g.fillStyle=k==='day'?'#fde68a':'#e0f2fe';g.fill();g.strokeStyle=K.ink;g.stroke();box(-5,9,10,6,1.5,'#94a3b8',K.ink,1.2);k==='day'?l([[-3,9],[-5,-3],[-2,-6],[0,-3],[2,-6],[5,-3],[3,9]],K.red,1.4):[-4,0,4].forEach(i=>box(i-1.5,-6,3,8,1,'#f59e0b'))}
  else if(k==='xang'){box(-9,-13,18,18,2,'#e2e8f0',K.ink,1.6);box(-7,-5,14,6,1,'#64748b');l([[0,1],[6,12]]);ball(3,11,4.5,'#94a3b8');g.beginPath();g.moveTo(0,-12);g.quadraticCurveTo(6,-7,0,-6);g.quadraticCurveTo(-6,-7,0,-12);g.fillStyle='#f97316';g.fill()}
  else if(k==='dien'){box(-13,-8,21,16,4,'#93c5fd',K.ink,1.6);for(let i=-9;i<6;i+=4)l([[i,-5],[i,5]],'#1d4ed8',1.2);box(8,-2.5,8,5,1,'#94a3b8',K.ink,1.2);l([[-10,12],[5,12]],K.ink,3)}
  else if(k==='bep'){box(-15,6,30,6,2,'#334155');box(-10,-6,20,12,2,'#cbd5e1',K.ink,1.4);l([[-13,-3],[-10,-3]]);l([[10,-3],[13,-3]]);for(const i of[-5,0,5])l([[i,-9],[i+2,-12],[i,-15]],'#94a3b8',1.5)}
  else if(k==='pmt'){g.beginPath();g.moveTo(-9,-8);g.lineTo(15,-8);g.lineTo(9,8);g.lineTo(-15,8);g.closePath();g.fillStyle='#1d4ed8';g.fill();g.strokeStyle=K.ink;g.stroke();for(const i of[0,1,2])l([[-3+i*6,-8],[-9+i*6,8]],'#bfdbfe',1);l([[-12,0],[12,0]],'#bfdbfe',1);l([[0,8],[0,14]]);ball(-10,-12,3,'#facc15','','','#eab308')}
  else if(k==='nd'){box(-14,0,28,12,1,'#cbd5e1',K.ink,1.4);for(const i of[-10,0])g.beginPath(),g.moveTo(i,0),g.lineTo(i+1.5,-11),g.lineTo(i+6.5,-11),g.lineTo(i+8,0),g.closePath(),g.fillStyle='#94a3b8',g.fill(),g.strokeStyle=K.ink,g.stroke();for(const i of[-6,4,9])ball(i,-14,2.6,'#e2e8f0','','','#94a3b8')}
  else{g.beginPath();g.moveTo(-4,-12);g.lineTo(1,-12);g.lineTo(8,12);g.lineTo(-4,12);g.closePath();g.fillStyle='#94a3b8';g.fill();g.stroke();box(-15,-8,11,20,0,'#60a5fa');l([[1,0],[9,6],[14,12]],'#60a5fa',3)}g.restore()}
// một tầng: dải cao h bắt đầu ở x, có ích tới x2, hao phí rẽ xuống yd
function tang(x,y,h,hs,x2,yd,c1,mui){const u=h*hs,t=h-u,r=7;box(x,y,x2-x,Math.max(1.5,u),0,c1);if(mui){const m=Math.max(6,u/2+7);g.beginPath();g.moveTo(x2,y+u/2-m);g.lineTo(x2+m*.9,y+u/2);g.lineTo(x2,y+u/2+m);g.fillStyle=c1;g.fill()}
  const a=x+26,b=y+u,m=t/2+7;g.beginPath();g.moveTo(x,b);g.lineTo(a,b);g.arc(a,b+t+r,t+r,-Math.PI/2,0);g.lineTo(a+t+r,yd);g.lineTo(a+r+t/2+m,yd);g.lineTo(a+r+t/2,yd+m*.8);g.lineTo(a+r+t/2-m,yd);g.lineTo(a+r,yd);g.lineTo(a+r,b+t+r);g.arc(a,b+t+r,r,0,-Math.PI/2,true);g.lineTo(x,b+t);g.closePath();g.fillStyle=HP;g.fill();return a+r+t/2}
function ht(x,y,c,w,dir){for(let i=0;i<3;i++){const q=((ti*.5+i/3)%1);g.globalAlpha=.55*Math.sin(q*Math.PI);ball(x+q*w,y,3,'#fff','','','#fff');g.globalAlpha=1}}
start((W,H,dt)=>{ti+=dt;const wide=W>560,J=v=>vn(v,v<10?1:0)+' J',y=56;
  if(mode==='mot'){const d=TB[A],h=Math.min(wide?130:92,H*.36),xd=wide?W*.34:W*.36,x2=W-(wide?130:74),yd=H-62,hs=Hs/100;
    box(8,y,xd-8,h,0,VA);const xh=tang(xd,y,h,hs,x2,yd,CO,true);hinh(A,xd,y+h/2,wide?38:29);ht(14,y+h/2,0,xd-66);
    T(d[1],10,y-27,{a:'left',s:15,w:650});T(J(E),10,y-10,{a:'left',s:14});const u=E*hs;T(d[2],W-6,y-27,{a:'right',s:15,w:650,c:K.green});T(`có ích ${J(u)}`,W-6,y-10,{a:'right',s:14,c:K.green});
    const xa=xh-(h*(1-hs))/2-16,r=xh>W*.52;T(`${d[3]}, hao phí`,xa,yd-12,{a:'right',s:14,w:650,c:'#b3431a',halo:true});T(J(E-u),xa,yd+7,{a:'right',s:14,c:'#b3431a',halo:true});T(d[0],xd,y+h+(wide?20:17),{s:13,w:650,halo:true,a:'right'});
    say(`<p><b>H = ${J(u)} : ${J(E)} = ${Hs}%</b>. ${Hs<15?`Phần lớn ${d[1]} biến thành nhiệt, không phải thứ ta cần. Thử so với đèn LED.`:Hs>=80?`Hao phí ít, nhưng không thiết bị nào đạt 100%.`:`Phần không có ích vẫn còn đó, dưới dạng nhiệt toả ra ngoài. Đổi lượng năng lượng đưa vào: H có đổi không?`}</p>`)}
  else{const a=TB[N],b=TB[B],h=Math.min(wide?110:84,H*.32),h1=a[4]/100,h2=b[4]/100,xd=wide?W*.2:W*.2,xe=wide?W*.6:W*.62,x2=W-(wide?92:44),yd=H-62,u=E*h1,w=u*h2;
    box(4,y,xd-4,h,0,VA);const p1=tang(xd,y,h,h1,xe,yd,'#f0d060',false),p2=tang(xe,y,h*h1,h2,x2,yd,CO,true);
    hinh(N,xd,y+h/2,wide?33:24);hinh(B,xe,y+h*h1/2,wide?33:24);
    T(a[1],4,y-27,{a:'left',s:14,w:650});T(J(E),4,y-10,{a:'left',s:13});T('điện năng',(xd+xe)/2+4,y-27,{s:14,w:650});T(J(u),(xd+xe)/2+4,y-10,{s:13});T(b[2],W-4,y-27,{a:'right',s:14,w:650,c:K.green});T(J(w),W-4,y-10,{a:'right',s:13,c:K.green});
    T('hao phí',p1,yd+28+8,{s:12,c:'#b3431a',w:650,halo:true});T(J(E-u),p1,yd-12,{s:13,c:K.ink,w:650,halo:true});T('hao phí',p2,yd+36,{s:12,c:'#b3431a',w:650,halo:true});T(J(u-w),p2,yd-12,{s:13,w:650,halo:true});
    say(`<p><b>H = ${a[4]}% × ${b[4]}% = ${vn(h1*h2*100,1)}%</b>, vì thiết bị sau chỉ nhận phần có ích của thiết bị trước. ${h1*h2>.75?'<span class="ok">Không cặp nào ở đây cao hơn.</span>':'Tìm cặp có hiệu suất chung cao nhất.'}</p>`)}
},{noPause:true});
