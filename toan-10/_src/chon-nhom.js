/*{"title":"Từ chỉnh hợp tới tổ hợp: gom các cách xếp cùng một nhóm","height":480,"out":76}*/
const L=[[4,3],[5,2],[4,2]];let i=clamp(+Q.get('c')||0,0,2),gom=Q.get('g')==='1',pick=null;
const fac=k=>k<2?1:k*fac(k-1),key=s=>[...s].sort().join('');
function xep(n,k){let r=[''];for(let j=0;j<k;j++)r=r.flatMap(s=>[...'ABCDE'.slice(0,n)].filter(c=>!s.includes(c)).map(c=>s+c));return r}
select('Chọn bạn trực nhật',L.map(([n,k],j)=>[j,`${k} trong ${n} bạn`]),i,v=>{i=+v;gom=false;pick=null;upd()});
const bt=button('',()=>{gom=!gom;pick=null;upd()},true);bt.style.minWidth='150px';
function upd(){const[n,k]=L[i],A=xep(n,k).length,c=A/fac(k);bt.textContent=gom?'Tách ra lại':'Gom cùng nhóm';
  say(gom?`<p><b class="q">${A} cách xếp : ${k}! = ${c} nhóm</b>, tức là C<sub>${n}</sub><sup>${k}</sup> = A<sub>${n}</sub><sup>${k}</sup> : ${k}! = ${c}.</p><p>Nhóm nào cũng bị đếm lặp đúng ${fac(k)} lần vì ${k} bạn có ${fac(k)} thứ tự đứng.</p>`
    :pick?`<p>${[...key(pick)].join(', ')} đi trực nhật cùng nhau, nhưng đang được đếm <b>${fac(k)} lần</b> vì khác thứ tự.</p><p><b>Vậy thật ra có bao nhiêu nhóm?</b> Đoán rồi bấm nút để gom lại.</p>`
    :`<p>${A} cách xếp thứ tự ${k} bạn trong ${n} bạn ${[...'ABCDE'.slice(0,n)].join(', ')}.</p><p><b>Bấm một cách xếp</b> để xem những cách nào chỉ là cùng một nhóm trực nhật.</p>`);redraw()}
start((W,H)=>{const[n,k]=L[i],a=xep(n,k),gs=[...new Set(a.map(key))],col=['#dbe7ff','#fdecd2','#e2f5e8','#eee6fd','#fde3e3','#d9f3f5','#f6f0c4','#ffe1f1','#e6e9ef','#e5f0cf'];
  const tile=(s,x,y,w,h)=>{const g=gs.indexOf(key(s)),on=gom||(pick&&key(pick)===key(s));put(s,{x,y,w,h,t:s,on:()=>{if(!gom){pick=s;upd()}},l:'cách xếp '+[...s].join(' '),s:`border-radius:8px;font-weight:700;letter-spacing:1.5px;font-size:${Math.min(18,w*.34)}px;border:${on&&!gom?2.5:1.5}px solid ${on&&!gom?C.blue:'#a9b5c8'};background:${on?col[g]:'#fff'};opacity:${pick&&!on?.45:1}`})};
  if(!gom){const c=W<480?(a.length>12?6:4):a.length===24?8:a.length===20?10:6,r=Math.ceil(a.length/c),g=7,w=Math.min(90,(W-g*(c-1))/c),h=Math.min(46,(H-g*(r-1))/r),x0=(W-c*w-(c-1)*g)/2,y0=(H-r*h-(r-1)*g)/2;a.forEach((s,j)=>tile(s,x0+j%c*(w+g),y0+Math.floor(j/c)*(h+g),w,h))}
  else{const C1=k===3?(W<480?2:4):(W<480?(gs.length>6?3:2):gs.length>6?5:3),R=Math.ceil(gs.length/C1),tc=k===3?(W<480?2:2):2,tr=fac(k)/tc,G=W<480?8:14,bw=Math.min(170,(W-G*(C1-1))/C1),th=Math.min(36,((H-G*(R-1))/R-34)/tr-5),bh=34+tr*(th+5),x0=(W-C1*bw-(C1-1)*G)/2,y0=(H-R*bh-(R-1)*G)/2;
    gs.forEach((g,j)=>{const x=x0+j%C1*(bw+G),y=y0+Math.floor(j/C1)*(bh+G);svg+=`<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="10" fill="#fff" stroke="${C.green}" stroke-width="2"/>`;txt(x+bw/2,y+14,`{${[...g].join(', ')}}`,{c:C.green,s:W<480&&k===2?14:15});
      const tw=(bw-18)/tc;a.filter(s=>key(s)===g).forEach((s,q)=>tile(s,x+7+q%tc*(tw+4),y+27+Math.floor(q/tc)*(th+5),tw,th))})}});upd();
