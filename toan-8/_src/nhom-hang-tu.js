/*{"title":"Nhóm hạng tử: ghép với hạng tử nào?","height":400,"out":72}*/
const D=['1x2 +3x +3y +1xy','1xy +10 -5x -2y','1x2 -4x -1xy +4y','1x3 +2 +2x2 +1x','3xy -6x -2 +1y'];
// đơn thức: {c, e:{x,y}}
const parse=s=>s.split(' ').map(t=>{const m=t.match(/^([+-]?\d+)(?:x(\d*))?(?:y(\d*))?$/),h=/x/.test(t),k=/y/.test(t);return{c:+m[1],x:h?+(m[2]||1):0,y:k?+(m[3]||1):0}});
const v1=(n,k)=>k?`<i>${n}</i>${k>1?`<sup>${k}</sup>`:''}`:'',mono=(t,f)=>(t.c<0?M:f?'':'+')+(Math.abs(t.c)===1&&(t.x||t.y)?'':Math.abs(t.c))+v1('x',t.x)+v1('y',t.y),expr=T=>T.map((t,i)=>{const s=mono(t,!i);return i?` ${s[0]} ${s.slice(1)}`:s}).join('');
const eq=(a,b,s=1)=>a.c===s*b.c&&a.x===b.x&&a.y===b.y,one=g=>Math.abs(g.c)===1&&!g.x&&!g.y;
// đặt nhân tử chung của hai hạng tử; hạng tử đầu trong ngoặc mang dấu cộng
function fac([p,q]){const g={c:gcd(Math.abs(p.c),Math.abs(q.c))*Math.sign(p.c),x:Math.min(p.x,q.x),y:Math.min(p.y,q.y)};return{g,r:[p,q].map(t=>({c:t.c/g.c,x:t.x-g.x,y:t.y-g.y}))}}
// nhóm hạng tử đầu với hạng tử thứ j
function grp(T,j){const a=[T[0],T[j]],b=T.filter((_,k)=>k&&k!==j),A=fac(a),B=fac(b);let ok=A.r.every(t=>B.r.some(s=>eq(t,s))),flip=false;
  if(!ok&&A.r.every(t=>B.r.some(s=>eq(t,s,-1)))){ok=flip=true;B.g.c*=-1;B.r=B.r.map(t=>({...t,c:-t.c}))}
  if(ok)B.r=A.r;return{a,b,A,B,ok,flip}}
const par_=T=>`(${expr(T)})`,fx=({g,r},f)=>{const s=one(g)?(g.c<0?M:f?'':'+'):mono(g,f);return(f?s:` ${s[0]} ${s.slice(1)}`)+(one(g)&&0?'':par_(r))};
let i=clamp((+Q.get('c')||1)-1,0,D.length-1),T,pick,good;
function load(){T=parse(D[i]);pick=null;good=new Set;upd()}
function go(j){pick=j;if(grp(T,j).ok)good.add(j);upd()}
function upd(){nx.hidden=good.size<2;nx.textContent=i===D.length-1?'Làm lại từ đầu':'Đa thức khác';const f=`<b class="q">${mono(T[0],1)}</b>`;
  if(pick==null)say(`<p>Bốn hạng tử này không có nhân tử chung. Nhóm ${f} với hạng tử nào thì phân tích được?</p><p><b>Bấm vào một hạng tử để thử.</b></p>`);
  else{const r=grp(T,pick);say(r.ok?`<p><span class="ok">Được!</span> Hai nhóm có nhân tử chung <b class="q">${par_(r.A.r)}</b>.</p><p>${good.size<2?`Còn một cách nhóm khác cũng được. Em tìm thử xem.`:'Hai cách nhóm khác nhau nhưng cho cùng một kết quả.'}</p>`:`<p><span class="no">Chưa phân tích được.</span> Hai nhóm không có nhân tử chung.</p><p>Hãy thử ghép ${f} với hạng tử khác.</p>`)}redraw()}
button('Làm lại',()=>load());const nx=button('',()=>{i=(i+1)%D.length;load()},true);
start((W,H)=>{if(!T)return;const f=W<480?20:25,h=W<480?46:54,g=W<480?8:14,wd=t=>Math.max(h,mono(t).replace(/<[^>]+>/g,'').length*f*.58+20),tot=T.reduce((s,t)=>s+wd(t)+g,-g);let x=(W-tot)/2;
  T.forEach((t,j)=>{const mine=j===0||j===pick,on=pick!=null;put('t'+j,{x,y:8,w:wd(t),h,t:`<span>${mono(t,!j)}</span>`,on:j?()=>go(j):null,l:'ghép với '+mono(t,1).replace(/<[^>]+>/g,''),s:`font-size:${f}px;font-weight:600;border-radius:10px;border:2px ${j?'solid':'dashed'} ${mine?C.blue:on?C.org:'#aeb8c7'};background:${mine?'#dbe6fe':on?'#fdf0dc':'#fff'}`});x+=wd(t)+g});
  if(pick==null)return;const r=grp(T,pick),sg=r.b[0].c<0?{s:M,b:r.b.map(t=>({...t,c:-t.c}))}:{s:'+',b:r.b};
  const L=[`(${expr(r.a)}) ${sg.s} (${expr(sg.b)})`,`= ${fx(r.A,1)}${fx(r.B)}`];if(one(r.A.g)&&one(r.B.g)&&!r.ok)L.pop();if(r.ok)L.push(`= <b style="color:${C.green}">${par_([r.A.g,r.B.g])}${par_(r.A.r)}</b>`);else L.push(`<span style="color:${C.red}">Không có nhân tử chung nên dừng ở đây.</span>`);
  const lh=Math.min(48,(H-h-16)/3);L.forEach((t,k)=>put('l'+k+pick,{x:0,y:h+18+k*lh,w:W,h:lh,t:`<span class="q">${t}</span>`,s:`font-size:${k===L.length-1&&!r.ok?16:W<480?18:22}px`}))});load();
