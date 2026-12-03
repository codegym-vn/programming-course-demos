/*{"title":"Vùng tối sau vật cản sáng","height":560,"out":64,"label":"Đèn, quả bóng và màn chắn nhìn từ bên cạnh; bóng trên màn nhìn chính diện; hoặc Mặt Trời, Mặt Trăng, Trái Đất khi có nhật thực"}*/
(()=>{'use strict'; // tách tên biến khỏi base.js
// ?che-do=nhat-thuc ; n=đường kính nguồn (cm) ; d=khoảng cách vật (cm) ; cho=-60..60
// Nguồn là đĩa tròn bán kính a ở x = 0, vật cản là quả bóng bán kính b ở x = d. Tại (x, y) phần nguồn nhìn thấy = 1 - phần đĩa nguồn bị vật che.
const DN=60,BV=3,NT={a:16,b:2.5,d:52.3,D:60,R:7.5};let che=Q.get('che-do')==='nhat-thuc'?'nhat-thuc':'bong',n=+(Q.get('n')||.2),d=+(Q.get('d')||30),cho=+(Q.get('cho')||35),keo=Q.has('n');
function chong(r,R,s){if(s>=r+R)return 0;if(s<=Math.abs(R-r))return Math.PI*Math.min(r,R)**2;const a=Math.acos((s*s+r*r-R*R)/(2*s*r)),b=Math.acos((s*s+R*R-r*r)/(2*s*R));return r*r*(a-Math.sin(2*a)/2)+R*R*(b-Math.sin(2*b)/2)}
const thay=(x,y,a,b,d)=>x<=d?1:1-chong(a,b*x/(x-d),Math.abs(y)*d/(x-d))/(Math.PI*a*a);
const toi=(x,a,b,d)=>a+(b-a)*x/d,ngoai=(x,a,b,d)=>(b+a)*x/d-a;
const sm=seg('',[['bong','Bóng trên màn'],['nhat-thuc','Nhật thực']],che,v=>{che=v;hien()});sm.box.style.flexBasis='100%';
const rn=range('Nguồn sáng rộng',.2,10,.2,n,v=>vn(v,1)+' cm',v=>{n=v;keo=true}),rd=range('Vật cách nguồn',20,50,1,d,v=>v+' cm',v=>{d=v;keo=true}),rc=range('Chỗ đứng trên Trái Đất',-60,60,1,cho,v=>Math.abs(v)<1?'giữa':v>0?'phía trên':'phía dưới',v=>{cho=v;keo=true});nhNua(140,rn,rd);
function hien(){nhHien(che==='bong',rn,rd);nhHien(che!=='bong',rc)}hien();
// ảnh độ sáng: f(u,v) 0..1 trên lưới w x h
const C1=document.createElement('canvas'),C2=document.createElement('canvas');const mau=k=>[[30,41,59],[254,240,178]].reduce((p,q)=>p.map((v,i)=>lerp(v,q[i],k)));
function anh(C,key,w,h,f){if(C.key===key)return C;C.key=key;C.width=w;C.height=h;const c=C.getContext('2d'),I=c.createImageData(w,h);for(let j=0,k=0;j<h;j++)for(let i=0;i<w;i++,k+=4){const m=mau(f((i+.5)/w,(j+.5)/h));I.data[k]=m[0];I.data[k+1]=m[1];I.data[k+2]=m[2];I.data[k+3]=255}c.putImageData(I,0,0);return C}
const tia=(p,c)=>{line(p,c,1.8);const[a,b]=p,m=.42,X=lerp(a[0],b[0],m),Y=lerp(a[1],b[1],m),t=Math.atan2(b[1]-a[1],b[0]-a[0]);g.beginPath();for(const[k,r]of[[0,7],[2.6,7],[-2.6,7]])g.lineTo(X+r*Math.cos(t+k),Y+r*Math.sin(t+k));g.fillStyle=c;g.fill()};
let hs=[];drags(()=>hs);
function veBong(W,H){const w=W>560,a=n/2,fw=w?190:136,x0=w?58:30,S=w?(W-fw-x0-34)/DN:(W-x0-14)/DN,hp=w?H-8:Math.min(H*.6,200),cy=4+hp/2,X=v=>x0+v*S,Y=v=>cy-v*S,hv=hp/2/S;
  g.save();g.beginPath();g.roundRect(2,4,X(DN)-2,hp,8);g.clip();g.fillStyle='#fef0b2';g.fillRect(0,0,W,H);
  g.drawImage(anh(C1,['b',a,d,hv|0,w].join(),240,160,(u,v)=>thay(u*DN,(1-2*v)*hv,a,BV,d)),X(0),4,DN*S,hp);g.restore();
  // tia giới hạn
  const c=K.org,q=a<.3?[0]:[-1,1];for(const s of q)for(const b of[-1,1]){const y=s*a;tia([[X(0),Y(y)],[X(DN),Y(y+(b*BV-y)*DN/d)]],s*b>0?'#dc2626':c)}
  // màn, đèn, vật cản
  box(X(DN),4,7,hp,2,'#f8fafc','#334155',1.6);T('màn',X(DN)+(w?24:-18),w?16:17,{s:13,c:K.ink,w:650});
  const r=Math.max(a*S,3.5);box(X(0)-(w?46:24),cy-Math.max(r+5,13),w?40:20,2*Math.max(r+5,13),6,'#475569','#1f2937',1.6);g.beginPath();g.ellipse(X(0),cy,Math.max(3.5,w?7:5),r,0,0,TAU);g.fillStyle='#fff';g.shadowColor='#f59e0b';g.shadowBlur=16;g.fill();g.shadowBlur=0;g.strokeStyle='#f59e0b';g.lineWidth=2;g.stroke();
  const bx=X(d),gr=g.createRadialGradient(bx-BV*S*.5,cy-BV*S*.3,1,bx,cy,BV*S);gr.addColorStop(0,'#fca5a5');gr.addColorStop(1,'#b91c1c');ball(bx,cy,BV*S,gr,'','','#7f1d1d');hs=[{x:bx,y:cy,r:34,on:x=>{d=clamp(Math.round((x-x0)/S),20,50);rd.put(d);keo=true}}];
  const U=toi(DN,a,BV,d),V=ngoai(DN,a,BV,d),tx=X(lerp(d,DN,.6)),tm=toi(lerp(d,DN,.6),a,BV,d)*S;if(tm>11)T('vùng tối',tx,cy,{s:14,w:700,c:'#fff'});
  // bóng nhìn chính diện: khung 40 cm
  const fs=w?fw-8:Math.min(fw,H-hp-30),fx=w?W-fw+4:2,fy=w?42:hp+26,F=20;T('Bóng trên màn',fx+(w?fs/2:0),fy-13,{s:14,w:700,a:w?'center':'left'});g.imageSmoothingEnabled=true;g.drawImage(anh(C2,['f',a,d].join(),150,150,(u,v)=>thay(DN,Math.hypot(u-.5,v-.5)*2*F,a,BV,d)),fx,fy,fs,fs);box(fx,fy,fs,fs,3,null,'#334155',1.8);
  const lx=w?fx:fx+fs+16,ly=w?fy+fs+22:fy+10,R=[['#1e293b','vùng tối',U>0?`rộng ${vn(2*U,1)} cm`:'không có trên màn'],['#8e8c75',w?'vùng tối không hoàn toàn':'tối không hoàn toàn',V-Math.max(0,U)>.6?`viền ${vn(V-Math.max(0,U),1)} cm`:'gần như không có']];R.forEach((r,i)=>{const y=ly+i*(w?48:44);box(lx,y-7,14,14,2,r[0],'#334155',1);T(r[1],lx+20,y,{s:w?13:13,w:650,a:'left',min:12});T(r[2],lx+20,y+18,{s:13,a:'left',c:K.mut})});
  say(`<p>${!keo?'Đèn rất nhỏ nên bóng có ranh giới rõ. Kéo <b>Nguồn sáng rộng</b> lớn dần: mép bóng thay đổi thế nào?':U<=0?'<span class="ok">Không còn vùng tối trên màn.</span> Nguồn rộng hơn vật, nên chỗ nào trên màn cũng nhận được một phần ánh sáng.':a<.3?'Nguồn hẹp: mỗi chỗ trên màn hoặc nhận được ánh sáng, hoặc bị chắn hết. Vì thế ranh giới bóng rõ.':`Viền mờ chỉ nhận ánh sáng từ <b>một phần</b> của nguồn. ${a>2.4?'Thử kéo vật lại gần đèn để giữa bóng không còn vùng tối.':'Nguồn càng rộng, viền này càng rộng.'}`}</p>`)}
function veNT(W,H){const w=W>560,{a,b,d,D,R}=NT,S=w?(W-176)/(D+2*R-4):(W-8)/(D+2*R-4),hp=w?H-8:Math.min(H*.64,206),cy=4+hp/2,x0=w?-4*S:-4*S,X=v=>x0+v*S+4,Y=v=>cy-v*S,hv=hp/2/S,xr=D+2*R;
  g.save();g.beginPath();g.roundRect(2,4,X(xr)+2,hp,8);g.clip();g.drawImage(anh(C1,['n',hv|0,w].join(),300,170,(u,v)=>u*xr>D+R?+(Math.abs(1-2*v)*hv>R*.98):thay(u*xr,(1-2*v)*hv,a,b,d)),X(0),4,xr*S+8,hp);
  for(const s of[-1,1])for(const q of[-1,1])line([[X(0),Y(s*a)],[X(D+2),Y(s*a+(q*b-s*a)*(D+2)/d)]],s*q>0?'#dc2626':'#d97706',1.3);
  ball(X(0),cy,a*S,'#fbbf24','','','#f59e0b');g.restore();
  ball(X(d),cy,b*S,'#94a3b8','','','#334155');g.save();g.beginPath();g.arc(X(d),cy,b*S,-Math.PI/2,Math.PI/2);g.fillStyle='rgba(15,23,42,.65)';g.fill();g.restore();
  const ex=X(D+R);ball(ex,cy,R*S,'#3b82f6','','','#1e3a8a');g.save();g.beginPath();g.arc(ex,cy,R*S,0,TAU);g.clip();g.fillStyle='#22c55e';for(const[u,v,p,q]of[[-.55,-.35,.35,.5],[-.35,.55,.4,.25],[.45,.1,.4,.6]]){g.beginPath();g.ellipse(ex+u*R*S,cy+v*R*S,p*R*S,q*R*S,.4,0,TAU);g.fill()}
  // phần mặt đất nằm trong bóng Mặt Trăng
  for(let i=-70;i<=70;i++){const t=i*Math.PI/180,k=thay(D+R-R*Math.cos(t),R*Math.sin(t),a,b,d);if(k<1)line([[ex-R*S*Math.cos(t),cy-R*S*Math.sin(t)],[ex-R*S*.8*Math.cos(t),cy-R*S*.8*Math.sin(t)]],`rgba(2,6,23,${(1-k)*.85})`,R*S*.026)}g.fillStyle='rgba(15,23,42,.5)';g.fillRect(ex,cy-R*S,R*S,2*R*S);g.restore();
  T('Mặt Trời',Math.max(X(4),38),cy,{s:14,w:700,c:'#7c2d12'});T('Mặt Trăng',X(d)-(w?14:20),Y(b)-13,{s:13,w:700,halo:'#fef0b2'});T('Trái Đất',ex,Y(-R)+13,{s:13,w:700,halo:'#fef0b2'});
  const t=cho*Math.PI/180,px=D+R-R*Math.cos(t),py=R*Math.sin(t),k=thay(px,py,a,b,d),ox=X(px),oy=Y(py);const ux=-Math.cos(t),uy=-Math.sin(t);line([[ox,oy],[ox+ux*9,oy+uy*9]],'#be123c',4);ball(ox+ux*13,oy+uy*13,4.6,'#fda4af','','','#be123c');hs=[{x:ox,y:oy,r:34,on:(x,y)=>{cho=clamp(Math.round(Math.asin(clamp((cy-y)/R/S,-.87,.87))*180/Math.PI),-60,60);rc.put(cho);keo=true}}];
  // Mặt Trời nhìn từ chỗ đứng: đĩa Mặt Trăng chiếu ngược về mặt phẳng Mặt Trời
  const fs=w?158:Math.min(118,H-hp-32),fx=w?W-fs-2:2,fy=w?(H-fs)/2-12:hp+28,cx=fx+fs/2,c2=fy+fs/2,q=fs*.3/a,mx=-py*d/(px-d),mr=b*px/(px-d);T('Nhìn lên thấy',w?cx:fx,fy-13,{s:14,w:700,a:w?'center':'left'});box(fx,fy,fs,fs,6,k<.01?'#0f172a':'#7dd3fc','#334155',1.6);g.save();g.beginPath();g.roundRect(fx,fy,fs,fs,6);g.clip();if(k<.02){g.beginPath();g.arc(cx,c2,a*q+5,0,TAU);g.fillStyle='rgba(255,255,255,.75)';g.fill()}ball(cx,c2,a*q,'#fde047','','','#f59e0b');g.beginPath();g.arc(cx,c2-mx*q,mr*q,0,TAU);g.fillStyle=k<.01?'#0f172a':'#38598a';g.save();g.clip();g.beginPath();g.arc(cx,c2,a*q+1,0,TAU);g.fill();g.restore();g.restore();
  const ten=k<.005?'Nhật thực toàn phần':k<.999?'Nhật thực một phần':'Không có nhật thực';T(ten,w?cx:fx+fs+14,w?fy+fs+18:fy+20,{s:14,w:700,a:w?'center':'left',c:k<.999?K.red:K.green});T('Hình không đúng tỉ lệ',w?cx:fx+fs+14,w?fy+fs+38:fy+42,{s:12,a:w?'center':'left',c:K.mut});
  say(`<p>${!keo?'Mặt Trăng chắn ánh sáng Mặt Trời. Kéo người trên Trái Đất vào vùng tối, rồi vào vùng tối không hoàn toàn.':k<.005?'Đứng trong <b>vùng tối</b>: Mặt Trăng che hết Mặt Trời.':k<.999?'Đứng trong <b>vùng tối không hoàn toàn</b>: chỉ thấy một phần Mặt Trời.':'Đứng ngoài bóng của Mặt Trăng: vẫn thấy cả Mặt Trời.'}${keo?' Ngoài đời, không nhìn thẳng vào Mặt Trời bằng mắt thường.':''}</p>`)}
start((W,H)=>che==='bong'?veBong(W,H):veNT(W,H),{noPause:true});
})();
