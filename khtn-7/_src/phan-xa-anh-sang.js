/*{"title":"Phản xạ ánh sáng","height":590,"out":66,"label":"Đèn chiếu tia sáng tới gương phẳng trên bảng chia độ; mặt nhẵn và mặt gồ ghề; xoay gương để chiếu trúng đích"}*/
(()=>{'use strict'; // tách tên biến khỏi base.js
// ?che-do=khuech-tan|dich ; i=góc tới ; ghi=20,45,60 ; gap=1 ; go=0..10 ; g=góc gương ; seed
const CD=['do','khuech-tan','dich'];let che=CD.includes(Q.get('che-do'))?Q.get('che-do'):'do',i0=+(Q.get('i')||50),B=(Q.get('ghi')||'').split(',').filter(Boolean).map(Number),gap=+(Q.get('gap')||0),gp=gap,goG=+(Q.get('go')||0),soi=4,gg=+(Q.get('g')||0),R0=rng(+(Q.get('seed')||Date.now()%1e6)),dich=.45,trung=0,cham=false,da=false;R0();
const RAD=Math.PI/180,px=(d,n)=>{const k=2*(d[0]*n[0]+d[1]*n[1]);return[d[0]-k*n[0],d[1]-k*n[1]]}; // tia phản xạ trong mặt phẳng
const st=document.createElement('style');st.textContent='#out table{border-collapse:collapse;width:100%;table-layout:fixed;margin:0 0 5px;font-size:14px;line-height:1.35;text-align:center}#out td,#out th{border:1px solid var(--line);font-weight:500;padding:1px}#out th{background:var(--soft);width:31%}';document.head.append(st);
const sm=seg('',[['do','Đo góc'],['khuech-tan','Mặt nhẵn, gồ ghề'],['dich','Chiếu trúng đích']],che,v=>{che=v;da=false;hien()});sm.box.style.flexBasis='100%';sm.querySelectorAll('button').forEach(b=>b.style.padding='4px 5px');
const ri=range('Góc tới i',0,80,5,i0,v=>v+'°',v=>{i0=v;cham=true}),bg=button('Ghi vào bảng',()=>{if(!B.includes(i0)){if(B.length>4)B.shift();B.push(i0)}},true),bh=button('',()=>{gap=1-gap;hien()});
const rg=range('Độ gồ ghề',0,10,1,goG,v=>v?v<5?'ít':'nhiều':'nhẵn',v=>{goG=v;cham=true}),rs=range('Soi tia số',1,7,1,soi,v=>v,v=>soi=v);nhNua(140,rg,rs);
const rx=range('Xoay gương',-50,50,.5,gg,v=>vn(v,1)+'°',v=>{gg=v;da=true}),bd=button('Đích khác',()=>{const c=dich;do dich=.08+R0()*.62;while(Math.abs(dich-c)<.14);trung=0;da=false});
function hien(){nhHien(che==='do',ri,bg,bh);nhHien(che==='khuech-tan',rg,rs);nhHien(che==='dich',rx,bd);bh.textContent=gap?'Mở phẳng lại':'Gập nửa phải';$('out').style.minHeight=che==='do'?innerWidth>480?'104px':'112px':''}hien();
// tia sáng có mũi tên ở giữa
function tia(a,b,c=K.red,w=2.8,m=.55){line([a,b],c,w);const X=lerp(a[0],b[0],m),Y=lerp(a[1],b[1],m),t=Math.atan2(b[1]-a[1],b[0]-a[0]);g.beginPath();for(const[k,r]of[[0,w*3.2],[2.55,w*3.2],[-2.55,w*3.2]])g.lineTo(X+r*Math.cos(t+k),Y+r*Math.sin(t+k));g.fillStyle=c;g.fill()}
// đèn chiếu, miệng đèn ở (x,y), chiếu theo góc t
function den(x,y,t,s=1){g.save();g.translate(x,y);g.rotate(t);g.scale(s,s);box(-46,-9,34,18,4,'#475569','#0f172a',1.6);box(-13,-12,13,24,3,'#94a3b8','#0f172a',1.6);box(-37,-12.5,12,4,2,'#f59e0b','#0f172a',1);g.restore()}
// gương phẳng: mặt sáng hướng lên trong hệ toạ độ xoay
function guong(x,y,w,t){g.save();g.translate(x,y);g.rotate(t);for(let i=-w/2+5;i<=w/2;i+=9)line([[i,7],[i-6,14]],'#475569',1.6);box(-w/2,0,w,7,1.5,'#7dd3fc','#0c4a6e',1.6);line([[-w/2+2,1.4],[w/2-2,1.4]],'#fff',1.6);g.restore()}
function cung(x,y,r,a,b,c){g.beginPath();g.arc(x,y,r,Math.min(a,b),Math.max(a,b));g.strokeStyle=c;g.lineWidth=2.4;g.stroke()}
let hs=[];drags(()=>hs);
function veDo(W,H,dt){gp+=(gap-gp)*Math.min(1,dt*6);if(Math.abs(gap-gp)<.004)gp=gap;const w=W>560,R=Math.min(W/2-(w?60:27),H-(w?78:72)),x=W/2,y=H-28-Math.max(0,H-R-72)*.5,ps=gp*62*RAD,cs=Math.cos(ps);
  const nua=()=>{g.beginPath();g.moveTo(0,0);g.arc(0,0,R,-Math.PI/2,0);g.closePath();g.fillStyle='#fef9c3';g.fill();g.strokeStyle='#0284c7';g.lineWidth=2;g.stroke();cung(0,0,R*.82,-Math.PI/2,0,'#7cc4ea');for(let a=0;a<=90;a+=5){const s=Math.sin(a*RAD),c=-Math.cos(a*RAD),k=a%10?.87:.82;line([[s*R*k,c*R*k],[s*R,c*R]],'#0284c7',a%10?1:1.5);if(a%30===0&&a)line([[s*R*.16,c*R*.16],[s*R*.82,c*R*.82]],'#bae6fd',1)}};
  const so=(d)=>{for(let a=10;a<90;a+=10)if(w||a%20===0||a===10*0)T(a+'°',d*Math.sin(a*RAD)*R*.745,-Math.cos(a*RAD)*R*.745,{s:13,min:11,c:'#075985'})};
  g.save();g.translate(x,y);g.scale(-1,1);nua();g.restore();g.save();g.translate(x,y);so(-1);g.restore();
  g.save();g.translate(x,y);g.transform(cs,-Math.sin(ps)*.16,0,1,0,0);nua();so(1);g.restore();
  guong(x,y,w?190:110,0);line([[x,y],[x,y-R-10]],K.ink,1.8,[7,5]);T('N',x+(i0<9?w?24:20:13),y-R-(w?10:6),{s:16,w:800});
  const s=Math.sin(i0*RAD),c=Math.cos(i0*RAD),L1=R*1.0,S=[x-s*L1,y-c*L1],P=[x+s*L1,y-c*L1];tia(S,[x,y],K.red,3);T('I',x-12,y+19,{s:16,w:800,halo:true});den(S[0],S[1],Math.atan2(c,s),w?1:.68);
  T('S',x-s*R*.6-c*15,y-c*R*.6+s*15-4*0,{s:16,w:800,c:K.red,halo:'#fef9c3'});
  if(gp<.03){tia([x,y],P,K.red,3);T('R',x+s*R*.6+(i0?c*15:15),y-c*R*.6+s*15,{s:16,w:800,c:K.red,halo:'#fef9c3'});if(i0>9){const r=R*.3,h=-Math.PI/2;cung(x,y,r,h-i0*RAD,h,K.vio);cung(x,y,r+4,h,h+i0*RAD,K.green);const q=i0*RAD/2,rr=r+18;L('i',x-Math.sin(q)*rr,y-Math.cos(q)*rr,{s:18,w:800,c:K.vio});L("i'",x+Math.sin(q)*(rr+4),y-Math.cos(q)*(rr+4),{s:18,w:800,c:K.green})}}
  if(i0%10===0&&i0){const q=R*.745;T(i0+'°',x-s*q,y-c*q,{s:14,min:12,w:800,c:K.vio,halo:'#fef9c3'});if(gp<.03)T(i0+'°',x+s*q,y-c*q,{s:14,min:12,w:800,c:K.green,halo:'#fef9c3'})}
  hs=[{x:S[0]-s*18,y:S[1]-c*18,r:44,on:(u,v)=>{const a=Math.atan2(x-u,Math.max(1,y-v))/RAD;i0=clamp(Math.round(a/5)*5,0,80);ri.put(i0);cham=true}}];
  const b=B.slice().sort((p,q)=>p-q),td=f=>[0,1,2,3,4].map(k=>`<td>${b[k]===undefined?'&nbsp;':f(b[k])+'°'}</td>`).join('');
  say(`<table><tr><th>Góc tới i</th>${td(v=>v)}</tr><tr><th>Góc phản xạ i'</th>${td(v=>v)}</tr></table><p>${gap?'Nửa bảng bên phải không còn nằm trong mặt phẳng tới nên <b>không hứng được tia phản xạ</b>: tia phản xạ nằm trong mặt phẳng tới.':B.length>2?'Đã có ít nhất ba lần đo. Em thấy góc phản xạ và góc tới liên hệ thế nào? Bấm <b>Gập nửa phải</b> để kiểm tra thêm một điều nữa.':`Kéo đèn, đọc vạch mà tia phản xạ đi qua rồi bấm <b>Ghi vào bảng</b>. Cần ít nhất ba góc tới khác nhau${B.length?` (đã có ${B.length})`:''}.`}</p>`)}
// mặt gồ ghề: độ cao h(x) và độ dốc tính từ cùng công thức, x theo px của khung chuẩn rộng 700
const SN=[[.052,.9,.16],[.093,2.3,.14],[.147,4.1,.1]],dc=x=>SN.reduce((s,[k,p,a])=>s+a*Math.cos(k*x+p),0)*goG/10,ca=x=>SN.reduce((s,[k,p,a])=>s+a/k*Math.sin(k*x+p),0)*goG/10;
function veKT(W,H){const w=W>560,y0=H*.8,t=35*RAD,d=[Math.sin(t),Math.cos(t)],n=7,gx=w?62:27,xa=W/2-gx*3-(w?34:10),z=700/W*(w?1:.62),f=x=>y0-ca(x*z)/z,hit=k=>{let x=xa+gx*k,X=x-d[0]*y0,Y=0+(y0-d[1]*y0)*1;let q=0;X=x-d[0]/d[1]*(y0-0);Y=0;for(let i=0;i<4000;i++){X+=d[0]*.5;Y+=d[1]*.5;if(Y>=f(X))break}const s=dc(X*z),m=Math.hypot(s,1);return{X,Y,n:[-s/m,-1/m]}};
  // vật liệu
  g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=2)g.lineTo(x,f(x));g.lineTo(W,H);g.closePath();g.fillStyle=goG?'#e7e5e4':'#bae6fd';g.fill();const p=[];for(let x=0;x<=W;x+=2)p.push([x,f(x)]);line(p,goG?'#78716c':'#0369a1',3);T(goG?'Bề mặt gồ ghề (phóng to nhiều lần)':'Bề mặt nhẵn bóng',W/2,H-(w?20:14),{s:14,w:650});
  const ray=(k,hl)=>{const h=hit(k),L0=h.Y/d[1],A=[h.X-d[0]*L0,0],r=px(d,h.n),L1=Math.min(h.Y/Math.max(.12,-r[1]),r[0]>0?(W-h.X)/Math.max(.01,r[0]):h.X/Math.max(.01,-r[0]));const c=hl?'#dc2626':'#f59e0b';tia(A,[h.X,h.Y],c,hl?3.4:2,.45);tia([h.X,h.Y],[h.X+r[0]*L1,h.Y+r[1]*L1],hl?'#dc2626':'#d97706',hl?3.4:2,.5);return[h,r]};
  for(let k=0;k<n;k++)if(k!==soi-1)ray(k);const[h,r]=ray(soi-1,1),q=h.n,l=w?118:86;line([[h.X,h.Y],[h.X+q[0]*l,h.Y+q[1]*l]],K.ink,2,[7,5]);T('pháp tuyến',h.X+q[0]*(l+12),h.Y+q[1]*(l+12),{s:13,w:700,halo:true});const an=Math.atan2(q[1],q[0]),a1=Math.atan2(-d[1],-d[0]),a2=Math.atan2(r[1],r[0]),rr=w?50:36;cung(h.X,h.Y,rr,a1,an,K.vio);cung(h.X,h.Y,rr+4,an,a2,K.green);const ii=Math.abs(an-a1)/RAD;
  const bx=w?W-158:W-124,by=H-(w?64:58)*0-(w?H-6:H-4);box(bx,by,w?152:120,52,8,'rgba(255,255,255,.94)','#94a3b8',1.3);T(`i = ${vn(ii,0)}°`,bx+12,by+16,{s:15,w:700,a:'left',c:K.vio});T(`i' = ${vn(ii,0)}°`,bx+12,by+37,{s:15,w:700,a:'left',c:K.green});T('tia '+soi,bx+(w?140:110),by+16,{s:14,w:700,a:'right',c:K.red});
  say(`<p>${!goG?(cham?'':'Các tia tới song song gặp mặt nhẵn thì phản xạ theo <b>cùng một hướng</b>. ')+(cham?'Mặt nhẵn: pháp tuyến mọi chỗ song song nên các tia phản xạ song song. Nhờ vậy ta thấy ảnh rõ.':'Kéo <b>Độ gồ ghề</b> xem các tia đi đâu.'):`<b>Phản xạ khuếch tán:</b> pháp tuyến mỗi chỗ nghiêng một kiểu nên các tia đi nhiều hướng. Soi từng tia: góc phản xạ vẫn bằng góc tới.`}</p>`)}
function veDich(W,H){const w=W>560,M=[W*.46,H*.8],D=[w?86:52,H*.2],bx=W-(w?26:18),S=[bx,H*dich],b=gg*RAD,nn=[Math.sin(b),-Math.cos(b)],v=[M[0]-D[0],M[1]-D[1]],m=Math.hypot(...v),d=[v[0]/m,v[1]/m],r=px(d,nn),mat=d[0]*nn[0]+d[1]*nn[1]<-.03;
  box(0,0,W,H,0,'#f8fafc');g.fillStyle='#e7d3b5';g.fillRect(0,H-20,W,20);line([[0,H-20],[W,H-20]],'#92400e',2);
  box(bx-2,H*.03,12,H*.76,2,'#166534','#78350f',3);T('bảng',bx-(w?24:20),H*.79+9,{s:13,c:K.mut});
  ball(S[0]-3,S[1],w?13:11,'#fff','','',K.red);ball(S[0]-3,S[1],w?8:7,K.red);ball(S[0]-3,S[1],2.6,'#fff');T('đích',S[0]-(w?38:32),S[1]-(w?14:13),{s:14,w:700,c:K.red,halo:true});
  // bàn đỡ gương
  line([[M[0],M[1]+10],[M[0],H-20]],'#64748b',6);line([[M[0]-24,H-21],[M[0]+24,H-21]],'#64748b',6);
  line([[D[0]-d[0]*25,D[1]-d[1]*25],[D[0]-d[0]*25,H-20]],'#94a3b8',5);line([[D[0]-d[0]*25-20,H-21],[D[0]-d[0]*25+20,H-21]],'#94a3b8',5);
  let e=null,hit=0;tia(D,M,K.red,3);if(mat){const ts=[];if(r[0]>.001)ts.push([(bx-2-M[0])/r[0],1]);if(r[0]<-.001)ts.push([-M[0]/r[0],0]);if(r[1]<-.001)ts.push([-M[1]/r[1],0]);if(r[1]>.001)ts.push([(H-20-M[1])/r[1],0]);ts.sort((p,q)=>p[0]-q[0]);const[L0,k]=ts[0];e=[M[0]+r[0]*L0,M[1]+r[1]*L0];hit=k&&Math.abs(e[1]-S[1])<(w?8:7);tia(M,e,K.red,3);ball(e[0],e[1],5,'#fca5a5','','',K.red)}
  guong(M[0],M[1],w?104:74,b);line([M,[M[0]+nn[0]*(w?104:78),M[1]+nn[1]*(w?104:78)]],K.ink,1.8,[6,5]);T('N',M[0]+nn[0]*(w?116:90),M[1]+nn[1]*(w?116:90),{s:15,w:800});den(D[0],D[1],Math.atan2(d[1],d[0]),w?1.1:.85);
  if(mat){const an=Math.atan2(nn[1],nn[0]),a1=Math.atan2(-d[1],-d[0]),a2=Math.atan2(r[1],r[0]),q=w?44:34;let df=a=>Math.atan2(Math.sin(a-an),Math.cos(a-an));cung(M[0],M[1],q,an,an+df(a1),K.vio);cung(M[0],M[1],q+4,an,an+df(a2),K.green);const ii=Math.abs(df(a1))/RAD;T(`i = i' = ${vn(ii,0)}°`,M[0],M[1]+(w?38:34),{s:15,w:700,halo:'#f8fafc'})}
  trung=hit;hs=[{x:M[0],y:M[1],r:w?70:54,on:(u,v)=>{const a=Math.atan2(v-M[1],u-M[0])/RAD;gg=clamp(Math.round((Math.abs(a)>90?a-Math.sign(a)*180:a)*2)/2,-50,50);rx.put(gg);da=true}}];
  say(`<p>${hit?'<span class="ok">Trúng đích.</span> Pháp tuyến nằm chính giữa tia tới và tia phản xạ, vì góc phản xạ bằng góc tới. Thử <b>Đích khác</b>, đoán góc trước khi xoay.':!da?'Xoay gương để ánh sáng từ đèn phản xạ trúng đích trên bảng. Pháp tuyến phải chỉ về phía nào?':!mat?'Ánh sáng đang tới mặt sau của gương nên không phản xạ. Xoay gương trở lại.':'Chưa trúng. Xoay gương một góc nhỏ thì tia phản xạ quay một góc lớn gấp đôi, nên hãy xoay chậm.'}</p>`)}
start((W,H,_,dt)=>che==='do'?veDo(W,H,dt):che==='dich'?veDich(W,H):veKT(W,H),{noPause:true});
})();
