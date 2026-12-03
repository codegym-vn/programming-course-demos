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
function range(label,min,max,val,cb,fmt=neg,step=1){const r=document.createElement('input');Object.assign(r,{type:'range',min,max,step});r.value=val;const d=field(label,r,'r'),up=()=>{d.lab.innerHTML=`${label}: <b style="color:var(--ink)">${fmt(+r.value)}</b>`;r.setAttribute('aria-valuetext',fmt(+r.value))};r.oninput=()=>{up();cb(+r.value)};r.put=v=>{r.value=v;up()};up();return r}
function button(text,cb,prim){const b=document.createElement('button');b.type='button';b.className='b'+(prim?' p':'');b.innerHTML=text;b.onclick=cb;ctl.append(b);return b}
// draw(W,H) gọi put(khoá, {x,y,w,h,t,s,on}) cho từng mảnh; mảnh không được gọi lại sẽ biến mất.
const tiles=new Map();let seen,svg='',drawFn;
function put(k,o){let e=tiles.get(k);const tag=o.on?'BUTTON':'DIV';if(e&&(e.tagName!==tag)){e.remove();e=null}
  if(!e){e=document.createElement(tag);if(o.on)e.type='button';stage.append(e);tiles.set(k,e)}
  seen.add(k);e.className='t '+(o.c||'');e.style.cssText=`transform:translate(${o.x}px,${o.y}px);width:${o.w}px;height:${o.h}px;${o.s||''}`;
  const t=o.t==null?'':''+o.t;if(e.txt!==t)e.innerHTML=e.txt=t;e.onclick=o.on||null;if(o.l)e.setAttribute('aria-label',o.l);return e}
function ln(x1,y1,x2,y2,c='#94a3b8',w=2,d=''){svg+=`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}" stroke-linecap="round" fill="none"/>`}
function redraw(){const W=stage.clientWidth,H=stage.clientHeight;if(W<50||!drawFn)return;seen=new Set;svg='';grips=[];clipN=0;drawFn(W,H);stage.querySelector('svg').innerHTML=svg;
  for(const[k,e]of tiles)if(!seen.has(k)){tiles.delete(k);e.classList.add('gone');e.onclick=null;setTimeout(()=>e.remove(),380)}}
function start(f){stage.insertAdjacentHTML('afterbegin','<svg aria-hidden="true"></svg>');drawFn=f;new ResizeObserver(redraw).observe(stage);redraw()}
// n chấm xếp vào các hộp b chấm trong bề rộng w. Trả vị trí chấm, khung hộp và chiều cao.
function pack(n,b,w,s){const bw=b*s+8,bh=s+8,g=6,per=Math.max(1,Math.floor((w+g)/(bw+g))),dots=[],frames=[];for(let i=0;i<n;i++){const k=Math.floor(i/b),x=k%per*(bw+g),y=Math.floor(k/per)*(bh+g);if(i%b===0)frames.push({x,y,w:bw,h:bh,full:n-i>=b});dots.push({x:x+4+i%b*s,y:y+4,full:(k+1)*b<=n})}return{dots,frames,h:Math.ceil(Math.ceil(n/b)/per)*(bh+g)}}
// ---- HÌNH VẼ SVG: mọi hàm dưới đây gọi BÊN TRONG draw(W,H) của start(); toạ độ px trừ khi ghi khác ----
const vn=(x,d=2)=>{const s=(+x.toFixed(d)+0).toString();return(s[0]==='-'?M+s.slice(1):s).replace('.',',')};
const frac=(a,b)=>`<span class="fr"><span>${a}</span><span>${b}</span></span>`;
const C={blue:'#1d4ed8',red:'#b91c1c',green:'#15803d',org:'#b45309',vio:'#6d28d9',ink:'#1f2937',mut:'#526074',line:'#94a3b8'};
// chữ có chỉ số: 'A_1', 'x^2', 'S_{ABC}'. o: {c màu, s cỡ, a:'start|middle|end', w độ đậm, i:true nghiêng}
function txt(x,y,t,o={}){const s=o.s||15,k=(''+t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/([_^])(\{[^}]*\}|.)/g,(_,q,v)=>{v=v.replace(/[{}]/g,'');const d=q==='_'?s*.28:-s*.38;return`<tspan dy="${d}" font-size="${s*.72}">${v}</tspan><tspan dy="${-d}">​</tspan>`});
  svg+=`<text x="${x}" y="${y}" font-size="${s}" font-weight="${o.w||600}" ${o.i?'font-style="italic"':''} fill="${o.c||C.ink}" stroke="#fff" stroke-width="4" stroke-linejoin="round" paint-order="stroke" text-anchor="${o.a||'middle'}" dominant-baseline="central">${k}</text>`}
function poly(p,o={}){svg+=`<path d="M${p.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L')}${o.open?'':'Z'}" fill="${o.f||'none'}" fill-opacity="${o.fo??1}" stroke="${o.c||C.line}" stroke-width="${o.w??2}" stroke-dasharray="${o.d||''}" stroke-linejoin="round" stroke-linecap="round"/>`}
function dot(x,y,c=C.ink,r=4.5){svg+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#fff" stroke-width="1.5"/>`}
function circ(x,y,r,o={}){svg+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${o.f||'none'}" fill-opacity="${o.fo??1}" stroke="${o.c||C.line}" stroke-width="${o.w??2}" stroke-dasharray="${o.d||''}"/>`}
function arrow(x1,y1,x2,y2,c=C.ink,w=2.5){const a=Math.atan2(y2-y1,x2-x1),h=6+w*2,L=Math.hypot(x2-x1,y2-y1);if(L<2)return;ln(x1,y1,x2-Math.cos(a)*h*.8,y2-Math.sin(a)*h*.8,c,w);svg+=`<path d="M${x2} ${y2}L${x2-h*Math.cos(a-.42)} ${y2-h*Math.sin(a-.42)}L${x2-h*Math.cos(a+.42)} ${y2-h*Math.sin(a+.42)}Z" fill="${c}"/>`}
// cung góc tại đỉnh B của góc ABC (điểm px); vuông thì vẽ ô vuông. Trả số đo (độ).
function angle(A,B,D,o={}){const r=o.r||22,a=Math.atan2(A[1]-B[1],A[0]-B[0]),b=Math.atan2(D[1]-B[1],D[0]-B[0]);let t=b-a;while(t>Math.PI)t-=2*Math.PI;while(t<-Math.PI)t+=2*Math.PI;const P=(u,k=1)=>[B[0]+r*k*Math.cos(u),B[1]+r*k*Math.sin(u)],deg=Math.abs(t)*180/Math.PI;
  if(Math.abs(deg-90)<.05){const p=P(a,.65),q=P(b,.65);poly([p,[p[0]+q[0]-B[0],p[1]+q[1]-B[1]],q],{open:1,c:o.c||C.org,w:2})}
  else{const p=P(a),q=P(b);svg+=`<path d="M${p}A${r} ${r} 0 0 ${t>0?1:0} ${q}" fill="none" stroke="${o.c||C.org}" stroke-width="2"/>`}
  if(o.t!=null){const m=P(a+t/2,1.75);txt(m[0],m[1],o.t,{c:o.c||C.org,s:o.s||14})}return deg}
// Hệ toạ độ Oxy. o: {x:[min,max], y:[min,max], eq:true (cùng đơn vị hai trục), sx,sy bước chia, box:[x,y,w,h], xl,yl tên trục, grid:false, num:false}
// Trả {X,Y đổi giá trị->px; ix,iy ngược lại; u px/đơn vị; fn(f,màu,{d,w,from,to}) vẽ đồ thị (tự ngắt ở tiệm cận, cắt theo khung); clip(fnVẽ)}
let clipN=0;function plane(W,H,o){let[bx,by,bw,bh]=o.box||[8,12,W-20,H-20],[xa,xb]=o.x,[ya,yb]=o.y;
  if(o.eq){const k=Math.min(bw/(xb-xa),bh/(yb-ya)),ex=(bw/k-(xb-xa))/2,ey=(bh/k-(yb-ya))/2;xa-=ex;xb+=ex;ya-=ey;yb+=ey}
  const kx=bw/(xb-xa),ky=bh/(yb-ya),X=v=>bx+(v-xa)*kx,Y=v=>by+bh-(v-ya)*ky,nice=(k,m)=>{for(const s of[.1,.2,.5,1,2,5,10,20,50,100,200,500,1000,2000,5000,1e4])if(s*k>=m)return s;return 1e5},sx=o.sx||nice(kx,30),sy=o.sy||(o.eq?sx:nice(ky,26)),x0=X(clamp(0,xa,xb)),y0=Y(clamp(0,ya,yb));
  const lab=s=>Math.max(0,-Math.floor(Math.log10(s)+1e-9));
  for(let v=Math.ceil(xa/sx)*sx;v<=xb+1e-9;v+=sx){if(o.grid!==false)ln(X(v),by,X(v),by+bh,'#e8ecf2',1);if(o.num!==false&&Math.abs(v)>1e-9&&X(v)<bx+bw-14)txt(X(v),Math.min(y0+12,by+bh-2),vn(v,lab(sx)),{s:12,c:C.mut,w:500})}
  for(let v=Math.ceil(ya/sy)*sy;v<=yb+1e-9;v+=sy){if(o.grid!==false)ln(bx,Y(v),bx+bw,Y(v),'#e8ecf2',1);if(o.num!==false&&Math.abs(v)>1e-9&&Y(v)>by+12)txt(Math.max(x0-6,bx+22),Y(v),vn(v,lab(sy)),{s:12,c:C.mut,w:500,a:'end'})}
  arrow(bx,y0,bx+bw+6,y0,C.mut,1.5);arrow(x0,by+bh,x0,by-6,C.mut,1.5);txt(bx+bw-2,y0-13,o.xl||'x',{i:!o.xl,s:15,a:'end'});txt(x0+10,by+2,o.yl||'y',{i:!o.yl,s:15,a:'start'});if(xa<0&&ya<0)txt(x0-9,y0+12,'O',{s:13});
  const clip=f=>{const id='cl'+clipN++;svg+=`<clipPath id="${id}"><rect x="${bx}" y="${by}" width="${bw}" height="${bh}"/></clipPath><g clip-path="url(#${id})">`;f();svg+='</g>'};
  return{X,Y,ix:p=>xa+(p-bx)/kx,iy:p=>ya+(by+bh-p)/ky,u:kx,xa,xb,ya,yb,clip,fn(f,c=C.blue,q={}){const a=Math.max(xa,q.from??xa),b=Math.min(xb,q.to??xb),n=Math.max(60,Math.round((b-a)*kx/1.5));let d='',pen=0,py=0;for(let i=0;i<=n;i++){const x=a+(b-a)*i/n,y=f(x);if(!isFinite(y)){pen=0;continue}const p=clamp(Y(y),-3e3,H+3e3);if(pen&&Math.abs(p-py)>H*1.5&&(p-by)*(py-by)<0)pen=0;d+=(pen?'L':'M')+X(x).toFixed(1)+' '+p.toFixed(1);pen=1;py=p}
    clip(()=>svg+=`<path d="${d}" fill="none" stroke="${c}" stroke-width="${q.w||2.6}" stroke-dasharray="${q.d||''}" stroke-linejoin="round"/>`)}}}
// Điểm kéo được: vẽ bằng grip(x,y,(px,py)=>{...cập nhật biến; upd()}, màu). Luôn kèm thanh trượt hoặc nút làm được việc tương tự.
let grips=[];function grip(x,y,on,c=C.blue){grips.push({x,y,on});svg+=`<circle cx="${x}" cy="${y}" r="13" fill="${c}" fill-opacity=".16"/><circle cx="${x}" cy="${y}" r="6.5" fill="${c}" stroke="#fff" stroke-width="2"/>`}
// 3D: cam.yaw, cam.pitch (rad). pr3([x,y,z],tỉ lệ,cx,cy) -> [px,py,độ sâu]; z hướng lên. orbit(): kéo nền để xoay (gọi 1 lần ngoài draw).
const cam={yaw:-.5,pitch:.32,on:false};function orbit(){cam.on=true;stage.classList.add('drag')}
function pr3(v,s,cx,cy){const a=Math.cos(cam.yaw),b=Math.sin(cam.yaw),x=v[0]*a-v[1]*b,y=v[0]*b+v[1]*a,p=Math.cos(cam.pitch),q=Math.sin(cam.pitch);return[cx+x*s,cy-(v[2]*p+y*q)*s,y*p-v[2]*q]}
// Khối đa diện lồi: V đỉnh, F mặt (chỉ số đỉnh theo vòng). Cạnh khuất vẽ nét đứt. Trả mảng điểm px của V.
function solid(V,F,s,cx,cy,o={}){const P=V.map(v=>pr3(v,s,cx,cy)),G=V.reduce((a,v)=>a.map((t,i)=>t+v[i]/V.length),[0,0,0]),E={};
  F.forEach(f=>{const[a,b,c]=f.map(i=>V[i]),u=b.map((t,i)=>t-a[i]),w=c.map((t,i)=>t-a[i]);let n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];if(n.reduce((t,k,i)=>t+k*(a[i]-G[i]),0)<0)n=n.map(k=>-k);const front=pr3(n,1,0,0)[2]<0;if(front&&o.f)poly(f.map(i=>P[i]),{f:o.f,fo:o.fo??.14,c:'none',w:0});f.forEach((i,k)=>{const j=f[(k+1)%f.length],e=[Math.min(i,j),Math.max(i,j)];E[e]=E[e]||front})});
  for(const e in E){const[i,j]=e.split(',').map(Number);ln(P[i][0],P[i][1],P[j][0],P[j][1],o.c||C.ink,E[e]?2.2:1.5,E[e]?'':'5 5')}return P}
{let h=null,q=null;const at=e=>{const r=stage.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]},near=(x,y)=>grips.filter(g=>Math.hypot(g.x-x,g.y-y)<26).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0];
  stage.addEventListener('touchstart',e=>{const t=at(e.touches[0]);if(near(...t))e.preventDefault()},{passive:false});
  stage.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;const p=at(e),g=near(...p);if(g)h=grips.indexOf(g);else if(cam.on)q=p;else return;stage.setPointerCapture(e.pointerId);stage.classList.add('on')});
  stage.addEventListener('pointermove',e=>{const p=at(e);if(h!=null&&grips[h])grips[h].on(...p);else if(q){cam.yaw+=(p[0]-q[0])*.01;cam.pitch=clamp(cam.pitch+(p[1]-q[1])*.008,-.2,1.5);q=p;redraw()}else stage.style.cursor=near(...p)?'grab':''});
  for(const n of['pointerup','pointercancel'])stage.addEventListener(n,()=>{h=q=null;stage.classList.remove('on')})}
// Chạy hoạt cảnh: anim(ms, t=>{...0..1; upd()}, xong). Gọi lại thì huỷ lượt trước. Máy đặt giảm chuyển động: nhảy thẳng tới cuối.
let rafId;function anim(ms,f,end){cancelAnimationFrame(rafId);if(matchMedia('(prefers-reduced-motion: reduce)').matches){f(1);end&&end();return}const t0=performance.now();(function g(){const t=clamp((performance.now()-t0)/ms,0,1);f(t);if(t<1)rafId=requestAnimationFrame(g);else end&&end()})()}
