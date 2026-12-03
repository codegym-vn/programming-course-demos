// Khung chung: lời nhắn, bộ điều khiển, và các mảnh (tile) tự trượt tới vị trí mới.
const $=id=>document.getElementById(id),ctl=$('ctl'),stage=$('stage'),Q=new URLSearchParams(location.search);
const M='−',neg=n=>n<0?M+-n:''+n,par=n=>n<0?`(${M}${-n})`:''+n,clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const gcd=(a,b)=>b?gcd(b,a%b):a,factors=n=>{const r=[];for(let p=2;p*p<=n;p++)while(n%p===0){r.push(p);n/=p}if(n>1)r.push(n);return r};
// [2,2,3] -> 2² · 3
const powers=f=>{const m={};[...f].sort((a,b)=>a-b).forEach(p=>m[p]=(m[p]||0)+1);return Object.entries(m).map(([p,e])=>p+(e>1?`<sup>${e}</sup>`:'')).join(' · ')||'1'};
let said='';function say(h){if(h!==said)$('out').innerHTML=said=h}
function field(label,el,cls){const r=/SELECT|INPUT/.test(el.tagName),d=document.createElement(r?'label':'div');d.className='f '+(cls||'');const s=document.createElement('span');s.textContent=label;if(label)d.append(s);if(!r){el.setAttribute('role','group');el.setAttribute('aria-label',label)}d.append(el);d.lab=s;ctl.append(d);return d}
function select(label,opts,val,cb){const s=document.createElement('select');for(const[v,t]of opts)s.add(new Option(t,v,false,v==val));s.onchange=()=>cb(s.value);s.box=field(label,s);return s}
function seg(label,opts,val,cb){const w=document.createElement('div');w.className='seg';const bs=opts.map(([v,t])=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>{w.set(v);cb(v)};b.v=v;w.append(b);return b});w.set=v=>bs.forEach(b=>b.setAttribute('aria-pressed',b.v===v));w.set(val);w.box=field(label,w);return w}
function range(label,min,max,val,cb,fmt=neg){const r=document.createElement('input');Object.assign(r,{type:'range',min,max,step:1});r.value=val;const d=field(label,r,'r'),up=()=>{d.lab.innerHTML=`${label}: <b style="color:var(--ink)">${fmt(+r.value)}</b>`;r.setAttribute('aria-valuetext',fmt(+r.value))};r.oninput=()=>{up();cb(+r.value)};r.put=v=>{r.value=v;up()};up();return r}
function button(text,cb,prim){const b=document.createElement('button');b.type='button';b.className='b'+(prim?' p':'');b.innerHTML=text;b.onclick=cb;ctl.append(b);return b}
// draw(W,H) gọi put(khoá, {x,y,w,h,t,s,on}) cho từng mảnh; mảnh không được gọi lại sẽ biến mất.
const tiles=new Map();let seen,svg='',drawFn;
function put(k,o){let e=tiles.get(k);const tag=o.on?'BUTTON':'DIV';if(e&&(e.tagName!==tag)){e.remove();e=null}
  if(!e){e=document.createElement(tag);if(o.on)e.type='button';stage.append(e);tiles.set(k,e)}
  seen.add(k);e.className='t '+(o.c||'');e.style.cssText=`transform:translate(${o.x}px,${o.y}px);width:${o.w}px;height:${o.h}px;${o.s||''}`;
  const t=o.t==null?'':''+o.t;if(e.txt!==t)e.innerHTML=e.txt=t;e.onclick=o.on||null;if(o.l)e.setAttribute('aria-label',o.l);return e}
function ln(x1,y1,x2,y2,c='#94a3b8',w=2,d=''){svg+=`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}" stroke-linecap="round" fill="none"/>`}
function redraw(){const W=stage.clientWidth,H=stage.clientHeight;if(W<50||!drawFn)return;seen=new Set;svg='';drawFn(W,H);stage.querySelector('svg').innerHTML=svg;
  for(const[k,e]of tiles)if(!seen.has(k)){tiles.delete(k);e.classList.add('gone');e.onclick=null;setTimeout(()=>e.remove(),380)}}
function start(f){stage.insertAdjacentHTML('afterbegin','<svg aria-hidden="true"></svg>');drawFn=f;new ResizeObserver(redraw).observe(stage);redraw()}
// n chấm xếp vào các hộp b chấm trong bề rộng w. Trả vị trí chấm, khung hộp và chiều cao.
function pack(n,b,w,s){const bw=b*s+8,bh=s+8,g=6,per=Math.max(1,Math.floor((w+g)/(bw+g))),dots=[],frames=[];for(let i=0;i<n;i++){const k=Math.floor(i/b),x=k%per*(bw+g),y=Math.floor(k/per)*(bh+g);if(i%b===0)frames.push({x,y,w:bw,h:bh,full:n-i>=b});dots.push({x:x+4+i%b*s,y:y+4,full:(k+1)*b<=n})}return{dots,frames,h:Math.ceil(Math.ceil(n/b)/per)*(bh+g)}}
