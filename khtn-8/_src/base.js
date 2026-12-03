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
// ---- mạch điện: chỉ một tên toàn cục DN. Các vật có y là độ cao dây nối, hai chốt ở hai bên ----
const DN={dayC:'#334155',
  day(p,c,w){line(p,c||DN.dayC,w||3)},
  // n viên pin trong hộp, cực (+) bên phải (d = -1: bên trái). w: bề rộng
  pin(x,y,w,n=2,chu='',d=1){const h=w*.36,c=w*.86/n;box(x-w/2,y-h/2,w,h,4,'#0f766e','#134e4a',1.5);for(let i=0;i<n;i++){const a=x-w*.43+i*c,u=c*.9,b=d>0?a:a+c*.1;box(b,y-h*.33,u*.94,h*.66,2,'#1f2937');box(d>0?b+u*.62:b,y-h*.33,u*.32,h*.66,2,'#d97706');box(d>0?b+u*.94:b-u*.06,y-h*.13,u*.07,h*.26,1,'#cbd5e1')}
    T('+',x+d*(w*.43-c*.3),y,{s:16,w:800,c:'#fff'});T('−',x-d*(w*.43-c*.3),y,{s:16,w:800,c:'#fff'});if(chu)T(chu,x,y-h/2-11,{s:14,w:700,halo:true});return h},
  // quầng sáng, k: 0..1
  sang(x,y,r,k,c='253,224,71'){if(k<.01)return;const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${c},${.35+.6*k})`);q.addColorStop(.35,`rgba(${c},${.5*k})`);q.addColorStop(1,`rgba(${c},0)`);g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=q;g.fill()},
  de(x,y,s,c='#65a30d',q=0){box(x-s*.7,y-s*.06,s*1.4,s*.24,3,c,'rgba(15,23,42,.5)',1.2);for(const d of[-1,1])box(x+d*s*.58-s*.07,y-s*.14,s*.14,s*.14,2,!q?'#d6a64a':d===q?'#b91c1c':'#1f2937')},
  // bóng đèn dây tóc trên đế, s: cỡ; chốt ở x ± 0,58s
  den(x,y,s,k=0,chay){const r=s*.31,cy=y-s*.68;DN.sang(x,cy,r*(1.6+2.4*k),k);DN.de(x,y,s);box(x-s*.15,y-s*.36,s*.3,s*.32,2,'#a8a29e','#57534e',1.2);for(let i=1;i<4;i++)line([[x-s*.15,y-s*.36+i*s*.07],[x+s*.15,y-s*.36+i*s*.07+1]],'#57534e',1);
    g.beginPath();g.arc(x,cy,r,.36*Math.PI,.64*Math.PI,true);g.lineTo(x-s*.12,y-s*.35);g.lineTo(x+s*.12,y-s*.35);g.closePath();g.fillStyle=k>.01?`rgba(254,240,138,${.3+.6*k})`:'rgba(226,238,248,.75)';g.fill();g.strokeStyle='#64748b';g.lineWidth=1.5;g.stroke();
    const f=[[x-s*.06,y-s*.36],[x-s*.12,cy+s*.02]],e=[[x+s*.12,cy+s*.02],[x+s*.06,y-s*.36]];line(f,'#78716c',1.2);line(e,'#78716c',1.2);const m=[];for(let i=0;i<=16;i++)m.push([x-s*.12+s*.24*i/16,cy+s*.02+Math.sin(i/16*TAU*3)*s*.035]);if(chay){line(m.slice(0,6),'#57534e',1.5);line(m.slice(11),'#57534e',1.5)}else line(m,k>.01?'#ea580c':'#57534e',1.6)},
  // đèn LED trên đế; dao = true: chân dài (+) quay sang trái
  led(x,y,s,k=0,c='239,68,68',dao){const cy=y-s*.62;DN.sang(x,cy,s*(.45+.6*k),k,c);const d=dao?-1:1;DN.de(x,y,s,'#cbd5e1',d);line([[x+d*s*.08,cy+s*.1],[x+d*s*.08,y-s*.28],[x+d*s*.2,y-s*.2],[x+d*s*.2,y]],'#78716c',2);line([[x-d*s*.08,cy+s*.1],[x-d*s*.08,y]],'#78716c',2);g.beginPath();g.moveTo(x-s*.17,cy+s*.16);g.lineTo(x-s*.17,cy-s*.06);g.arc(x,cy-s*.06,s*.17,Math.PI,0);g.lineTo(x+s*.17,cy+s*.16);g.closePath();g.fillStyle=`rgba(${c},${.35+.6*k})`;g.fill();g.strokeStyle='#7f1d1d';g.lineWidth=1.3;g.stroke();box(x-s*.21,cy+s*.13,s*.42,s*.07,1,`rgba(${c},.8)`,'#7f1d1d',1);T('+',x+d*s*.36,y-s*.26,{s:14,w:800,c:K.red,halo:true});T('−',x-d*s*.36,y-s*.26,{s:14,w:800,c:K.blue,halo:true})},
  // công tắc dao
  ct(x,y,s,on){box(x-s*.7,y-s*.06,s*1.4,s*.22,3,'#92400e','rgba(15,23,42,.5)',1.2);for(const d of[-1,1])box(x+d*s*.5-s*.07,y-s*.2,s*.14,s*.2,1,'#d6a64a','#78500f',1);const a=on?0:-.6,L0=s*1.12,px=x-s*.5,py=y-s*.15,X=px+Math.cos(a)*L0,Y=py+Math.sin(a)*L0;line([[px,py],[X,Y]],'#d6a64a',s*.09);line([[lerp(px,X,.82),lerp(py,Y,.82)],[X+Math.cos(a)*s*.14,Y+Math.sin(a)*s*.14]],'#1f2937',s*.13)},
  // n hạt chạy dọc đường p; pha 0..1; f(x,y) vẽ một hạt
  hat(p,n,pha,f){for(let i=0;i<n;i++){const s=((i/n+pha)%1+1)%1;f(...along(p,s))}},
  e(x,y,r=5){ball(x,y,r,K.e,'','','#fff');line([[x-r*.5,y],[x+r*.5,y]],'#fff',1.6)},
  ion(x,y,r,duong,ten){ball(x,y,r,duong?'#fecaca':'#bfdbfe',ten,duong?'#991b1b':'#1e3a8a',duong?K.red:K.blue)},
  // mũi tên chỉ chiều dòng điện (màu cam) trên đường p tại các vị trí s
  chieu(p,S,k=5.5){for(const s of S){const a=along(p,s),b=along(p,Math.min(1,s+.003)),t=Math.atan2(b[1]-a[1],b[0]-a[0]),q=u=>[a[0]+Math.cos(t+u)*k*1.7,a[1]+Math.sin(t+u)*k*1.7];V3.poly([q(0),q(2.4),q(-2.4)],'#f97316','#fff',1)}},
  // Kí hiệu sơ đồ nằm ngang, tâm (x,y), cỡ s; nền trắng che dây. d = -1: quay ngược
  kh(t,x,y,s,d=1,on){const c=K.ink,w=1.9,l=(a,b,u,v,k)=>line([[x+a*s*d,y+b*s],[x+u*s*d,y+v*s]],c,k||w),xoa=k=>{g.fillStyle='#fff';g.fillRect(x-k*s,y-s*.55,2*k*s,s*1.1)},tr=(a,b)=>{arrow(x+a*s,y+b*s,x+(a+.28)*s,y+(b-.3)*s,c,1.2)};
    if(t==='pin'){xoa(.1);l(.1,-.5,.1,.5);l(-.1,-.26,-.1,.26,4);T('+',x+d*s*.34,y-s*.38,{s:14,w:700});T('−',x-d*s*.34,y-s*.38,{s:14,w:700})}
    else if(t==='den'){ball(x,y,s*.36,'#fff','','',c);const k=s*.25;line([[x-k,y-k],[x+k,y+k]],c,w);line([[x-k,y+k],[x+k,y-k]],c,w)}
    else if(t==='ct'){xoa(.36);ball(x-s*.36,y,2.4,c);ball(x+s*.36,y,2.4,c);line([[x-s*.36,y],on?[x+s*.36,y]:[x+s*.28,y-s*.4]],c,w)}
    else if(t==='tro'||t==='bientro'||t==='cauchi'){if(t==='cauchi'){g.fillStyle='#fff'}box(x-s*.42,y-s*.16,s*.84,s*.32,1,'#fff',c,w);if(t==='cauchi')line([[x-s*.42,y],[x+s*.42,y]],c,1.4);if(t==='bientro')arrow(x-s*.34,y+s*.4,x+s*.36,y-s*.42,c,1.5)}
    else if(t==='chuong'){xoa(.2);g.beginPath();g.arc(x,y-s*.1,s*.34,Math.PI,0);g.closePath();g.fillStyle='#fff';g.fill();g.strokeStyle=c;g.lineWidth=w;g.stroke();line([[x-s*.2,y],[x-s*.14,y],[x-s*.14,y-s*.1]],c,w);line([[x+s*.2,y],[x+s*.14,y],[x+s*.14,y-s*.1]],c,w)}
    else if(t==='diot'||t==='led'){V3.poly([[x-d*s*.24,y-s*.27],[x-d*s*.24,y+s*.27],[x+d*s*.22,y]],'#fff',c,w);l(.22,-.27,.22,.27,2.2);l(-.24,0,.22,0,1.4);if(t==='led'){tr(-.08,-.34);tr(.16,-.3)}}
    else if(t==='A'||t==='V'){ball(x,y,s*.38,'#fff','','',c);T(t,x,y,{s:15,w:700});T('+',x-d*s*.56,y-s*.26,{s:13,w:700,halo:true});T('−',x+d*s*.56,y-s*.26,{s:13,w:700,halo:true})}},
  // Đồng hồ kim 60 vạch: (x,y) tâm quay, r bán kính; v giá trị, m giới hạn đo, dv đơn vị. Vỏ hộp vẽ kèm.
  kim(x,y,r,v,m,dv,vo='#0e7490'){box(x-r*1.22,y-r*1.22,r*2.44,r*1.62,7,vo,'#164e63',1.5);box(x-r*1.12,y-r*1.13,r*2.24,r*1.18,4,'#fff','#94a3b8',1);const A=k=>Math.PI*(1.14+.72*k);
    for(let i=0;i<=60;i++){const a=A(i/60),q=i%10?i%5?.86:.82:.77;line([[x+Math.cos(a)*r*q,y+Math.sin(a)*r*q],[x+Math.cos(a)*r*.92,y+Math.sin(a)*r*.92]],'#334155',i%10?.8:1.6)}
    for(let i=0;i<=6;i+=m===6&&r>50?1:2){const a=A(i/6);T(vn(m*i/6,m<1?1:0),x+Math.cos(a)*r*.63,y+Math.sin(a)*r*.63,{s:r<70?11:12,min:10})}
    const k=clamp(v/m,-.07,1.06),a=A(k);line([[x,y],[x+Math.cos(a)*r*.9,y+Math.sin(a)*r*.9]],K.red,1.8);ball(x,y,r*.07,'#1f2937');T(dv,x,y+r*.23,{s:17,min:13,w:800,c:'#fff'})}};
// ---- sinh vật: svVe(tên, x, y, bề rộng, {lat: quay mặt sang trái, xoay, mo: độ mờ, c: đổi màu thân}); tâm (x,y), mặc định quay mặt sang phải ----
// Mỗi mảnh: [đường SVG trong khung 100 x 100 | 'e cx cy rx ry góc', màu tô, màu viền, độ dày]; màu '*' = màu thân đổi được
const svHinh={
 tho:['#b59c82',[['e -37 16 8 7 0','#fff7ed'],['M18 -18C8 -30 2 -48 8 -50C15 -50 22 -34 24 -20Z','*'],['M-34 34C-44 8 -22 -12 2 -8C10 -22 26 -24 34 -14C42 -10 46 -2 40 4C36 10 28 10 24 12C26 22 24 30 26 38L10 38C10 34 8 30 4 30L-4 38L-30 38Z','*'],['M22 -18C18 -32 18 -50 25 -50C32 -48 32 -32 30 -17Z','*'],['M24 -22C22 -32 22 -42 25 -44C28 -42 28 -32 27 -21Z','#f3c6bd','none'],['M-26 36C-34 20 -20 6 -8 12C4 18 2 30 -6 36Z','*'],['e -14 37 16 4 0','*'],['e 33 -6 2.4 2.8 0','#1f2937','none'],['e 43 0 2.4 1.8 0','#be7b6f','none']]],
 chuot:['#8d8f98',[['M-32 22C-48 24 -44 4 -56 2','','#c08a86',3.2],['M-36 26C-38 2 -12 -14 10 -8C28 -4 44 12 48 20C46 26 34 28 26 28L-30 28Z','*'],['e 14 -10 11 11 0','*'],['e 14 -10 7 7 0','#e9bdb6','none'],['e 32 10 2.4 2.6 0','#1f2937','none'],['e 48 20 2.6 2.4 0','#be7b6f'],['M40 20L54 14M40 22L54 24','','#6b7280',1],['e -18 28 9 3.2 0','#e9bdb6'],['e 20 28 7 3 0','#e9bdb6']]],
 chauchau:['#86b63c',[['M30 -8C38 -24 46 -28 54 -30M28 -9C34 -28 40 -34 46 -38','','#4d6b1c',1.8],['M10 8L16 28L24 30M0 8L2 28L10 30','','#4d6b1c',3],['M-46 12C-30 -6 0 -12 22 -12C34 -12 38 -2 34 6C26 12 -10 14 -46 12Z','*'],['M-50 4C-30 -14 -4 -16 14 -10C4 0 -20 6 -50 4Z','#a9cf6b'],['M8 -12C4 -4 6 4 10 9','','#4d6b1c',1.6],['M0 10L-26 -26L-34 30L-24 32','','#4d6b1c',3.4],['M3 12C-8 -2 -18 -18 -26 -28C-28 -14 -14 6 -4 14Z','#6d9a2c'],['e 28 -5 3.6 4.6 0','#1f2937','none']]],
 ech:['#5fa04a',[['M-42 30C-44 8 -24 -8 -2 -14C6 -26 22 -28 30 -18C44 -16 50 -6 44 2C36 8 28 10 24 14C22 22 18 28 12 32Z','*'],['M46 -4C38 2 26 4 14 2','','#33591f',1.8],['M24 8C30 10 22 22 4 30C-4 32 -20 32 -26 28C-6 26 14 18 24 8Z','#e8efc0','none'],['M-40 32C-46 14 -28 2 -14 10C-2 18 -10 28 -22 30L2 30L10 36L-34 36Z','*'],['M14 14C12 22 16 28 18 32L28 36L10 36C6 30 6 22 8 16Z','*'],['e 24 -20 7.5 7.5 0','#f6e27a'],['e 25 -20 3 4.2 0','#1f2937','none'],['e -18 -4 4 3 0','#3f7a31','none'],['e -4 -6 3.4 2.6 0','#3f7a31','none'],['e -28 8 3.4 3 0','#3f7a31','none']]],
 ran:['#a8782f',[['M-48 26C-34 34 -24 34 -14 26C-4 16 4 16 14 24C26 34 42 30 40 16C38 4 12 6 8 -6C6 -18 18 -26 30 -26','','#4a3410',13],['M-48 26C-34 34 -24 34 -14 26C-4 16 4 16 14 24C26 34 42 30 40 16C38 4 12 6 8 -6C6 -18 18 -26 30 -26','','*',10],['M-40 29C-30 33 -22 31 -14 26C-4 16 4 16 14 24C26 34 42 30 40 16C38 4 12 6 8 -6C6 -18 18 -26 26 -26','','#5c3f14',4,'3 8'],['M24 -34C36 -36 48 -30 50 -25C48 -19 36 -17 26 -19Z','*','#4a3410'],['M50 -25L60 -25L64 -29M60 -25L64 -21','','#dc2626',1.8],['e 37 -28 2.2 2.4 0','#1f2937','none']]],
 cao:['#de7a2c',[['M-24 14C-34 4 -46 -2 -54 10C-58 24 -46 34 -28 30C-22 26 -20 20 -24 14Z','*'],['M-54 10C-58 24 -50 31 -42 32C-44 26 -46 22 -44 16C-48 14 -50 10 -54 10Z','#fff7ed'],['M-12 18L-14 42L-6 42L-2 22ZM18 18L18 42L26 42L26 16Z','#6b3a16'],['M-28 24C-30 4 -14 -4 4 -4C12 -8 16 -16 20 -20L18 -36L28 -26L38 -36L38 -20C46 -14 52 -8 58 -2C54 6 42 6 34 8C32 18 28 24 22 26L-10 26L-12 42L-20 42L-22 28Z','*'],['M58 -2C54 6 42 6 34 8C32 14 30 18 26 22C24 12 30 2 40 0C46 -2 52 -4 58 -2Z','#fff7ed','none'],['M22 22L24 42L32 42L30 18Z','*'],['e 57 -2 3 2.6 0','#1f2937','none'],['e 36 -12 2.4 2.8 0','#1f2937','none']]],
 linhmieu:['#c9a173',[['M-34 4C-44 0 -48 4 -48 10C-42 14 -36 14 -30 12Z','*'],['M-18 16L-18 42L-9 42L-6 20ZM16 18L18 42L27 42L26 16Z','#a37f55'],['M-34 20C-36 0 -18 -8 4 -6C10 -12 14 -18 18 -22L16 -42L27 -30L37 -30L46 -42L46 -20C52 -12 50 0 42 4C36 14 32 24 24 26L-14 26L-16 42L-26 42L-30 28Z','*'],['M16 -42L14 -50M46 -42L49 -50','','#1f2937',2.6],['M24 -2C20 8 24 12 28 14C34 10 42 8 46 2C40 4 30 4 24 -2Z','#fff7ed'],['M24 22L27 42L36 42L33 18Z','*'],['e 29 -14 2.6 3 0','#1f2937','none'],['e 42 -14 2.6 3 0','#1f2937','none'],['M33 -7L40 -7L36.5 -3Z','#9b4d43','none'],['e -20 4 3 2.4 0','#7c5a33','none'],['e -8 2 3 2.4 0','#7c5a33','none'],['e -14 12 3 2.4 0','#7c5a33','none'],['e 2 8 3 2.4 0','#7c5a33','none'],['e -26 14 3 2.4 0','#7c5a33','none'],['e 10 2 2.6 2 0','#7c5a33','none']]],
 daibang:['#6b4423',[['M-4 12L-14 34L-6 30L0 38L6 30L14 34L4 12Z','#f8fafc'],['M-6 -8C-20 -24 -36 -26 -52 -18L-60 -8L-52 -8L-58 0L-48 -1L-52 8L-41 5L-43 14L-32 9L-30 17C-20 16 -12 12 -6 12ZM6 -8C20 -24 36 -26 52 -18L60 -8L52 -8L58 0L48 -1L52 8L41 5L43 14L32 9L30 17C20 16 12 12 6 12Z','*'],['M-8 -10C-10 4 -6 18 0 20C6 18 10 4 8 -10Z','*'],['M-8 -10C-10 -24 -4 -28 1 -28C8 -28 10 -20 8 -10Z','#f8fafc'],['M6 -24C14 -24 17 -19 14 -12C12 -16 9 -17 7 -17Z','#f2b52c'],['e 3 -21 1.9 2 0','#1f2937','none']]],
 ca:['#8fa3b5',[['M-28 0L-52 -18C-48 -6 -48 6 -52 18Z','*'],['M-18 -18C-6 -32 16 -32 22 -18Z','*'],['M-14 18L-18 28L-4 21Z','*'],['M-32 0C-18 -24 18 -28 44 2C22 26 -16 22 -32 0Z','*'],['M-14 12C0 20 22 18 40 4C26 8 4 10 -14 12Z','#f1f5f9','none'],['M-12 -14C-9 -6 -9 4 -12 12M-1 -18C2 -8 2 4 -1 15M10 -18C13 -8 13 4 10 14','','rgba(31,41,55,.3)',3],['M22 -14C17 -4 18 8 23 14','','#475569',1.6],['e 32 -4 3.6 3.6 0','#fff'],['e 33 -4 1.8 1.9 0','#1f2937','none'],['M8 4C2 2 -2 6 -4 12C4 12 8 9 8 4Z','*']]],
 co:['#4f9a3a',[['M-6 44C-14 20 -24 6 -42 -8C-26 -4 -10 12 -2 30C-8 8 -14 -14 -24 -32C-10 -20 0 0 2 26C4 2 8 -24 20 -44C18 -22 14 0 10 26C18 10 28 -6 44 -14C32 2 20 22 12 44Z','*']]],
 nam:['#c2553f',[['M-8 4C-6 20 -10 34 -12 44L14 44C10 32 8 18 10 4Z','#f5ead6'],['M-38 6C-36 -22 -14 -32 2 -32C20 -32 38 -20 40 6C20 12 -20 12 -38 6Z','*'],['e -14 -10 6 4.6 0','#fff7ed','none'],['e 8 -18 6.5 4.6 0','#fff7ed','none'],['e 22 -3 5 3.6 0','#fff7ed','none']]],
 cay:['#4c9141',[['M-5 48C-4 30 -5 16 -4 0L6 0C6 18 6 32 9 48Z','#8a5a2f'],['M-40 -4C-50 -18 -36 -32 -26 -30C-22 -46 0 -54 12 -44C28 -48 40 -34 36 -24C48 -16 42 2 28 4C18 14 2 12 -4 6C-16 14 -34 10 -40 -4Z','*'],['M-22 -14C-18 -22 -8 -24 -2 -20M8 -30C14 -34 22 -30 24 -24M2 -4C10 -8 18 -6 20 -2','','rgba(20,60,20,.35)',2]]],
 thong:['#2f6f4f',[['M-4 48L-4 34L5 34L5 48Z','#7c5230'],['M0 -50L16 -22L8 -23L24 4L13 2L32 36L-32 36L-13 2L-24 4L-8 -23L-16 -22Z','*']]]};
function svVe(n,x,y,w,o={}){const[c0,M]=svHinh[n],c=o.c||c0,k=w/100;g.save();g.translate(x,y);if(o.xoay)g.rotate(o.xoay);g.scale(o.lat?-k:k,k*(o.up?-1:1));if(o.mo!==undefined)g.globalAlpha*=o.mo;g.lineJoin=g.lineCap='round';
  for(const[d,f,st,lw,ds]of M){let p;if(d[0]==='e'){const[,a,b,r,q]=d.split(' ').map(Number);p=new Path2D();p.ellipse(a,b,r,q,0,0,TAU)}else p=new Path2D(d);
    if(f){g.fillStyle=f==='*'?c:f;g.fill(p)}if(st!=='none'){g.strokeStyle=st==='*'?c:st||'rgba(31,41,55,.75)';g.lineWidth=lw||Math.min(2.6,1.1/k);if(ds)g.setLineDash(ds.split(' ').map(Number));g.stroke(p);g.setLineDash([])}}g.restore()}
