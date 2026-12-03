/*{"title":"Chia phân số: mảnh này chứa bao nhiêu mảnh kia?","height":440,"out":84}*/
const L=[[3,4,1,8],[2,1,2,3],[3,4,1,2],[1,2,2,3]];let i=clamp((+Q.get('c')||1)-1,0,3),k=0,cut=0;
const f=(a,b)=>b===1?''+a:`${a}/${b}`,F=(a,b)=>b===1?`${a}`:frac(a,b);
select('Phép chia',L.map((p,j)=>[j,`${f(p[0],p[1])} : ${f(p[2],p[3])}`]),i,v=>{i=+v;k=cut=0;upd()});
const go=button('',()=>{const s=st();if(s.done){k=cut=0}else if(s.over)cut=1;else k++;upd()},true);go.style.minWidth='170px';
function st(){const[a,b,c,d]=L[i],m=b*d/gcd(b,d),A=a*m/b,B=c*m/d;return{a,b,c,d,m,A,B,over:k*B>A,fit:k*B===A,done:k*B===A||cut}}
function upd(){const s=st(),{a,b,c,d,A,B,m}=s,e=`${F(a,b)} : ${F(c,d)}`,g=gcd(A,B),r=`${F(a,b)} · ${F(d,c)} = ${F(A/g,B/g)}`;
  say(s.fit?`<p><span class="ok">Vừa khít ${k} mảnh,</span> nên ${e} = <b>${k}</b>.</p><p>Nhân với phân số nghịch đảo cũng được như vậy: ${r}.</p>`
  :cut?`<p>Chia cả hai thanh thành các ô ${F(1,m)}: thanh xanh có ${A} ô, mỗi mảnh cam có ${B} ô. Vậy ${e} = <b>${F(A/g,B/g)}</b>.</p><p>Đó cũng chính là ${r}.</p>`
  :s.over?`<p>${k===1?`Một mảnh ${F(c,d)} đã dài hơn ${F(a,b)}, nên thương nhỏ hơn 1.`:`${k-1} mảnh thì thiếu, ${k} mảnh thì thừa. Thương không phải số tự nhiên.`}</p><p>Muốn biết chính xác, ta chia cả hai thanh thành các ô bằng nhau.</p>`
  :k?`<p>Đã đặt ${k} mảnh ${F(c,d)}. Còn chỗ trống, em đặt tiếp.</p>`:`<p>${e} nghĩa là: thanh ${F(a,b)} chứa bao nhiêu <span class="q">mảnh ${F(c,d)}?</span></p><p><b>Em đoán trước, rồi đặt từng mảnh cam xuống dưới để đếm.</b></p>`);
  go.textContent=s.done?'Làm lại':s.over?'Chia thành ô bằng nhau':'Đặt thêm một mảnh';redraw()}
start((W,H)=>{const{a,b,c,d,A,B,m}=st(),top=Math.max(1,a/b,Math.ceil(a/b/(c/d)-1e-9)*c/d),x0=10,u=(W-24)/top,bh=Math.min(54,H*.22),y1=H*.2,y2=y1+bh+34;
  put('a',{x:x0,y:y1,w:a/b*u,h:bh,t:cut?'':F(a,b),s:'background:#bcd0fb;box-shadow:inset 0 0 0 2px #1d4ed8;border-radius:3px;font-weight:700;font-size:19px'});
  for(let j=0;j<k;j++)put('m'+j,{x:x0+j*c/d*u,y:y2,w:c/d*u,h:bh,t:cut||c/d*u<30?'':F(c,d),s:`${c/d*u>70?'justify-items:start;padding-left:12px;':''}background:#fcd9a5;box-shadow:inset 0 0 0 2px #b45309;border-radius:3px;font-weight:700;font-size:${c/d*u<44?13:18}px`});
  const ya=y2+bh+30;ln(x0,ya,x0+top*u,ya,C.mut,2);for(let j=0;j<=top+1e-9;j++){ln(x0+j*u,ya-6,x0+j*u,ya+6,C.mut,2);txt(x0+j*u+(j?0:2),ya+18,j,{s:15})}
  ln(x0+a/b*u,y1-8,x0+a/b*u,y2+bh+10,C.blue,2,'5 5');
  if(cut){for(let j=1;j<A;j++)ln(x0+j/m*u,y1,x0+j/m*u,y1+bh,C.blue,1.6);for(let j=1;j<k*B;j++)if(j%B)ln(x0+j/m*u,y2,x0+j/m*u,y2+bh,C.org,1.6);txt(x0+a/b*u/2,y1-14,A+' ô',{c:C.blue});txt(x0+c/d*u/2,y2-13,B+' ô',{c:C.org})}});
stage.querySelector('svg').style.zIndex=2;upd();
