/*{"title":"Động năng và thế năng chuyển hoá qua lại","height":510,"out":64,"label":"Người trượt ván trên máng hoặc con lắc, kèm các cột động năng, thế năng, cơ năng và nhiệt"}*/
// ?che-do=van | lac ; ms=1 có ma sát ; h: độ cao thả, doan: độ cao em đoán ; t: số giây đã chạy (đứng hình)
// Vật trượt dọc đường cong, lực cản không đổi f. Van: 50 kg, f = 35 N. Lắc: 0,5 kg, dây 1 m, f = 0,2 N (quay chậm 2 lần). P = 10m.
const g0=10,C={van:{m:50,f:35,hm:4,h:3,st:.1,d:1,tl:1,ten:'người trượt ván',d0:0},lac:{m:.5,f:.2,hm:.7,h:.4,st:.02,d:2,tl:.5,ten:'quả nặng',d0:2}};
function duong(pt){const p=pt.map(q=>[...q,0]);for(let i=1;i<p.length;i++)p[i][2]=p[i-1][2]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return p}
C.van.p=duong(Array.from({length:401},(_,i)=>{const x=-5+i*8.6/400;return[x,4*(x<0?(x/5)**2:(x/3.6)**2)*1.08]}));C.lac.p=duong(Array.from({length:401},(_,i)=>{const a=(i/200-1)*1.42;return[Math.sin(a),1-Math.cos(a)]}));
const tai=(p,s)=>{let a=0,b=p.length-1;while(b-a>1){const m=a+b>>1;p[m][2]<=s?a=m:b=m}const k=clamp((s-p[a][2])/(p[b][2]-p[a][2]),0,1);return[lerp(p[a][0],p[b][0],k),lerp(p[a][1],p[b][1],k),(p[b][1]-p[a][1])/(p[b][2]-p[a][2]),Math.atan2(p[b][1]-p[a][1],p[b][0]-p[a][0])]},
 dau=(p,h)=>{let i=0;while(p[i][1]>h)i++;return p[i-1][2]+(p[i-1][1]-h)/(p[i-1][1]-p[i][1])*(p[i][2]-p[i-1][2])};
let cd=Q.get('che-do')==='lac'?'lac':'van',ms=Q.get('ms')==='1',h0,doan,s,v,q,chay,kq,nghi,E0;
const sg=seg('',[['van','Trượt ván'],['lac','Con lắc']],cd,k=>{cd=k;doi()}),sm=seg('Ma sát',[[false,'Tắt'],[true,'Bật']],ms,k=>{ms=k;lai()}),
 bt=button('Thả',()=>{lai();chay=true;if(!running)$('pause').click()},true),dm=x=>vn(x,C[cd].d)+' m',
 r1=range('Thả từ',1,4,.1,3,dm,x=>{h0=x;lai()}),r2=range('Em đoán',0,4,.1,1.5,dm,x=>{if(chay||kq)lai();doan=x});nhNua(104,r1,r2);
function lai(){const c=C[cd];s=dau(c.p,h0);v=q=0;chay=false;kq=0;nghi=false;E0=c.m*g0*h0}
function doi(){const c=C[cd],a=[[r1,c.hm/4],[r2,0]];for(const[r,m]of a){r.step=c.st;r.min=Math.round(m/c.st)*c.st;r.max=c.hm}h0=c.h;doan=cd==='lac'?.2:2;r1.put(h0);r2.put(doan);sm.box.lab.textContent=cd==='van'?'Ma sát':'Lực cản';lai()}
function buoc(T){const c=C[cd],n=Math.ceil(T/.001),e=T/n;for(let i=0;i<n&&chay&&!nghi;i++){const[,,k]=tai(c.p,s),f=ms?c.f/c.m:0,u=v;v-=g0*k*e;if(v)v-=Math.sign(v)*Math.min(Math.abs(v),f*e);else if(Math.abs(g0*k)<f){nghi=true}
  if(u&&u*v<=0){if(!kq&&u>0)kq=tai(c.p,s)[1];if(Math.abs(g0*k)<=f){nghi=true;v=0}}const d=v*e;s+=d;if(ms)q+=c.f*Math.abs(d)}if(nghi&&tai(c.p,s)[1]<h0*.02)s=dau(c.p,1e-4)}
doi();if(Q.has('h')){h0=+Q.get('h');r1.put(h0);lai()}if(Q.has('doan')){doan=+Q.get('doan');r2.put(doan)}if(Q.has('t')){chay=true;buoc(+Q.get('t'));running=false}
// Người trượt ván, gốc ở mặt máng, cao khoảng 42k
function nguoi(k){const c='#1f2937';for(const i of[-9,9])ball(i*k,-3*k,3*k,'#f59e0b','','',c);line([[-17*k,-9*k],[-13*k,-6.5*k],[13*k,-6.5*k],[17*k,-9*k]],'#7c3aed',3.2*k);
  line([[-8*k,-9*k],[-10*k,-16*k],[-2*k,-21*k]],'#1e3a8a',4.5*k);line([[8*k,-9*k],[9*k,-16*k],[-1*k,-21*k]],'#1d4ed8',4.5*k);line([[-1*k,-22*k],[3*k,-32*k]],'#ef4444',7*k);line([[3*k,-32*k],[-9*k,-27*k],[-15*k,-31*k]],'#f2b48a',3*k);line([[3*k,-32*k],[12*k,-27*k],[18*k,-32*k]],'#f2b48a',3*k);ball(5*k,-39*k,5*k,'#f2b48a');g.beginPath();g.arc(5*k,-40*k,5.6*k,Math.PI,0);g.fillStyle='#0f766e';g.fill()}
let hs=[];drags(()=>hs);
start((W,H,dt)=>{const c=C[cd];if(chay)buoc(dt*c.tl);const wd=W>560,X0=cd==='van',sw=wd?W-236:W,sh=wd?H:H-92,P=tai(c.p,s);let k,X,Y;
  if(X0){k=Math.min((sw-(wd?60:44))/8.6,(sh-(wd?74:62))/4.35);const ox=(sw-8.6*k)/2+5*k+(wd?10:8),gy=sh-18;X=x=>ox+x*k;Y=h=>gy-h*k;
    for(let i=0;i<=4;i++){line([[X(-5)-4,Y(i)],[X(3.6)+4,Y(i)]],'#e2e8f0',1.2);T(i+(i===4?' m':''),X(-5)-9,Y(i),{a:'right',s:13,min:11,c:K.mut})}
    const p=c.p.map(a=>[X(a[0]),Y(a[1])]);g.beginPath();p.forEach((a,i)=>i?g.lineTo(...a):g.moveTo(...a));g.lineTo(X(3.6),gy+10);g.lineTo(X(-5),gy+10);g.closePath();g.fillStyle='#e2d9f3';g.fill();line(p,'#6d5b95',4);
  }else{k=Math.min((sw-(wd?110:104))/2,(sh-60)/1.04);const ox=sw/2,gy=sh-36;X=x=>ox+x*k;Y=h=>gy-h*k;ground(ox-46,ox+46,Y(1),true);
    for(let i=0;i<=7;i++){const x=ox-k*.97-12;line([[x,Y(i/10)],[x+(i%5?5:9),Y(i/10)]],K.line,1.2);if(i%5===0||i===7)T(vn(i/10,1)+(i===7?' m':''),x-5,Y(i/10),{a:'right',s:13,min:11,c:K.mut})}line([[ox-k*.97-12,Y(0)],[ox-k*.97-12,Y(.7)]],K.line,1.4);
    line(c.p.filter(a=>a[1]<=.7).map(a=>[X(a[0]),Y(a[1])]),'#cbd5e1',1.6,[4,5]);line([[ox,Y(1)],[ox,Y(0)]],'#cbd5e1',1.4,[4,4])}
  // vạch độ cao lúc thả, chỗ em đoán, chỗ lên được
  line([[X(tai(c.p,dau(c.p,h0))[0]),Y(h0)],[X(X0?3.6:.97),Y(h0)]],K.blue,1.4,[5,5]);if(X0||!chay)T('độ cao lúc thả',X(X0?-1.1:0),Y(h0)-9,{s:13,c:K.blue,halo:true});
  const ph=h=>{let i=c.p.length-1;while(c.p[i][1]>h&&i>200)i--;return c.p[i]},co=(h,m,t,r,oy=0)=>{const a=ph(h),x=X(a[0]),y=Y(a[1]);if(X0){line([[x,y],[x,y-25]],m,2.4);g.beginPath();g.moveTo(x,y-25);g.lineTo(x+13,y-20);g.lineTo(x,y-15);g.fillStyle=m;g.fill();T(t,x-6,y-22+oy,{a:'right',s:13,w:700,c:m,halo:true})}else{ball(x,y,wd?10:8,'rgba(255,255,255,.8)','','',m);T(t,x+14,y+oy,{a:'left',s:13,w:700,c:m,halo:true})}return[x,y]};
  const D=co(doan,K.vio,wd||!X0||1?'đoán':'');
  if(kq)co(kq,K.green,X0?'lên tới '+dm(kq):dm(kq),1,Math.abs(kq-doan)<c.hm/7?(kq>=doan?-13:13):0);
  hs=[{x:D[0],y:D[1]-(X0?14:0),r:26,on:(_,y)=>{const u=clamp(Math.round((Y(0)-y)/k/c.st)*c.st,0,c.hm);if(chay||kq)lai();doan=u;r2.put(u)}}];
  const wt=c.m*g0*P[1],wd0=nghi?0:Math.max(0,E0-q-wt),vt=Math.sqrt(2*wd0/c.m),x=X(P[0]),y=Y(P[1]);
  if(!chay)hs.push({x,y:y-12,r:30,on:(_,yy)=>{h0=clamp(Math.round((Y(0)-yy)/k/c.st)*c.st,+r1.min,c.hm);r1.put(h0);lai()}});
  if(X0){g.save();g.translate(x,y-2);g.rotate(-P[3]);nguoi(wd?1.12:.8);g.restore()}else{line([[X(0),Y(1)],[x,y]],K.ink,2);ball(X(0),Y(1),3,K.ink);ball(x,y,wd?14:11,'#4ade80')}
  if(chay&&vt>.1&&!X0)vec(x,y,Math.cos(P[3])*Math.sign(v)*vt*(wd?20:14),-Math.sin(P[3])*Math.sign(v)*vt*(wd?20:14),K.ink,'v');
  if(X0&&chay)T('v = '+vn(vt,1)+' m/s',X(-.4),Y(0)-k*1.1-(wd?20:14),{s:15,w:700,halo:true});if(!X0)T('quay chậm 2 lần',X(0),sh-8,{s:12,min:11,c:K.mut});
  // cột năng lượng
  const J=u=>X0?vn(u,0):vn(u,2),N=[['động năng',[[wd0,'#f97316']]],['thế năng',[[wt,'#3b82f6']]],['cơ năng',[[wt,'#3b82f6'],[wd0,'#f97316']]],['nhiệt',[[Math.max(0,E0-wd0-wt),'#dc2626']]]],sum=a=>a.reduce((b,e)=>b+e[0],0);
  if(wd){const x0=sw+20,by=H-34,bh=H-86;T('Năng lượng (J)',x0+102,12,{s:13,c:K.mut});line([[x0-4,by-bh],[W-2,by-bh]],'#94a3b8',1.3,[4,4]);N.forEach(([n,a],i)=>{const X=x0+i*54,w=40;let y=by;for(const[e,m]of a){const h=bh*e/E0;box(X,y-h,w,h,0,m);y-=h}T(J(sum(a)),X+w/2,y-10,{s:14,w:700,halo:true});const z=n.split(' ');z.forEach((t,j)=>T(t,X+w/2,by+12+j*14,{s:13,min:12}))});line([[x0-4,by],[W-2,by]],K.line,1.8)}
  else N.forEach(([n,a],i)=>{const y=sh+8+i*21,x0=72,bw=W-x0-52;let x=x0;T(n,x0-6,y+8,{a:'right',s:13,min:12});for(const[e,m]of a){const w=bw*e/E0;box(x,y,w,16,0,m);x+=w}T(J(sum(a))+' J',x+5,y+8,{a:'left',s:13,min:12,w:700})});
  const sai=Math.abs(kq-doan),ok=sai<=(X0?.2:.04)+1e-9;
  say(`<p>${!chay?`${X0?'Người trượt ván':'Quả nặng'} sẽ lên tới độ cao nào ở bên kia? Đặt <b>Em đoán</b> rồi bấm Thả.`
   :!kq?(v>0&&P[0]<0?'Đi xuống: độ cao giảm nên thế năng giảm, tốc độ tăng nên động năng tăng.':'Đi lên: động năng chuyển dần thành thế năng nên vật chậm lại.')
   :nghi?'Vật đã dừng: cơ năng ban đầu đã chuyển hết thành nhiệt.'
   :`${ok?'<span class="ok">Đoán đúng!</span> ':`<span class="no">Lệch ${dm(sai)}.</span> `}${ms?`Lực cản làm một phần cơ năng thành nhiệt, nên chỉ lên tới ${dm(kq)}. Theo dõi tiếp xem vật dừng ở đâu.`:'Không có lực cản thì cơ năng giữ nguyên, nên vật lên đúng độ cao lúc thả.'}`}</p>`)
});
