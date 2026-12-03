/*{"title":"Sóng âm truyền tới tai","height":560,"out":62,"label":"Loa hoặc mặt trống dao động làm các lớp không khí nén, dãn lan tới tai; hoặc chuông reo trong bình đang bị hút khí"}*/
(()=>{'use strict'; // tách tên biến khỏi base.js
// ?che-do=chan-khong ; nguon=loa|trong ; on=1 đang kêu ; khi=0..100 (% không khí còn lại)
let che=Q.get('che-do')==='chan-khong'?'chan-khong':'khong-khi',ng=Q.get('nguon')||'loa',on=Q.get('on')==='1',khi=+(Q.get('khi')||100),hut=0,tg=0,da=on;
// li độ của nguồn được ghi lại theo thời gian; lớp khí cách nguồn x lặp lại đúng li độ đó sau x/c giây (chiếu rất chậm)
const N=3000,B=new Float32Array(N),DT=1/120;let hd=0,du=0,env=0,ph=0,hat=.45,nghe=0,go=0;
const tre=s=>{const i=Math.floor(s/DT),f=s/DT-i;return i+1>=N?0:lerp(B[(hd-i+N)%N],B[(hd-i-1+N)%N],f)};
const sm=seg('',[['khong-khi','Âm truyền tới tai'],['chan-khong','Chuông trong bình']],che,v=>{che=v;tat();hien()});sm.box.style.flexBasis='100%';
const sn=seg('Nguồn âm',[['loa','Loa'],['trong','Trống']],ng,v=>{ng=v;on=false;env=0;hien()}),b1=button('',()=>{da=true;if(!running)$('pause').click();if(ng==='loa')on=!on;else{env=1;ph=0;go=.3}hien()},true),
 rh=range('Hạt đỏ cách nguồn',10,90,1,hat*100,v=>v<35?'gần':v<66?'vừa':'xa',v=>hat=v/100);
const rk=range('Không khí còn trong bình',0,100,1,khi,v=>v+' %',v=>{khi=v;hut=0;hien()}),b2=button('',()=>{hut=hut?0:khi>0?-1:1;hien()},true),b3=button('',()=>{ac?tat():keu();hien()});nhNua(150,rh,rk);
function hien(){const a=che==='khong-khi';nhHien(a,sn.box,b1,rh);nhHien(!a,rk,b2,b3);b1.textContent=ng==='trong'?'Gõ trống':on?'Tắt loa':'Bật loa';b2.textContent=hut?'Dừng bơm':khi>0?'Hút khí ra':'Cho khí vào';b3.textContent=ac?'Tắt tiếng':'Nghe chuông'}
// tiếng chuông: hai âm cao ngắt nhịp, biên độ theo lượng khí
let ac=null,gn,tm=0;function keu(){try{ac=new(window.AudioContext||window.webkitAudioContext)();gn=ac.createGain();gn.gain.value=.05*khi/100;gn.connect(ac.destination);const o=ac.createOscillator(),o2=ac.createOscillator(),q=ac.createGain(),l=ac.createOscillator(),lg=ac.createGain();o.frequency.value=1900;o2.frequency.value=2650;l.type='square';l.frequency.value=12;lg.gain.value=.5;q.gain.value=.5;l.connect(lg).connect(q.gain);o.connect(q);o2.connect(q);q.connect(gn);[o,o2,l].forEach(v=>v.start())}catch(e){ac=null}}
function tat(){if(ac){ac.close();ac=null}}document.addEventListener('visibilitychange',()=>{if(document.hidden){tat();hien()}});hien();
const R=rng(21),P=Array.from({length:1500},()=>[R(),R()]);let hs=[];drags(()=>hs);
// nửa đầu người nhìn thẳng, tai cắt ngang để thấy ống tai và màng nhĩ; (x,y): cửa tai, s: cỡ, d: độ lệch màng nhĩ
const VI='#7c3aed';function tai(x,y,s,d){const D='#b7794e',c=x+s*2.5;
  g.beginPath();g.moveTo(c-s*.75,y+s*1.3);g.lineTo(c-s*.75,y+s*2.5);g.lineTo(c+s*2,y+s*2.5);g.lineTo(c+s*2,y+s);g.closePath();g.fillStyle='#eebb93';g.fill();
  g.beginPath();g.ellipse(c,y,s*2.2,s*2.15,0,0,TAU);g.fillStyle='#f8cfae';g.fill();g.strokeStyle=D;g.lineWidth=1.6;g.stroke();
  g.beginPath();g.moveTo(c-s*2.16,y-s*.5);g.bezierCurveTo(c-s*2.5,y-s*3.2,c+s*2,y-s*3.2,c+s*2.2,y-s*.5);g.bezierCurveTo(c+s,y-s*1.3,c-s*.6,y-s*1.75,c-s*1.2,y-s*1.35);g.quadraticCurveTo(c-s*1.9,y-s*1.1,c-s*2.16,y-s*.5);g.fillStyle='#3f2a1d';g.fill();
  g.beginPath();g.moveTo(x+s*.45,y-s*.75);g.bezierCurveTo(x-s*.25,y-s*1.35,x-s*.6,y-s*.5,x-s*.08,y-s*.22);g.lineTo(x-s*.08,y+s*.22);g.bezierCurveTo(x-s*.35,y+s*.6,x+s*.05,y+s*1.1,x+s*.5,y+s*.7);g.closePath();g.fillStyle='#f8cfae';g.fill();g.stroke();
  g.fillStyle='#fff';g.fillRect(x-s*.1,y-s*.2,s*1.15,s*.4);for(const q of[-1,1])line([[x-s*.1,y+q*s*.2],[x+s*1.05,y+q*s*.2]],D,1.6);
  g.beginPath();g.moveTo(x+s*1.05,y-s*.24);g.quadraticCurveTo(x+s*1.05+d*2,y,x+s*1.05,y+s*.24);g.strokeStyle=VI;g.lineWidth=3.6;g.stroke();
  ball(c-s*.62,y-s*.28,s*.12,'#1f2937');line([[c-s*.9,y-s*.62],[c-s*.4,y-s*.66]],'#3f2a1d',2);g.beginPath();g.arc(c,y+s*.65,s*.6,Math.PI*.5,Math.PI*.92);g.strokeStyle='#9f4b2e';g.lineWidth=2;g.stroke()}
function loa(x,y,h,d){box(x-h*.62,y-h*.62,h*.5,h*1.24,6,'#64748b','#1f2937',1.6);g.beginPath();g.moveTo(x-h*.4,y-h*.2);g.lineTo(x+d,y-h*.5);g.lineTo(x+d,y+h*.5);g.lineTo(x-h*.4,y+h*.2);g.closePath();g.fillStyle='#cbd5e1';g.fill();g.strokeStyle='#1f2937';g.lineWidth=1.6;g.stroke();g.beginPath();g.ellipse(x-h*.08+d,y,h*.07,h*.2,0,0,TAU);g.fillStyle='#334155';g.fill();line([[x+d,y-h*.5],[x+d,y+h*.5]],K.org,3.4)}
function trong(x,y,h,d,k){const w=h*.55;g.beginPath();g.moveTo(x-w,y-h*.5);g.quadraticCurveTo(x-w*.5,y-h*.62,x,y-h*.5);g.lineTo(x,y+h*.5);g.quadraticCurveTo(x-w*.5,y+h*.62,x-w,y+h*.5);g.quadraticCurveTo(x-w-h*.12,y,x-w,y-h*.5);g.fillStyle='#dc2626';g.fill();g.strokeStyle='#7f1d1d';g.lineWidth=1.8;g.stroke();for(const q of[-.3,0,.3])line([[x-w+1,y+q*h-h*.06],[x-3,y+q*h+h*.06]],'#fbbf24',2);box(x-5,y-h*.53,6,h*1.06,2,'#fbbf24','#92400e',1.2);
  g.beginPath();g.moveTo(x+2,y-h*.5);g.quadraticCurveTo(x+2+d*2,y,x+2,y+h*.5);g.strokeStyle=K.org;g.lineWidth=3.6;g.stroke();
  const a=-.75+(k>0?Math.sin(k/.3*Math.PI)*.5:0),X=x+h*.2+(k>0?-h*.14*Math.sin(k/.3*Math.PI):0),Y=y-h*.2;line([[X+h*.3,Y-h*.46],[X,Y]],'#92400e',4);ball(X,Y,5.5,'#fde68a','','','#92400e')}
function veKhi(W,H,dt){const w=W>560,x0=w?92:58,s=w?42:24,xt=W-s*2.5,x1=xt+s*1.05,cy=H*.46,hh=Math.min(H*.36,w?118:100),c=w?115:62,lam=w?104:56,om=TAU*c/lam,A=w?9:5.2,L0=x1-x0;
  du+=dt;while(du>DT){du-=DT;if(ng==='loa')env+=((on?1:0)-env)*.03;else env*=Math.exp(-DT*.75);ph+=om*DT;hd=(hd+1)%N;B[hd]=env<.004?0:env*Math.sin(ph)}go=Math.max(0,go-dt);
  const u=x=>tre(Math.max(0,x-x0)/c)*A,top=cy-hh;
  // hạt không khí
  g.save();g.beginPath();g.rect(x0,top-6,xt-x0-s*.3,hh*2+12);g.clip();const M=w?1500:760;g.fillStyle='#3b82f6';for(let i=0;i<M;i++){const x=x0+P[i][0]*L0,X=x+u(x),Y=top+P[i][1]*hh*2;g.beginPath();g.arc(X,Y,1.8,0,TAU);g.fill()}g.restore();
  const dn=tre(L0/c);nghe+=(Math.abs(dn)-nghe)*Math.min(1,dt*1.5);
  tai(xt,cy,s,dn*A*.7);g.fillStyle='#3b82f6';for(let i=0;i<9;i++){const x=xt+s*(i+.4)/10;g.beginPath();g.arc(x+u(x),cy+(P[i][1]-.5)*s*.26,1.8,0,TAU);g.fill()}(ng==='loa'?loa:trong)(x0,cy,w?118:80,u(x0),go);
  T('màng nhĩ',Math.min(W-32,x1+8),cy+s*.2+(w?17:13),{s:13,w:700,c:VI,halo:true});T(ng==='loa'?'màng loa':'mặt trống',x0+2,cy+(w?80:60),{s:13,w:700,c:K.org,halo:true});
  // nhãn nén, dãn chạy theo sóng: nén ở nơi li độ giảm dần theo x nhanh nhất
  let n=0;for(let x=x0+26;x<xt-30;x+=2){const a=u(x-2)-u(x+2),b=u(x)-u(x+4),z=u(x-4)-u(x);if(a>=b&&a>z&&a>A*.13){T('nén',x,top-15,{s:13,w:700});line([[x,top-7],[x,top-2]],K.ink,1.5);n++}else if(w&&a<=b&&a<z&&a<-A*.13){T('dãn',x,top-15,{s:13,c:K.mut});n++}}if(!n)T('không khí',(x0+xt)/2,top-15,{s:13,c:K.mut});
  // hạt đỏ
  const xr=x0+34+hat*(xt-x0-62),X=xr+u(xr),yr=cy;line([[xr-A,yr+17],[xr+A,yr+17]],K.red,2.4);for(const q of[-1,1])line([[xr+q*A,yr+12],[xr+q*A,yr+22]],K.red,2.4);ball(X,yr,w?7.5:6,K.red,'','','#fff');hs=[{x:xr,y:yr,r:30,on:x=>{hat=clamp((x-x0-34)/(xt-x0-62),.1,.9);rh.put(Math.round(hat*100))}}];
  // li độ của nguồn, hạt đỏ, màng nhĩ theo thời gian
  const gx=w?132:92,gw=W-gx-10,y0=cy+hh+(w?24:20),rr=(H-y0)/3;[[ng==='loa'?'Màng loa':'Mặt trống',K.org,x0],['Hạt đỏ',K.red,xr],['Màng nhĩ',VI,x1]].forEach(([t,k,x],i)=>{const y=y0+rr*(i+.5);T(t,gx-8,y,{s:13,a:'right',w:650,c:k});line([[gx,y],[gx+gw,y]],'#cbd5e1',1);const p=[];for(let j=0;j<=160;j++)p.push([gx+gw*j/160,y-tre((1-j/160)*(w?6:5)+Math.max(0,x-x0)/c)*rr*.38]);line(p,k,2)});
  const sr=env>.05,sm=nghe>.12;say(`<p>${!da?`Không khí đang yên. Bấm <b>${b1.textContent}</b> rồi theo dõi hạt đỏ: nó có bay tới tai không?`:sm?'Màng nhĩ dao động nên tai nghe thấy âm. Hạt đỏ chỉ <b>qua lại quanh chỗ cũ</b>: dao động truyền đi, không khí thì không bay theo.':sr?`${ng==='loa'?'Màng loa':'Mặt trống'} làm lớp không khí sát nó nén, dãn; lớp này lại làm lớp kế tiếp nén, dãn. Dao động đang lan tới tai.`:'Nguồn âm ngừng dao động thì không khí và màng nhĩ cũng dần đứng yên, ta không nghe thấy âm nữa.'}</p>`)}
function dongHo(x,y,r,t){const d=running?Math.sin(t*60)*1.6:0;x+=d;for(const q of[-1,1]){line([[x+q*r*.5,y+r*.8],[x+q*r*.75,y+r*1.18]],'#475569',5);g.save();g.translate(x+q*r*.62,y-r*.92);g.rotate(q*.6);g.beginPath();g.arc(0,0,r*.42,Math.PI,0);g.closePath();g.fillStyle='#fbbf24';g.fill();g.strokeStyle='#92400e';g.lineWidth=1.5;g.stroke();g.restore()}line([[x,y-r],[x+d*3,y-r*1.35]],'#475569',3);ball(x+d*3,y-r*1.35,r*.12,'#475569');ball(x,y,r,'#ef4444','','','#7f1d1d');ball(x,y,r*.78,'#fff','','','#7f1d1d');for(let i=0;i<12;i++){const a=i/12*TAU;line([[x+Math.cos(a)*r*.62,y+Math.sin(a)*r*.62],[x+Math.cos(a)*r*.7,y+Math.sin(a)*r*.7]],'#475569',i%3?1:2)}line([[x,y],[x,y-r*.52]],K.ink,2.4);line([[x,y],[x-r*.3,y-r*.2]],K.ink,3)}
function veBinh(W,H,dt){const w=W>560;if(hut){khi=clamp(khi+hut*dt*16,0,100);rk.put(Math.round(khi));if(khi===0||khi===100){hut=0;hien()}}if(ac)gn.gain.setTargetAtTime(.05*khi/100,ac.currentTime,.05);tg+=dt;
  const k=khi/100,bw=w?190:132,bx=w?W*.46:W*.43,yb=H-(w?58:54),bh=Math.min(H-(w?90:112),w?262:230),top=yb-bh,r=w?38:28,cy=yb-r*1.18-24;
  // sóng âm ra ngoài bình
  for(let i=0;i<7;i++){const q=((tg*.35+i/7)%1),R0=bw*.5+12+q*(w?190:100);g.beginPath();g.arc(bx,cy-10,R0,Math.PI*.82,Math.PI*1.2);g.strokeStyle=`rgba(37,99,235,${k*(1-q)*.85})`;g.lineWidth=1+3.4*k;g.stroke()}
  // đế, đế xốp, bình
  box(bx-bw*.72,yb,bw*1.44,15,4,'#94a3b8','#475569',1.5);box(bx-r*1.15,yb-22,r*2.3,22,3,'#fef3c7','#b08d57',1.3);for(let i=0;i<9;i++)ball(bx-r+i*r/4.2,yb-7-(i%3)*5,1.5,'#d6b676','','','#d6b676');
  g.beginPath();g.moveTo(bx-bw/2,yb);g.lineTo(bx-bw/2,top+bw/2);g.arc(bx,top+bw/2,bw/2,Math.PI,0);g.lineTo(bx+bw/2,yb);g.closePath();g.fillStyle='rgba(219,234,254,.35)';g.fill();g.save();g.clip();const M=Math.round((w?330:210)*k);for(let i=0;i<M;i++){const a=i*2.4+tg*(1+P[i][0]),x=bx+(P[i][0]-.5)*bw+Math.cos(a)*5,y=top+P[i][1]*bh+Math.sin(a*1.3)*5;g.beginPath();g.arc(x,y,2,0,TAU);g.fillStyle='#60a5fa';g.fill()}g.restore();
  g.beginPath();g.moveTo(bx-bw/2,yb);g.lineTo(bx-bw/2,top+bw/2);g.arc(bx,top+bw/2,bw/2,Math.PI,0);g.lineTo(bx+bw/2,yb);g.strokeStyle='#64748b';g.lineWidth=3.4;g.stroke();line([[bx-bw/2+9,yb-20],[bx-bw/2+9,top+bw/2]],'rgba(255,255,255,.9)',4);ball(bx,top-7,8,'#e2e8f0','','','#64748b');dongHo(bx,cy,r,tg);
  // máy hút
  const mx=w?bx+bw*.72+110:W-46,my=yb-(w?34:30),mw=w?84:60,mh=w?62:50;g.beginPath();g.moveTo(bx+bw*.3,yb+15);g.bezierCurveTo(bx+bw*.4,H+4,mx-mw*.8,H,mx-mw/2,my+mh*.35);g.strokeStyle='#334155';g.lineWidth=6;g.stroke();box(mx-mw/2,my-mh/2+8,mw,mh,7,'#0f766e','#134e4a',1.6);ball(mx,my+6,mh*.28,'#ccfbf1','','','#134e4a');for(let i=0;i<3;i++){const a=i/3*TAU+(hut<0?tg*9:0);line([[mx,my+6],[mx+Math.cos(a)*mh*.22,my+6+Math.sin(a)*mh*.22]],'#134e4a',3)}T('bơm hút',mx,my+mh/2+19,{s:13,c:K.mut});
  // tai và thang độ to
  const s=w?36:20,ex=w?104:34;g.save();g.translate(ex,cy-14);g.scale(-1,1);tai(0,0,s,running?Math.sin(tg*22)*k*3:0);g.restore();
  const gx=w?W-150:W-104,gy=w?30:8,gw=w?136:100;T('Âm nghe được',gx,gy,{a:'left',s:13,w:650});for(let i=0;i<10;i++)box(gx+i*gw/10,gy+12,gw/10-3,w?24:18,2,i<k*10-.05?'#16a34a':'#e2e8f0');T(k<.02?'không nghe thấy':k<.3?'rất nhỏ':k<.7?'nhỏ':'to',gx,gy+(w?50:43),{a:'left',s:14,w:700,c:k<.02?K.red:K.green});
  say(`<p>${khi>=100&&!hut?'Chuông đang reo và tai nghe rõ. Đoán xem: hút hết không khí trong bình thì còn nghe thấy chuông không? Bấm <b>Hút khí ra</b>.':k<.02?'Chuông vẫn rung nhưng tai <b>không nghe thấy</b>: quanh nó không còn không khí để truyền dao động. Âm không truyền được trong chân không.':k<.7?'Càng ít không khí trong bình, dao động truyền ra ngoài càng yếu, nên tiếng chuông càng nhỏ.':'Chuông rung làm không khí trong bình dao động, dao động truyền qua thành bình tới tai.'}</p>`)}
if(on)for(let i=0;i<1400;i++){env+=(1-env)*.03;ph+=TAU*(innerWidth>560?115/104:62/56)*DT;hd=(hd+1)%N;B[hd]=env*Math.sin(ph);nghe=.5}
start((W,H,dt)=>che==='khong-khi'?veKhi(W,H,dt):veBinh(W,H,dt));
})();
