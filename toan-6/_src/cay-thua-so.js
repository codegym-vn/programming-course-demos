/*{"title":"Sơ đồ cây: tách một số ra thừa số nguyên tố","height":540,"out":72,"ctl":92}*/
const isP=n=>factors(n).length===1;let n0=+Q.get('n')||60,root,sel,log;
const mk=v=>({v,id:++mk.i});mk.i=0;
const leaves=t=>t.k?t.k.flatMap(leaves):[t],depth=t=>t.k?1+Math.max(...t.k.map(depth)):0;
const shape=t=>t.k?`${t.v}(${t.k.map(shape).sort()})`:t.v;
function reset(clear){if(clear)log=[];root=mk(n0);sel=root;show()}
function show(msg){const L=leaves(root),left=L.filter(t=>!isP(t.v)),pr=L.map(t=>t.v);
  ctl.replaceChildren();
  if(!left.length){const s=shape(root),same=log.includes(s);if(!same)log.push(s);
    say(`<p><span class="ok">Xong!</span> Mọi nhánh đều kết thúc ở số nguyên tố: <b class="q">${n0} = ${powers(pr)}</b>.</p><p>${log.length<2?(same?'':'Em tách lại theo cách khác, kết quả có thay đổi không?'):same?'Cách tách này em đã làm rồi. Thử cách khác nữa nhé.':`Em đã tách theo ${log.length} cách khác nhau mà kết quả vẫn như nhau.`}</p>`);
    button('Tách lại cách khác',()=>reset(false),true)}
  else{if(!sel||sel.k||isP(sel.v))sel=left[0];say(msg||(sel===root?`<p>Chọn một cách tách số <b>${n0}</b> thành tích hai thừa số lớn hơn 1.</p>`:`<p><b>Số ${sel.v} là hợp số</b> nên còn tách được. Chọn cách tách, hoặc bấm vào hợp số khác trên cây.</p>`));
    for(let d=2;d*d<=sel.v;d++)if(sel.v%d===0)button(`${sel.v} = ${d} · ${sel.v/d}`,()=>{sel.k=[mk(d),mk(sel.v/d)];const a=sel.k.find(t=>!isP(t.v));sel=a;show()},true)}
  const s=select('',[24,36,60,72,84,90,100].map(n=>[n,'Số '+n]),n0,v=>{n0=+v;reset(true)});s.setAttribute('aria-label','Chọn số');s.box.style.marginLeft='auto';redraw()}
log=[];root=mk(n0);start((W,H)=>{const L=leaves(root),D=4,r=Math.min(50,W/7,H/6.2),gy=(H-r-6)/D,gx=Math.min(W/L.length,r*2.1),x0=W/2-gx*(L.length-1)/2,pos=t=>t.k?(t.k.map(pos),t.x=(t.k[0].x+t.k[1].x)/2):t.x=x0+L.indexOf(t)*gx;pos(root);
  const go=(t,d)=>{const y=3+d*gy,p=isP(t.v),cur=t===sel&&!t.k;if(t.k)t.k.forEach(c=>{ln(t.x,y+r/2,c.x,y+gy+r/2);go(c,d+1)});
    put(t.id,{x:t.x-r/2,y,w:r,h:r,t:t.v,l:t.v+(p?', số nguyên tố':', hợp số'),on:t.k?null:()=>{if(p)show(`<p><b>${t.v} là số nguyên tố</b>, chỉ có ước là 1 và ${t.v}, nên không tách tiếp được.</p>`);else{sel=t;show()}},
      s:`font-weight:650;font-size:${r*.4}px;border-radius:${p?'50%':'9px'};border:2px solid ${p?'#15803d':cur?'#1d4ed8':'#94a3b8'};background:${p?'#dcf3e2':cur?'#dbeafe':'#fff'};${cur?'box-shadow:0 0 0 3px #bfd3fb':''}`})};go(root,0);
  if(L.length<2)return;put('lg',{x:0,y:H-20,w:210,h:20,t:'Hình tròn xanh: số nguyên tố',s:'font-size:13.5px;color:#526074;justify-items:start'})});
reset(true);(Q.get('s')||'').split('').forEach(i=>ctl.querySelectorAll('.b')[+i]?.click());
