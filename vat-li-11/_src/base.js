// Khung chung: canvas tự co theo khung nhúng, nút tạm dừng, bộ điều khiển, hàm vẽ.
const $=id=>document.getElementById(id);
const K={ink:'#1f2937',mut:'#526074',line:'#475569',blue:'#2563eb',red:'#dc2626',green:'#15803d',vio:'#7c3aed',org:'#b45309',e:'#2563eb'};
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t),TAU=Math.PI*2;
const vn=(x,d)=>(x<0?'−':'')+Math.abs(x).toFixed(d).replace('.',',');
function rng(s){return()=>{s=(s*1664525+1013904223)%4294967296;return s/4294967296}}
let running=!matchMedia('(prefers-reduced-motion: reduce)').matches;
const ctl=$('ctl');
function field(label,el,cls){const d=document.createElement(el.tagName==='SELECT'||el.type==='range'?'label':'div');d.className='f '+(cls||'');
  if(label){const s=document.createElement('span');s.textContent=label;d.append(s);if(d.tagName==='DIV'){el.setAttribute('role','group');el.setAttribute('aria-label',label)}d.lab=s}
  d.append(el);ctl.append(d);return d}
function select(label,opts,val,cb){const s=document.createElement('select');for(const[v,t]of opts)s.add(new Option(t,v,false,v===val));s.onchange=()=>cb(s.value);field(label,s);return s}
function seg(label,opts,val,cb){const w=document.createElement('div');w.className='seg';const bs=opts.map(([v,t])=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>{w.set(v);cb(v)};b.v=v;w.append(b);return b});
  w.set=v=>bs.forEach(b=>b.setAttribute('aria-pressed',b.v===v));w.set(val);w.box=field(label,w);return w}
function range(label,min,max,step,val,fmt,cb){const r=document.createElement('input');Object.assign(r,{type:'range',min,max,step,value:val});const d=field(label,r,'r');
  const up=()=>{d.lab.textContent=label+': '+fmt(+r.value);r.setAttribute('aria-valuetext',fmt(+r.value))};r.oninput=()=>{up();cb(+r.value)};r.put=v=>{r.value=v;up()};up();return r}
function button(text,cb,prim){const b=document.createElement('button');b.type='button';b.className='b'+(prim?' p':'');b.textContent=text;b.onclick=cb;ctl.append(b);return b}
let said='';function say(h){if(h!==said)$('out').innerHTML=said=h}
// ---- vẽ ----
let g,U=1;
function T(s,x,y,o={}){g.font=`${o.w||500} ${Math.max(o.min||12,(o.s||14)*U)}px system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif`;g.textAlign=o.a||'center';g.textBaseline='middle';
  if(o.halo){g.lineWidth=4;g.lineJoin='round';g.strokeStyle=o.halo===true?'#fff':o.halo;g.strokeText(s,x,y)}g.fillStyle=o.c||K.ink;g.fillText(s,x,y);return g.measureText(s).width}
function ball(x,y,r,fill,label,tc,st){g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=fill;g.fill();g.lineWidth=1.4;g.strokeStyle=st||'rgba(31,41,55,.65)';g.stroke();
  if(label){let f=r*.95;g.textAlign='center';g.textBaseline='middle';const F=()=>g.font=`700 ${f}px system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif`;F();const w=g.measureText(label).width;if(w>r*1.75){f*=r*1.75/w;F()}g.fillStyle=tc||K.ink;g.fillText(label,x,y+.5)}}
function line(p,c,w,dash){g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.strokeStyle=c||K.line;g.lineWidth=w||2;g.lineJoin=g.lineCap='round';g.setLineDash(dash||[]);g.stroke();g.setLineDash([])}
function arrow(x1,y1,x2,y2,c,w=2.5){const a=Math.atan2(y2-y1,x2-x1),h=5+w*2;line([[x1,y1],[x2-Math.cos(a)*h*.7,y2-Math.sin(a)*h*.7]],c,w);g.beginPath();g.moveTo(x2,y2);g.lineTo(x2-h*Math.cos(a-.45),y2-h*Math.sin(a-.45));g.lineTo(x2-h*Math.cos(a+.45),y2-h*Math.sin(a+.45));g.fillStyle=c;g.fill()}
function box(x,y,w,h,r,fill,st,lw){g.beginPath();g.roundRect(x,y,w,h,r);if(fill){g.fillStyle=fill;g.fill()}if(st){g.strokeStyle=st;g.lineWidth=lw||2;g.stroke()}}
function along(p,s){const L=[];let tot=0;for(let i=1;i<p.length;i++){const d=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);L.push(d);tot+=d}let d=clamp(s,0,1)*tot;for(let i=0;i<L.length;i++){if(d<=L[i]||i===L.length-1){const k=L[i]?d/L[i]:0;return[lerp(p[i][0],p[i+1][0],k),lerp(p[i][1],p[i+1][1],k)]}d-=L[i]}}
// ---- vật lí ----
// Nhãn đại lượng: 'v_0' -> chỉ số dưới; o.v = true vẽ mũi tên vectơ trên chữ cái đầu. Trả về bề rộng.
function L(s,x,y,o={}){const fs=Math.max(o.min||12,(o.s||15)*U),F=(k,i)=>`${i?'italic ':''}${o.w||600} ${fs*k}px system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif`;
  const[a,b='']=s.split('_');g.font=F(1,1);const wa=g.measureText(a).width;g.font=F(.72);const wb=b?g.measureText(b).width+1:0,w=wa+wb,x0=o.a==='left'?x:o.a==='right'?x-w:x-w/2;
  g.textAlign='left';g.textBaseline='middle';const put=(t,px,py)=>{g.lineWidth=4;g.lineJoin='round';g.strokeStyle='#fff';g.strokeText(t,px,py);g.fillStyle=o.c||K.ink;g.fillText(t,px,py)};
  g.font=F(1,1);put(a,x0,y);if(b){g.font=F(.72);put(b,x0+wa+1,y+fs*.28)}
  if(o.v){const ty=y-fs*.62,x1=x0+wa+1;line([[x0+1,ty],[x1,ty]],o.c||K.ink,1.4);line([[x1-3.5,ty-2.5],[x1,ty],[x1-3.5,ty+2.5]],o.c||K.ink,1.4)}return w}
// Vectơ có nhãn đặt lệch ra ngoài đầu mũi tên. dx,dy tính bằng px; quá ngắn thì không vẽ.
function vec(x,y,dx,dy,c,name,o={}){const d=Math.hypot(dx,dy);if(d<3)return;arrow(x,y,x+dx,y+dy,c,o.lw||3);if(name){const k=(o.gap||15)*Math.max(.9,U);L(name,x+dx+dx/d*k+(o.ox||0),y+dy+dy/d*k+(o.oy||0),{c,v:true,s:o.s})}}
// Hệ trục đồ thị trong hộp (x,y,w,h). Trả X(t), Y(v) đổi giá trị sang px. o: {x:[min,max,bước],y:[min,max,bước],xl:'t (s)',yl:'v (m/s)',xd,yd: số chữ số thập phân}
function axes(x,y,w,h,o){const[xa,xb,xs]=o.x,[ya,yb,ys]=o.y,X=v=>x+(v-xa)/(xb-xa)*w,Y=v=>y+h-(v-ya)/(yb-ya)*h,y0=Y(clamp(0,ya,yb)),x0=X(clamp(0,xa,xb));
  for(let i=0;i<=Math.round((xb-xa)/xs);i++){const v=xa+i*xs;line([[X(v),y],[X(v),y+h]],'#e5e9f0',1);if(Math.abs(v)>1e-9||ya<0&&0)T(vn(v,o.xd||0),X(v),y0+11,{s:12,min:11,c:K.mut,halo:true})}
  for(let i=0;i<=Math.round((yb-ya)/ys);i++){const v=ya+i*ys;line([[x,Y(v)],[x+w,Y(v)]],'#e5e9f0',1);T(vn(v,o.yd||0),x0-6,Y(v),{s:12,min:11,a:'right',c:K.mut,halo:true})}
  arrow(x-2,y0,x+w+14,y0,K.line,1.6);arrow(x0,y+h+2,x0,y-14,K.line,1.6);T(o.xl||'',x+w+14,y0-12,{s:13,a:'right',halo:true});T(o.yl||'',x0+9,y-10,{s:13,a:'left',halo:true});return{X,Y}}
// Mặt đất / giá đỡ gạch chéo từ (x1,y) đến (x2,y); up = true gạch phía trên
function ground(x1,x2,y,up){line([[x1,y],[x2,y]],K.line,2.5);for(let x=x1+4;x<x2;x+=12)line([[x,y],[x-6,y+(up?-7:7)]],'#94a3b8',1.2)}
// Kéo thả: hs = () => [{x,y,r?,on(px,py)}]. Phím mũi tên dành cho thanh trượt tương ứng (luôn phải có).
function drags(hs){const st=$('stage'),c=st.firstElementChild;st.classList.add('drag');let h=null;const P=e=>{const r=c.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
  const near=(x,y)=>hs().some(q=>Math.hypot(q.x-x,q.y-y)<Math.max(26,q.r||0));
  // chỉ chặn cuộn trang khi ngón tay đặt đúng tay nắm
  c.addEventListener('touchstart',e=>{const t=e.touches[0],r=c.getBoundingClientRect();if(near(t.clientX-r.left,t.clientY-r.top))e.preventDefault()},{passive:false});c.addEventListener('pointerdown',e=>{const[x,y]=P(e);let b=1e9;h=null;for(const q of hs()){const d=Math.hypot(q.x-x,q.y-y);if(d<Math.max(26,q.r||0)&&d<b){b=d;h=q}}if(h){c.setPointerCapture(e.pointerId);e.preventDefault()}});
  c.addEventListener('pointermove',e=>{if(h)h.on(...P(e))});c.addEventListener('pointerup',()=>h=null);c.addEventListener('pointercancel',()=>h=null)}
const Q=new URLSearchParams(location.search),G=9.8;
// draw(W,H,dt): dt = 0 khi tạm dừng. opts.ui: chuyển cảnh vẫn chạy khi tạm dừng.
function start(draw,opts={}){const st=$('stage'),c=st.firstElementChild,pb=$('pause');let W=0,H=0,last=0,vis=true;
  g=c.getContext('2d');if(opts.noPause)pb.remove();else ctl.append(pb);
  const ic=()=>{pb.innerHTML=running?'<svg viewBox="0 0 14 14"><path d="M2 1h4v12H2zM8 1h4v12H8z"/></svg>':'<svg viewBox="0 0 14 14"><path d="M2 0l11 7-11 7z"/></svg>';pb.setAttribute('aria-label',running?'Tạm dừng chuyển động':'Chạy chuyển động')};
  ic();pb.onclick=()=>{running=!running;ic()};
  new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(st);
  const fit=()=>{const r=st.getBoundingClientRect(),d=Math.min(3,devicePixelRatio||1);W=r.width;H=r.height;c.width=W*d;c.height=H*d;g.setTransform(d,0,0,d,0,0);U=clamp(Math.min(W/700,H/330),.72,1.3)};
  new ResizeObserver(fit).observe(st);fit();
  const f=n=>{requestAnimationFrame(f);const dt=Math.min(.05,(n-last)/1000);last=n;if(!vis||W<10)return;g.clearRect(0,0,W,H);draw(W,H,running||opts.noPause?dt:0,dt)};requestAnimationFrame(f)}
// Lò xo xoắn từ (x1,y1) đến (x2,y2): r bán kính vòng, n số vòng.
function spring(x1,y1,x2,y2,r=9,n=12,c='#64748b',w=2.2){const d=Math.hypot(x2-x1,y2-y1)||1,ux=(x2-x1)/d,uy=(y2-y1)/d,e=Math.min(9,d*.12),m=n*14,p=[[x1,y1]],k=Math.max(r*.38,(d-2*e)/n*.27);
  for(let i=0;i<=m;i++){const a=i/m*n*TAU,s=e+(d-2*e)*i/m+Math.sin(a)*k*Math.min(1,i/8,(m-i)/8),q=-Math.cos(a)*r*Math.min(1,i/5,(m-i)/5);p.push([x1+ux*s-uy*q,y1+uy*s+ux*q])}p.push([x2,y2]);line(p,c,w)}
// Đồ thị hàm f trên [a,b] với hai hàm đổi trục X, Y trả về từ axes.
function plot(A,f,a,b,c,w,dash,n=140){const p=[];for(let i=0;i<=n;i++){const t=a+(b-a)*i/n;p.push([A.X(t),A.Y(f(t))])}line(p,c,w||2.4,dash)}
// Màu gần đúng của ánh sáng đơn sắc bước sóng nm (380-760), k: độ sáng 0..1. Trả về [r,g,b].
function mauSang(n,k=1){const m=n<440?[(440-n)/60,0,1]:n<490?[0,(n-440)/50,1]:n<510?[0,1,(510-n)/20]:n<580?[(n-510)/70,1,0]:n<645?[1,(645-n)/65,0]:[1,0,0],e=n<420?.35+.65*(n-380)/40:n>690?.35+.65*(760-n)/70:1;return m.map(c=>Math.round(255*Math.pow(clamp(c*clamp(e,.3,1)*k,0,1),.8)))}
