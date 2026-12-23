/*{"title":"Máy nén thuỷ lực","height":560,"out":66,"label":"Hai pit-tông lớn nhỏ thông nhau, ấn bên nhỏ nâng vật bên lớn"}*/
// ?che-do=oto (F=lực ấn N, S=diện tích pit-tông lớn cm², nang=0..1) | qua-nang (a, b = số quả nặng trên pit-tông 1, 2) ; tinh=1
const PX=12000,S1=10;let mode=Q.get('che-do')==='qua-nang'?'qua-nang':'oto',F=+(Q.get('F')||100),S=+(Q.get('S')||200),nang=+(Q.get('nang')||0),ph=0,a=+(Q.get('a')||4),b=+(Q.get('b')||0),lech=0;
seg('',[['oto','Nâng ô tô'],['qua-nang','Thí nghiệm quả nặng']],mode,v=>{mode=v;doi()});
const r1=range('Lực ấn',50,400,10,F,v=>v+' N',v=>F=v),r2=range('Pit-tông lớn',100,1000,100,S,v=>v+' cm²',v=>S=v);nhNua(150,r1,r2);
const b1=seg('Quả nặng trên pit-tông (1)',[0,1,2,3,4].map(i=>[i,i]),a,v=>a=v),b2=seg('Quả nặng trên pit-tông (2)',[0,1,2,3,4].map(i=>[i,i]),b,v=>b=v);
function doi(){nhHien(mode==='oto',r1,r2);nhHien(mode!=='oto',b1,b2)}doi();
const luc2=(F,S)=>F*S/S1,so=x=>String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g,' '),DAU='#f2b84b';
function pit(x,y,w,can){box(x-w/2,y-13,w,13,2,'#94a3b8','#334155',1.5);line([[x-w/2+3,y-6.5],[x+w/2-3,y-6.5]],'#1f2937',2);if(can)box(x-5,y-13-can,10,can,1,'#cbd5e1','#475569',1.3)}
// Hai xi lanh thông nhau: tâm x1,x2, rộng w1,w2, miệng yt, đáy yb, mặt dầu y1,y2
function binh(x1,w1,x2,w2,yt,yb,y1,y2){const o=24,L=x1-w1/2,R=x2+w2/2,A=x1+w1/2,B=x2-w2/2;g.beginPath();[[L,y1],[L,yb],[R,yb],[R,y2],[B,y2],[B,yb-o],[A,yb-o],[A,y1]].forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fillStyle=DAU;g.fill();line([[L,yt],[L,yb],[R,yb],[R,yt]],K.line,4);line([[A,yt],[A,yb-o],[B,yb-o],[B,yt]],K.line,4)}
// Áp suất như nhau: mũi tên cùng dài, pit-tông rộng thì nhiều mũi tên hơn
function ep(x,w,y,n,l){for(let i=0;i<n;i++){const X=x+(n===1?0:(i/(n-1)-.5)*(w-14));arrow(X,y+l+4,X,y+3,K.vio,1.8)}}
function oto(x,y,s){const p=(...q)=>q.map(([a,b])=>[x+a*s,y-b*s]);g.beginPath();const m=(a,b)=>[x+a*s,y-b*s];g.moveTo(...m(-50,9));g.lineTo(...m(-51,20));g.quadraticCurveTo(...m(-50,27),...m(-34,28));g.lineTo(...m(-20,42));g.quadraticCurveTo(...m(-17,44),...m(-10,44));g.lineTo(...m(12,44));g.quadraticCurveTo(...m(18,44),...m(22,40));g.lineTo(...m(33,28));g.quadraticCurveTo(...m(50,27),...m(52,18));g.lineTo(...m(52,9));g.closePath();g.fillStyle='#dc4a3a';g.fill();g.strokeStyle='#7f1d1d';g.lineWidth=1.5;g.stroke();
  for(const q of[[[-28,29],[-17,40],[-3,40],[-3,29]],[[1,29],[1,40],[12,40],[18,38],[26,29]]])V3.poly(p(...q),'#cfe8f7','#475569',1.1);line(p([-1,28],[-1,12]),'#7f1d1d',1);line(p([4,24],[9,24]),'#7f1d1d',1.6);box(x+47*s,y-23*s,5*s,5*s,1,'#fde68a');for(const k of[-31,31]){ball(x+k*s,y-9*s,9*s,'#1f2937');ball(x+k*s,y-9*s,4.5*s,'#cbd5e1')}}
function xe(W,H,dt){const w=W>560,F2=luc2(F,S),q=F2>=PX-1e-6;
  if(!Q.has('tinh')||!Q.has('nang')){nang=clamp(nang+(q?dt*.16:-dt*.5),0,1);if(q&&nang<1)ph+=dt*5}const day=q&&nang<1?(1-Math.cos(ph))/2:q?.1:0;
  const yb=H-14,yt=H*.5,w1=w?26:20,w2=(w?178:118)*Math.sqrt(S/1000),x1=w?W*.22:52,x2=w?W*.7:W*.66,lm=H*.11,lift=nang*lm,y1=yt+26+day*26,y2=yt+20+lm-lift,s=w?1.75:1.12;
  binh(x1,w1,x2,w2,yt,yb,y1,y2);const l=8+F/400*26;ep(x1,w1,y1,1,l);ep(x2,w2,y2,Math.max(2,Math.round(w2/24)),l);pit(x1,y1,w1-4,y1-yt+30);pit(x2,y2,w2-4,0);
  box(x2-9,yt-14-lift,18,y2-yt+1+lift,0,'#cbd5e1','#475569',1.4);box(x2-54*s,yt-21-lift,108*s,8,3,'#64748b','#1f2937',1.3);oto(x2,yt-21-lift,s);
  // bàn tay ấn
  const hy=y1-13-(y1-yt+30);box(x1-19,hy-6,38,8,4,'#475569');box(x1-15,hy-17,30,12,6,'#f2c9a1','#a5673f',1.2);for(const k of[-7,0,7])line([[x1+k,hy-15],[x1+k,hy-8]],'#a5673f',1);line([[x1-3,hy-20],[x1-12,hy-50]],'#f2c9a1',13);line([[x1-11,hy-46],[x1-17,hy-66]],'#2563eb',17);
  arrow(x1+30,hy-36,x1+30,hy-2,K.red,3.5);
  const P=so(F/(S1/1e4));if(w){T(`Ấn ${F} N`,x1+44,hy-24,{a:'left',s:16,w:700,c:K.red});T(`trên ${S1} cm²`,x1+44,hy-4,{a:'left',s:14,c:K.mut});T(`Dầu đẩy lên ${so(F2)} N`,W-8,14,{a:'right',s:17,w:700,c:q?K.green:K.vio});T(`Trọng lượng ô tô ${so(PX)} N`,W-8,37,{a:'right',s:15});T(`Áp suất ở cả hai bên: ${P} Pa`,(x1+x2-w2/2+w1/2)/2,yb-40,{s:14,w:600,c:K.vio,halo:true})}
  else{T(`Dầu đẩy lên ${so(F2)} N`,W-4,12,{a:'right',s:16,min:15,w:700,c:q?K.green:K.vio});T(`Trọng lượng ô tô ${so(PX)} N`,W-4,32,{a:'right',s:14});T(`${F} N`,x1+38,hy-12,{a:'left',s:14,min:13,w:700,c:K.red,halo:true})}
  T('(hình không theo tỉ lệ)',4,12,{a:'left',s:12,min:11,c:K.mut});
  say('<p>'+(q?(F<=150?'<span class="ok">Nâng được xe bằng lực nhỏ!</span> Áp suất truyền nguyên vẹn, pit-tông lớn rộng gấp '+S/S1+' lần nên lực đẩy cũng gấp '+S/S1+' lần.':`Xe lên rồi. Mỗi lần ấn, xe chỉ lên một chút nên phải ấn nhiều lần. <b>Thử thách:</b> nâng xe bằng lực không quá 150 N.`)
   :`Lực đẩy ${so(F2)} N chưa đủ nâng xe. Tăng lực ấn hoặc tăng diện tích pit-tông lớn.`)+'</p>')}
function qn(W,H,dt){const w=W>560,u=w?1:.82,w1=104*u*(w?1.15:1),w2=w1/2,x1=w?W*.3:W*.28,x2=w?W*.7:W*.74,yb=H-16,yt=H*.42,ym=H*.64,k=a/2-b,g0=clamp(k*9,-1,1);// pit-tông (1) rộng gấp 2
  lech+=(g0-lech)*Math.min(1,dt*2.5);if(Q.has('tinh'))lech=g0;const d=H*.07,y1=ym+lech*d*.7,y2=ym-lech*d*1.4;
  binh(x1,w1,x2,w2,yt,yb,y1,y2);line([[x1-w1/2-16,ym-13],[x2+w2/2+16,ym-13]],'#94a3b8',1.3,[5,5]);
  for(const[x,y,ww,n,t]of[[x1,y1,w1,a,'(1)'],[x2,y2,w2,b,'(2)']]){const top=y-13-H*.28;pit(x,y,ww-4,H*.28);box(x-42*u,top-6,84*u,7,3,'#64748b','#1f2937',1.3);const z=Math.min(17*u,(top-14)/4);for(let i=0;i<n;i++){const Y=top-6-i*(z+1.5);box(x-17*u,Y-z,34*u,z,3,'#475569','#1f2937',1.3);line([[x-12*u,Y-z+4],[x+10*u,Y-z+4]],'rgba(255,255,255,.4)',2)}T(t,x-ww/2-18,y+4,{s:15,min:14,w:700,halo:true})}
  T('diện tích 2S',x1,yb-34,{s:14,w:600,halo:DAU});T('S',x2,yb-34,{s:14,w:600,halo:DAU});
  say('<p>'+(a===0&&b===0?'Đặt quả nặng lên pit-tông (1) và xem pit-tông (2).':k===0?`<span class="ok">Cân bằng.</span> Pit-tông (1) rộng gấp đôi cần số quả nặng gấp đôi, vì áp suất hai bên bằng nhau.${a===4?' Thử tìm cặp số khác cũng cân bằng.':''}`:k>0?'Áp suất từ pit-tông (1) truyền qua chất lỏng, đẩy pit-tông (2) lên. Cần đặt mấy quả lên (2) để trở về vạch?':'Áp suất từ pit-tông (2) lớn hơn nên pit-tông (1) bị đẩy lên. Hãy làm hai bên cân bằng.')+'</p>')}
start((W,H,_,dt)=>(mode==='oto'?xe:qn)(W,H,dt),{noPause:true});
