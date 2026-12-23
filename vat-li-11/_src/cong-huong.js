/*{"title":"Dao động tắt dần và cộng hưởng","height":600,"out":66,"label":"Con lắc lò xo dao động tắt dần hoặc bị cưỡng bức, kèm đồ thị li độ theo thời gian hoặc đồ thị cộng hưởng"}*/
// m = 0,25 kg, k = 40 N/m => f0 ≈ 2,01 Hz. beta: hệ số tắt dần (1/s). mode=tat | cuong
const half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 130px'),show=(b,...r)=>r.forEach(e=>(e.closest('.f')||e).style.display=b?'':'none');
const w0=Math.sqrt(40/.25),f0=w0/TAU,C={a:['nhỏ',.08,'#2563eb',.8],b:['vừa',.5,'#0f766e',1.5],c:['lớn',2,'#b45309',2.4]}; // [tên, beta khi tắt dần, màu, beta khi cưỡng bức]
let mode=Q.get('mode')==='cuong'?'cuong':'tat',c=C[Q.get('c')]?Q.get('c'):'a',f=+(Q.get('f')||1),t=0,x=8,v=0,vet=[],pt={a:[],b:[],c:[]},on=0,fp=0;
const K0=222,be=k=>C[k][mode==='tat'?1:3],Bd=(f,b)=>{const w=TAU*f;return K0/Math.hypot(w0*w0-w*w,2*b*w)}; // biên độ ổn định (cm)
seg('',[['tat','Tắt dần'],['cuong','Cưỡng bức']],mode,q=>{mode=q;doi()});
const sc=seg('Lực cản',Object.entries(C).map(([k,q])=>[k,q[0]]),c,q=>{c=q;lam()}),rf=range('Tần số lực',.5,3.5,.1,f,q=>vn(q,1)+' Hz',q=>{f=q;on=0}),bt=button('Kéo ra rồi thả',()=>{lam();running=true},true),bx=button('Xoá điểm',()=>{pt={a:[],b:[],c:[]};on=0});
function lam(){t=0;x=mode==='tat'?8:0;v=0;vet=[];on=0}
function doi(){show(mode==='tat',bt);show(mode==='cuong',rf,bx);$('pause').style.display=mode==='tat'?'':'none';if(mode==='cuong'&&!running&&!Q.has('t'))$('pause').click();lam()}
const acc=()=>-w0*w0*x-2*be(c)*v+(mode==='cuong'?K0*Math.cos(fp):0),TM=8;
function buoc(dt){const n=Math.ceil(dt/.002),h=dt/n||0;for(let i=0;i<n;i++){v+=acc()*h;x+=v*h;fp+=TAU*f*h;t+=h}}
function vat(X,Y){const q=g.createLinearGradient(X-22,0,X+22,0);q.addColorStop(0,'#93c5fd');q.addColorStop(.35,'#dbeafe');q.addColorStop(1,'#3b82f6');box(X-20,Y-15,40,30,5,q,'#1e3a8a',1.5)}
start((W,H,dt)=>{const wide=W>560,b=be(c),co=C[c][2];
  if(mode==='tat'){if(t<TM)buoc(Math.min(dt,TM-t));if(dt&&t<TM)vet.push([t,x]);
    const gx=wide?178:98,top=62,A=axes(gx,top,W-gx-22,H-top-14,{x:[0,TM,wide?1:2],y:[-10,10,5],xl:'t (s)',yl:'x (cm)'}),cx=wide?76:38,y=A.Y(x);
    // bình chất lỏng: màu đậm theo lực cản
    const bw=wide?104:68,by=top-6;box(cx-bw/2,by,bw,H-by-4,[2,2,8,8],{a:'#f8fafc',b:'#dbeafe',c:'#fde9c8'}[c],'#94a3b8',1.5);T({a:'không khí',b:'nước',c:'dầu'}[c],cx,H-16,{s:12,c:K.mut});
    ground(cx-30,cx+30,14,true);spring(cx,15,cx,y-15,9,11);vat(cx,y);line([[cx+20,y],[A.X(t)-5,y]],'rgba(71,85,105,.4)',1.3,[2,4]);
    const env=s=>8*Math.exp(-b*s);plot(A,env,0,TM,K.red,1.6,[6,5]);plot(A,s=>-env(s),0,TM,K.red,1.6,[6,5]);
    const wd=Math.sqrt(w0*w0-b*b);plot(A,s=>env(s)*(Math.cos(wd*s)+b/wd*Math.sin(wd*s)),0,t,co,2.4,[],Math.max(2,Math.ceil(t*50)));ball(A.X(t),y,4.5,co);
    const mat=1-Math.exp(-2*b*TAU/wd);
    say(t<.05?`<p>Thả con lắc trong ba môi trường, xem biên độ giảm nhanh hay chậm. Cơ năng bị mất đã đi đâu?</p>`
     :t<TM-.02?`<p>Lực cản ${C[c][0]}: mỗi chu kì con lắc mất khoảng <b>${vn(mat*100,0)}%</b> cơ năng. Phần đó thành nhiệt làm nóng ${c==='a'?'không khí':c==='b'?'nước':'dầu'} và vật.</p>`
     :`<p>${c==='a'?'Lực cản của không khí nhỏ nên sau 8 s con lắc vẫn còn dao động.':c==='b'?'Lực cản lớn hơn nên biên độ giảm nhanh hơn.':'Lực cản lớn làm con lắc dừng chỉ sau vài dao động, như bộ giảm xóc của xe máy.'} Đường đỏ nét đứt là biên độ theo thời gian.</p>`)}
  else{const A0=Bd(f,b);buoc(dt);on+=dt;
    // ghi điểm khi dao động đã ổn định
    const wait=Math.min(5,3.2/b);if(on>wait&&!pt[c].some(q=>Math.abs(q[0]-f)<.01))pt[c].push([f,A0]);
    const pw=wide?W*.28:W*.3,cx=pw/2+2,top=62,yc=top+(H-top)*.5+8,s=(H-top-70)/2/21,arm=Math.cos(fp)*5;
    // cần rung có bánh lệch tâm
    const ey=22+arm;box(cx+16,8,wide?46:30,30,4,'#475569','#1f2937',1.3);const rx=cx+(wide?39:31);ball(rx,23,9,'#cbd5e1');ball(rx+Math.sin(fp)*5,23+arm,2.6,K.red);line([[cx-18,ey],[rx,ey]],K.red,3.5);
    const y=yc+x*s;spring(cx,ey,cx,y-15,9,11);vat(cx,y);line([[4,yc],[cx-24,yc]],'#94a3b8',1.2,[4,4]);
    const ya=A0*s;line([[cx+(wide?38:27),yc-ya],[cx+(wide?38:27),yc+ya]],on>wait?co:'#cbd5e1',3);for(const q of[-1,1])line([[cx+(wide?32:23),yc+q*ya],[cx+(wide?44:31),yc+q*ya]],on>wait?co:'#cbd5e1',3);if(wide)T('2A',cx+54,yc,{s:13,w:650,c:on>wait?co:'#94a3b8'});
    const gx=pw+(wide?58:40),G1=axes(gx,38,W-gx-26,H-66,{x:[0,4,1],y:[0,12,3],xl:'f lực (Hz)',yl:'A (cm)'});
    if(Object.values(pt).some(P=>P.length>4||P.some(q=>Math.abs(q[0]-f0)<.06)))line([[G1.X(f0),38],[G1.X(f0),H-28]],K.vio,1.4,[5,4]),T('f₀',G1.X(f0)+11,H-40,{s:13,c:K.vio,w:700,halo:true});
    for(const k in pt){const P=pt[k].slice().sort((a,b)=>a[0]-b[0]),cc=C[k][2];if(P.length>3){const q=[];for(let i=0;i<=120;i++){const u=lerp(P[0][0],P[P.length-1][0],i/120);q.push([G1.X(u),G1.Y(Math.min(12.5,Bd(u,be(k))))])}line(q,cc,k===c?2.4:1.5)}for(const[u,w]of P)ball(G1.X(u),G1.Y(w),4.2,cc)}
    const nP=pt[c].length,gan=Math.abs(f-f0)<.06;
    say(on<wait?`<p>${pt[c].length?'':'Nhiệm vụ: tìm tần số lực làm con lắc dao động mạnh nhất. '}Chờ vài giây cho biên độ ổn định, điểm số liệu sẽ tự hiện.</p>`
     :gan?`<p><span class="ok">Cộng hưởng.</span> Lực đẩy đúng nhịp riêng f₀ = ${vn(f0,1)} Hz nên biên độ lớn nhất, ${vn(A0,1)} cm. ${Object.values(pt).filter(q=>q.length).length<2?'Đổi lực cản rồi đo lại quanh f₀ để so hai đỉnh.':'Lực cản càng lớn, đỉnh càng thấp và tù.'}</p>`
     :`<p>Con lắc dao động với đúng tần số của lực, ${vn(f,1)} Hz, biên độ ${vn(A0,1)} cm. ${nP<4?'Đổi tần số để tìm chỗ biên độ lớn nhất.':f<f0?'Lực còn chậm hơn nhịp riêng f₀.':'Lực đã nhanh hơn nhịp riêng f₀.'}</p>`)}
});doi();
if(Q.has('n')){for(const k of(Q.get('cs')||c))for(const u of[.5,1,1.5,1.8,1.9,2,2.1,2.3,2.7,3.2])pt[k].push([u,Bd(u,be(k))]);on=9}
if(Q.has('t')){buoc(+Q.get('t'));running=false}
