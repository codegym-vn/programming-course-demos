/*{"title":"Sóng ngang, sóng dọc và sóng âm","height":580,"out":66,"label":"Dãy hạt truyền sóng ngang, sóng dọc hoặc lớp không khí trước loa, có một hạt được đánh dấu đỏ"}*/
const half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 130px'),show=(b,...r)=>r.forEach(e=>(e.closest('.f')||e).style.display=b?'':'none');
let mode=['doc','am'].includes(Q.get('mode'))?Q.get('mode'):'ngang',A=+(Q.get('A')||3),f=+(Q.get('f')||440),ph=0,tong=0,ac=null;
// Trên hình, mọi sóng truyền cùng tốc độ; f âm 220..880 Hz được chiếu chậm 1000 lần.
const sm=seg('',[['ngang','Sóng ngang'],['doc','Sóng dọc'],['am','Sóng âm']],mode,q=>{mode=q;doi()});sm.box.style.flexBasis='100%';sm.querySelectorAll('button').forEach(e=>e.style.padding='4px 6px');
const rA=range('Biên độ',1,4,1,A,v=>['','rất nhỏ','nhỏ','vừa','lớn'][v],v=>A=v),rf=range('Tần số',220,880,110,f,v=>mode==='am'?v+' Hz':vn(v/1100,1)+' Hz',v=>f=v);half(rA,rf);
const bn=button('Nghe thử',()=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();const o=ac.createOscillator(),q=ac.createGain(),n=ac.currentTime;o.frequency.value=f;q.gain.setValueAtTime(0,n);q.gain.linearRampToValueAtTime(.02*A*A,n+.03);q.gain.setValueAtTime(.02*A*A,n+.9);q.gain.linearRampToValueAtTime(0,n+1);o.connect(q).connect(ac.destination);o.start(n);o.stop(n+1.02)}catch(e){}});
function doi(){tong=0;show(mode==='am',bn);rf.put(f)}
const R=rng(11),KK=Array.from({length:900},()=>[R(),R()]);
start((W,H,dt)=>{ph+=TAU*f/1100*dt;tong+=dt;const wide=W>560,lam=(wide?250:150)*440/f,k=TAU/lam,am=mode==='am',x0=am?(wide?92:60):(wide?40:22),x1=W-12,cy=H*.43,uu=x=>Math.sin(ph-k*(x-x0)),a=A*(wide?5.2:3.4);
  arrow(W/2-60,16,W/2+60,16,K.green,3);T('chiều truyền sóng (truyền năng lượng)',W/2,35,{s:13,c:K.green});
  const xm=x0+(x1-x0)*.5;let mx,my,dx=0,dy=0,M='';
  if(mode==='ngang'){const n=wide?46:30;const p=[];for(let i=0;i<=n;i++){const x=lerp(x0,x1-6,i/n);p.push([x,cy-uu(x)*a*3.4])}line(p,'#93c5fd',2.5);const im=n/2;p.forEach((q,i)=>{if(i!==im)ball(q[0],q[1],wide?5:4,K.blue)});mx=p[im][0];my=p[im][1];dy=a*3.4;
    line([[mx,cy-dy],[mx,cy+dy]],K.red,1.6,[4,3])}
  else if(mode==='doc'){const n=wide?46:30,s=(x1-x0)/n,b=Math.min(a*.95,lam*.14),im=n/2;for(let i=0;i<=n;i++){const x=lerp(x0,x1-6,i/n),X=x+uu(x)*b;line([[X,cy-34],[X,cy+34]],i===im?K.red:'#93c5fd',i===im?3:2);if(i!==im)ball(X,cy,wide?5:4,K.blue);else{mx=X;my=cy;M=x}}dx=b;
    line([[M-b,cy+46],[M+b,cy+46]],K.red,2);for(const q of[-1,1])line([[M+q*b,cy+41],[M+q*b,cy+51]],K.red,2)}
  else{const h=Math.min(H*.6,wide?190:150),top=cy-h/2+4,b=a*.9,bb=Math.min(b,lam*.14);g.save();g.beginPath();g.rect(x0+2,top-4,x1-x0,h+8);g.clip();const N=wide?900:560;for(let i=0;i<N;i++){const x=x0+KK[i][0]*(x1-x0+20)-5,y=top+KK[i][1]*h;g.beginPath();g.arc(x+uu(x)*bb,y,1.9,0,TAU);g.fillStyle='#3b82f6';g.fill()}g.restore();
    const X=x0-4+uu(x0)*bb*.8;box(6,cy-58,x0-(wide?58:38),116,5,'#475569','#1f2937',1.5);g.beginPath();const xb=x0-(wide?52:32);g.moveTo(xb,cy-18);g.lineTo(X,cy-56);g.lineTo(X,cy+56);g.lineTo(xb,cy+18);g.closePath();g.fillStyle='#94a3b8';g.fill();g.strokeStyle='#1f2937';g.lineWidth=1.6;g.stroke();g.beginPath();g.ellipse(X-3,cy,6,20,0,0,TAU);g.fillStyle='#334155';g.fill();
    mx=xm+uu(xm)*bb;my=cy;line([[xm-bb,cy+15],[xm+bb,cy+15]],K.red,2.4);for(const q of[-1,1])line([[xm+q*bb,cy+10],[xm+q*bb,cy+20]],K.red,2.4);
    // các lớp nén: nơi du/dx < 0 lớn nhất (k(x-x0) − ph = π + 2πn ... cos(ph−k x) = 1)
    const nn=[];for(let n=-2;n<14;n++){const x=x0+(ph%TAU+TAU*n)/k;if(x>x0+28&&x<x1-24)nn.push(x)}nn.forEach((x,i)=>{if(i<3||wide)T('nén',x,top+h+12,{s:12,c:K.ink,w:650})});const hh=x=>x+lam/2;if(wide)nn.forEach(x=>{if(hh(x)<x1-24)T('dãn',hh(x),top+h+12,{s:12,c:K.mut})})}
  ball(mx,my,wide?8:7,K.red);if(!am)T('hạt đỏ',mx,mode==='doc'?cy+64:Math.max(52,cy-dy-14),{s:13,c:K.red,w:650,halo:true});
  // li độ hạt đỏ theo thời gian
  const gy=H-34;T('li độ của hạt đỏ theo thời gian',x0,gy-32,{a:'left',s:12,c:K.mut});arrow(x0,gy,x1,gy,K.line,1.3);const p=[];for(let i=0;i<=240;i++){const s=i/240,q=ph-k*(xm-x0)-(1-s)*TAU*(x1-20-x0)/lam*1.2;p.push([x0+s*(x1-20-x0),gy-Math.sin(q)*A*5.5])}line(p,K.red,2.2);ball(p[240][0],p[240][1],4.5,K.red);
  say(mode==='ngang'?`<p><b>Sóng ngang:</b> hạt đỏ lên xuống, vuông góc với phương truyền sóng. Nhìn hạt đỏ vài giây: nó có đi theo sóng sang phải không?</p>`
   :mode==='doc'?`<p><b>Sóng dọc:</b> hạt đỏ qua lại ngay trên phương truyền sóng, tạo chỗ dày chỗ thưa chạy sang phải. Bản thân hạt đỏ vẫn ở quanh chỗ cũ.</p>`
   :`<p><b>Sóng âm trong không khí là sóng dọc</b>, chiếu chậm khoảng 1000 lần. Biên độ ${['','rất nhỏ','nhỏ','vừa','lớn'][A]} nên âm ${['','rất nhỏ','nhỏ','to vừa','to'][A]}; tần số ${f} Hz ${f<400?'nên âm trầm':f>560?'nên âm bổng':'nên âm trung'}.</p>`)
});doi();
if(Q.has('p')){ph=+Q.get('p');running=false}
