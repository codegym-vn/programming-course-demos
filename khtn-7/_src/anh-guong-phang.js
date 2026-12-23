/*{"title":"Ảnh của vật qua gương phẳng","height":580,"out":64,"label":"Xe đồ chơi trước gương phẳng và ảnh của nó; chữ trên xe cứu thương nhìn qua gương; kính tiềm vọng hai gương"}*/
(()=>{'use strict'; // tách tên biến khỏi base.js
// ?che-do=chu|tiem-vong ; d=cm ; y=cm ; tia=0..3 ; chu= ; nguoc=1 ; tren, duoi = độ nghiêng gương
const CD=['anh','chu','tiem-vong'];let che=CD.includes(Q.get('che-do'))?Q.get('che-do'):'anh',d=+(Q.get('d')||6),yo=+(Q.get('y')||1.5),bu=+(Q.get('tia')||0),chu=Q.get('chu')||'AMBULANCE',ng=Q.get('nguoc')==='1',a1=+(Q.get('tren')||45),a2=+(Q.get('duoi')||20),cham=Q.has('d')||bu>0,da=ng;
const DM=innerWidth>560?11:8;d=Math.min(d,DM);const RAD=Math.PI/180,sm=seg('',[['anh','Vị trí ảnh'],['chu','Chữ trong gương'],['tiem-vong','Kính tiềm vọng']],che,v=>{che=v;hien()});sm.box.style.flexBasis='100%';sm.querySelectorAll('button').forEach(b=>b.style.padding='4px 5px');
const rd=range('Xe cách gương',3,DM,.5,d,v=>vn(v,1)+' cm',v=>{d=v;cham=true}),ry=range('Dọc theo gương',-1,5,.5,yo,v=>v<0?'phía dưới':v<3?'giữa':'phía trên',v=>{yo=v;cham=true}),bt=button('',()=>{bu=(bu+1)%4;cham=true;hien()},true);nhNua(130,rd,ry);
const sc=select('Chữ trên xe',['AMBULANCE','CẤP CỨU','TAXI','XE BUÝT'].map(v=>[v,v]),chu,v=>chu=v),sn=seg('Cách sơn chữ',[[false,'Sơn xuôi'],[true,'Sơn ngược']],ng,v=>{ng=v;da=true});
const r1=range('Gương trên nghiêng',10,80,5,a1,v=>v+'°',v=>{a1=v}),r2=range('Gương dưới nghiêng',10,80,5,a2,v=>v+'°',v=>{a2=v});nhNua(130,r1,r2);
function hien(){nhHien(che==='anh',rd,ry,bt);nhHien(che==='chu',sc,sn.box);nhHien(che==='tiem-vong',r1,r2);bt.textContent=['Vẽ tia tới','Vẽ tia phản xạ','Kéo dài tia phản xạ','Xoá các tia'][bu]}hien();
function tia(a,b,c=K.red,w=2.6,m=.55){line([a,b],c,w);const X=lerp(a[0],b[0],m),Y=lerp(a[1],b[1],m),t=Math.atan2(b[1]-a[1],b[0]-a[0]);g.beginPath();for(const[k,r]of[[0,w*3.2],[2.55,w*3.2],[-2.55,w*3.2]])g.lineTo(X+r*Math.cos(t+k),Y+r*Math.sin(t+k));g.fillStyle=c;g.fill()}
// mắt nhìn từ trên: tâm (x,y), nhìn theo góc t
function mat(x,y,t,r){g.save();g.translate(x,y);g.rotate(t);g.beginPath();g.arc(0,0,r,0,TAU);g.fillStyle='#fff';g.fill();g.strokeStyle='#1f2937';g.lineWidth=1.8;g.stroke();g.beginPath();g.ellipse(r*.72,0,r*.24,r*.5,0,0,TAU);g.fillStyle='#92400e';g.fill();g.beginPath();g.ellipse(r*.84,0,r*.14,r*.26,0,0,TAU);g.fillStyle='#000';g.fill();g.restore()}
// xe đồ chơi nhìn từ trên, đầu xe hướng lên, S là cờ ở mũi xe bên phải; s = px mỗi cm
function xeTren(s){const R=(x,y,w,h,r,f,k)=>box(x*s,y*s,w*s,h*s,r,f,k||'#1f2937',1.4);for(const x of[-1.12,.82])for(const y of[-1.2,.7])R(x,y,.3,.75,2,'#1f2937');R(-.95,-1.9,1.9,3.6,s*.45,'#f97316');R(-.72,-.95,1.44,.6,3,'#bae6fd');R(-.72,-.2,1.44,1.05,3,'#fdba74');R(-.7,1.05,1.4,.35,2,'#bae6fd');ball(-.55*s,-1.6*s,s*.2,'#fef08a');ball(.55*s,-1.6*s,s*.2,'#fef08a');R(-1.35,-.75,.4,.28,2,'#16a34a')}
let hs=[];drags(()=>hs);
function veAnh(W,H){const w=W>560,s=Math.min(W/(w?26.4:20),(H-10)/15.4),X=x=>W/2+x*s,Y=y=>H/2-y*s,x0=-d;
  for(let i=-13;i<=13;i++)line([[X(i),Y(7.6)],[X(i),Y(-7.6)]],'#e5e9f0',1);for(let i=-7;i<=7;i++)line([[X(-13),Y(i)],[X(13),Y(i)]],'#e5e9f0',1);
  g.fillStyle='rgba(224,242,254,.55)';g.fillRect(X(0),Y(7.6),13*s,15.2*s);
  for(let i=-7;i<7.4;i+=.8)line([[X(0)+6,Y(i)],[X(0)+13,Y(i)-7]],'#475569',1.5);box(X(0),Y(7.5),6,15*s,1,'#7dd3fc','#0c4a6e',1.6);T('gương phẳng',X(0)+18,Y(-7)-2,{s:13,a:'left',w:650,halo:true});
  // S: gương chiếu hậu xanh ở bên trái xe (gần mép vật), tính theo cm
  const S=[x0,yo+1.6],E=[-5.2,-5.6],Sa=[-S[0],S[1]];
  g.save();g.translate(X(-x0),Y(yo));g.scale(-1,1);g.globalAlpha=.5;xeTren(s);g.restore();g.save();g.translate(X(x0),Y(yo));xeTren(s);g.restore();
  // khoảng cách từ S và S' tới gương
  const yk=Y(yo+(w?2.75:3)),k=c=>{const x=X(c);arrow(x,yk,c<0?X(0):X(0)+1,yk,K.vio,1.8);arrow(X(0),yk,x,yk,K.vio,1.8);line([[x,yk-6],[x,yk+6]],K.vio,1.8);T(vn(d,1)+' cm',X(c/2)+(c>0?5:0),yk-11,{s:14,w:750,c:K.vio,halo:true})};k(x0);k(-x0);
  T('vật',X(x0),Y(yo-2.45),{s:14,w:700,halo:true});T('ảnh ảo',X(-x0),Y(yo-2.45),{s:14,w:700,c:K.mut,halo:true});
  if(bu){const t=Math.atan2(Sa[1]-E[1],Sa[0]-E[0]),P=q=>[E[0]-Math.sin(t)*q,E[1]+Math.cos(t)*q],I=[P(.42),P(-.42)].map(p=>[0,p[1]+(Sa[1]-p[1])*(0-p[0])/(Sa[0]-p[0])]);I.forEach((i,j)=>{const p=P(j?-.42:.42),e=[p[0],p[1]];tia([X(S[0]),Y(S[1])],[X(0),Y(i[1])],K.red,2.2,.5);if(bu>1)tia([X(0),Y(i[1])],[X(e[0]),Y(e[1])],K.red,2.2,.5);if(bu>2)line([[X(0),Y(i[1])],[X(Sa[0]),Y(Sa[1])]],'#b45309',2,[6,5])});
    if(bu>2){ball(X(Sa[0]),Y(Sa[1]),5,'#fbbf24','','','#b45309');T("S'",X(Sa[0])+13,Y(Sa[1])-9,{s:16,w:800,c:K.org,halo:true})}mat(X(E[0]),Y(E[1]),-t,w?15:12);T('mắt',X(E[0])-(w?30:26),Y(E[1]),{s:13,c:K.mut})}
  ball(X(S[0]),Y(S[1]),5,'#fca5a5','','',K.red);T('S',X(S[0])-13,Y(S[1])-9,{s:16,w:800,c:K.red,halo:true});
  hs=[{x:X(x0),y:Y(yo),r:2.1*s,on:(u,v)=>{d=clamp(Math.round((W/2-u)/s*2)/2,3,DM);yo=clamp(Math.round((H/2-v)/s*2)/2,-1,5);rd.put(d);ry.put(yo);cham=true}}];
  say(`<p>${!cham?'Nhìn từ trên xuống. Kéo xe lại gần rồi ra xa gương: ảnh thay đổi thế nào? Sau đó bấm <b>Vẽ tia tới</b>.':bu===1?'Từ điểm S có vô số tia sáng tới gương, ở đây chỉ vẽ hai tia sẽ vào mắt.':bu===2?'Gương phản xạ hai tia vào mắt, góc phản xạ bằng góc tới. Mắt tưởng ánh sáng đi thẳng từ đâu tới?':bu===3?"Hai tia phản xạ kéo dài gặp nhau ở S', nên mắt thấy S' ở sau gương. Ở đó không có ánh sáng thật nên không hứng được ảnh trên màn.":`Ảnh cách gương <b>${vn(d,1)} cm</b>, đúng bằng vật, và lớn bằng vật. Gương chiếu hậu xanh lá ở bên trái xe thì trong ảnh lại ở bên phải.`}</p>`)}
// đầu xe cứu thương nhìn thẳng, rộng w, đáy ở y
function dauXe(x,y,w,t,nguoc){const h=w*.86,B=(a,b,c,d,r,f)=>box(x+a*w,y-h+b*h,c*w,d*h,r*w,f,'#1f2937',1.6),cc=t==='AMBULANCE'||t==='CẤP CỨU',m=cc?'#fff':t==='TAXI'?'#facc15':'#34d399';B(-.4,.88,.14,.14,.02,'#1f2937');B(.26,.88,.14,.14,.02,'#1f2937');if(cc){B(-.2,-.03,.14,.08,.02,'#ef4444');B(.06,-.03,.14,.08,.02,'#2563eb')}B(-.44,.04,.88,.88,.08,m);B(-.37,.12,.74,.3,.04,'#bae6fd');line([[x-.3*w,y-h*.62],[x-.16*w,y-h*.84]],'#fff',4);B(-.54,.3,.1,.14,.02,'#475569');B(.44,.3,.1,.14,.02,'#475569');B(-.4,.72,.16,.11,.03,'#fef08a');B(.24,.72,.16,.11,.03,'#fef08a');B(-.2,.74,.4,.07,.01,'#475569');
  g.save();g.translate(x,y-h*.43);if(nguoc)g.scale(-1,1);let f=w*.155;g.font=`800 ${f}px system-ui,Arial,sans-serif`;const q=g.measureText(t).width;if(q>w*.8)f*=w*.8/q;g.font=`800 ${f}px system-ui,Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=cc?'#dc2626':'#1f2937';g.fillText(t,0,0);g.restore()}
function veChu(W,H){const w=W>560,ph=w?H:H/2,pw=w?W/2:W,s=Math.min(pw*.62,(ph-46)*1.02);
  T('Nhìn thẳng vào đầu xe',pw/2,14,{s:15,w:700});box(8,28,pw-16,ph-34,10,'#e2e8f0');g.fillStyle='#94a3b8';g.fillRect(8,ph-(w?52:24),pw-16,w?46:18);dauXe(pw/2,ph-(w?36:14),s,chu,ng);
  const ox=w?W/2:0,oy=w?0:H/2,x=ox+pw/2;T('Xe đi trước nhìn trong gương',x,oy+14,{s:15,w:700});const gh=ph-(w?76:40),gw=pw-(w?24:36),gy=oy+(w?44:28);line([[x,gy],[x,gy-(w?9:2)]],'#334155',8);box(x-gw/2,gy,gw,gh,26,'#1f2937','#0f172a',2);g.save();g.beginPath();g.roundRect(x-gw/2+8,gy+8,gw-16,gh-16,20);g.clip();g.fillStyle='#dbeafe';g.fillRect(x-gw/2,gy,gw,gh);g.fillStyle='#94a3b8';g.fillRect(x-gw/2,gy+gh*.82,gw,gh);g.translate(x,0);g.scale(-1,1);dauXe(0,gy+gh-(w?24:12),Math.min(gw*.6,(gh-30)*1.04),chu,ng);g.restore();
  say(`<p>${!da?'Ảnh trong gương bị đổi bên trái thành bên phải. Phải sơn chữ thế nào để người lái xe đi trước nhìn gương đọc được ngay?':ng?`<span class="ok">Đọc được ngay trong gương.</span> Chữ sơn ngược, gương đổi trái phải thêm lần nữa thành chữ xuôi.`:'Chữ xuôi nhìn qua gương thành chữ ngược, khó đọc. '+(chu==='TAXI'?'Riêng các chữ T, A, X, I có hai nửa trái phải giống nhau nên từng chữ không đổi, chỉ thứ tự bị đảo.':'Vì thế chữ ở đầu xe cứu thương thường được sơn ngược.')}</p>`)}
// tàu thuỷ, mớn nước ở (x,y)
function tau(x,y,s){g.beginPath();g.moveTo(x-s,y-s*.3);g.lineTo(x+s*1.05,y-s*.3);g.lineTo(x+s*.8,y+s*.08);g.lineTo(x-s*.75,y+s*.08);g.closePath();g.fillStyle='#dc2626';g.fill();g.strokeStyle='#1f2937';g.lineWidth=1.5;g.stroke();box(x-s*.55,y-s*.62,s*1.05,s*.32,2,'#fff','#1f2937',1.4);for(let i=0;i<4;i++)ball(x-s*.4+i*s*.25,y-s*.46,s*.05,'#38bdf8');box(x-s*.1,y-s*.98,s*.28,s*.36,2,'#f59e0b','#1f2937',1.4);line([[x+s*.75,y-s*.3],[x+s*.75,y-s*1.1]],'#1f2937',2);g.beginPath();g.moveTo(x+s*.75,y-s*1.1);g.lineTo(x+s*.4,y-s*.98);g.lineTo(x+s*.75,y-s*.86);g.fillStyle='#16a34a';g.fill()}
function veTV(W,H){const w=W>560,cx=W*(w?.4:.36),hw=w?30:21,yt=H*.2,yb=H*.79,ym=H*.34,Lg=hw*1.12;
  const gr=g.createLinearGradient(0,0,0,ym);gr.addColorStop(0,'#bae6fd');gr.addColorStop(1,'#eff6ff');g.fillStyle=gr;g.fillRect(0,0,W,ym);const g2=g.createLinearGradient(0,ym,0,H);g2.addColorStop(0,'#38bdf8');g2.addColorStop(1,'#1e3a8a');g.fillStyle=g2;g.fillRect(0,ym,W,H);
  const ts=w?62:38;tau(W*(w?.8:.8),ym,ts);T('mặt nước',8,ym+12,{s:12,a:'left',c:'#fff',w:650});
  // thân tàu ngầm
  box(w?14:4,H*.64,cx+hw+(w?70:26),H*.33,H*.15,'#475569','#0f172a',2.5);box(w?26:11,H*.67,cx+hw+(w?46:12),H*.27,H*.12,'#fef3c7','#0f172a',1.5);
  // ống kính
  const oh=hw*1.25;box(cx-hw,yt-oh,hw*2,yb-yt+2*oh,3,'#f8fafc');line([[cx+hw,yt-oh],[cx-hw,yt-oh],[cx-hw,yb-oh*.8]],'#1f2937',5);line([[cx+hw,yt+oh*.8],[cx+hw,yb+oh],[cx-hw,yb+oh]],'#1f2937',5);line([[cx-hw,yb+oh],[cx-hw,yb+oh*.8]],'#1f2937',5);line([[cx+hw,yt-oh],[cx+hw,yt-oh*.8]],'#1f2937',5);
  // truy vết: góc toán học (y lên), gương nghiêng a so với phương ngang
  const ref=(t,a)=>2*a-t,D=t=>[Math.cos(t*RAD),-Math.sin(t*RAD)],M1=[cx,yt],M2=[cx,yb];let p=[[W*(w?.8:.8)-ts*.6,yt],M1],t=ref(180,a1),v=D(t),thay=0,loi='tren';
  // tia tới mặt sau gương dưới hay trượt khỏi gương thì dừng ở thành ống
  const thanh=(P,v)=>{const a=[v[0]>1e-6?(cx+hw-P[0])/v[0]:v[0]<-1e-6?(cx-hw-P[0])/v[0]:1e9,v[1]>1e-6?(yb+oh-P[1])/v[1]:v[1]<-1e-6?(yt-oh-P[1])/v[1]:1e9],k=Math.min(...a);return[P[0]+v[0]*k,P[1]+v[1]*k]};
  const u=D(a2),de=v[0]*u[1]-v[1]*u[0],rx=M2[0]-M1[0],ryy=M2[1]-M1[1],k=de?(rx*u[1]-ryy*u[0])/de:-1,m=de?(rx*v[1]-ryy*v[0])/de:9,q=[M1[0]+v[0]*k,M1[1]+v[1]*k],ex=cx-hw-(w?62:36);
  if(k>0&&Math.abs(m)<Lg&&Math.abs(q[0]-cx)<hw){p.push(q);const t2=ref(t,a2),z=D(t2);loi='duoi';const yE=z[0]<-.01?q[1]+z[1]*(ex+12-q[0])/z[0]:1e9,yc=z[0]<-.01?q[1]+z[1]*(cx-hw-q[0])/z[0]:1e9;if(Math.abs(yc-yb)<oh*.78){const ok=Math.abs(yE-yb)<(w?9:7);thay=ok;const xx=ok?ex+(w?17:13):Math.max(w?30:14,ex-10);p.push([xx,q[1]+z[1]*(xx-q[0])/z[0]])}else p.push(thanh(q,z))}else p.push(thanh(M1,v));
  for(let i=1;i<p.length;i++)tia(p[i-1],p[i],'#dc2626',w?3:2.4,i===1?.45:.5);
  const gu=(M,a)=>{g.save();g.translate(...M);g.rotate(-a*RAD);const s=M===M1?-1:1;for(let i=-Lg+4;i<Lg;i+=7)line([[i,s*3],[i-4,s*9]],'#475569',1.4);box(-Lg,s<0?-5:0,2*Lg,5,1,'#38bdf8','#0c4a6e',1.4);g.restore()};gu(M1,a1);gu(M2,a2);
  mat(ex,yb,0,w?17:13);T('mắt',ex,yb+(w?29:23),{s:13,w:650});
  // khung nhìn
  const fw=w?170:104,fh=w?116:80,fx=W-fw-(w?20:6),fy=H*.97-fh;box(fx-4,fy-24,fw+8,fh+28,8,'rgba(255,255,255,.95)');T('Mắt nhìn thấy',fx+fw/2,fy-11,{s:14,w:700});g.save();g.beginPath();g.roundRect(fx,fy,fw,fh,5);g.clip();if(thay){g.fillStyle='#dbeafe';g.fillRect(fx,fy,fw,fh);g.fillStyle='#38bdf8';g.fillRect(fx,fy+fh*.7,fw,fh);tau(fx+fw/2,fy+fh*.72,fw*.32)}else{g.fillStyle='#334155';g.fillRect(fx,fy,fw,fh);T(w?'không thấy tàu':'không thấy',fx+fw/2,fy+fh/2,{s:14,w:650,c:'#fff'})}g.restore();
  say(`<p>${thay?'<span class="ok">Thấy tàu rồi.</span> Hai gương song song và nghiêng 45°: mỗi gương bẻ tia sáng đúng một góc vuông nên ánh sáng đi vòng xuống tới mắt.':loi==='tren'?'Tia phản xạ từ gương trên đập vào thành ống. Xoay <b>gương trên</b> để tia đi thẳng xuống.':'Gương trên đã hắt ánh sáng xuống dưới. Xoay <b>gương dưới</b> để tia phản xạ đi ngang vào mắt.'}</p>`)}
start((W,H)=>{hs=[];che==='anh'?veAnh(W,H):che==='chu'?veChu(W,H):veTV(W,H)},{noPause:true});
})();
