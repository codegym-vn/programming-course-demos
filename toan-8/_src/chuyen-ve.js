/*{"title":"Chuyển vế: dấu của hạng tử thay đổi thế nào?","height":420,"out":72}*/
// m=1: ẩn ở một vế; m=2: ẩn ở cả hai vế
const D=Q.get('m')==='2'?['5x -4 = 2x +8','3 -2x = 1x -9','7x +1 = 4x -11','-1x +6 = 3x -2','2x +9 = -3x -1']:['3x -12 = 0','2x +6 = 0','-2x +10 = 4','7 +4x = -5','-3x -2 = 13'];
let i=clamp((+Q.get('c')||1)-1,0,D.length-1),T,ask,id,hist,fin;
const X='<i>x</i>',mono=(t,f)=>(t.c<0?M:f?'':'+')+(t.x?(Math.abs(t.c)===1?'':Math.abs(t.c))+X:Math.abs(t.c)),expr=L=>L.length?L.map((t,k)=>{const s=mono(t,!k);return k?` ${s[0]} ${s.slice(1)}`:s}).join(''):'0',side=s=>T.filter(t=>t.s===s),eqn=()=>`${expr(side(0))} = ${expr(side(1))}`;
const raw=()=>{const[a,b]=D[i].split(' = ');return[a,b].flatMap((h,s)=>h.split(' ').map(w=>({c:parseInt(w),x:/x/.test(w),s}))).filter(t=>t.c)};
function load(){id=0;T=raw();T.forEach(t=>t.k=id++);ask=null;fin=false;hist=[eqn()];say(`<p>Ta muốn <b>ẩn ở vế trái, số ở vế phải</b>.</p><p>Bấm vào một hạng tử cần chuyển vế.</p>`);upd()}
const wrong=t=>t.x?t.s===1:t.s===0;
function hit(t){if(fin||ask)return;if(!wrong(t)){say(`<p><span class="no">${mono(t,1)} không cần chuyển.</span> Nó đã ở đúng vế ta muốn.</p>`);return}
  ask=t;say(`<p>Chuyển <b class="q">${mono(t)}</b> sang vế ${t.s?'trái':'phải'}. Sang đến nơi, nó được viết thế nào?</p>`);upd()}
function sign(ok){const t=ask,n={...t,c:-t.c};if(!ok){say(`<p><span class="no">Chưa đúng.</span> Muốn ${mono(t)} mất khỏi vế ${t.s?'phải':'trái'}, ta ${t.c>0?'trừ':'cộng'} ${mono({...t,c:Math.abs(t.c)},1)} ở <b>cả hai vế</b>. Vậy vế kia xuất hiện gì?</p>`);return}
  T=T.filter(q=>q!==t);T.push({...n,s:1-t.s});ask=null;const w=T.some(wrong);hist.push(eqn());
  say(`<p><span class="ok">Đúng, chuyển vế thì đổi dấu.</span> ${w?'Còn hạng tử nào cần chuyển vế không?':'Ẩn và số đã ở hai vế riêng. Bấm “Thu gọn”.'}</p>`);upd()}
function merge(){const a=side(0).reduce((s,t)=>s+t.c,0),b=side(1).reduce((s,t)=>s+t.c,0);T=[{c:a,x:true,s:0,k:'a'},{c:b,x:false,s:1,k:'b'}];hist.push(`${mono(T[0],1)} = ${neg(b)}`);say(`<p>Còn <b class="q">${mono(T[0],1)} = ${neg(b)}</b>. Làm gì ở cả hai vế để được ${X}?</p>`);upd()}
function last(ok){const a=T[0].c,b=T[1].c;if(!ok){say(`<p><span class="no">Chưa được.</span> ${neg(a)===M+'1'?M+X:mono(T[0],1)} nghĩa là ${neg(a)} <b>nhân</b> ${X}, nên ${a>0?'trừ đi':'cộng thêm'} ${Math.abs(a)} không làm mất hệ số.</p>`);return}
  const r=b/a,R=raw(),val=s=>R.filter(t=>t.s===s).reduce((z,t)=>z+t.c*(t.x?r:1),0);fin=true;T=[{c:1,x:true,s:0,k:'a'},{c:r,x:false,s:1,k:'b'}];hist.push(`${X} = ${neg(r)}`);
  say(`<p><span class="ok">Nghiệm là <span class="q">${X} = ${neg(r)}</span>.</span> Thử lại: thay ${X} = ${neg(r)} vào phương trình đầu, vế trái bằng ${neg(val(0))}, vế phải bằng ${neg(val(1))}.</p>`);nx.textContent=i===D.length-1?'Làm lại từ đầu':'Phương trình khác';upd()}
const o1=button('',()=>o1.f()),o2=button('',()=>o2.f()),mg=button('Thu gọn',merge,true),re=button('Làm lại',()=>load()),nx=button('',()=>{i=(i+1)%D.length;load()},true);[o1,o2].forEach(b=>{b.style.minWidth='92px';b.classList.add('q')});
function upd(){const two=T.length===2&&T[0].k==='a'&&!fin,sep=!T.some(wrong)&&!two&&!fin;mg.hidden=!sep;o1.hidden=o2.hidden=!(ask||two);nx.hidden=!fin;re.hidden=!!ask||two;
  if(ask){const t=ask,a=[mono(t),()=>sign(0)],b=[mono({...t,c:-t.c}),()=>sign(1)],[p,q]=t.k%2?[a,b]:[b,a];o1.innerHTML=p[0];o1.f=p[1];o2.innerHTML=q[0];o2.f=q[1]}
  if(two){const a=T[0].c,p=[`Chia cho ${par(a)}`,()=>last(1)],q=[a>0?`Trừ đi ${a}`:`Cộng ${-a}`,()=>last(0)],[g,h]=i%2?[p,q]:[q,p];o1.innerHTML=g[0];o1.f=g[1];o2.innerHTML=h[0];o2.f=h[1]}redraw()}
start((W,H)=>{if(!T)return;const sm=W<480,f=sm?21:28,h=sm?48:58,g=sm?5:10,n=hist.length-1,lh=sm?24:27,y=Math.min(H-h-14,Math.max(lh*n+16,H*.42)),wd=t=>Math.max(h*.9,mono(t).replace(/<[^>]+>/g,'').length*f*.58+(sm?14:22));
  hist.slice(0,-1).forEach((t,k)=>put('h'+k,{x:0,y:y-14-(n-k)*lh,w:W,h:lh,t:`<span class="q">${t}</span>`,s:`font-size:${sm?16:18}px;color:${C.mut}`}));
  const sw=s=>side(s).reduce((a,t)=>a+wd(t)+g,-g)+(side(s).length?0:g+40),ex=(W+sw(0)-sw(1))/2;
  put('eq',{x:ex-15,y,w:30,h,t:'=',s:`font-size:${f+6}px;font-weight:650`});
  [0,1].forEach(s=>{const L=side(s),ws=L.map(wd),tot=ws.reduce((a,b)=>a+b+g,-g);let x=s?ex+20:ex-20-tot;if(!L.length)put('z'+s,{x:s?ex+20:ex-60,y,w:40,h,t:'0',s:`font-size:${f}px;font-weight:600`});
    L.forEach((t,k)=>{const on=ask===t;put('t'+t.k,{x,y,w:ws[k],h,t:`<span>${mono(t,!k)}</span>`,on:fin||T[0].k==='a'?null:()=>hit(t),l:mono(t,1).replace(/<[^>]+>/g,''),s:`font-size:${f}px;font-weight:600;border-radius:10px;border:2px ${on?'dashed':'solid'} ${on?C.org:t.x?C.blue:'#94a3b8'};background:${on?'#fdf0dc':t.x?'#eef3fd':'#fff'}`});x+=ws[k]+g})})});load();
