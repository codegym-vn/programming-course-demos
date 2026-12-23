/*{"title":"Tổng có chia hết không? Nhìn vào phần lẻ","height":500,"out":72}*/
let a=+Q.get('a')||5,b=+Q.get('b')||7,m=+Q.get('m')||4,j=Q.get('j')==='1';
range('Số hạng thứ nhất',1,20,a,v=>{a=v;upd()});range('Số hạng thứ hai',1,20,b,v=>{b=v;upd()});range('Chia cho',2,8,m,v=>{m=v;upd()});
const bt=button('',()=>{j=!j;upd()},true);bt.style.minWidth='118px';
const is=(x,m)=>x%m?`<span class="no">${x} không chia hết cho ${m}</span>`:`<span class="ok">${x} chia hết cho ${m}</span>`;
function upd(){const r=a%m,s=b%m,t=r+s;bt.textContent=j?'Tách ra':'Gộp phần lẻ';
  say(!j?`<p>${is(a,m)}; ${is(b,m)}.</p><p>${r||s?`<b>Em đoán xem tổng ${a} + ${b} có chia hết cho ${m} không</b>, rồi bấm Gộp phần lẻ.`:'Cả hai đều xếp vừa khít các nhóm, không có phần lẻ.'}</p>`:
  `<p>${!t?'Hai số hạng đều chia hết nên không có phần lẻ.':!r||!s?`Chỉ một số hạng có phần lẻ (${t}), không có gì để ghép thành nhóm đủ ${m}.`:t===m?`Hai phần lẻ ${r} + ${s} ghép vừa đủ một nhóm ${m}!`:`Hai phần lẻ ${r} + ${s} = ${t}, ${t>m?`ghép được một nhóm ${m} nhưng vẫn dư ${t-m}`:`chưa đủ một nhóm ${m}`}.`}</p><p>Tổng ${is(a+b,m)}.</p>`);redraw()}
start((W,H)=>{const half=(W-16)/2,top=26,bot=H-48;let s=32;for(;s>9;s--)if(m*s+8<=half&&m*2*s+90<=W&&Math.max(pack(a,m,half,s).h,pack(b,m,half,s).h)<bot-top-6)break;
  ln(W/2,4,W/2,bot-14,'#d5dbe5',1.5);ln(0,bot-8,W,bot-8,'#d5dbe5',1.5);
  const lp=(j?pack(a%m+b%m,m,W-70,s):null);put('lt',{x:0,y:bot,w:64,h:s+8,t:'Phần lẻ',s:'font-size:14px;color:#526074;justify-items:start'});
  [[a,0,'A','#bfd3fb','#1d4ed8'],[b,half+16,'B','#fbd38d','#b45309']].forEach(([n,x0,key,bg,bd])=>{put('h'+key,{x:x0,y:0,w:80,h:20,t:n,s:'font-weight:700;font-size:18px;justify-items:start'});
    const p=pack(n,m,half,s);p.frames.forEach((f,i)=>{if(f.full||!j)put('f'+key+i,{x:x0+f.x,y:top+f.y,w:f.w,h:f.h,s:`border-radius:8px;border:2px ${f.full?'solid #15803d':'dashed #b91c1c'}`})});
    p.dots.forEach((q,i)=>{let x=x0+q.x,y=top+q.y;if(j&&!q.full){const z=lp.dots[(key==='B'?a%m:0)+i-(n-n%m)];x=68+z.x;y=bot+z.y}put(key+i,{x:x+1.5,y:y+1.5,w:s-3,h:s-3,s:`border-radius:${key==='A'?'50%':'4px'};background:${bg};border:1.5px solid ${bd};z-index:2`})})});
  if(j)lp.frames.forEach((f,i)=>put('g'+i,{x:68+f.x,y:bot+f.y,w:f.w,h:f.h,s:`border-radius:8px;border:2px ${f.full?'solid #15803d':'dashed #b91c1c'};background:${f.full?'#eefaf1':'#fff'}`}));
  if(!j||!lp.dots.length)put('e',{x:70,y:bot,w:160,h:s+8,t:j?'không có':'chưa gộp',s:'font-size:14px;color:#64748b;justify-items:start'})});upd();
