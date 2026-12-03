/*{"title":"Vận tốc và gia tốc trong dao động điều hoà","height":620,"out":66,"label":"Vật dao động ngang có vectơ vận tốc và gia tốc, bên dưới là ba đồ thị x, v, a cùng trục thời gian"}*/
const A=4,Tk=2,w=TAU/Tk,TM=4,fx=s=>A*Math.cos(w*s),fv=s=>-A*w*Math.sin(w*s),fa=s=>-A*w*w*Math.cos(w*s);
let t=+(Q.get('t')||.2),iv=+(Q.get('nv')||0),cham=Q.has('t');
// nhiệm vụ: [điều kiện theo (x/A, v/vmax), đề bài, giải thích]
const NV=[[(x,v)=>v>.985,'vận tốc có giá trị dương lớn nhất','Ở đó đồ thị x dốc lên nhiều nhất: vật đang qua vị trí cân bằng theo chiều dương.'],
 [(x,v)=>x<-.985,'gia tốc có giá trị dương lớn nhất','Vật ở biên âm, lò xo kéo về mạnh nhất, dù lúc đó v = 0.'],
 [(x,v)=>x>.15&&v>.15,'vật đi theo chiều dương và đang chậm dần','Vật đang ra xa vị trí cân bằng: a hướng về O, ngược chiều v nên vật chậm dần.'],
 [(x,v)=>x<-.15&&v>.15,'cả v và a cùng dương','Vật từ biên âm về vị trí cân bằng: a cùng chiều v nên vật nhanh dần.']];
const dat=v=>{t=v;cham=true;if(running)$('pause').click();r.put(Math.round(t*100)/100)};
const r=range('Thời điểm t',0,TM,.02,t,v=>vn(v,2)+' s',dat);
button('Nhiệm vụ khác',()=>{iv=(iv+1)%NV.length;cham=false});
let hs=[];drags(()=>hs);
start((W,H,dt)=>{if(dt){t=(t+dt*.5)%TM;r.put(Math.round(t*50)/50);cham=false}
  const wide=W>560,x=fx(t),v=fv(t),a=fa(t),cx=W/2+(wide?20:24),s=(wide?150:78)/A,gy=92,y=gy-19,px=cx+x*s,wl=wide?60:8;
  // vật và lò xo
  line([[wl,gy],[cx+A*s+(wide?90:56),gy]],K.line,2.5);line([[wl,gy],[wl,gy-46]],K.line,3.5);spring(wl,y,px-20,y,9,wide?16:10);
  for(const[q,n]of[[-A,'−A'],[0,'O'],[A,'A']]){line([[cx+q*s,gy],[cx+q*s,gy+6]],K.line,1.6);T(n,cx+q*s,gy+15,{s:12,c:K.mut})}
  const gr=g.createLinearGradient(0,gy-38,0,gy);gr.addColorStop(0,'#dbeafe');gr.addColorStop(1,'#93c5fd');box(px-20,gy-37,40,36,5,gr,'#1e3a8a',1.5);
  const k=wide?78:50;vec(px,gy-68,v/(A*w)*k,0,K.green,'v',{gap:12,s:14});vec(px,gy-48,a/(A*w*w)*k,0,K.vio,'a',{gap:12,s:14});
  // ba đồ thị chung trục thời gian
  const gx=wide?64:46,gw=W-gx-46,top=gy+34,hh=(H-top-20)/3,X=u=>gx+u/TM*gw;
  const D=[['x (cm)',fx,A,K.blue,x,1],['v (cm/s)',fv,A*w,K.green,v,1],['a (cm/s²)',fa,A*w*w,K.vio,a,1]],C=[];
  for(let i=0;i<=4;i++){line([[X(i),top],[X(i),H-18]],'#e5e9f0',1);T(i+'',X(i),H-8,{s:12,min:11,c:K.mut})}T('t (s)',W-2,H-8,{s:12,min:11,a:'right'});
  D.forEach(([n,f,m,c,q],i)=>{const y0=top+hh*i+hh/2+10,ky=(hh/2-15)/m;C.push([y0,ky]);line([[gx,y0],[gx+gw+8,y0]],K.line,1.4);line([[gx,y0-m*ky-4],[gx,y0+m*ky+4]],K.line,1.4);
    for(const j of[-1,1]){line([[gx,y0-j*m*ky],[gx+gw,y0-j*m*ky]],'#e5e9f0',1);T(vn(j*m,m%1?1:0),gx-6,y0-j*m*ky,{s:12,min:11,a:'right',c:K.mut})}T('0',gx-6,y0,{s:12,min:11,a:'right',c:K.mut});
    const p=[];for(let j=0;j<=160;j++){const u=TM*j/160;p.push([X(u),y0-f(u)*ky])}line(p,c,2.6)});
  // vạch thời điểm, tiếp tuyến, số đọc
  line([[X(t),top-2],[X(t),H-18]],K.ink,1.5,[5,3]);
  {const[y0,ky]=C[0],dx=gw/TM*.32,dy=v*.32*ky,l=Math.hypot(dx,dy),e=Math.min(1,46/l);g.save();g.beginPath();g.rect(gx,top-6,gw+20,hh+8);g.clip();line([[X(t)-dx*e,y0-x*ky+dy*e],[X(t)+dx*e,y0-x*ky-dy*e]],K.green,4);g.restore()}
  D.forEach(([n,f,m,c,q],i)=>{const[y0,ky]=C[i];ball(X(t),y0-q*ky,5.5,c);T(`${n.split(' ')[0]} = ${vn(Math.abs(q)<.05?0:q,1)} ${n.split(/[()]/)[1]}`,wide?gx+gw/2-50:gx+(X(t)-gx>130?8:gw-118),y0-m*ky-12,{a:'left',c,w:650,s:14,halo:true})});
  ball(X(t),top-5,7,K.ink);hs=[{x:X(t),y:top-5,r:34,on:u=>dat(clamp((u-gx)/gw,0,1)*TM)},...C.map(([y0])=>({x:X(t),y:y0,r:40,on:u=>dat(clamp((u-gx)/gw,0,1)*TM)}))];
  const[f,de,gt]=NV[iv],ok=cham&&f(x/A,v/(A*w)),xo=Math.abs(x)<.25,vo=Math.abs(v)<.6;
  say(ok?`<p><span class="ok">Đúng.</span> ${gt}</p>`:`<p>Kéo vạch thời gian tới lúc <b>${de}</b>. ${!cham?'Độ dốc của đồ thị x (đoạn xanh lá) cho biết v.'
    :vo?`Lúc này tiếp tuyến nằm ngang nên v = 0, còn a hướng về O.`:xo?`Lúc này x = 0 nên a = 0, đồ thị x dốc ${v>0?'lên':'xuống'} nhất.`:`Lúc này đồ thị x dốc ${v>0?'lên nên v > 0':'xuống nên v < 0'}, a trái dấu với x.`}</p>`)
});
if(Q.has('t'))running=false;
