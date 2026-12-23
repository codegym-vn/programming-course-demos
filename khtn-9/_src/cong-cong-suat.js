/*{"title":"Công và công suất","height":570,"out":64,"label":"Hai máy tời nâng thùng hàng kèm bảng công và công suất, hoặc các tình huống để xét lực có sinh công hay không"}*/
// ?che-do=nang | xet ; nang: t = số giây đã chạy, f2, s2, t2 ; xet: c = số thứ tự tình huống 0..5, dap = 1 (có) | 0 (không)
// Máy nâng đều nên lực nâng bằng trọng lượng thùng hàng. Hình chạy nhanh gấp đôi đồng hồ.
let cd=Q.get('che-do')==='xet'?'xet':'nang',M=[{f:600,s:4,t:8},{f:+(Q.get('f2')||400),s:+(Q.get('s2')||3),t:+(Q.get('t2')||6)}],may=1,t=Q.has('t')?+Q.get('t'):-1,tg=0;
const A=m=>m.f*m.s,CS=m=>A(m)/m.t,dung=Q.has('t'),MAU=['#2563eb','#0f766e'];
seg('',[['nang','Hai máy nâng hàng'],['xet','Có công hay không?']],cd,k=>{cd=k;doi()});
const sm=seg('Chỉnh',[[0,'Máy 1'],[1,'Máy 2']],may,k=>{may=k;dat()}),bn=button('Nâng',()=>{t=0},true),
 r1=range('Thùng nặng',200,1000,100,400,x=>x+' N',x=>{M[may].f=x;t=-1}),r2=range('Nâng cao',1,6,1,3,x=>x+' m',x=>{M[may].s=x;t=-1}),r3=range('Trong',2,12,1,6,x=>x+' s',x=>{M[may].t=x;t=-1});nhNua(90,r1,r2,r3);
function dat(){r1.put(M[may].f);r2.put(M[may].s);r3.put(M[may].t)}
// ---- chế độ xét ----
const TH=[['Lực kéo của người lên xe hàng',1,'Xe chạy theo đúng hướng của lực kéo, nên lực kéo sinh công.'],
 ['Lực đẩy của người lên bức tường',0,'Tường không dịch chuyển: s = 0 nên A = F·s = 0, dù người đẩy vẫn thấy mệt.'],
 ['Lực nâng của tay lên chiếc cặp',0,'Lực nâng hướng lên, cặp lại đi ngang. Cặp không dịch chuyển theo hướng của lực nên lực nâng không sinh công.'],
 ['Lực kéo của người lên xô nước',1,'Xô nước đi lên theo đúng hướng của lực kéo, nên lực kéo sinh công.'],
 ['Lực giữ của người lên thanh tạ',0,'Thanh tạ đứng yên trên cao: s = 0 nên lực giữ không sinh công.'],
 ['Trọng lực của quả dừa đang rơi',1,'Quả dừa rơi theo đúng hướng của trọng lực, nên trọng lực sinh công.']];
let c=+(Q.get('c')||0)%6,dap=Q.has('dap')?+Q.get('dap'):-1,diem=dap===TH[c][1]?1:0,lam=dap>=0?1:0;
const tl=k=>{if(dap>=0)return;dap=k;lam++;if(k===TH[c][1])diem++;nut()},b1=button('Có công',()=>tl(1)),b0=button('Không có công',()=>tl(0)),bt=button('Tiếp theo',()=>{c=(c+1)%6;if(!c)lam=diem=0;dap=-1;tg=0;nut()},true);
function nut(){b1.disabled=b0.disabled=dap>=0;bt.disabled=dap<0;bt.textContent=c===5?'Làm lại':'Tiếp theo'}
function doi(){const n=cd==='nang';nhHien(n,sm,bn,r1,r2,r3);nhHien(!n,b1,b0,bt);if(n)dat();nut()}doi();
// Người: bàn chân ở (x,y), cao 100k, quay mặt về d; tay = điểm đặt hai bàn tay; b: pha bước chân (0 = đứng yên); ng: nghiêng người
function nguoi(x,y,k,d,tay,b=0,ng=0,ao='#f97316'){const P=(u,v)=>[x+d*u*k,y-v*k],h=P(ng*.45,46),v=P(ng,76),q=Math.sin(b)*13;
  const chan=(s,m)=>{const a=P((b?s*q:s*7)-(ng*.2),3),kn=P((b?s*q*.5+4:s*4)+ng*.1,25);line([h,kn,a],m,9*k);line([a,[a[0]+d*7*k,a[1]+.5]],'#1f2937',6*k)};chan(-1,'#334155');chan(1,'#475569');
  const khuyu=(a,b,s)=>[(a[0]+b[0])/2-d*3*k,(a[1]+b[1])/2+s*k];line([v,khuyu(v,tay[1]||tay[0],5),tay[1]||tay[0]],'#d89a72',6*k);line([h,v],ao,17*k);line([v,khuyu(v,tay[0],7),tay[0]],'#f0b98f',6*k);ball(...tay[0],4*k,'#f0b98f','','','#c98a62');
  const e=P(ng*1.25+1,92);ball(...e,10*k,'#f0b98f','','','#c98a62');g.beginPath();g.arc(e[0],e[1]-1.5*k,10.5*k,Math.PI*.95+(d>0?0:.0),TAU+.05*Math.PI);g.fillStyle='#3f2a1d';g.fill();ball(e[0]+d*5*k,e[1]+1.5*k,1.2*k,'#1f2937','','','#1f2937')}
function canh(W,H){const k=Math.min(W/336,H/240),gy=H*.8,u=(tg%3.6)/3.6,p=u<.82?u/.82:1,cx=W/2,D=110*k,m=(p-.5)*D,i=c,F=58*k;let f,s;
  box(0,0,W,H,10,'#eaf4fb');g.save();g.beginPath();g.roundRect(0,0,W,H,10);g.clip();box(0,gy,W,H-gy,0,'#cfdfbd');line([[0,gy],[W,gy]],'#7f9a63',2.5);g.restore();const buoc=u<.82?tg*9+.1:0,moc=x=>{line([[x,gy],[x,gy-26*k]],'#a16207',4*k);ball(x,gy-36*k,15*k,'#86c99a','','','#4d8a63')};
  if(i===0){moc(cx-146*k);moc(cx+148*k);const x=cx-50*k+m*.75,y=gy-46*k;for(const o of[-24,24]){ball(x+o*k,gy-9*k,9*k,'#334155');ball(x+o*k,gy-9*k,3*k,'#e2e8f0')}box(x-42*k,gy-24*k,84*k,8*k,2,'#b45309','#78350f',1.3);for(const[a,b]of[[-34,0],[2,0],[-16,27]]){box(x+a*k,gy-(50+b)*k,32*k,26*k,2,'#fcd9a0','#92400e',1.3);line([[x+(a+16)*k,gy-(50+b)*k],[x+(a+16)*k,gy-(24+b)*k]],'#d6a35c',2)}
    const hx=x+92*k,hy=gy-46*k;line([[x+42*k,gy-20*k],[hx,hy]],'#475569',3);nguoi(hx+20*k,gy,k,1,[[hx,hy]],buoc,8);arrow(x+42*k,gy-20*k,x+84*k,gy-20*k,K.red,3.2);L('F',x+64*k,gy-8*k,{c:K.red,v:true});s=[x,gy-94*k,F,0,m]}
  if(i===1){const x=cx+20*k;box(x,gy-125*k,36*k,125*k,0,'#d1775a','#7c2d12',1.5);for(let r=0;r<9;r++){line([[x,gy-r*14*k],[x+36*k,gy-r*14*k]],'#f5d5c8',1.5);line([[x+(r%2?10:24)*k,gy-r*14*k],[x+(r%2?10:24)*k,gy-Math.min(125,r*14+14)*k]],'#f5d5c8',1.5)}nguoi(x-48*k,gy,k,1,[[x-3*k,gy-72*k],[x-3*k,gy-62*k]],0,20);f=[x+2*k,gy-72*k,F,0]}
  if(i===2){moc(cx-140*k);moc(cx+140*k);const x=cx+m,hx=x+6*k,hy=gy-43*k;nguoi(x,gy,k,1,[[hx,hy],[x-9*k,gy-44*k]],buoc,2,'#e2e8f0');box(hx-16*k,hy+5*k,32*k,23*k,4,'#2563eb','#1e3a8a',1.5);box(hx-16*k,hy+5*k,32*k,9*k,4,'#3b82f6','#1e3a8a',1.3);line([[hx-5*k,hy+5*k],[hx-4*k,hy],[hx+4*k,hy],[hx+5*k,hy+5*k]],'#1e3a8a',2.4);f=[hx+24*k,hy+16*k,0,-F];s=[x,gy-112*k,F,0,m]}
  if(i===3){const x=cx-14*k,mg=gy-34*k;box(x-40*k,mg,80*k,60*k,0,'#5b6474');for(const o of[-40,30]){box(x+o*k,mg,10*k,60*k,1,'#cbd5e1','#64748b',1.3)}const hy=mg-30*k,yb=lerp(mg+16*k,mg-18*k,p);line([[x,hy-10*k],[x,yb-12*k]],'#a16207',2.4);g.beginPath();g.moveTo(x-13*k,yb);g.lineTo(x+13*k,yb);g.lineTo(x+10*k,yb+22*k);g.lineTo(x-10*k,yb+22*k);g.closePath();g.fillStyle='#38bdf8';g.fill();g.strokeStyle='#0c4a6e';g.lineWidth=1.6;g.stroke();line([[x-13*k,yb],[x,yb-12*k],[x+13*k,yb]],'#0c4a6e',1.6);box(x-40*k,mg+26*k,80*k,17*k,0,'#94a3b8','#64748b',1.3);
    nguoi(x-58*k,gy,k,1,[[x-1*k,hy-8*k-Math.abs(Math.sin(tg*5))*5*k*(u<.82)],[x-1*k,hy+2*k]],0,12);f=[x+20*k,yb+4*k,0,-F];s=[x+62*k,mg+4*k,0,-F*.75]}
  if(i===4){const y=gy-124*k;nguoi(cx,gy,k,1,[[cx+24*k,y],[cx-24*k,y]],0,0,'#16a34a');line([[cx-74*k,y],[cx+74*k,y]],'#64748b',4*k);for(const o of[-1,1])for(const[a,h]of[[58,24],[68,17]])box(cx+o*a*k-4*k,y-h*k,8*k,2*h*k,3,'#dc2626','#7f1d1d',1.4);f=[cx,y-2,0,-F*.62]}
  if(i===5){const x=cx-50*k,top=gy-140*k;g.beginPath();g.moveTo(x-9*k,gy);g.quadraticCurveTo(x-14*k,gy-70*k,x+12*k,top);g.lineTo(x+19*k,top+3*k);g.quadraticCurveTo(x-2*k,gy-70*k,x+7*k,gy);g.fillStyle='#b08968';g.fill();for(const[a,b]of[[-60,14],[-52,-12],[-18,-24],[30,-24],[66,-8],[74,18]]){g.beginPath();g.moveTo(x+16*k,top+2*k);g.quadraticCurveTo(x+(16+a*.5)*k,top+(b-26)*k,x+(16+a)*k,top+b*k);g.quadraticCurveTo(x+(16+a*.5)*k,top+(b-12)*k,x+16*k,top+2*k);g.fillStyle='#3f9d58';g.fill()}ball(x+8*k,top+11*k,8*k,'#65a30d');
    const y=lerp(top+16*k,gy-9*k,clamp(p*p*1.05,0,1));ball(x+40*k,y,9*k,'#65a30d','','','#365314');if(p<.97)f=[x+40*k,y,0,F*.8];s=[x+92*k,top+40*k,0,F]}
  if(f)vec(...f,K.red,i===5?'P':'F',{gap:13});
  if(s&&dap>=0){arrow(s[0]-(s[2]?s[2]/2:0),s[1],s[0]+s[2]/(s[2]?2:1),s[1]+s[3],K.blue,2.5);if(s[2])T('hướng dịch chuyển',s[0],s[1]-13,{s:13,w:650,c:K.blue,halo:true});else['hướng','dịch chuyển'].forEach((q,j)=>T(q,s[0]+10,s[1]+s[3]/2+(j-.5)*17,{a:'left',s:13,w:650,c:K.blue,halo:true}))}
  T(`Tình huống ${c+1}/6`,10,16,{a:'left',s:13,c:K.mut});T(`đúng ${diem}/${lam}`,W-10,16,{a:'right',s:13,c:K.mut})}
start((W,H,dt)=>{tg+=dt;if(cd==='xet'){canh(W,H);const q=TH[c];say(`<p>${dap<0?`<b>${q[0]}</b> có sinh công không?`:`${dap===q[1]?'<span class="ok">Đúng.</span>':'<span class="no">Chưa đúng.</span>'} ${q[2]}`}</p>`);return}
  if(t>=0&&!dung)t+=dt*2;const wd=W>560,tw=wd?W-300:W,th=wd?H:H-112,gy=th-24,top=wd?44:46,km=(gy-top-(wd?50:36))/6,xong=t>=Math.max(M[0].t,M[1].t);ground(4,tw-4,gy);
  M.forEach((m,i)=>{const x=tw*(i?.73:.27),w=wd?56:42,p=t<0?0:clamp(t/m.t,0,1),y=gy-p*m.s*km,cw=(wd?26:20)+m.f/1000*(wd?18:14),ch=cw*.82;
    // khung và thước
    for(const o of[-w,w])box(x+o-3,top,6,gy-top,1,'#cbd5e1','#64748b',1.2);box(x-w-9,top-7,2*w+18,8,2,'#94a3b8','#475569',1.4);for(let h=0;h<=6;h++){line([[x-w-3,gy-h*km],[x-w-9,gy-h*km]],K.line,1.3);if(h%2===0)T(h+(h===6?' m':''),x-w-12,gy-h*km-(h?0:6),{a:'right',s:12,min:11,c:K.mut})}
    line([[x-w+4,gy-m.s*km],[x+w-4,gy-m.s*km]],K.green,1.8,[5,4]);
    // tời điện
    box(x-19,top-24,38,18,4,MAU[i],'#1f2937',1.4);T('Máy '+(i+1),x,top-33,{s:13,min:12,w:700,c:MAU[i]});const r=6,wy=top+7,a=p*m.s*8;ball(x,wy,r,'#e2e8f0','','','#475569');line([[x-Math.cos(a)*r,wy-Math.sin(a)*r],[x+Math.cos(a)*r,wy+Math.sin(a)*r]],'#475569',1.4);
    line([[x,wy+r],[x,y-ch-10]],'#334155',2);line([[x-cw/2,y-ch],[x,y-ch-10],[x+cw/2,y-ch]],'#334155',1.6);box(x-cw/2,y-ch,cw,ch,2,'#e0b070','#7c4a1d',1.8);line([[x-cw/2+3,y-ch+3],[x+cw/2-3,y-3]],'#a87338',2);line([[x-cw/2+3,y-3],[x+cw/2-3,y-ch+3]],'#a87338',2);T(m.f+' N',x,y-ch/2,{s:13,min:11,w:700,halo:'rgba(255,255,255,.85)'});
    if(t>=0&&p<1)vec(x-w*.62,y-4,0,-m.f*(wd?.06:.04)-8,K.red,'F',{gap:11});T(vn(p*m.t,1)+' s',x,gy+14,{s:13,min:12,w:650,c:K.mut})});
  const f=k=>M.map(m=>k(m)),q=m=>t<0?0:clamp(t/m.t,0,1),rh=wd?32:18.5,y0=wd?H/2-rh*3:H-rh*6-1;
  nhBang(wd?W-290:2,y0,wd?288:W-4,rh,wd?134:140,2,[['',K.ink,['Máy 1','Máy 2']],['lực nâng F (N)',K.red,f(m=>m.f)],['quãng đường s (m)',K.green,f(m=>m.s)],['công A (J)',K.ink,f(m=>t<0?'?':vn(m.f*m.s*q(m),0))],['thời gian t (s)',K.mut,f(m=>m.t)],['công suất (W)',K.vio,f(m=>t<0?'?':vn(CS(m),0))]]);
  const ba=A(M[0])===A(M[1]),r=CS(M[1])/CS(M[0]),e=Math.abs(r-2)<1e-9;
  say(`<p>${t<0?'Chỉnh máy 2 để nó thực hiện <b>công bằng máy 1</b> nhưng <b>công suất gấp đôi</b>, rồi bấm Nâng.'
   :!xong?'Công tăng dần theo quãng đường nâng. Máy nào làm được nhiều công hơn trong mỗi giây thì công suất lớn hơn.'
   :ba&&e?'<span class="ok">Đạt!</span> Công bằng nhau, nhưng máy 2 chỉ mất một nửa thời gian nên công suất gấp đôi.'
   :!ba?`Công của hai máy chưa bằng nhau: A = F·s là ${vn(A(M[0]),0)} J và ${vn(A(M[1]),0)} J. Chỉnh thùng hàng hoặc độ cao của máy 2.`
   :`Công đã bằng nhau. Công suất máy 2 gấp ${vn(r,2)} lần máy 1; ${r<2?'cần nâng nhanh hơn.':'nâng chậm lại một chút.'}`}</p>`)
},{noPause:true});
