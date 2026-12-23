/*{"title":"Vì sao chỉ cần xét tổng các chữ số?","height":530,"out":72}*/
let d=(Q.get('n')||'234').split('').map(Number),m=+Q.get('m')||9,k=+Q.get('k')||0;
const R=['trăm','chục','đơn vị'],V=[100,10,1],num=()=>d[0]*100+d[1]*10+d[2],sum=()=>d[0]+d[1]+d[2];
const steps=seg('Từng bước',[[0,'1. Viết số'],[1,'2. Tách'],[2,'3. Gom số 1']],k,v=>{k=v;upd()});
seg('Chia hết cho',[[9,'9'],[3,'3']],m,v=>{m=v;upd()});
['Hàng trăm','Hàng chục','Đơn vị'].forEach((t,i)=>range(t,i?0:1,9,d[i],v=>{d[i]=v;upd()}).closest('.f').style.flexBasis='90px');
function upd(){const n=num(),s=sum(),r=s%m;
  say(k===0?`<p><b class="q">${n} = ${d[0]} · 100 + ${d[1]} · 10 + ${d[2]}</b></p><p>Bấm bước 2 để tách một đơn vị ra khỏi mỗi 100 và mỗi 10.</p>`:
  k===1?`<p>Mỗi 100 tách thành <b>99 + 1</b>, mỗi 10 tách thành <b>9 + 1</b>. Các số 99 và 9 luôn chia hết cho ${m}, nên chỉ còn phải xét các số 1 màu cam.</p>`:
  `<p>Có <b class="q">${d.join(' + ')} = ${s}</b> số 1, đúng bằng <b>tổng các chữ số</b>. Gom thành từng nhóm ${m}: ${r?`<span class="no">dư ${r}</span>`:'<span class="ok">không dư</span>'}.</p><p>Vậy ${n} ${r?`<span class="no">không chia hết</span> cho ${m}`:`<span class="ok">chia hết</span> cho ${m}`}.</p>`);redraw()}
start((W,H)=>{const lab=W<480?46:64,g=4,bw=Math.min(56,(W-lab-8*g)/9),rh=k===2?H*(W<480?.2:.27):H/3,bh=Math.min(58,rh-14),one=Math.min(24,bw*.72);let id=0;
  const s=Math.min(26,(W-30)/(W<480?(m===3?12:9.3):29)),perBox=k===2?pack(sum(),m,W,s):null,top=rh*2+(W<480?16:24);
  for(let i=0;i<3;i++){if(k===2&&i===2)break;const y=i*rh+(rh-bh)/2;put('r'+i,{x:0,y,w:lab,h:bh,t:R[i],s:'font-size:14px;color:#526074;justify-items:start'});
    for(let j=0;j<d[i];j++){const x=lab+j*(bw+g),spl=k>0;if(i<2)put(`b${i}-${j}`,{x,y,w:bw,h:spl&&k<2?bh-one-3:bh,t:spl?V[i]-1:V[i],s:`border-radius:7px;font-size:${Math.min(17,bw*.43)}px;font-weight:600;background:${spl?'#dbeafe':'#e8edf5'};border:1.5px solid ${spl?'#93b4f8':'#aeb8c7'}`})}}
  const box=(key,x,y,w,f)=>put(key,{x,y,w,h:w,t:1,s:`border-radius:50%;font-size:${w*.55}px;font-weight:650;background:${f||'#fbd38d'};border:1.5px solid #b45309;z-index:2`});
  if(k===2)perBox.frames.forEach((f,i)=>put('f'+i,{x:f.x,y:top+f.y,w:f.w,h:f.h,s:`border-radius:8px;border:2px ${f.full?'solid #15803d':'dashed #b91c1c'};background:${f.full?'#eefaf1':'#fff'}`}));
  for(let i=0;i<3;i++)for(let j=0;j<d[i];j++,id++){const key=`o${i}-${j}`,y=i*rh+(rh-bh)/2,x=lab+j*(bw+g);if(k===2){const p=perBox.dots[id];box(key,p.x+1,top+p.y+1,s-2,p.full?'':'#fecaca')}else if(i===2)box(key,x+(bw-one)/2,y+(bh-one)/2,one);else if(k===1)box(key,x+(bw-one)/2,y+bh-one,one)}});upd();
