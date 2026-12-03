/*{"title":"Hình dạng mạch tinh bột và cellulose","height":520,"out":74,"label":"Mô hình 3D mạch amylose, amylopectin, cellulose, kéo để xoay"}*/
const S={a:'<p><b>Amylose:</b> các đơn vị α-glucose nối bằng liên kết α-1,4-glycoside, mạch không nhánh và cuộn xoắn.</p>',i:'<p><b>Amylose và iodine:</b> các phân tử I₂ nằm gọn trong lòng chuỗi xoắn, tạo màu <b>xanh tím</b>. Khi đun nóng, màu mất đi.</p>',p:'<p><b>Amylopectin:</b> mạch phân nhánh. Ở mỗi chỗ rẽ có một liên kết <b class="an">α-1,6-glycoside</b> (màu đỏ).</p>',c:'<p><b>Cellulose:</b> các đơn vị β-glucose nối bằng liên kết β-1,4-glycoside, mạch duỗi thẳng. Các mạch giữ nhau bằng <b class="ca">liên kết hydrogen</b> (nét đứt).</p>'};
let k=pick(['a','i','p','c'],'a');cam.yaw=.35;cam.pitch=-.3;
seg('Phân tử',[['a','Amylose'],['i','Amylose + iodine'],['p','Amylopectin'],['c','Cellulose']],k,v=>{k=v;cam.auto=true;cam.yaw=v==='c'?.2:.35;cam.pitch=-.3;say(S[v])});say(S[k]);
const add=(a,b,s=1)=>a.map((x,i)=>x+b[i]*s),sub=(a,b)=>a.map((x,i)=>x-b[i]),nrm=a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l)},cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
// mỗi mắt xích: tâm p, trục dọc mạch u, trục ngang w
function chain(ps,side){return ps.map((p,i)=>{const u=nrm(sub(ps[Math.min(i+1,ps.length-1)],ps[Math.max(i-1,0)])),n=nrm(side(p,i)),w=nrm(cr(u,n));return{p,u,w}})}
function model(){const B=[],L=[],I=[];const link=(c,col)=>c.forEach((b,i)=>{if(!i)return;const a=c[i-1].p,d=sub(b.p,a),f=.2/Math.hypot(...d);L.push([add(a,d,f),add(b.p,d,-f),col||'#475569'])});
 if(k==='a'||k==='i'){const n=26,ps=[];for(let i=0;i<n;i++){const a=i*TAU/6;ps.push([(i-(n-1)/2)*.155,Math.cos(a)*.62,-Math.sin(a)*.62])}const c=chain(ps,p=>[0,p[1],p[2]]);c.forEach(b=>B.push({...b,s:.27,c:k==='i'?'#8fa2f2':'#fbd58a'}));link(c);if(k==='i')for(let i=0;i<6;i++){const x=(i-2.5)*.62;I.push([[x-.13,0,0],[x+.13,0,0]])}}
 else if(k==='c'){for(let r=-1;r<=1;r++){const ps=[];for(let i=0;i<9;i++)ps.push([(i-4)*.46,r*.66,0]);const c=chain(ps,()=>[0,0,1]);c.forEach((b,i)=>{B.push({...b,s:.27,c:'#a9d8b4',t:i%2?1:-1});if(r<1&&i%2===0)L.push([add(b.p,[0,.22,0]),add(b.p,[0,.44,0]),K.blue,1])});link(c)}}
 else{const mk=(o,d,n)=>{const ps=[];const u=nrm(d);for(let i=0;i<n;i++)ps.push(add(add(o,u,i*.4),[0,Math.sin(i*.9)*.05,Math.cos(i*1.1)*.12]));const c=chain(ps,()=>[0,.2,1]);c.forEach(b=>B.push({...b,s:.23,c:'#fbd58a'}));link(c);return c};
  const m=mk([-2,-.55,0],[1,.1,0],11),br=(b,d,n)=>{const c=mk(add(b.p,nrm(d),.46),d,n);L.push([b.p,c[0].p,K.red,0,1]);return c};
  const x=br(m[2],[.55,.85,.35],5);br(x[2],[1,.12,-.2],3);br(m[5],[.5,-.8,-.4],3);const y=br(m[7],[.5,.85,-.3],4);br(y[1],[1,-.05,.3],3)}
 return{B,L,I}}
const cache={};let tt=0;
start((W,H,dt)=>{if(cam.auto){tt+=dt;cam.yaw=.1+.6*Math.sin(tt*.45+.4)}const m=cache[k]??=model(),s=Math.min(W/4.9,H/(k==='p'?3.5:3)),cx=W/2,cy=H*(k==='p'?.44:.48),pr=v=>{const r=rot(v),f=7/(7-r[2]);return[cx+r[0]*s*f,cy-r[1]*s*f,r[2],f]},it=[];
 m.L.forEach(([a,b,c,d,w])=>{const p=pr(a),q=pr(b);it.push({z:(p[2]+q[2])/2-.02,d(){line([p,q],c,w?5:d?2:3,d?[3,5]:[])}})});
 m.I.forEach(([a,b])=>{const p=pr(a),q=pr(b);it.push({z:p[2],d(){sphere(p[0],p[1],s*.13,'#7c3aed')}},{z:q[2],d(){sphere(q[0],q[1],s*.13,'#7c3aed')}})});
 m.B.forEach(b=>{const c=pr(b.p),h=[];for(let i=0;i<6;i++){const a=i*TAU/6;h.push(pr(add(add(b.p,b.u,Math.cos(a)*b.s*.82),b.w,Math.sin(a)*b.s*.82)))}
  it.push({z:c[2],d(){g.beginPath();h.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fillStyle=b.c;g.fill();g.fillStyle=`rgba(255,255,255,${clamp(.35-c[2]*.35,0,.6)})`;g.fill();g.strokeStyle='#4b5563';g.lineWidth=1.4;g.lineJoin='round';g.stroke();const o=h[b.t===-1?5:1];ball(o[0],o[1],Math.max(2,s*.04),K.red,'','','#991b1b')}})});
 it.sort((a,b)=>a.z-b.z).forEach(x=>x.d());
 T(W<300?'Chấm đỏ: CH₂OH. Kéo để xoay.':W<480?'Lục giác: glucose. Chấm đỏ: CH₂OH. Kéo để xoay.':'Lục giác: đơn vị glucose. Chấm đỏ: nhóm CH₂OH. Kéo để xoay.',4,H-8,{a:'left',s:13,min:12,c:K.mut,halo:true})
});dragRotate();
