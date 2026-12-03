/*{"title":"Chia hết và chia có dư: xếp trứng vào hộp","height":500,"out":72}*/
let a=+Q.get('a')||23,b=+Q.get('b')||5,goal=null,won=false;
const ra=range('Số quả trứng',0,48,a,v=>{a=v;upd()}),rb=range('Mỗi hộp',2,10,b,v=>{b=v;upd()});
button('Thử thách',()=>{let q,r,c;do{c=3+Math.floor(Math.random()*7);q=2+Math.floor(Math.random()*4);r=Math.floor(Math.random()*c)}while(c*q+r>48||(c===b&&c*q+r===a));goal={c,q,r};upd()},true);
function upd(){const q=Math.floor(a/b),r=a%b,eq=`<b class="q">${a} = ${b} · ${q} + ${r}</b>`;
  if(goal){const ok=b===goal.c&&q===goal.q&&r===goal.r;say(`<p><b>Thử thách:</b> chọn số trứng và số quả mỗi hộp để phép chia cho <b>${goal.c}</b> có thương <b>${goal.q}</b> và số dư <b>${goal.r}</b>.</p><p>${ok?'<span class="ok">Đúng rồi!</span> ':'Hiện tại: '}${eq}</p>`)}
  else say(`<p>${eq}: được ${q} hộp đầy${r?`, dư ${r} quả`:', không dư'}. ${r?'':'Đây là phép chia hết.'}</p><p>${r===b-1?`<b>Thêm 1 quả nữa thì số dư thành bao nhiêu?</b>`:`Kéo tăng dần số trứng: số dư có khi nào bằng ${b} không?`}</p>`);redraw()}
start((W,H)=>{const r=a%b;let s=Math.min(46,(W-10)/b-1),p;for(;;s--){p=pack(a,b,W,s);if(p.h<H-62||s<9)break}
  p.frames.forEach((f,i)=>put('f'+i,{x:f.x,y:f.y,w:f.w,h:f.h,s:`border-radius:9px;border:2px ${f.full?'solid #64748b':'dashed #b91c1c'};background:${f.full?'#f1f5f9':'#fff'}`}));
  p.dots.forEach((q,i)=>put('d'+i,{x:q.x+s*.12,y:q.y+1,w:s*.76,h:s-2,s:`border-radius:50% 50% 50% 50%/58% 58% 42% 42%;border:1.5px solid ${q.full?'#b98a4a':'#b91c1c'};background:${q.full?'#f8e3c0':'#fecaca'}`}));
  const y=H-40,lw=W<480?58:150,cw=Math.min(40,(W-lw)/10-3);put('l',{x:0,y,w:lw,h:34,t:W<480?'Số dư':'Số dư có thể là',s:'font-size:14px;color:#526074;justify-items:start'});
  for(let i=0;i<b;i++)put('r'+i,{x:lw+i*(cw+3),y,w:cw,h:34,t:i,s:`border-radius:7px;font-weight:${i===r?700:500};border:1.5px solid ${i===r?'#b91c1c':'#cbd5e1'};background:${i===r?'#fecaca':'#fff'}`})});upd();
