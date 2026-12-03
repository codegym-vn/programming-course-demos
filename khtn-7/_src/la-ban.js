/*{"title":"Dùng la bàn tìm hướng","height":600,"out":64,"label":"La bàn đặt giữa bản đồ khu phố, có thể xoay vỏ để đọc hướng tới các địa điểm; hoặc Trái Đất như một nam châm"}*/
(()=>{'use strict'; // tách tên biến khỏi base.js
// ?che-do=trai-dat ; vo=góc xoay vỏ ; nam=1 có nam châm ở gần ; seed ; vt=vị trí kim quanh Trái Đất (độ)
const RAD=Math.PI/180,HG=[['N','Bắc'],['NE','Đông bắc'],['E','Đông'],['SE','Đông nam'],['S','Nam'],['SW','Tây nam'],['W','Tây'],['NW','Tây bắc']],DD=['Trường học','Chợ','Hồ nước','Trạm y tế','Công viên'];
let che=Q.get('che-do')==='trai-dat'?'trai-dat':'ban-do',vo=+(Q.get('vo')||0),nam=+(Q.get('nam')||0),R0=rng(+(Q.get('seed')||Date.now()%1e6)),bac,CH,dich,kq='',dung=0,th=0,om=0,xoay=Q.has('vo'),vt=+(Q.get('vt')||60),cham=Q.has('vt');R0();
// bac: hướng bắc trên màn hình (độ, theo chiều kim đồng hồ từ phía trên); địa điểm nằm đúng một trong tám hướng
function moi(){bac=Math.round((20+R0()*320)/5)*5;const B=[0,1,2,3,4,5,6,7].map(v=>[R0(),v]).sort((a,b)=>a[0]-b[0]).map(q=>q[1]).slice(0,5);CH=DD.map((t,i)=>[t,B[i]]);dich=Math.floor(R0()*5);kq='';th=bac+40;om=0}moi();
const lech=a=>{a=((a%360)+540)%360-180;return a},kim=()=>bac+(nam?55:0);
const sm=seg('',[['ban-do','Tìm hướng'],['trai-dat','Trái Đất là nam châm']],che,v=>{che=v;hien()});sm.box.style.flexBasis='100%';
const rv=range('Xoay vỏ la bàn',0,355,5,vo,v=>v+'°',v=>{vo=v;xoay=true;if(kq!=='ok')kq=''}),sa=select('',HG.map(([a,b])=>[a,`${b} (${a})`]),'N',()=>{if(kq!=='ok')kq=''}),bk=button('',()=>{if(kq==='ok'){const c=dich;if(dung%3===0)moi();else do dich=Math.floor(R0()*5);while(dich===c);kq=''}else{kq=HG[CH[dich][1]][0]===sa.value?(Math.abs(lech(vo-bac))<8&&!nam?'ok':'may'):'no';if(kq==='ok')dung++}hien()},true),bn=button('',()=>{nam=1-nam;kq='';hien()});sa.setAttribute('aria-label','Hướng em chọn');
const rt=range('Đưa kim vòng quanh Trái Đất',0,355,5,vt,v=>v>90&&v<270?'bán cầu Nam':v===90||v===270?'xích đạo':'bán cầu Bắc',v=>{vt=v;cham=true});
function hien(){nhHien(che==='ban-do',rv,sa,bk,bn);nhHien(che!=='ban-do',rt);bk.textContent=kq==='ok'?'Nơi khác':'Kiểm tra';bn.textContent=nam?'Cất nam châm':'Để nam châm gần'}hien();
let hs=[];drags(()=>hs);
function noi(i,x,y,s){const b=(a,c,w,h,f,k='#334155')=>box(x+a*s,y+c*s,w*s,h*s,1.5,f,k,1.3),mai=(a,c,w,h,f)=>V3.poly([[x+a*s,y+c*s],[x+(a+w/2)*s,y+(c-h)*s],[x+(a+w)*s,y+c*s]],f,'#334155',1.3);
  if(i===0){b(-1,-.35,2,.95,'#fde68a');mai(-.45,-.35,.9,.42,'#dc2626');for(const a of[-.82,-.42,.2,.6])b(a,-.12,.24,.24,'#e0f2fe');b(-.12,.1,.26,.5,'#92400e');line([[x,y-.75*s],[x,y-1.25*s]],'#334155',1.6);box(x,y-1.25*s,.42*s,.26*s,0,'#dc2626')}
  if(i===1){b(-.8,-.1,1.6,.7,'#fff7ed');for(let k=0;k<6;k++)V3.poly([[x+(-.95+k*.317)*s,y-.5*s],[x+(-.633+k*.317)*s,y-.5*s],[x+(-.633+k*.317)*s,y-.05*s],[x+(-.95+k*.317)*s,y-.05*s]],k%2?'#fff':'#16a34a','#334155',.8);for(let k=0;k<4;k++)ball(x+(-.45+k*.3)*s,y+.32*s,.13*s,['#ef4444','#f59e0b','#22c55e','#ef4444'][k])}
  if(i===2){g.beginPath();g.ellipse(x,y,s*1.05,s*.6,0,0,TAU);g.fillStyle='#7dd3fc';g.fill();g.strokeStyle='#0284c7';g.lineWidth=2;g.stroke();for(const[a,c]of[[-.45,-.12],[.2,.05],[-.2,.28]]){g.beginPath();g.arc(x+a*s,y+c*s,.16*s,Math.PI*1.1,Math.PI*1.9);g.strokeStyle='#fff';g.stroke()}}
  if(i===3){b(-.75,-.5,1.5,1.1,'#fff');b(-.14,.18,.28,.42,'#94a3b8');g.fillStyle='#dc2626';g.fillRect(x-.08*s,y-.38*s,.16*s,.46*s);g.fillRect(x-.23*s,y-.23*s,.46*s,.16*s)}
  if(i===4){for(const[a,c,r]of[[-.55,.1,.42],[.5,.12,.4],[0,-.2,.5]]){line([[x+a*s,y+c*s],[x+a*s,y+(c+.65)*s]],'#92400e',3);ball(x+a*s,y+c*s-.1*s,r*s,'#22c55e','','','#15803d')}}}
function veMap(W,H,dt){const w=W>560,cx=W/2,cy=H/2,R=w?Math.min(H*.245,104):Math.min(W*.235,H*.25),D=a=>[Math.sin(a*RAD),-Math.cos(a*RAD)];
  // kim quay về hướng bắc (hoặc bị nam châm kéo lệch)
  for(let i=0;i<6;i++){const h=dt/6;om+=(-60*Math.sin((th-kim())*RAD)/RAD-5*om)*h;th+=om*h}
  box(1,1,W-2,H-2,10,'#e8f5e1','#a3b899',1.4);g.save();g.beginPath();g.roundRect(2,2,W-4,H-4,9);g.clip();
  const vtr=CH.map(([t,b],i)=>{const d=D(bac+b*45),mx=W/2-(w?62:38),my=H/2-(d[1]<0?(w?58:40):(w?46:34)),k=Math.min(mx/Math.max(.01,Math.abs(d[0])),my/Math.max(.01,Math.abs(d[1])),w?250:190);return[cx+d[0]*k,cy+d[1]*k,d]});
  vtr.forEach(q=>line([[cx,cy],[q[0],q[1]]],'#cbd5e1',w?24:15));vtr.forEach(q=>line([[cx,cy],[q[0],q[1]]],'#fff',1.6,[8,8]));
  vtr.forEach((q,i)=>{const s=w?27:18,o=i===dich;if(o){ball(q[0],q[1],s*1.55,'rgba(253,224,71,.75)','','','#ca8a04')}noi(i,q[0],q[1],s);T(DD[i],clamp(q[0],w?42:32,W-(w?42:32)),q[1]<cy-R*.8?q[1]-s*(i===0?1.5:i===4?1.15:.9)-(i===0?3:5):q[1]+s*1.05+3,{s:13,min:11.5,w:o?800:600,halo:true})});
  // la bàn
  ball(cx,cy,R+(w?11:8),'#475569','','','#0f172a');ball(cx,cy,R,'#fffdf5','','','#0f172a');
  const v=D(bac+CH[dich][1]*45);
  for(let a=0;a<360;a+=10){const d=D(a+vo),k=a%30?.93:.88;line([[cx+d[0]*R*k,cy+d[1]*R*k],[cx+d[0]*R*.985,cy+d[1]*R*.985]],'#475569',a%30?1:1.6)}
  HG.forEach(([t],i)=>{const d=D(i*45+vo),b=i%2===0;T(t,cx+d[0]*R*.75,cy+d[1]*R*.75,{s:b?18:13,min:b?14:10.5,w:800,c:i===0?K.red:i===4?K.blue:K.ink})});const n=D(vo);g.beginPath();for(const[k,q]of[[0,1],[-5,.88],[5,.88]]){const d=D(vo+k);g.lineTo(cx+d[0]*R*q,cy+d[1]*R*q)}g.fillStyle=K.red;g.fill();
  arrow(cx+v[0]*R*.87,cy+v[1]*R*.87,cx+v[0]*(R+(w?30:20)),cy+v[1]*(R+(w?30:20)),'#ca8a04',4.5);
  const c=D(th),l=R*.58,h=R*.1;for(const[e,q]of[[1,K.red],[-1,K.blue]])V3.poly([[cx+e*c[0]*l,cy+e*c[1]*l],[cx-c[1]*h,cy+c[0]*h],[cx+c[1]*h,cy-c[0]*h]],q,'#1f2937',1);ball(cx,cy,R*.055,'#fbbf24','','','#78350f');
  if(nam){const t=D(kim()+12),X=cx+t[0]*(R+(w?44:30)),Y=cy+t[1]*(R+(w?44:30));g.save();g.translate(X,Y);g.rotate((kim()+12)*RAD-Math.PI/2);const a=w?32:22,b=w?11:8;box(-a,-b,a,2*b,2,'#2563eb','#1f2937',1.5);box(0,-b,a,2*b,2,'#dc2626','#1f2937',1.5);T('S',-a/2,1,{s:14,w:800,c:'#fff'});T('N',a/2,1,{s:14,w:800,c:'#fff'});g.restore()}
  g.restore();
  // kéo vỏ: điểm chữ N đi theo ngón tay
  const N=D(vo);hs=[{x:cx+N[0]*R*.85,y:cy+N[1]*R*.85,r:32,on:(x,y)=>{vo=(Math.round(Math.atan2(x-cx,cy-y)/RAD/5)*5+360)%360;rv.put(vo);xoay=true;if(kq!=='ok')kq=''}}];
  const ok=Math.abs(lech(vo-kim()))<4,ten=DD[dich],h8=HG[CH[dich][1]];
  say(`<p>${kq==='ok'?`<span class="ok">Đúng.</span> ${ten} ở hướng <b>${h8[1].toLowerCase()} (${h8[0]})</b>. Em đã tìm đúng ${dung} nơi.`:kq==='no'?`<span class="no">Chưa đúng.</span> ${nam?'Nam châm ở gần làm kim chỉ sai hướng bắc. Cất nam châm rồi đo lại.':ok?'Vạch N đã khớp. Đọc lại chữ trên mặt la bàn nằm gần mũi tên vàng nhất.':'Xoay vỏ cho chữ N trùng đầu đỏ của kim rồi mới đọc.'}`:kq==='may'?'Hướng này đúng, nhưng la bàn chưa được đặt đúng cách. '+(nam?'Hãy cất nam châm đi.':'Xoay chữ N trùng đầu đỏ của kim để chắc chắn.')
   :nam?'Nam châm kéo lệch kim nên đầu đỏ không còn chỉ hướng bắc. Vì thế phải để la bàn xa nam châm và vật bằng sắt, thép.':ok&&xoay?`Chữ N đã trùng đầu đỏ của kim. Mũi tên vàng hướng tới <b>${ten.toLowerCase()}</b> đi qua chữ nào?`:`<b>${ten}</b> ở hướng nào? Xoay vỏ la bàn cho chữ <b>N</b> trùng đầu đỏ của kim, rồi đọc chữ ở chỗ mũi tên vàng.`}</p>`)}
function veTD(W,H,dt){const w=W>560,R=Math.min(H*.29,W*.29),cx=W/2,cy=H/2,A=10*RAD,m=[-Math.sin(A),-Math.cos(A)];// mômen từ hướng về phía nam (toán học, y lên)
  box(0,0,W,H,8,'#0f172a');const r=rng(9);for(let i=0;i<70;i++){g.fillStyle='rgba(255,255,255,.5)';g.fillRect(r()*W,r()*H,1.3,1.3)}
  g.save();g.beginPath();g.roundRect(0,0,W,H,8);g.clip();
  // đường sức của lưỡng cực: ρ = L sin²θ, θ tính từ trục từ
  for(const L0 of[1.35,1.9,2.9,5.5,14])for(const e of[-1,1]){const p=[],t0=Math.asin(Math.sqrt(1/L0));for(let i=0;i<=60;i++){const t=lerp(Math.PI-t0,t0,i/60),q=L0*Math.sin(t)**2*R,x=e*Math.sin(t)*q,y=Math.cos(t)*q;p.push([cx+x*Math.cos(A)+y*Math.sin(A),cy-(-x*Math.sin(A)+y*Math.cos(A))])}line(p,'#4ade80',1.5);const i=L0<4?30:L0<8?46:52,a=p[i-1],b=p[i+1],t=Math.atan2(b[1]-a[1],b[0]-a[0]);g.beginPath();for(const k of[0,2.5,-2.5])g.lineTo(p[i][0]+7*Math.cos(t+k),p[i][1]+7*Math.sin(t+k));g.fillStyle='#4ade80';g.fill()}
  // Trái Đất
  const gr=g.createRadialGradient(cx-R*.3,cy-R*.3,R*.1,cx,cy,R);gr.addColorStop(0,'#60a5fa');gr.addColorStop(1,'#1d4ed8');ball(cx,cy,R,gr,'','','#93c5fd');g.save();g.beginPath();g.arc(cx,cy,R,0,TAU);g.clip();g.fillStyle='rgba(34,197,94,.75)';for(const[a,b,c,d,e]of[[.25,-.5,.55,.3,.2],[.55,-.05,.3,.28,.6],[-.6,-.3,.25,.45,-.2],[-.45,.4,.2,.38,.15],[.62,.5,.24,.14,0],[0,.97,.4,.12,0]]){g.beginPath();g.ellipse(cx+a*R,cy+b*R,c*R,d*R,e,0,TAU);g.fill()}g.restore();
  // nam châm tưởng tượng
  g.save();g.translate(cx,cy);g.rotate(A);const a=R*.17,b=R*.62;box(-a,-b,2*a,b,3,'#2563eb','#fff',1.6);box(-a,0,2*a,b,3,'#dc2626','#fff',1.6);g.restore();T('S',cx+Math.sin(A)*b*.72,cy-Math.cos(A)*b*.72,{s:17,w:800,c:'#fff'});T('N',cx-Math.sin(A)*b*.72,cy+Math.cos(A)*b*.72,{s:17,w:800,c:'#fff'});
  const nh=(t,x,y,u,v,c,al)=>{line([[x,y],[u,v]],c,1.4);ball(x,y,4.5,c,'','','#0f172a');const L2=t.split('|');L2.forEach((q,i)=>T(q,u+(al==='left'?4:-4),v+(i-(L2.length-1)/2)*15,{s:13,min:12,w:700,a:al,c,halo:'#0f172a'}))};
  const Rg=R,xx=w?R*1.25:R*.5,ya=R*(w?1.42:1.4);line([[cx,cy-R*1.16],[cx,cy+R*1.16]],'#fff',1.4,[5,4]);
  nh('Cực Bắc địa lí',cx,cy-Rg,cx-xx*.8,cy-ya,'#fff','right');nh('Cực Bắc địa từ',cx+Math.sin(A)*Rg,cy-Math.cos(A)*Rg,cx+xx*.8,cy-ya,'#fbbf24','left');nh('Cực Nam địa lí',cx,cy+Rg,cx+xx*.8,cy+ya,'#fff','left');nh('Cực Nam địa từ',cx-Math.sin(A)*Rg,cy+Math.cos(A)*Rg,cx-xx*.8,cy+ya,'#fbbf24','right');
  // kim nam châm
  const t=vt*RAD,k=R*1.3,u=[Math.sin(t),Math.cos(t)],d=u[0]*m[0]+u[1]*m[1],F=[3*d*u[0]-m[0],3*d*u[1]-m[1]],q=Math.atan2(F[1],F[0]);if(veTD.a===undefined)veTD.a=q;veTD.a+=Math.atan2(Math.sin(q-veTD.a),Math.cos(q-veTD.a))*Math.min(1,dt*8);const z=veTD.a,X=cx+u[0]*k,Y=cy-u[1]*k,c=[Math.cos(z),-Math.sin(z)],l=w?22:16;ball(X,Y,l+4,'#fff','','','#475569');for(const[e,f]of[[1,K.red],[-1,K.blue]])V3.poly([[X+e*c[0]*l,Y+e*c[1]*l],[X-c[1]*l*.28,Y+c[0]*l*.28],[X+c[1]*l*.28,Y-c[0]*l*.28]],f,'#1f2937',.8);ball(X,Y,2.4,'#fbbf24');g.restore();
  hs=[{x:X,y:Y,r:36,on:(x,y)=>{vt=(Math.round(Math.atan2(x-cx,cy-y)/RAD/5)*5+360)%360;rt.put(vt);cham=true}}];
  say(`<p>${!cham?'Trái Đất giống một nam châm khổng lồ. Đưa kim nam châm đi một vòng: đầu đỏ luôn chỉ theo chiều nào của đường sức từ?':'Đầu N (đỏ) của kim chỉ theo đường sức từ, từ bán cầu Nam lên bán cầu Bắc, rồi tới gần <b>cực Bắc địa từ</b>. Cực này không trùng cực Bắc địa lí.'}</p>`)}
start((W,H,_,dt)=>{hs=[];che==='ban-do'?veMap(W,H,dt):veTD(W,H,dt)},{noPause:true});
})();
