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
// ---- mạch điện (tên bắt đầu bằng dn) ----
// Đồng hồ kim ở trường học: tâm (x,y), rộng w; ten 'A' hoặc 'V', giá trị v trên thang 0..m, số đọc so
function dnMay(x,y,w,ten,v,m,so,c){const h=w*.96,x0=x-w/2,y0=y-h/2,cy=y+h*.1,r=w*.39;box(x0,y0,w,h,w*.1,c,'#1f2937',1.4);box(x0+w*.07,y0+h*.07,w*.86,h*.58,w*.06,'#fffef8');
  g.save();g.beginPath();g.rect(x0+w*.07,y0+h*.07,w*.86,h*.58);g.clip();const A=k=>Math.PI*(1.16+.68*k);for(let i=0;i<=10;i++){const a=A(i/10),q=i%5?.84:.74;line([[x+Math.cos(a)*r,cy+Math.sin(a)*r],[x+Math.cos(a)*r*q,cy+Math.sin(a)*r*q]],K.line,i%5?1:1.8)}
  const a=A(clamp(v/m,0,1.03));line([[x,cy],[x+Math.cos(a)*r*.92,cy+Math.sin(a)*r*.92]],K.red,2);g.restore();ball(x,cy,w*.035,'#1f2937');T(ten,x,cy-r*.36,{s:w*.17/U,min:10,w:800,c:'#1f2937',halo:true});T(so,x,y+h*.33,{s:Math.min(15,w*.2)/U,min:11,w:700,c:'#fff'})}
// Bóng đèn trên đế: giữa đáy đế (x,y), cỡ s, độ sáng k 0..1; thao = đã tháo bóng. Chốt nối dây ở (x ± s*.75, y - s*.14)
function dnDen(x,y,s,k,thao){box(x-s*.75,y-s*.28,s*1.5,s*.28,s*.07,'#15803d','#14532d',1.3);for(const q of[-1,1])ball(x+q*s*.62,y-s*.15,s*.07,'#e2e8f0');box(x-s*.27,y-s*.5,s*.54,s*.23,s*.04,thao?'#475569':'#cbd5e1','#475569',1.2);if(thao)return;
  const Y=y-s*1.12,r=s*.46;if(k>.01){const q=r*(1.6+1.7*k),G=g.createRadialGradient(x,Y,r*.4,x,Y,q);G.addColorStop(0,`rgba(251,191,36,${.25+.65*k})`);G.addColorStop(1,'rgba(251,191,36,0)');g.fillStyle=G;g.beginPath();g.arc(x,Y,q,0,TAU);g.fill()}
  box(x-s*.2,y-s*.62,s*.4,s*.16,s*.03,'#94a3b8','#475569',1.1);g.beginPath();g.moveTo(x-s*.19,y-s*.62);g.bezierCurveTo(x-s*.22,y-s*.78,x-r,y-s*.86,x-r,Y);g.arc(x,Y,r,Math.PI,0);g.bezierCurveTo(x+r,y-s*.86,x+s*.22,y-s*.78,x+s*.19,y-s*.62);g.closePath();g.fillStyle=`rgba(${Math.round(lerp(241,255,k))},${Math.round(lerp(245,236,k))},${Math.round(lerp(249,140,k))},.88)`;g.fill();g.strokeStyle='#64748b';g.lineWidth=1.4;g.stroke();
  line([[x-s*.08,y-s*.62],[x-s*.16,Y]],'#78716c',1.1);line([[x+s*.08,y-s*.62],[x+s*.16,Y]],'#78716c',1.1);const p=[];for(let i=0;i<=8;i++)p.push([x-s*.16+i*s*.04,Y+(i%2?-1:1)*s*.045]);line(p,k>.01?'#ea580c':'#57534e',1.7)}
// Hạt chỉ chiều dòng điện chạy dọc đường gấp khúc p, pha s (px), cách nhau d px
function dnHat(p,s,d=26,c='#ea580c',r=3.2){let n=0;for(let i=1;i<p.length;i++)n+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);for(let q=((s%d)+d)%d;q<n;q+=d){const v=along(p,q/n);g.beginPath();g.arc(v[0],v[1],r,0,TAU);g.fillStyle=c;g.fill();g.strokeStyle='#fff';g.lineWidth=1;g.stroke()}}
// ---- hoá học (tên bắt đầu bằng hh) ----
// Ống nghiệm: tâm x, miệng y, rộng w, cao h, phần chất lỏng k 0..1 màu c; ve(Y mặt nước, Y đáy) vẽ vật bên trong (đã cắt theo ống). Trả về Y mặt nước.
function hhOng(x,y,w,h,k,c,ve){const r=w/2,Y=y+h-k*h,P=()=>{g.beginPath();g.moveTo(x-r,y);g.lineTo(x-r,y+h-r);g.arc(x,y+h-r,r,Math.PI,0,true);g.lineTo(x+r,y)};
  g.save();P();g.closePath();g.fillStyle='rgba(241,246,251,.75)';g.fill();g.clip();if(k>0){g.fillStyle=c;g.fillRect(x-r,Y,w,h);g.beginPath();g.ellipse(x,Y,r,Math.min(4,w*.07),0,0,TAU);g.fillStyle='rgba(255,255,255,.45)';g.fill();line([[x-r,Y],[x+r,Y]],'rgba(51,90,130,.45)',1.1)}if(ve)ve(Y,y+h);g.restore();
  line([[x-r*.62,y+10],[x-r*.62,y+h-r]],'rgba(255,255,255,.75)',Math.max(1.5,w*.06));P();g.strokeStyle='#64748b';g.lineWidth=2;g.stroke();line([[x-r-3,y],[x+r+3,y]],'#64748b',3);return Y}
// n bọt khí nổi từ các điểm p ([[x,y],...]) lên mặt thoáng Y; v: tốc độ (vòng mỗi giây), R: cỡ bọt
function hhBot(p,Y,t,n,v=.6,R=2.6){for(let i=0;i<n;i++){const s=t*v*(.75+.5*nhNg(i))+nhNg(i+50),q=s%1,a=along(p,nhNg(i*3+Math.floor(s)));const y=lerp(a[1],Y,q);if(a[1]<Y)continue;g.beginPath();g.arc(a[0]+Math.sin(q*9+i)*2.2,y,R*(.55+.6*nhNg(i+9))*(.7+.4*q),0,TAU);g.fillStyle='rgba(255,255,255,.92)';g.fill();g.strokeStyle='rgba(71,85,105,.75)';g.lineWidth=1;g.stroke()}}
// Nguyên tử [màu, màu chữ] và liên kết n nét giữa hai điểm
const HH={H:['#ffffff','#1f2937'],C:['#4b5563','#ffffff'],O:['#dc2626','#ffffff'],Br:['#8b3a1e','#ffffff'],N:['#2563eb','#ffffff'],Na:['#7c3aed','#ffffff'],Cl:['#16a34a','#ffffff'],Ag:['#cbd5e1','#1f2937']};
function hhNt(x,y,r,e,nhan=e){ball(x,y,r,HH[e][0],nhan,HH[e][1],e==='H'?'#94a3b8':'rgba(31,41,55,.7)')}
function hhLk(a,b,n=1,w=3.5,c='#334155',gap=7){const d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/d,ny=(b[0]-a[0])/d;for(let i=0;i<n;i++){const o=(i-(n-1)/2)*gap;line([[a[0]+nx*o,a[1]+ny*o],[b[0]+nx*o,b[1]+ny*o]],c,w)}}

// ---- di truyền (tên bắt đầu bằng dt) ----
const DTM={A:'#2fa35b',T:'#e0524a',G:'#e0a713',C:'#3b7fe0',U:'#8b5cf6'},dtBu={A:'T',T:'A',G:'C',C:'G',U:'A'};
// Một nucleotide: gốc trên khung mạch ở (x,y), rộng w, chĩa xuống (d = 1) hoặc lên (d = -1); h: khoảng cách hai mạch. A khớp T (U), G khớp C nhờ hình đầu; A, G dài hơn.
function dtNuc(k,x,y,w,h,d=1,o={}){const big=k==='A'||k==='G',L=h*(big?.56:.44)-w*.05,e=w*.26*(big?1:-1),s=w/2,Y=v=>y+d*v;g.beginPath();g.moveTo(x-s,Y(0));g.lineTo(x-s,Y(L));
  if(k==='A'||k==='T'||k==='U'){g.lineTo(x,Y(L+e));g.lineTo(x+s,Y(L))}else g.bezierCurveTo(x-s*.7,Y(L+e*1.35),x+s*.7,Y(L+e*1.35),x+s,Y(L));g.lineTo(x+s,Y(0));g.closePath();g.globalAlpha=o.a??1;g.fillStyle=DTM[k];g.fill();g.strokeStyle=o.st||'rgba(31,41,55,.55)';g.lineWidth=o.lw||1.2;g.lineJoin='round';g.stroke();
  const f=Math.min(w*.72,L*.62);g.font=`700 ${f}px system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText(k,x,Y((L+(big?0:e))*.5)+f*.05);g.globalAlpha=1}
// Nhiễm sắc thể: tâm động ở (x,y), dài s, rộng w, màu c; o.kep: hai chromatid; o.a: góc xoay; o.tam: vị trí tâm động 0..1 tính từ đầu trên; o.be: độ gập hai cánh về bên phải (0 = thẳng, 1,2 = chữ V)
function dtNST(x,y,s,w,c,o={}){const t=o.tam??.5,D=V3.sh(c,-.35),m=o.kep?[-1,1]:[0],be=o.be||0,up=s*t,dn=s*(1-t);g.save();g.translate(x,y);g.rotate(o.a||0);g.lineCap=g.lineJoin='round';
  for(const[lw,cl]of[[w+2.4,D],[w,c]])for(const k of m){const p=w*.56*k,q=w*1.15*k;g.beginPath();if(be){const s1=Math.sin(be),c1=Math.cos(be);g.moveTo(up*s1+q*c1*.8,-up*c1+q*s1*.8);g.lineTo(0,0);g.lineTo(dn*s1-q*c1*.8,dn*c1+q*s1*.8)}else{g.moveTo(q,-up);g.quadraticCurveTo(p,-up*.35,p*.8,0);g.quadraticCurveTo(p,dn*.35,q,dn)}g.lineWidth=lw;g.strokeStyle=cl;g.stroke()}
  g.beginPath();g.arc(0,0,w*(o.kep?.55:.42),0,TAU);g.fillStyle=D;g.fill();g.restore()}
