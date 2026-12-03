/*{"title":"Máy biến áp và truyền tải điện năng","height":600,"out":66,"label":"Máy biến áp có lõi sắt, hai cuộn dây và vôn kế; chế độ truyền tải có nhà máy điện, đường dây và khu dân cư"}*/
// ?che-do=kham-pha|bo-sac|truyen-tai ; nguon=ac|dc ; N1 ; N2 ; U1 ; k (số lần tăng áp) ; t0 pha
// Máy biến áp lí tưởng: U1/U2 = N1/N2. Truyền tải: P = 500 kW, U phát 5 kV, dây 20 Ω, coi điện áp và dòng điện cùng pha.
const half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 calc(20% + 40px)'),show=(e,on)=>(e.closest('.f')||e).style.display=on?'':'none',P0=5e5,UP=5e3,RD=20;
let che=['bo-sac','truyen-tai'].includes(Q.get('che-do'))?Q.get('che-do'):'kham-pha',ac=Q.get('nguon')!=='dc',N1=+(Q.get('N1')||1000),N2=+(Q.get('N2')||500),U1=+(Q.get('U1')||220),k=+(Q.get('k')||1),ph=+(Q.get('t0')||.12),cham=Q.has('N2')||Q.has('k')||Q.has('nguon'),flow=0;
const sm=seg('',[['kham-pha','Khám phá'],['bo-sac','Bộ sạc'],['truyen-tai','Truyền tải']],che,v=>{che=v;cham=false;if(v==='bo-sac'){U1=220;ac=true;sn.set(true);N1=1000;N2=500}ui()}),sn=seg('Nguồn',[[true,'xoay chiều'],[false,'không đổi']],ac,v=>{ac=v;cham=true}),r0=range('U₁',20,240,20,U1,v=>v+' V',v=>{U1=v;cham=true}),r1=range('N₁',100,2200,20,N1,v=>v+' vòng',v=>{N1=v;cham=true}),r2=range('N₂',10,2200,10,N2,v=>v+' vòng',v=>{N2=v;cham=true}),rk=range('Trạm tăng áp: số lần tăng điện áp',1,20,1,k,v=>v+' lần',v=>{k=v;cham=true});half(r0,r1,r2);
function ui(){const t=che==='truyen-tai';show(sn,che==='kham-pha');show(r0,che==='kham-pha');show(r1,!t);show(r2,!t);show(rk,t);r0.put(U1);r1.put(N1);r2.put(N2)}ui();
const hao=k=>{const I=P0/(UP*k);return{I,dP:I*I*RD,U:UP*k}};
function von(x,y,so,t,c){const w=Math.max(84,96*U);box(x-w/2,y-22,w,44,7,'#334155','#0f172a',1.4);box(x-w/2+6,y-16,w-12,32,4,'#dfe9d8');T(so,x,y+1,{s:17,min:14,w:750});T(t,x,y+35,{s:14,c,w:650})}
function bien(W,H,dt){const wide=W>560,w=wide?Math.min(W*.5,H*1.02):Math.min(W*.78,(H-112)*1.15),h=Math.min(w*.82,H-34),x=(W-w)/2-4,y=wide?(H-h)/2+4:17,b=w*.17,f=ac?Math.sin(ph*TAU):1,U2=ac?U1*N2/N1:0;ph=(ph+dt*.45)%1;
  // lõi ghép từ nhiều lá thép, vẽ lệch để thấy bề dày
  for(let i=6;i>=0;i--){const o=i*2.3;g.beginPath();g.roundRect(x+o,y-o,w,h,4);g.roundRect(x+b+o,y+b-o,w-2*b,h-2*b,2);g.fillStyle=i?i%2?'#8793a6':'#a9b3c3':'#b9c2d0';g.fill('evenodd');g.strokeStyle='#64748b';g.lineWidth=i?.6:1.4;g.stroke()}
  // từ thông trong lõi: mũi tên đổi chiều và độ dài
  const m=b/2,R=[[x+m,y+m],[x+w-m,y+m],[x+w-m,y+h-m],[x+m,y+h-m]],lw=2+3.4*Math.abs(f);for(let i=0;i<4;i++){const p=R[i],q=R[(i+1)%4],cx=(p[0]+q[0])/2,cy=(p[1]+q[1])/2,dx=Math.sign(q[0]-p[0]),dy=Math.sign(q[1]-p[1]);if(i%2)continue;const l=f*w*.2;if(Math.abs(l)>6)arrow(cx-dx*l,cy-dy*l,cx+dx*l,cy+dy*l,K.green,lw)}
  L('Φ',x+w/2,y+b+15,{c:K.green,s:18});
  // hai cuộn dây: số vòng vẽ tỉ lệ
  const cuon=(cx,N,c,s)=>{const n=Math.max(3,Math.round(N/2200*26)),ch=(h-2*b)*.9,y0=y+h/2-ch/2,bw=b+12,st=Math.min(ch/n,12),lh=st*n,t=y+h/2-lh/2,lo=Math.max(1.8,Math.min(5.5,st*.62));for(let i=0;i<n;i++){const yy=t+st*(i+.5);line([[cx-bw/2,yy+st*.18],[cx+bw/2,yy-st*.18]],V3.sh(c,-.45),lo+1.3);line([[cx-bw/2,yy+st*.18],[cx+bw/2,yy-st*.18]],c,lo)}return[t+st*.5,t+lh-st*.5,bw]};
  const a1=cuon(x+m,N1,'#ea9a4b'),a2=cuon(x+w-m,N2,'#d97706'),vx=wide?W*.1:52,vy=wide?y+h/2:y+h+38,xl=x+m-a1[2]/2,xr=x+w-m+a2[2]/2;
  for(const[v,e,A,s]of[[vx,xl,a1,1],[W-vx,xr,a2,-1]]){if(wide){line([[e,A[0]],[e-s*14,A[0]],[e-s*14,vy-44],[v,vy-44],[v,vy-20]],'#7c4a12',2.2);line([[e,A[1]],[e-s*14,A[1]],[e-s*14,vy+52],[v,vy+52],[v,vy+20]],'#7c4a12',2.2)}else{line([[e,A[0]],[e-s*16,A[0]],[e-s*16,vy-20]],'#7c4a12',2.2);line([[e,A[1]],[e-s*7,A[1]],[e-s*7,vy-20]],'#7c4a12',2.2)}}
  von(vx,vy,vn(U1,0)+' V','',K.org);von(W-vx,vy,(U2?vn(U2,U2<20?1:0):'0')+' V','',K.org);
  const ux=wide?vx:vx+56,uy=wide?vy-58:vy;L('U_1',ux,uy,{s:17,c:'#c2410c'});L('U_2',W-ux,uy,{s:17,c:'#c2410c'});T('cuộn sơ cấp',vx,vy+(wide?66:34),{s:13,c:K.mut,halo:true});T('cuộn thứ cấp',W-vx,vy+(wide?66:34),{s:13,c:K.mut,halo:true});
  T(`N₁ = ${N1}`,x+w/2+6,y+h/2,{s:16,w:700});T(`N₂ = ${N2}`,x+w/2+6,y+h/2+(wide?25:19),{s:16,w:700});return U2}
function tai(W,H,dt){const q=hao(k),pc=q.dP/P0,wide=W>560,gy=H-(wide?98:104);flow+=dt;g.fillStyle='#eef6ee';g.fillRect(0,gy,W,H-gy);line([[0,gy],[W,gy]],'#94a3b8',1.4);
  const s=wide?1.15:.62,x1=56*s+6,x2=W-62*s-4;
  // nhà máy thuỷ điện
  V3.poly([[x1-50*s,gy],[x1-38*s,gy-78*s],[x1-16*s,gy-78*s],[x1+8*s,gy]],'#cbd5e1','#475569',1.4);g.fillStyle='#93c5fd';g.fillRect(x1-62*s-6,gy-66*s,22*s,66*s);box(x1+2*s,gy-40*s,44*s,40*s,2,'#f1f5f9','#475569',1.4);for(const i of[0,1])box(x1+(9+18*i)*s,gy-29*s,11*s,12*s,1,'#93c5fd','#475569',1);
  const tr=(x,c)=>{box(x-17*s,gy-34*s,34*s,30*s,3,c,'#334155',1.4);for(const i of[-1,0,1])line([[x+i*8*s,gy-30*s],[x+i*8*s,gy-8*s]],'#334155',1);for(const i of[-1,1]){line([[x+i*9*s,gy-34*s],[x+i*9*s,gy-48*s]],'#7c2d12',4*s)}box(x-15*s,gy-4*s,30*s,4*s,0,'#475569')};
  const t1=x1+86*s,t2=x2-74*s,cot=[lerp(t1,t2,.2),lerp(t1,t2,.5),lerp(t1,t2,.8)],ty=gy-(wide?H*.6:H*.52);tr(t1,'#94a3b8');tr(t2,'#94a3b8');
  const nong=clamp(pc/.4,0,1),cl=`rgb(${lerp(71,220,nong)|0},${lerp(85,38,nong)|0},${lerp(105,38,nong)|0})`,day=(a,b,sg)=>{const p=[];for(let i=0;i<=20;i++){const u=i/20;p.push([lerp(a[0],b[0],u),lerp(a[1],b[1],u)+sg*4*u*(1-u)])}return p};
  for(const o of[-13*s,13*s]){const n=[[t1+9*s*Math.sign(o),gy-48*s],...cot.map(c=>[c+o,ty+12*s]),[t2+9*s*Math.sign(o),gy-48*s]];for(let i=0;i<n.length-1;i++){const p=day(n[i],n[i+1],i===0||i===n.length-2?6:14*s);if(nong>.03)line(p,`rgba(239,68,68,${nong*.35})`,9);line(p,cl,2.2)}
    if(o>0)for(let i=0;i<14;i++){const[a,b]=along(n,(i/14+flow*q.I/900)%1);ball(a,b+5*s,1.6+q.I/55,'#ea580c','','','#fff')}}
  for(const c of cot){line([[c-13*s,gy],[c-3*s,ty]],'#64748b',2);line([[c+13*s,gy],[c+3*s,ty]],'#64748b',2);for(let i=0;i<5;i++){const a=i/5,b=(i+1)/5;line([[c-lerp(13,3,a)*s,lerp(gy,ty,a)],[c+lerp(13,3,b)*s,lerp(gy,ty,b)]],'#94a3b8',1.2);line([[c+lerp(13,3,a)*s,lerp(gy,ty,a)],[c-lerp(13,3,b)*s,lerp(gy,ty,b)]],'#94a3b8',1.2)}line([[c-18*s,ty+6*s],[c+18*s,ty+6*s]],'#64748b',2.4)}
  // khu dân cư
  const den=1-pc*1.6;for(const[a,h]of[[-24,44],[8,58]]){const x=x2+a*s;box(x,gy-h*s,28*s,h*s,1,'#fde9d0','#475569',1.3);V3.poly([[x-4*s,gy-h*s],[x+14*s,gy-(h+16)*s],[x+32*s,gy-h*s]],'#b45309','#475569',1.2);for(let i=0;i<h/22-1;i++)for(const j of[5,16])box(x+j*s,gy-(h-8-i*18)*s,8*s,9*s,1,`rgba(250,204,21,${clamp(den,.25,1)})`,'#475569',.8)}
  T('nhà máy',x1,gy+14,{s:13,min:11,c:K.mut});T('tăng áp',t1,gy+14,{s:13,min:11,c:K.mut});T('hạ áp',t2,gy+14,{s:13,min:11,c:K.mut});T(wide?'khu dân cư':'nhà dân',x2,gy+14,{s:13,min:11,c:K.mut});
  T(`${vn(q.U/1e3,0)} kV, ${vn(q.I,q.I<10?1:0)} A`,W/2,ty-(wide?44:34),{s:18,w:700,c:'#c2410c'});T(`điện trở đường dây ${RD} Ω`,W/2,ty-(wide?21:15),{s:13,c:K.mut});
  // thanh chia công suất
  const bx=12,bw=W-24,by=H-38,bh=24,a=bw*pc;box(bx,by,bw,bh,5,'#bbe3c4','#475569',1.2);if(a>1)box(bx+bw-a,by,a,bh,a>8?[0,5,5,0]:0,'#ef4444','#475569',1.2);const pt=pc*100;T(`tới nơi: ${vn((P0-q.dP)/1e3,q.dP<1e4?1:0)} kW`,bx+9,by+bh/2+1,{a:'left',s:14,w:700,c:'#14532d'});T(`hao phí: ${vn(q.dP/1e3,q.dP<1e4?1:0)} kW (${vn(pt,pt<10?1:0)}%)`,bx+bw-2,by-11,{a:'right',s:14,w:700,c:K.red})
  return pc}
start((W,H,dt)=>{if(che==='truyen-tai'){const pc=tai(W,H,dt);say(`<p>${k===1?'Nhà máy phát 500 kW ở 5 kV, nhưng 40% mất trên đường dây. Tăng điện áp truyền tải để hao phí <b>dưới 1%</b>.':pc<.01?`<span class="ok">Đạt.</span> Điện áp tăng ${k} lần thì dòng điện giảm ${k} lần, nên hao phí I²R giảm ${k*k} lần.`:`Điện áp tăng ${k} lần, dòng điện giảm ${k} lần, hao phí giảm ${k*k} lần. Vẫn còn trên 1%, tăng tiếp.`}</p>`);return}
  const U2=bien(W,H,dt);
  if(che==='bo-sac'){const ok=Math.abs(U2-12)<=.6;say(`<p>${!cham?'Bộ sạc cần điện áp xoay chiều 12 V từ ổ điện 220 V. Chọn N₁ và N₂ cho đúng.':ok?`<span class="ok">Đạt ${vn(U2,1)} V.</span> Tỉ số N₁/N₂ = ${vn(N1/N2,1)}, xấp xỉ 220/12. Sau đó bộ sạc còn phải đổi dòng xoay chiều thành một chiều.`:`Đang được ${vn(U2,1)} V, ${U2>12?'còn cao: giảm N₂ hoặc tăng N₁':'còn thấp: tăng N₂ hoặc giảm N₁'}. Điện áp mỗi vòng dây ở hai cuộn như nhau.`}</p>`)}
  else say(`<p>${!ac?'Dòng điện không đổi tạo từ thông không đổi trong lõi, nên cuộn thứ cấp không có suất điện động: U₂ = 0. Đừng thử thật: cuộn sơ cấp sẽ nóng cháy.':!cham?'Từ thông trong lõi đổi chiều liên tục và đi qua cả hai cuộn. Đổi N₂, rồi thử nguồn không đổi.':`U₂/U₁ = N₂/N₁ = ${vn(N2/N1,2)}: máy ${N2>N1?'<b>tăng áp</b>':N2<N1?'<b>hạ áp</b>':'giữ nguyên điện áp'}, vì mỗi vòng dây ở hai cuộn có suất điện động như nhau.`}</p>`)
},{noPause:true});
