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
// ---- không gian 3 chiều: x sang phải, y lên trên, z ra phía người xem (tam diện thuận). Chỉ một tên toàn cục: V3 ----
const V3={cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],add:(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],mul:(a,k)=>a.map(x=>x*k),len:a=>Math.hypot(...a),nrm:a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l)},
  // Máy quay: yaw > 0 thì trục z chĩa xuống bên trái màn hình, pitch > 0 là nhìn từ trên xuống. P(điểm) = [x, y, hệ số phóng, độ gần]
  cam(yaw,pitch,s,ox,oy,D=16){const ca=Math.cos(yaw),sa=Math.sin(yaw),cb=Math.cos(pitch),sb=Math.sin(pitch),P=p=>{const x=p[0]*ca-p[2]*sa,w=p[0]*sa+p[2]*ca,y=p[1]*cb-w*sb,z=p[1]*sb+w*cb,k=D/(D-z);return[ox+s*k*x,oy-s*k*y,k*s,z]};return P},
  sh(c,k){const n=parseInt(c.slice(1),16),f=v=>Math.round(k>0?v+(255-v)*k:v*(1+k));return`rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`},
  poly(pts,fill,st,lw){g.beginPath();pts.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();if(fill){g.fillStyle=fill;g.fill()}if(st){g.strokeStyle=st;g.lineWidth=lw||1.2;g.lineJoin='round';g.stroke()}},
  front(q){let a=0;for(let i=0;i<q.length;i++){const u=q[i],v=q[(i+1)%q.length];a+=u[0]*v[1]-v[0]*u[1]}return a<0},
  // Khối hộp tâm c, nửa cạnh h, màu col (hoặc hàm mặt -> màu); chỉ vẽ mặt nhìn thấy. Trả về tâm các mặt thấy được.
  box(P,c,h,col,st){const F={R:[[1,-1,1],[1,-1,-1],[1,1,-1],[1,1,1]],L:[[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]],T:[[-1,1,1],[1,1,1],[1,1,-1],[-1,1,-1]],B:[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1]],F:[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],K:[[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1]]},S={R:-.12,L:-.12,T:.22,B:-.3,F:0,K:-.1},see={};
    for(const f in F){const q=F[f].map(v=>P([c[0]+v[0]*h[0],c[1]+v[1]*h[1],c[2]+v[2]*h[2]]));if(V3.front(q)){V3.poly(q,V3.sh(typeof col==='function'?col(f):col,S[f]),st||'rgba(15,23,42,.45)',1.1);see[f]=q}}return see},
  // Mũi tên đặc có chiều sâu: thấy đáy nón = đi vào trong, thấy chóp tròn = đi ra. v là vectơ 3 chiều, r bán kính thân.
  arr(P,o,v,c,name,e={}){const l=V3.len(v);if(l<.12)return;const u=V3.nrm(v),r=e.r||.07,hl=Math.min(l*.6,r*6.5),R=Math.min(r*2.9,hl*.6),tip=V3.add(o,v),b=V3.add(o,u,l-hl),a=V3.nrm(V3.cross(u,Math.abs(u[1])<.9?[0,1,0]:[1,0,0])),d=V3.cross(u,a),n=20,ring=(m,k)=>Array.from({length:n},(_,i)=>P(V3.add(V3.add(m,a,k*Math.cos(i/n*TAU)),d,k*Math.sin(i/n*TAU))));
    const C=ring(b,R),t=P(tip),q0=P(o),q1=P(b),away=V3.front(C.slice().reverse()),dark=V3.sh(c,-.28),li=V3.sh(c,.3);
    const shaft=()=>{const A=ring(o,r),B=ring(b,r);for(let i=0;i<n;i++){const j=(i+1)%n,f=[A[i],A[j],B[j],B[i]];if(V3.front(f)){const k=i/n*TAU,m=V3.add(V3.mul(a,Math.cos(k)),d,Math.sin(k)),h=V3.sh(c,clamp(m[1]*.3+m[2]*.12,-.28,.32));V3.poly(f,h,h,.6)}}if(V3.front(A.slice().reverse()))V3.poly(A,dark)};
    const cone=()=>{for(let i=0;i<n;i++){const j=(i+1)%n,f=[C[i],C[j],t];if(V3.front(f)){const k=(i+.5)/n*TAU,m=V3.add(V3.mul(a,Math.cos(k)),d,Math.sin(k)),h=V3.sh(c,clamp(m[1]*.3+m[2]*.12,-.28,.32));V3.poly(f,h,h,.6)}}if(away)V3.poly(C,li,dark,1)};
    if(away){cone();shaft()}else{shaft();cone()}
    if(name){let dx=t[0]-q0[0],dy=t[1]-q0[1],m=Math.hypot(dx,dy)||1,k=(e.gap||15)*Math.max(.9,U);L(name,t[0]+dx/m*k+(e.ox||0),t[1]+dy/m*k+(e.oy||0),{c,v:e.v!==0,s:e.s||17})}}};
// ---- nhiệt và chất khí (tên bắt đầu bằng nh) ----
// Ẩn hoặc hiện một điều khiển; xếp nhiều thanh trượt trên cùng hàng.
function nhHien(on,...es){for(const e of es)(e.closest('.f')||e).style.display=on?'':'none'}
function nhNua(b,...rs){for(const r of rs)r.closest('.f').style.flex='1 1 '+b+'px'}
// Màu lạnh (k = 0, xanh dương) tới nóng (k = 1, đỏ cam); a: độ đậm
function nhMau(k,a=1){k=clamp(k,0,1);const S=[[59,130,246],[118,128,222],[236,120,86],[234,72,28]],i=Math.min(2,Math.floor(k*3)),f=k*3-i;return`rgba(${S[i].map((v,j)=>Math.round(lerp(v,S[i+1][j],f)))},${a})`}
// Ngọn lửa cao s, chân ở (x,y); t: thời gian để lập loè
function nhLua(x,y,s,t=0){for(const[k,c]of[[1,'#f97316'],[.68,'#fbbf24'],[.36,'#fef3c7']]){const h=s*k*(1+.05*Math.sin(t*11+k*5)),w=s*.3*k,q=Math.sin(t*7+k*3)*s*.04*k;g.beginPath();g.moveTo(x+q,y-h);g.bezierCurveTo(x+w*.5,y-h*.62,x+w*1.25,y-h*.35,x+w*.6,y-h*.06);g.quadraticCurveTo(x,y+h*.06,x-w*.6,y-h*.06);g.bezierCurveTo(x-w*1.25,y-h*.35,x-w*.5,y-h*.62,x+q,y-h);g.fillStyle=c;g.fill()}}
// Đèn cồn: đáy ở (x,y), cao s (chưa kể lửa); on: đang cháy, lửa cao lua
function nhDen(x,y,s,t,on,lua=s*.8){const w=s*.62;g.beginPath();g.moveTo(x-w*.78,y);g.lineTo(x+w*.78,y);g.bezierCurveTo(x+w*1.25,y-s*.2,x+w*.75,y-s*.62,x+w*.3,y-s*.72);g.lineTo(x-w*.3,y-s*.72);g.bezierCurveTo(x-w*.75,y-s*.62,x-w*1.25,y-s*.2,x-w*.78,y);g.fillStyle='#eef6fb';g.fill();
  g.save();g.clip();g.fillStyle='#a5b4fc';g.fillRect(x-w*1.3,y-s*.4,w*2.6,s*.4);g.restore();g.strokeStyle='#64748b';g.lineWidth=1.6;g.stroke();line([[x,y-s*.8],[x+w*.1,y-s*.3],[x-w*.15,y-s*.08]],'#e7d9b5',3);box(x-w*.36,y-s*.84,w*.72,s*.14,2,'#94a3b8','#475569',1.2);box(x-2.5,y-s*.96,5,s*.14,1,'#e7d9b5','#8a7a55',1);if(on)nhLua(x,y-s*.93,lua,t)}
// Cốc thuỷ tinh: góc trên trái (x,y), k: phần nước 0..1, c: màu nước. Trả về y mặt nước.
function nhCoc(x,y,w,h,k,c='rgba(125,190,240,.45)'){const e=Math.min(7,w*.05),Y=y+h-3-(h-6)*k;if(k>.004){g.beginPath();g.moveTo(x+2,Y);g.lineTo(x+2,y+h-9);g.quadraticCurveTo(x+2,y+h-2,x+10,y+h-2);g.lineTo(x+w-10,y+h-2);g.quadraticCurveTo(x+w-2,y+h-2,x+w-2,y+h-9);g.lineTo(x+w-2,Y);g.fillStyle=c;g.fill();g.beginPath();g.ellipse(x+w/2,Y,w/2-2,e,0,0,TAU);g.fillStyle='rgba(255,255,255,.5)';g.fill();g.strokeStyle='rgba(37,99,235,.45)';g.lineWidth=1.2;g.stroke()}
  g.beginPath();g.moveTo(x-6,y-3);g.quadraticCurveTo(x,y,x,y+7);g.lineTo(x,y+h-10);g.quadraticCurveTo(x,y+h,x+10,y+h);g.lineTo(x+w-10,y+h);g.quadraticCurveTo(x+w,y+h,x+w,y+h-10);g.lineTo(x+w,y+7);g.quadraticCurveTo(x+w,y,x+w+5,y-3);g.strokeStyle='#64748b';g.lineWidth=2.2;g.lineCap='round';g.stroke();return Y}
// Nhiệt kế: tâm x, đỉnh y, cao h, mức k 0..1
function nhNhietKe(x,y,h,k,r=5,c='#ea580c'){const b=r*1.7,Y=y+h-b*2;box(x-r,y,r*2,h-b,r,'#fff','#64748b',1.5);ball(x,y+h-b,b,c,'','','#64748b');const t=y+r+4,q=lerp(Y,t,clamp(k,0,1));g.fillStyle=c;g.fillRect(x-r*.45,q,r*.9,Y-q+b);for(let i=0;i<=5;i++){const u=lerp(Y-2,t,i/5);line([[x+r*.35,u],[x+r-1,u]],'#64748b',1)}}
// Áp kế kim: tâm (x,y), bán kính r, giá trị v trên thang 0..m, chữ số hiện ở dưới
function nhApKe(x,y,r,v,m,chu){ball(x,y,r,'#e2e8f0','','','#475569');ball(x,y,r*.86,'#fff','','','#94a3b8');const A=k=>Math.PI*(.8+1.4*k);for(let i=0;i<=10;i++){const a=A(i/10),q=i%5?.72:.64;line([[x+Math.cos(a)*r*q,y+Math.sin(a)*r*q],[x+Math.cos(a)*r*.8,y+Math.sin(a)*r*.8]],'#475569',i%5?1:1.8)}
  const a=A(clamp(v/m,0,1.02));line([[x-Math.cos(a)*r*.16,y-Math.sin(a)*r*.16],[x+Math.cos(a)*r*.62,y+Math.sin(a)*r*.62]],K.vio,2.6);ball(x,y,r*.1,'#1f2937');T('p',x,y+r*.5,{s:13,min:11,w:700,c:K.vio});if(chu)T(chu,x,y+r+13,{s:15,min:13,w:700,c:K.vio,halo:true})}
// Xi lanh thẳng đứng hở đầu trên: (x,y,w,h), đáy pit-tông ở py, tay đẩy dài can. Vẽ nền khí trước, rồi hạt, rồi gọi nhXi.
function nhXi(x,y,w,h,py,can=34,o={}){const q=o.day||5;line([[x-q/2,y],[x-q/2,y+h+q/2],[x+w+q/2,y+h+q/2],[x+w+q/2,y]],'#64748b',q);line([[x-q/2+1,y+3],[x-q/2+1,y+h]],'rgba(255,255,255,.6)',1.4);if(can){box(x+w/2-5,py-14-can,10,can+2,2,'#cbd5e1','#64748b',1.3);box(x+w/2-w*.2,py-20-can,w*.4,8,4,'#475569')}
  box(x+1,py-14,w-2,14,3,'#94a3b8','#475569',1.5);line([[x+3,py-9.5],[x+w-3,py-9.5]],'#1f2937',2);line([[x+3,py-4.5],[x+w-3,py-4.5]],'#1f2937',2)}
// Khí minh hoạ: n hạt bay thẳng, dội vào thành; buoc(dt,w,h,v) với v là tốc độ trung bình px/s; ve(x,y,w,h,r,màu)
function nhKhi(n,seed=7){const r=rng(seed*9973),P=Array.from({length:n},()=>{const a=r()*TAU,s=Math.sqrt(-Math.log(1-.97*r()))*1.13;return{x:r(),y:r(),u:Math.cos(a)*s,v:Math.sin(a)*s}});
  return{P,buoc(dt,w,h,v){for(const p of P){p.x+=p.u*v*dt/w;p.y+=p.v*v*dt/h;if(p.x<0||p.x>1){p.u=p.x<0?Math.abs(p.u):-Math.abs(p.u);p.x=clamp(p.x,0,1)}if(p.y<0||p.y>1){p.v=p.y<0?Math.abs(p.v):-Math.abs(p.v);p.y=clamp(p.y,0,1)}}},
  ve(x,y,w,h,R,c,k=P.length){for(let i=0;i<k&&i<P.length;i++){const p=P[i];g.beginPath();g.arc(x+R+p.x*(w-2*R),y+R+p.y*(h-2*R),R,0,TAU);g.fillStyle=c;g.fill()}}}}
// Số giả ngẫu nhiên 0..1 cố định theo i, dùng để rải bọt khí, khói
function nhNg(i){const v=Math.sin(i*78.233+1)*43758.5;return v-Math.floor(v)}
// Bảng số liệu nằm ngang: (x,y,w), mỗi hàng cao rh, cột tên rộng hd, n cột số; R = [[tên, màu, [chuỗi số]]]
function nhBang(x,y,w,rh,hd,n,R){const c=(w-hd)/n;box(x,y,w,rh*R.length,3,'#f8fafc','#cbd5e1',1);R.forEach(([t,k,v],i)=>{const Y=y+rh*(i+.5);if(i)line([[x,y+rh*i],[x+w,y+rh*i]],'#cbd5e1',1);T(t,x+hd/2,Y,{s:12,min:11,w:700,c:k});for(let j=0;j<n;j++){if(!i)line([[x+hd+c*j,y],[x+hd+c*j,y+rh*R.length]],'#e2e8f0',1);if(v[j]!==undefined)T(v[j],x+hd+c*(j+.5),Y,{s:13,min:11,w:i?600:500})}})}
// ---- sinh vật (tên bắt đầu bằng sv) ----
// Vẽ đường SVG (chuỗi d cố định được nhớ lại): tô f, viền s dày w
const svM=new Map();function sv(d,f,s,w){let p=svM.get(d);if(!p){p=new Path2D(d);if(svM.size<900)svM.set(d,p)}if(f){g.fillStyle=f;g.fill(p)}if(s){g.strokeStyle=s;g.lineWidth=w||1.4;g.lineJoin=g.lineCap='round';g.stroke(p)}return p}
// Vẽ trong hệ toạ độ riêng: gốc (x,y), phóng k (số hoặc [kx,ky]), xoay r
function svO(x,y,k,fn,r){g.save();g.translate(x,y);if(r)g.rotate(r);Array.isArray(k)?g.scale(k[0],k[1]):g.scale(k,k);fn();g.restore()}
function svE(x,y,a,b,f,s,w,r){g.beginPath();g.ellipse(x,y,a,b,r||0,0,TAU);if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=w||1.4;g.stroke()}}
// Đổi đường SVG thành dãy n+1 điểm để cho vật chạy dọc theo (dùng với along)
function svDi(d,n=60){const e=document.createElementNS('http://www.w3.org/2000/svg','path');e.setAttribute('d',d);const t=e.getTotalLength();return Array.from({length:n+1},(_,i)=>{const p=e.getPointAtLength(t*i/n);return[p.x,p.y]})}
// Lá: cuống ở (x,y), hướng a, dài l, rộng w
function svLa(x,y,a,l,w,c='#4ade80',s='#15803d'){svO(x,y,1,()=>{g.beginPath();g.moveTo(0,0);g.bezierCurveTo(l*.2,-w*.72,l*.7,-w*.6,l,0);g.bezierCurveTo(l*.7,w*.6,l*.2,w*.72,0,0);g.fillStyle=c;g.fill();g.strokeStyle=s;g.lineWidth=Math.max(.7,Math.min(1.4,l*.05));g.lineJoin='round';g.stroke();g.beginPath();g.moveTo(0,0);g.lineTo(l*.86,0);g.stroke()},a)}
// Người nhìn thẳng, đầu quay nghiêng sang trái, trong ô 300 x 440 (cổ ở x 128..182); rõ khoang mũi, khoang miệng, hầu
function svNguoi(){const S='#fbdcc8',V='#d49a78';sv('M128 126C128 152 112 158 84 165C52 172 38 186 33 214L10 440L42 440L58 262C62 290 69 306 69 332C69 372 57 392 56 440L244 440C243 392 231 372 231 332C231 306 238 290 242 262L258 440L290 440L267 214C262 186 248 172 216 165C190 158 182 148 182 120Z',S,V,1.6);
  sv('M128 140L126 128C118 130 104 128 100 120C98 115 100 111 98 107L96 103L100 99L94 95C93 92 96 90 96 88C90 88 85 86 86 83C90 76 97 68 98 60C96 52 97 42 102 32C112 12 132 4 152 6C182 8 200 32 198 60C197 82 186 94 183 108L183 140Z',S);sv('M128 140L126 128C118 130 104 128 100 120C98 115 100 111 98 107L96 103L100 99L94 95C93 92 96 90 96 88C90 88 85 86 86 83C90 76 97 68 98 60C96 52 97 42 102 32M183 108L183 142',0,V,1.6);
  sv('M100 38C104 12 128 1 154 3C186 5 204 32 201 62C200 82 190 96 184 112C176 106 172 96 172 82C164 78 160 66 162 54C150 48 138 40 132 26C124 34 112 38 100 38Z','#4b3426');sv('M166 62C172 54 182 60 179 70C177 80 169 86 166 78Z',S,V,1.4);svE(108,58,2.6,3.4,'#3b2a20');sv('M101 49C105 46 111 46 115 49',0,'#4b3426',2);
  sv('M91 85C99 84 99 70 114 67C130 65 144 74 148 90C150 102 150 114 149 130L137 130C138 118 138 110 134 103C130 94 118 88 106 89C99 89 94 88 91 85Z','#f6a6a0','#c65f5a',1.2);sv('M104 80C114 76 126 78 134 84M108 73C118 70 130 73 138 80',0,'#d97f7a',1.6);
  sv('M98 100C106 94 124 95 136 103C139 108 139 114 138 118C130 112 112 110 104 108Z','#c94f55','#a63b44',1);sv('M102 105C110 98 128 100 137 110C138 116 134 120 128 120C116 121 104 116 102 105Z','#f08a8a','#c65f5a',1);sv('M99 96L104 96L103 100ZM101 106L105 105L104 102Z','#fff','#cbd5e1',.6)}
// ---- nguyên tử (tên bắt đầu bằng nt) ----
// ntBang[Z] = [tên, kí hiệu, khối lượng nguyên tử làm tròn (amu)]
const ntBang=['','hydrogen|H|1','helium|He|4','lithium|Li|7','beryllium|Be|9','boron|B|11','carbon|C|12','nitrogen|N|14','oxygen|O|16','fluorine|F|19','neon|Ne|20','sodium (natri)|Na|23','magnesium|Mg|24','aluminium (nhôm)|Al|27','silicon|Si|28','phosphorus|P|31','sulfur (lưu huỳnh)|S|32','chlorine|Cl|35.5','argon|Ar|40','potassium (kali)|K|39','calcium|Ca|40'].map(s=>{const a=s.split('|');return a[1]?[a[0],a[1],+a[2]]:a});
// Số electron trên từng lớp, đúng cho tới 20 electron
function ntLop(e){const r=[];for(const m of[2,8,8,2]){if(e<=0)break;r.push(Math.min(e,m));e-=m}return r}
// Bán kính lớp thứ k trong n lớp khi lớp ngoài cùng là R
const ntR=(R,k,n)=>n<2?R*.66:lerp(R*.42,R,k/(n-1));
// Vỏ nguyên tử: lop = [2,8,1]; o: {t: góc quay, n: số lớp để chia bán kính, er, ngoai: màu vòng ngoài cùng, hn: chữ ở hạt nhân, hr}
function ntVo(x,y,R,lop,o={}){const n=Math.max(o.n||0,lop.length),er=o.er||6;lop.forEach((m,k)=>{const r=ntR(R,k,n),cuoi=k===lop.length-1;g.beginPath();g.arc(x,y,r,0,TAU);g.lineWidth=cuoi&&o.ngoai?2.6:1.5;g.strokeStyle=cuoi&&o.ngoai||'#93b4e8';g.stroke();for(let i=0;i<m;i++){const a=i/m*TAU-Math.PI/2+(o.t||0)*(k%2?-1:1)+k*.5;ball(x+r*Math.cos(a),y+r*Math.sin(a),er,K.blue,'−','#fff','#1e3a8a')}});if(o.hn)ball(x,y,o.hr||R*.2,K.red,o.hn,'#fff','#7f1d1d')}
// Nút − / + có giữ để chạy nhanh. Trả về w với w.v, w.put(v), w.lim(min,max)
function ntBuoc(ten,min,max,v,cb){const w=document.createElement('div');w.className='seg';w.style.flexWrap='nowrap';let h=0,giu=false;const dat=q=>{q=clamp(q,min,max);if(q===w.v)return;w.put(q);cb(q)};
  w.b=[['−',-1],['+',1]].map(([s,d])=>{const b=document.createElement('button');b.type='button';b.textContent=s;b.style.cssText='font-size:20px;min-width:44px;font-weight:700;touch-action:manipulation';b.setAttribute('aria-label',(d>0?'Tăng ':'Giảm ')+ten);b.onclick=()=>{if(giu){giu=false;return}dat(w.v+d)};b.onpointerdown=()=>{giu=false;clearTimeout(h);const f=()=>{giu=true;dat(w.v+d);if(b.disabled)giu=false;else h=setTimeout(f,110)};h=setTimeout(f,450)};w.append(b);return b});
  for(const k of['pointerup','pointercancel','blur'])addEventListener(k,()=>{clearTimeout(h);setTimeout(()=>giu=false,30)});
  w.box=field(ten,w);w.put=q=>{w.v=q;w.box.lab.textContent=ten+': '+q;w.b.forEach((b,i)=>{b.disabled=i?q>=max:q<=min;b.style.opacity=b.disabled?.35:1})};w.lim=(a,b)=>{min=a;max=b;w.put(clamp(w.v,a,b))};w.put(v);return w}
// ---- sinh học (tên bắt đầu bằng sh) ----
// Dựng đường cong mượt qua các điểm; kin: khép kín. Tô bằng shTo.
function shMuot(p,kin){const n=p.length,q=i=>kin?p[(i+n)%n]:p[clamp(i,0,n-1)];g.beginPath();g.moveTo(p[0][0],p[0][1]);for(let i=0;i<(kin?n:n-1);i++){const a=q(i-1),b=q(i),c=q(i+1),d=q(i+2);g.bezierCurveTo(b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6,c[0]-(d[0]-b[0])/6,c[1]-(d[1]-b[1])/6,c[0],c[1])}if(kin)g.closePath()}
function shTo(fill,st,lw){if(fill){g.fillStyle=fill;g.fill()}if(st){g.strokeStyle=st;g.lineWidth=lw||1.4;g.lineJoin=g.lineCap='round';g.stroke()}}
// Chữ tự xuống dòng trong bề rộng w, canh giữa quanh y; trả về số dòng
function shChu(s,x,y,w,lh,o={}){g.font=`${o.w||500} ${Math.max(o.min||12,(o.s||14)*U)}px system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif`;const R=[''];for(const t of s.split(' ')){const u=R[R.length-1],v=u?u+' '+t:t;if(u&&g.measureText(v).width>w)R.push(t);else R[R.length-1]=v}R.forEach((t,i)=>T(t,x,y+(i-(R.length-1)/2)*lh,o));return R.length}
// Hạt chất: 'O2' tròn xanh dương, 'CO2' vuông tròn góc nâu cam, 'H2O' giọt xanh lam, 'duong' lục giác vàng cam. r < 8 thì không ghi chữ.
function shHat(k,x,y,r){const F=(t,c,y0=0)=>{if(r<8)return;const f=r*(t.length>2?.82:1);g.font=`700 ${f}px system-ui,-apple-system,Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.fillText(t,x,y+y0+.5)};g.lineWidth=1.2;
  if(k==='O2'){ball(x,y,r,'#2563eb','','','#1e3a8a');F('O₂','#fff')}else if(k==='CO2'){box(x-r*1.08,y-r*.85,r*2.16,r*1.7,r*.5,'#a8663c','#6b3d1f',1.2);F('CO₂','#fff')}
  else if(k==='H2O'){g.beginPath();g.moveTo(x,y-r*1.5);g.bezierCurveTo(x+r*.3,y-r*.95,x+r*1.05,y-r*.35,x+r*1.05,y+r*.15);g.arc(x,y+r*.15,r*1.05,0,Math.PI);g.bezierCurveTo(x-r*1.05,y-r*.35,x-r*.3,y-r*.95,x,y-r*1.5);shTo('#7dd3fc','#0369a1',1.2);F('H₂O','#0c4a6e',r*.15)}
  else{V3.poly([0,1,2,3,4,5].map(i=>[x+r*1.08*Math.cos(i*TAU/6),y+r*1.08*Math.sin(i*TAU/6)]),'#fbbf24','#b45309',1.3)}}
// Lá: gốc phiến ở (x,y), dài s, ngọn chỉ theo góc a. o.tim: lá hình tim (khoai lang); o.c màu; o.gan màu gân; o.ve(s): vẽ thêm bên trên, trong khuôn lá, trục x dọc lá
function shLa(x,y,s,a,o={}){const c=o.c||'#4ea63c';g.save();g.translate(x,y);g.rotate(a);const P=o.tim?[[0,0],[-.1,.14],[-.1,.3],[.04,.41],[.26,.4],[.5,.27],[.76,.1],[1,0]]:[[0,0],[.1,.12],[.3,.25],[.52,.25],[.78,.13],[1,0]],q=P.map(v=>[v[0]*s,v[1]*s]).concat(P.slice(1,-1).reverse().map(v=>[v[0]*s,-v[1]*s]));
  const p=()=>{const n=P.length,m=(w,k)=>{for(let i=0;i<n-1;i++){const b=w[i],d=w[i+1],e=w[Math.max(0,i-1)],f=w[Math.min(n-1,i+2)];g.bezierCurveTo(b[0]+(d[0]-e[0])/6,b[1]+(d[1]-e[1])/6,d[0]-(f[0]-b[0])/6,d[1]-(f[1]-b[1])/6,d[0],d[1])}};g.beginPath();g.moveTo(0,0);m(P.map(v=>[v[0]*s,v[1]*s]));m(P.map(v=>[v[0]*s,-v[1]*s]).reverse());g.closePath()};
  p();shTo(c);g.save();g.clip();if(!o.phang){g.fillStyle='rgba(255,255,255,.1)';g.fillRect(-s*.2,-s*.5,s*1.3,s*.5)}if(o.ve)o.ve(s);const G=o.gan||'rgba(232,245,200,.75)';line([[0,0],[s*.96,0]],G,Math.max(1,s*.018));if(s>16)for(let i=0;i<5;i++)for(const d of[1,-1]){const u=s*(.04+i*.17);g.beginPath();g.moveTo(u,0);g.quadraticCurveTo(u+s*.1,d*s*.12,u+s*.2,d*s*.34);g.strokeStyle=G;g.lineWidth=Math.max(.7,s*.009);g.stroke()}g.restore();p();shTo(null,o.v||V3.sh(c[0]==='#'?c:'#4ea63c',-.38),Math.max(1,Math.min(1.8,s*.03)));g.restore()}
// Cây trồng trong chậu: đáy chậu ở (x,y), cao s. o.heo: 0 tươi đến 1 héo rũ; o.tim; o.ve(i,s): phần vẽ thêm trên lá thứ i. Trả về [x,y,dài,góc] của từng lá
function shCay(x,y,s,o={}){const h=o.heo||0,r=s*.2,ph=s*.27,y0=y-ph,R=[],C=[[.3,.3,.17],[-.34,.28,.17],[-.66,.36,.2],[.68,.4,.2],[-.26,.8,.2],[.3,.82,.2],[-.5,.6,.22],[.52,.62,.22],[.03,.74,.22],[-.2,.46,.21],[.2,.48,.21]];
  const B=C.map(([u,v,l],i)=>{const t=h*(.5+.14*(i%3)),X=x+u*s*.5*(1+.12*h),Y=y0-v*s*.82*(1-.42*t),a=lerp(Math.atan2(-.55-Math.abs(v-.36)*.5,u*1.9||.12),Math.PI/2-(u>0?.25:-.25),Math.min(1,t*1.15));return[X,Y,l*s*1.12,u<0&&a<0?a:a,u]});
  B.forEach(([X,Y,l,a,u],i)=>{g.beginPath();g.moveTo(x+u*r*.5,y0+4);g.quadraticCurveTo(x+u*s*.1,Y+(y0-Y)*(.3-.35*h),X,Y);g.strokeStyle='#5d9a3c';g.lineWidth=Math.max(1.6,s*.011);g.lineCap='round';g.stroke()});
  B.forEach(([X,Y,l,a,u],i)=>{R.push([X,Y,l,a]);shLa(X,Y,l,a,{tim:o.tim,c:h>.6?['#8fae4a','#9ab552'][i%2]:['#3f9a37','#56ad42','#49a33c'][i%3],ve:o.ve&&(q=>o.ve(i,q))})});
  V3.poly([[x-r*.95,y0+ph*.12],[x+r*.95,y0+ph*.12],[x+r*.68,y],[x-r*.68,y]],'#c8643a','#8a3d1e',1.5);V3.poly([[x-r*.95,y0+ph*.12],[x-r*.55,y0+ph*.12],[x-r*.4,y],[x-r*.68,y]],'rgba(255,255,255,.14)');box(x-r*1.1,y0-ph*.1,r*2.2,ph*.28,3,'#d97748','#8a3d1e',1.5);return R}
// Mặt trời có tia
function shTroi(x,y,r,t=0){for(let i=0;i<12;i++){const a=i*TAU/12+t*.12,l=i%2?1.42:1.6;line([[x+Math.cos(a)*r*1.2,y+Math.sin(a)*r*1.2],[x+Math.cos(a)*r*l,y+Math.sin(a)*r*l]],'#f59e0b',Math.max(1.6,r*.11))}ball(x,y,r,'#fcd34d','','','#f59e0b')}
// Nút bật tắt; b.on cho trạng thái, b.put(v) để đặt
function shBat(text,on,cb){const b=button(text,()=>{b.put(!b.on);cb(b.on)});b.put=v=>{b.on=v;b.setAttribute('aria-pressed',v);b.textContent=(v?'✓ ':'✕ ')+text;b.style.cssText=v?'background:#eef3fd;border-color:#1d4ed8;color:#1d4ed8;font-weight:600':'color:#526074'};b.put(on);return b}
// ---- người và xe nhìn ngang, đi sang phải (tên bắt đầu bằng cd) ----
// cdVe(loại, x giữa, y mặt đất, k cỡ (cao khoảng 60k px), pha quay bánh/bước chân, màu áo hoặc màu xe). Loại: dap, may, chay, oto
function cdVe(loai,x,y,k,f=0,c='#2563eb'){const D='#334155',S='#f0c5a0',P=(...p)=>line(p.slice(2),p[0],p[1]),banh=(a,r)=>{g.beginPath();g.arc(a,-r,r,0,TAU);g.fillStyle='#e8edf3';g.fill();g.lineWidth=2.6;g.strokeStyle='#1f2937';g.stroke();for(let i=0;i<3;i++){const q=f+i*Math.PI/3;P('#94a3b8',1,[a-r*.85*Math.cos(q),-r-r*.85*Math.sin(q)],[a+r*.85*Math.cos(q),-r+r*.85*Math.sin(q)])}},dau=(a,b,mu)=>{ball(a,b,5.4,S,'','','#8a5a3a');g.beginPath();g.arc(a,b-.6,6.2,Math.PI*.98,TAU+.12);g.closePath();g.fillStyle=mu;g.fill()};
  g.save();g.translate(x,y);g.scale(k,k);
  if(loai==='dap'){const q=f*.5,ch=(d,m)=>{const a=-1+4.5*Math.cos(q+d),b=-11+4.5*Math.sin(q+d),h=[-6,-30],dx=a-h[0],dy=b-h[1],l=Math.hypot(dx,dy),n=Math.sqrt(Math.max(4,140-l*l/4)),e=[h[0]+dx/2+dy/l*n,h[1]+dy/2-dx/l*n];P(m,4.2,h,e,[a,b]);P('#111827',3,[a-1,b+1],[a+4,b+1])};ch(Math.PI,'#1e293b');banh(-17,11);banh(17,11);P('#dc2626',2.6,[-17,-11],[-1,-11],[11,-27],[-5,-25],[-17,-11]);P('#dc2626',2.6,[-1,-11],[-6,-28]);P('#dc2626',2.6,[17,-11],[10,-33],[14,-35]);P('#111827',3.4,[-10,-28.5],[-2,-28.5]);ch(0,'#334155');P(c,8,[-5,-31],[2,-45]);P(S,3.2,[2,-44],[8,-37],[13,-35]);dau(5.5,-53,'#f59e0b')}
  if(loai==='chay'){const s=Math.sin(f*.5),chan=(u,m)=>{const a=u*.75,b=a-.35-Math.max(0,-u)*.9-.25*(1-Math.abs(u)),e=[Math.sin(a)*12,-27+Math.cos(a)*12],z=[e[0]+Math.sin(b)*13,e[1]+Math.cos(b)*13];P(m,4.4,[0,-27],e,z);P('#dc2626',3.4,z,[z[0]+4.5,z[1]+.3])},tay=u=>{const e=[2+Math.sin(u*.8)*8,-43+Math.cos(u*.8)*8];P(S,3.2,[2,-43],e,[e[0]+7,e[1]-3])};tay(s);chan(-s,'#1e293b');P(c,8.5,[0,-29],[2,-42]);chan(s,'#334155');tay(-s);ball(4.5,-51,5.4,S,'','','#8a5a3a');g.beginPath();g.arc(4.3,-51.8,5.8,Math.PI*.8,TAU-.15);g.closePath();g.fillStyle='#1f2937';g.fill()}
  if(loai==='may'){banh(-18,9.5);banh(19,9.5);P('#475569',3.4,[19,-9.5],[12,-31]);g.beginPath();g.moveTo(-27,-21);g.quadraticCurveTo(-14,-27,-2,-23);g.lineTo(2,-15);g.lineTo(8,-15);g.lineTo(10,-30);g.lineTo(14,-32);g.lineTo(16,-18);g.quadraticCurveTo(12,-8,4,-8);g.lineTo(-10,-8);g.quadraticCurveTo(-14,-16,-24,-17);g.closePath();g.fillStyle=c;g.fill();g.strokeStyle=D;g.lineWidth=1.2;g.stroke();P('#111827',4,[-21,-25],[-4,-25]);P('#111827',2.6,[12,-32],[8,-36]);ball(15,-29,2.6,'#fde68a','','','#92400e');P('#64748b',3,[-22,-8],[-8,-8]);P('#1e293b',5,[-8,-28],[4,-24],[4,-12],[8,-11]);P('#0f766e',9,[-8,-30],[-4,-44]);P(S,3.2,[-3,-43],[2,-36],[8,-36]);dau(-1,-52,'#dc2626')}
  if(loai==='oto'){g.beginPath();g.moveTo(-42,-8);g.lineTo(-42,-18);g.quadraticCurveTo(-40,-23,-30,-24);g.quadraticCurveTo(-22,-37,-12,-37);g.lineTo(6,-37);g.quadraticCurveTo(14,-36,22,-24);g.quadraticCurveTo(42,-22,43,-14);g.lineTo(43,-8);g.closePath();g.fillStyle=c;g.fill();g.strokeStyle=D;g.lineWidth=1.4;g.stroke();V3.poly([[-25,-24],[-17,-34],[-5,-34],[-5,-24]],'#dbeafe',D,1);V3.poly([[-2,-24],[-2,-34],[6,-34],[16,-24]],'#dbeafe',D,1);ball(40,-17,2.4,'#fde68a','','','#92400e');banh(-25,8.5);banh(26,8.5)}
  g.restore()}
