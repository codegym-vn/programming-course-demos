// Khung chung: canvas tự co theo khung nhúng, nút tạm dừng, bộ điều khiển, hàm vẽ.
const $=id=>document.getElementById(id);
const K={ink:'#1f2937',mut:'#526074',line:'#475569',blue:'#2563eb',red:'#dc2626',green:'#15803d',vio:'#7c3aed',org:'#b45309',e:'#2563eb'};
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t),TAU=Math.PI*2;
const vn=(x,d)=>(x<0?'−':'')+Math.abs(x).toFixed(d).replace('.',',');
// ?k=... trên đường dẫn chọn sẵn trạng thái ban đầu
const pick=(ok,d)=>{const v=new URLSearchParams(location.search).get('k');return ok.includes(v)?v:d};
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
function beaker(x,y,w,h,level,fill){box(x+2,y+h*(1-level),w-4,h*level-2,[0,0,10,10],fill);line([[x+4,y+h*(1-level)],[x+w-4,y+h*(1-level)]],'#7b8ba1',1.2);
  g.beginPath();g.moveTo(x-5,y);g.quadraticCurveTo(x,y,x,y+7);g.lineTo(x,y+h-12);g.quadraticCurveTo(x,y+h,x+12,y+h);g.lineTo(x+w-12,y+h);g.quadraticCurveTo(x+w,y+h,x+w,y+h-12);g.lineTo(x+w,y+7);g.quadraticCurveTo(x+w,y,x+w+5,y);g.strokeStyle=K.line;g.lineWidth=2.5;g.lineCap='round';g.stroke()}
function along(p,s){const L=[];let tot=0;for(let i=1;i<p.length;i++){const d=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);L.push(d);tot+=d}let d=clamp(s,0,1)*tot;for(let i=0;i<L.length;i++){if(d<=L[i]||i===L.length-1){const k=L[i]?d/L[i]:0;return[lerp(p[i][0],p[i+1][0],k),lerp(p[i][1],p[i+1][1],k)]}d-=L[i]}}
function electron(x,y,r){ball(x,y,r||Math.max(4.5,5.5*U),K.e,'−','#fff','#1e40af')}
// ---- 3D ----
const cam={yaw:.6,pitch:-.35,auto:true};
function rot(v){const cy=Math.cos(cam.yaw),sy=Math.sin(cam.yaw),cp=Math.cos(cam.pitch),sp=Math.sin(cam.pitch);const x=v[0]*cy+v[2]*sy,z=-v[0]*sy+v[2]*cy;return[x,v[1]*cp-z*sp,v[1]*sp+z*cp]}
function sphere(x,y,r,c,label,tc){const q=g.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);q.addColorStop(0,'#fff');q.addColorStop(.35,c);q.addColorStop(1,c);ball(x,y,r,q,label,tc)}
function dragRotate(){const s=$('stage'),c=s.firstElementChild;s.classList.add('drag');let p=null;c.onpointerdown=e=>{p=[e.clientX,e.clientY];cam.auto=false;c.setPointerCapture(e.pointerId)};
  c.onpointermove=e=>{if(!p)return;cam.yaw+=(e.clientX-p[0])*.01;cam.pitch=clamp(cam.pitch+(e.clientY-p[1])*.01*-1,-1.5,1.5);p=[e.clientX,e.clientY]};c.onpointerup=c.onpointercancel=()=>p=null;
  c.tabIndex=0;c.onkeydown=e=>{const k={ArrowLeft:[-.15,0],ArrowRight:[.15,0],ArrowUp:[0,.15],ArrowDown:[0,-.15]}[e.key];if(k){cam.auto=false;cam.yaw+=k[0];cam.pitch=clamp(cam.pitch+k[1],-1.5,1.5);e.preventDefault()}}}
// draw(W,H,dt): dt = 0 khi tạm dừng. opts.ui: chuyển cảnh vẫn chạy khi tạm dừng.
function start(draw,opts={}){const st=$('stage'),c=st.firstElementChild,pb=$('pause');let W=0,H=0,last=0,vis=true;
  g=c.getContext('2d');if(opts.noPause)pb.remove();else ctl.append(pb);
  const ic=()=>{pb.innerHTML=running?'<svg viewBox="0 0 14 14"><path d="M2 1h4v12H2zM8 1h4v12H8z"/></svg>':'<svg viewBox="0 0 14 14"><path d="M2 0l11 7-11 7z"/></svg>';pb.setAttribute('aria-label',running?'Tạm dừng chuyển động':'Chạy chuyển động')};
  ic();pb.onclick=()=>{running=!running;ic()};
  new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(st);
  const fit=()=>{const r=st.getBoundingClientRect(),d=Math.min(3,devicePixelRatio||1);W=r.width;H=r.height;c.width=W*d;c.height=H*d;g.setTransform(d,0,0,d,0,0);U=clamp(Math.min(W/700,H/330),.72,1.3)};
  new ResizeObserver(fit).observe(st);fit();
  const f=n=>{requestAnimationFrame(f);const dt=Math.min(.05,(n-last)/1000);last=n;if(!vis||W<10)return;g.clearRect(0,0,W,H);draw(W,H,running||opts.noPause?dt:0,dt)};requestAnimationFrame(f)}
