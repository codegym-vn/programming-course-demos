/*{"title":"Gộp các hạng tử đồng dạng","height":390,"out":72}*/
// m=thu: thu gọn một đa thức; m=ngoac: bỏ dấu ngoặc (đổi dấu) rồi thu gọn. Hạng tử: 'hệ số phầnbiến', phần biến dạng x2y.
const tru=Q.get('m')==='ngoac';
const D=tru?[['3x2 +2xy','-','1x2 -5xy +4'],['4x2y -3x +1','+','-1x2y +5x -6'],['2xy2 -7y','-','-3xy2 +2y -5'],['5x2 -2xy +3y2','-','5x2 -4xy -1y2']]
 :[['3x2y +2xy -1x2y +5xy'],['4xy2 -3x2y +1xy2 +1x2y -6'],['2x3y +5xy -2x3y +1x2 -3xy'],['-1x2y2 +6xy2 +3x2y2 -2x2y2 -1xy2 +4']];
const parse=(s,g)=>s.split(' ').map(t=>{const m=t.match(/^([+-]?\d+)(.*)$/);return{c:+m[1],v:m[2],g}}),deg=v=>(v.match(/[a-z]\d*/g)||[]).reduce((s,f)=>s+(+f.slice(1)||1),0);
const vr=v=>v.replace(/([a-z])(\d*)/g,(_,x,n)=>`<i>${x}</i>${n?`<sup>${n}</sup>`:''}`),mono=(t,first)=>(t.c<0?M:first?'':'+')+(Math.abs(t.c)===1&&t.v?'':Math.abs(t.c))+vr(t.v),expr=T=>T.length?T.map((t,i)=>{const s=mono(t,!i);return i?` ${s[0]} ${s.slice(1)}`:s}).join(''):'0';
let i=clamp((+Q.get('c')||1)-1,0,D.length-1),T,sel,br,bad=null,top0,id;
function load(){const[a,o,b]=D[i];id=0;T=[...parse(a,0),...(b?parse(b,1):[])];T.forEach(t=>t.k=id++);br=b?o:'';sel=null;top0=b?`(${expr(parse(a))}) ${o==='-'?M:'+'} (${expr(parse(b))})`:expr(T);bo.hidden=!br;nx.hidden=true;
  say(br?`<p>Trước ngoặc có dấu <b>${br==='-'?M:'+'}</b>. Trong ngoặc, hạng tử nào phải đổi dấu?</p><p>Bấm vào hạng tử để đổi dấu, rồi bấm “Bỏ dấu ngoặc”.</p>`:`<p><b>Bấm lần lượt hai hạng tử đồng dạng</b> để gộp chúng lại.</p>`);redraw()}
const same=()=>T.some((t,x)=>T.some((s,y)=>y>x&&s.v===t.v));
function done(){const d=T.length?Math.max(...T.map(t=>deg(t.v))):0,d0=Math.max(...D[i].filter(s=>s.length>1).flatMap(s=>parse(s)).map(t=>deg(t.v)));nx.textContent=i===D.length-1?'Làm lại từ đầu':'Câu tiếp theo';nx.hidden=false;
  return`<p><span class="ok">Đã thu gọn:</span> <b class="q">${expr(T)}</b></p><p>Đa thức có bậc ${d}${d<d0?`, không phải ${d0}, vì các hạng tử bậc ${d0} đã triệt tiêu`:''}.</p>`}
function undo(){const b0=parse(D[i][2]);const ts=T.filter(t=>t.g),need=br==='-'?-1:1,w=ts.find((t,x)=>t.c!==need*b0[x].c);
  if(w){bad=w.k;say(`<p><span class="no">Dấu của ${vr(w.v)||'hạng tử '+Math.abs(w.c)} chưa đúng.</span> ${need<0?'Dấu − đứng trước ngoặc làm <b>mọi</b> hạng tử trong ngoặc đổi dấu.':'Dấu + đứng trước ngoặc thì giữ nguyên dấu của mọi hạng tử.'}</p>`);redraw();bad=null;return}
  br='';T.forEach(t=>t.g=0);bo.hidden=true;say(`<p><span class="ok">Đã bỏ dấu ngoặc đúng.</span> Giờ bấm lần lượt hai hạng tử đồng dạng để gộp.</p>`);redraw()}
function hit(t){if(br){if(!t.g)return;t.c=-t.c;return redraw()}
  if(sel===t){sel=null;return redraw()}if(!sel){sel=t;say(`<p>Hạng tử nào có cùng phần biến với <b class="q">${mono(t,1)}</b>?</p>`);return redraw()}
  const a=sel,b=t;sel=null;if(a.v!==b.v){bad=b.k;const va=a.v.replace(/\d/g,''),vb=b.v.replace(/\d/g,'');say(`<p><span class="no">Không gộp được.</span> ${!a.v||!b.v?'Một hạng tử có biến, hạng tử kia chỉ là số.':va===vb?`Phần biến <span class="q">${vr(a.v)}</span> và <span class="q">${vr(b.v)}</span> khác nhau ở số mũ.`:`Phần biến <span class="q">${vr(a.v)}</span> và <span class="q">${vr(b.v)}</span> không có cùng các biến.`}</p>`);redraw();bad=null;return}
  const s=`${mono(a,1)} ${mono(b)[0]} ${mono(b).slice(1)}`;a.c+=b.c;T=T.filter(x=>x!==b&&x.c);say(same()?`<p><span class="ok">Đúng:</span> <span class="q">${s} = <b>${a.c?mono(a,1):0}</b></span>. ${a.c?'Cộng hệ số, giữ nguyên phần biến.':'Hai hạng tử triệt tiêu nhau.'} Còn cặp nào nữa không?</p>`:done());redraw()}
const bo=button('Bỏ dấu ngoặc',undo,true),re=button('Làm lại',()=>load()),nx=button('',()=>{i=(i+1)%D.length;load()},true);
start((W,H)=>{if(!T)return;const f=W<480?20:25,h=W<480?46:54,g=W<480?8:12;put('top',{x:0,y:2,w:W,h:28,t:`<span class="q">${top0}</span>`,s:`font-size:${W<480?15:18}px;color:${C.mut}`});
  const wd=t=>Math.max(h,(t.c<0||1)*f*.6+(Math.abs(t.c)===1&&t.v?0:f*.6)+t.v.length*f*.54+20);
  const flow=(ts,lead)=>{const L=[[]];let x=0;const mx=W-lead*2;ts.forEach(t=>{const w=wd(t);if(x+w>mx&&x){L.push([]);x=0}L[L.length-1].push(t);x+=w+g});return L};
  const rows=br?[flow(T.filter(t=>!t.g),0),flow(T.filter(t=>t.g),34)]:[flow(T,0)],n=rows.flat().length,gap=br?30:0,tot=n*(h+g)-g+gap;let y=34+(H-34-tot)/2;
  rows.forEach((L,r)=>{const y0=y;L.forEach(l=>{const w=l.reduce((s,t)=>s+wd(t)+g,-g);let x=(W-w)/2;l.forEach((t,j)=>{const e=put('t'+t.k,{x,y,w:wd(t),h,t:`<span>${mono(t,!r&&l===L[0]&&!j)}</span>`,on:br&&!t.g?null:()=>hit(t),l:mono(t).replace(/<[^>]+>/g,''),s:`font-size:${f}px;font-weight:600;border-radius:10px;border:2px solid ${sel===t?C.blue:t.g?C.org:'#aeb8c7'};background:${sel===t?'#dbe6fe':'#fff'};${sel===t?'box-shadow:0 0 0 2px '+C.blue:''}`});if(bad===t.k){e.classList.add('bad')}x+=wd(t)+g});
      if(br&&r){const x0=(W-w)/2;if(l===L[0]){put('op',{x:x0-44,y,w:40,h,t:(br==='-'?M:'+')+' (',s:`font-size:${f+6}px;color:${C.org};font-weight:700`})}if(l===L[L.length-1])put('cl',{x:x0+w+2,y,w:16,h,t:')',s:`font-size:${f+6}px;color:${C.org};font-weight:700`})}
      y+=h+g});y+=gap})});load();
