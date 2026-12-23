/*{"title":"Điện trường quanh các điện tích","height":570,"out":66,"label":"Các điện tích điểm và đường sức điện quanh chúng; có chế độ đầu dò đo vectơ cường độ điện trường và chế độ điện phổ"}*/
// ?che=duong|dau|pho ; q=1,-1,0 (nC) ; d (cm) ; x,y đầu dò (cm)
const KE=9e9,show=(e,on)=>(e.closest('.f')||e).style.display=on?'':'none',half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 130px');
let che=Q.get('che')||'duong',q=(Q.get('q')||(che==='dau'?'1,2,0':'1,-1,0')).split(',').map(Number),d0=+(Q.get('d')||8),px=+(Q.get('x')||0),py=+(Q.get('y')||4),C=[],luoi=null,lac=0,tt=0;
const dat=()=>{C=[[-d0/2,0],[d0/2,0],[0,-4]];luoi=null;lac=0};dat();
seg('',[['duong','Đường sức'],['dau','Đầu dò'],['pho','Điện phổ']],che,k=>{che=k;lac=0;ui()});
const op=[[2,'+2 nC'],[1,'+1 nC'],[0,'không có'],[-1,'−1 nC'],[-2,'−2 nC']],sq=[0,1,2].map(i=>select(['q₁','q₂','q₃'][i],op,q[i],v=>{q[i]=+v;luoi=null;lac=0}));
sq.forEach((s,i)=>s.value=q[i]);
const rd=range('Khoảng cách q₁ q₂',5,12,.5,d0,v=>vn(v,1)+' cm',v=>{d0=v;dat()}),rx=range('Đầu dò: x',-11,11,.1,px,v=>vn(v,1)+' cm',v=>{px=v}),ry=range('y',-5.5,5.5,.1,py,v=>vn(v,1)+' cm',v=>{py=v});half(rx,ry);
const bl=button('Lắc lại',()=>lac=0);
function ui(){show(rd,che!=='dau');show(rx,che==='dau');show(ry,che==='dau');show(bl,che==='pho')}ui();
// cường độ điện trường (V/m) tại (x,y) cm, do điện tích thứ i hoặc cả hệ
const E1=(i,x,y)=>{const a=x-C[i][0],b=y-C[i][1],r=Math.hypot(a,b)||1e-6,k=KE*q[i]*1e-9/(r*r*1e-4)/r;return[k*a,k*b]};
const EE=(x,y)=>{let a=0,b=0;for(let i=0;i<3;i++)if(q[i]){const e=E1(i,x,y);a+=e[0];b+=e[1]}return[a,b]};
// một đường sức xuất phát từ điện tích i theo góc t; s = 1 đi theo chiều E
function duong(i,t,s){const r0=.35;let x=C[i][0]+r0*Math.cos(t),y=C[i][1]+r0*Math.sin(t),p=[[x,y]];
  for(let n=0;n<2600;n++){const far=Math.hypot(x,y),h=s*Math.max(.1,(far-12)*.06),u=(x,y)=>{const e=EE(x,y),m=Math.hypot(...e)||1;return[e[0]/m,e[1]/m]},a=u(x,y),b=u(x+a[0]*h/2,y+a[1]*h/2);x+=b[0]*h;y+=b[1]*h;p.push([x,y]);if(far>900)break;
    for(let j=0;j<3;j++)if(q[j]&&j!==i&&q[j]*q[i]<0&&Math.hypot(x-C[j][0],y-C[j][1])<.3)return[p,j,Math.atan2(y-C[j][1],x-C[j][0])]}
  return[p,-1,0]}
function tinh(){const net=q[0]+q[1]+q[2],S=net>=0?1:-1,out=[],den=[[],[],[]],N=10;// bắt đầu từ phía dấu trội, phía kia chỉ bù đường còn thiếu
  for(let i=0;i<3;i++)if(q[i]*S>0){const n=N*Math.abs(q[i]);for(let k=0;k<n;k++){const a=duong(i,(k+.5)/n*TAU,S);out.push([a[0],S]);if(a[1]>=0)den[a[1]].push(a[2])}}
  for(let i=0;i<3;i++)if(q[i]*S<0){const n=N*Math.abs(q[i]),A=den[i].map(v=>(v+TAU)%TAU).sort((a,b)=>a-b);while(A.length<n){let b=-1,w=-1;if(!A.length){A.push(TAU/n/2);b=-2}else{A.forEach((v,k)=>{const z=(k+1<A.length?A[k+1]:A[0]+TAU)-v;if(z>w+1e-6){w=z;b=v+z/2}});b%=TAU;A.push(b);A.sort((a,c)=>a-c)}out.push([duong(i,b===-2?A[0]:b,-S)[0],-S])}}
  return out}
const R0=rng(7),hat=Array.from({length:1500},()=>[R0()*2-1,R0()*2-1,R0()*Math.PI,R0()]);
let hs=[];drags(()=>hs);
start((W,H,dt)=>{const s=Math.min(W/24,H/11.6),cx=W/2,cy=H/2,X=x=>cx+x*s,Y=y=>cy-y*s,R=clamp(s*.42,9,14),mx=W/2/s,my=H/2/s;
  const ix=x=>clamp((x-cx)/s,-mx+.6,mx-.6),iy=y=>clamp((cy-y)/s,-my+.6,my-.6);if(Math.abs(px)>mx-1.2||Math.abs(py)>my-.8){px=clamp(px,-mx+1.2,mx-1.2);py=clamp(py,-my+.8,my-.8);rx.put(px);ry.put(py)}
  hs=[];if(che==='dau')hs.push({x:X(px),y:Y(py),on:(a,b)=>{px=Math.round(ix(a)*10)/10;py=Math.round(iy(b)*10)/10;rx.put(px);ry.put(py)}});
  else for(let i=0;i<3;i++)if(q[i])hs.push({x:X(C[i][0]),y:Y(C[i][1]),on:(a,b)=>{const n=[ix(a),iy(b)];if(C.some((c,j)=>j!==i&&q[j]&&Math.hypot(c[0]-n[0],c[1]-n[1])<2))return;C[i]=n;luoi=null;lac=Math.min(lac,.5);if(i<2){d0=Math.hypot(C[0][0]-C[1][0],C[0][1]-C[1][1]);rd.put(clamp(d0,5,12))}}});
  const any=q.some(v=>v);
  if(che==='pho'){lac=Math.min(1,lac+dt*.7);g.lineCap='round';box(1,1,W-2,H-2,10,'#fdf8ec','#e7d9b5',1.4);
    const len=clamp(s*.36,6,9);let n=Math.min(1500,Math.round(W*H/150));for(let i=0;i<n;i++){const h=hat[i],x=h[0]*(mx-.3),y=h[1]*(my-.3);if(C.some((c,j)=>q[j]&&Math.hypot(c[0]-x,c[1]-y)<.75))continue;
      const e=any?EE(x,y):[0,0],m=Math.hypot(...e),k=ease(lac)*Math.min(1,(m/1100)**1.2);let a=Math.atan2(e[1],e[0])%Math.PI,b=h[2],z=a-b;z=((z+Math.PI/2)%Math.PI+Math.PI)%Math.PI-Math.PI/2;b+=z*k;const c=Math.cos(b)*len/2,v=Math.sin(b)*len/2;line([[X(x)-c,Y(y)+v],[X(x)+c,Y(y)-v]],h[3]>.5?'#8a6a35':'#6b4f24',1.7)}}
  else if(any){if(!luoi)luoi=tinh();const mo=che==='dau';for(const[p,S]of luoi){const v=p.map(a=>[X(a[0]),Y(a[1])]);line(v,mo?'#d3dae4':'#64748b',mo?1.2:1.6);
      // mũi tên đặt ở giữa phần nằm trong khung
      const id=v.findIndex((a,i)=>i>6&&(a[0]<4||a[0]>W-4||a[1]<4||a[1]>H-4)),e=id<0?v.length-1:id,k=Math.floor(e*.48);if(e>14){const a=v[k-1],b=v[k+1],t=Math.atan2(b[1]-a[1],b[0]-a[0])+(S<0?Math.PI:0),z=mo?5:7,[x,y]=v[k];g.beginPath();g.moveTo(x+Math.cos(t)*z,y+Math.sin(t)*z);g.lineTo(x+Math.cos(t+2.55)*z,y+Math.sin(t+2.55)*z);g.lineTo(x+Math.cos(t-2.55)*z,y+Math.sin(t-2.55)*z);g.fillStyle=mo?'#c3ccd9':'#475569';g.fill()}}}
  for(let i=0;i<3;i++)if(q[i]){const x=X(C[i][0]),y=Y(C[i][1]),k=R*.5,r=Math.abs(q[i])>1?R*1.2:R;ball(x,y,r,q[i]>0?'#dc2626':'#2563eb');line([[x-k,y],[x+k,y]],'#fff',2.4);if(q[i]>0)line([[x,y-k],[x,y+k]],'#fff',2.4);L('q_'+(i+1),x,y+r+12,{s:14})}
  if(che==='dau'){const x=X(px),y=Y(py),e=EE(px,py),co=[0,1,2].filter(i=>q[i]).map(i=>[i,E1(i,px,py)]),gan=C.some((c,j)=>q[j]&&Math.hypot(c[0]-px,c[1]-py)<.9),m=Math.hypot(...e),big=Math.max(m,...co.map(c=>Math.hypot(...c[1]))),k0=s*4/3000,k=Math.min(k0,Math.min(W,H)*.3/big,...[e,...co.map(c=>c[1])].map(v=>Math.min(Math.max(26,(v[0]>0?W-x:x)-26)/(Math.abs(v[0])+1e-9),Math.max(26,(v[1]<0?H-y:y)-26)/(Math.abs(v[1])+1e-9)))),zero=co.length>1&&m<.05*big;
    if(!gan){if(co.length===2){const[a,b]=co.map(c=>c[1]);line([[x+a[0]*k,y-a[1]*k],[x+e[0]*k,y-e[1]*k],[x+b[0]*k,y-b[1]*k]],'#d9a26a',1.2,[4,4])}
      if(co.length>1)for(const[i,c]of co)vec(x,y,c[0]*k,-c[1]*k,q[i]>0?'#b91c1c':'#1d4ed8','E_'+(i+1),{lw:2.2,s:14});if(!zero)vec(x,y,e[0]*k,-e[1]*k,'#ea580c','E',{lw:4,s:17})}
    ball(x,y,6,'#fff','','','#1f2937');ball(x,y,2,'#1f2937');
    const th=q[0]*q[1]>0&&!q[2];
    say(!any?'<p>Chọn ít nhất một điện tích để có điện trường.</p>':gan?'<p>Đầu dò đang chạm điện tích. Kéo ra xa hơn để đo.</p>':`<p><b>E ${zero?'≈ 0':'= '+Math.round(m/10)*10+' V/m'}.</b> ${co.length<2?`Vectơ E hướng ${q[co[0][0]]>0?'ra xa điện tích dương':'về phía điện tích âm'}, càng xa càng ngắn.`:zero?'<span class="ok">Tìm được rồi!</span> Các điện trường thành phần triệt tiêu nhau.':'Vectơ cam là tổng của các vectơ thành phần.'}${!zero&&k<k0*.98?' Hình vectơ đã thu nhỏ cho vừa khung.':''}</p>${th&&!zero?'<p><b>Nhiệm vụ:</b> kéo đầu dò tới chỗ E = 0.</p>':''}`)}
  else if(che==='pho')say(any?`<p>Các hạt cách điện xoay dọc theo đường sức. Chỗ điện trường yếu, hạt vẫn nằm lộn xộn. Điện phổ không cho biết chiều đường sức.</p>`:'<p>Không có điện tích nên các hạt nằm lộn xộn.</p>');
  else{const on=q.filter(v=>v).length;say(!any?'<p>Chọn ít nhất một điện tích để có đường sức.</p>':`<p>Đường sức đi ra từ điện tích dương, đi vào điện tích âm. Chỗ đường sức dày thì điện trường mạnh.</p><p>${on===2&&q[0]*q[1]<0?'Thử đổi q₂ thành điện tích dương.':'Kéo các điện tích để thấy đường sức thay đổi.'}</p>`)}
},{noPause:true});
if(Q.has('het'))lac=1;
