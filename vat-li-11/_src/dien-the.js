/*{"title":"Công của lực điện và điện thế","height":580,"out":66,"label":"Điện trường đều giữa hai bản phẳng nằm ngang; chế độ một tính công của lực điện theo nhiều đường đi, chế độ hai đo điện thế bằng đầu dò"}*/
// ?che=duong|the ; di=thang|gap|vong (đã đi xong) ; U (V), h (cm)
const D=10,RW=15,HM=8,HN=3,XM=2,XN=12.5,show=(e,on)=>(e.closest('.f')||e).style.display=on?'':'none',half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 130px');
let che=Q.get('che')||'duong',dau=+(Q.get('q')||1),U0=+(Q.get('U')||200),h=+(Q.get('h')||3),xp=7,pos=[XM,HM],cur=null,run=false,luu={},t=0,xong='';
const QC=2e-9,E0=2000,A=y=>dau*QC*E0*(HM-y)/100*1e9; // nJ; mốc tính từ M
const DG={thang:['Thẳng','#2563eb',[[XM,HM],[XN,HN]]],gap:['Gấp khúc','#15803d',[[XM,HM],[XM,1.2],[XN,1.2],[XN,HN]]],vong:['Vòng lên','#7c3aed',(()=>{const p=[];for(let i=0;i<=40;i++){const k=i/40;p.push([lerp(XM,XN,k)+1.1*Math.sin(k*TAU),lerp(HM,HN,k)+3.2*Math.sin(k*Math.PI)*(1-k*.45)*1.0-.0])}return p.map(a=>[a[0],Math.min(a[1],9.4)])})()],tay:['Tự kéo','#b45309',null]};
seg('',[['duong','Công theo đường đi'],['the','Điện thế']],che,k=>{che=k;ui()});
const sq=seg('Điện tích q',[[1,'+2 nC'],[-1,'−2 nC']],dau,k=>{dau=k;luu={};ve0()});
const bs=['thang','gap','vong'].map(k=>button(DG[k][0],()=>di(k),k==='thang'));
const rU=range('U giữa hai bản',100,300,20,U0,v=>v+' V',v=>U0=v),rh=range('Cách bản âm h',0,10,.1,h,v=>vn(v,1)+' cm',v=>h=v);half(rU,rh);
function ve0(){pos=[XM,HM];cur=null;run=false;t=0;xong=''}
function di(k){ve0();cur={k,p:[[XM,HM]],s:[[0,0]]};run=true}
function ui(){for(const e of[sq,...bs])show(e,che==='duong');for(const e of[rU,rh])show(e,che==='the')}ui();
function them(p){const a=cur.p.at(-1),d=Math.hypot(p[0]-a[0],p[1]-a[1]);if(d<.03)return;cur.p.push(p);cur.s.push([cur.s.at(-1)[0]+d,A(p[1])]);pos=p}
function het(){run=false;xong=cur.k;luu[cur.k]=cur;cur=null}
function buoc(dt){const P=DG[cur.k][2];let L=0;for(let i=1;i<P.length;i++)L+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);t+=dt*6/L;them(along(P,Math.min(1,t)));if(t>=1)het()}
let hs=[];drags(()=>hs);
function banE(X,Y){const th=9,a=X(0),b=X(RW);for(const i of[1,0]){const y=i?Y(D)-th:Y(0);box(a,y,b-a,th,2,i?'#dc2626':'#2563eb');for(let j=0;j<9;j++){const x=lerp(a,b,(j+.5)/9),c=y+th/2;line([[x-3,c],[x+3,c]],'#fff',1.6);if(i)line([[x,c-3],[x,c+3]],'#fff',1.6)}}
  for(let j=0;j<7;j++){const x=lerp(a,b,(j+.5)/7);arrow(x,Y(D-.15),x,Y(.2),'#f6cfa6',1.3)}}
start((W,H,dt)=>{const w=W>560,pw=w?W*.56:W-12,ph=w?H-40:(H-40)*.56,X=x=>(w?8:6)+x/RW*pw,Y=y=>14+ph-y/D*ph,gx=w?X(RW)+50:40,gy=w?34:Y(0)+46,gw=W-gx-22,gh=(w?H-34:H-22)-gy;banE(X,Y);
  if(che==='duong'){if(run)buoc(dt);hs=[{x:X(pos[0]),y:Y(pos[1]),on:(a,b)=>{const p=[clamp((a-X(0))/pw*RW,.5,RW-.5),clamp((14+ph-b)/ph*D,.5,D-.5)];run=false;if(!cur||cur.k!=='tay'){cur={k:'tay',p:[[XM,HM]],s:[[0,0]]};if(xong||Math.hypot(pos[0]-XM,pos[1]-HM)>.1){pos=[XM,HM]}xong=''}const a0=cur.p.at(-1),d=Math.hypot(p[0]-a0[0],p[1]-a0[1]),n=Math.ceil(d/.3);for(let i=1;i<=n;i++)them([lerp(a0[0],p[0],i/n),lerp(a0[1],p[1],i/n)]);if(Math.hypot(p[0]-XN,p[1]-HN)<.45){them([XN,HN]);het()}}}];
    line([[X(0),Y(HM)],[X(RW),Y(HM)]],'#cbd5e1',1.2,[4,4]);line([[X(0),Y(HN)],[X(RW),Y(HN)]],'#cbd5e1',1.2,[4,4]);
    for(const k in luu)line(luu[k].p.map(p=>[X(p[0]),Y(p[1])]),DG[k][1],2,[6,4]);if(cur)line(cur.p.map(p=>[X(p[0]),Y(p[1])]),DG[cur.k][1],3);
    for(const[x,y,n,ox]of[[XM,HM,'M',-15],[XN,HN,'N',16]]){ball(X(x),Y(y),5,'#1f2937');T(n,X(x)+ox,Y(y)-9,{s:15,w:700,halo:true})}
    const x=X(pos[0]),y=Y(pos[1]);vec(x,y,0,dau*clamp(ph*.13,24,40),K.red,'F',{gap:13});ball(x,y,10,dau>0?'#dc2626':'#2563eb');line([[x-5,y],[x+5,y]],'#fff',2.2);if(dau>0)line([[x,y-5],[x,y+5]],'#fff',2.2);
    const S=dau>0?[-100,300,100]:[-300,100,100],ax=axes(gx,gy,gw,gh,{x:[0,30,10],y:S,xl:'s (cm)',yl:'Công A (nJ)'}),a1=A(HN);line([[ax.X(0),ax.Y(a1)],[ax.X(30),ax.Y(a1)]],'#f59e0b',1.4,[4,4]);
    const ds=c=>{line(c.s.filter(q=>q[0]<=30).map(q=>[ax.X(q[0]),clamp(ax.Y(q[1]),gy,gy+gh)]),DG[c.k][1],2.4)};for(const k in luu){ds(luu[k]);const e=luu[k].s.at(-1);if(e[0]<=30)ball(ax.X(e[0]),ax.Y(e[1]),4.5,DG[k][1])}if(cur)ds(cur);
    const a=A(pos[1]),n=Object.keys(luu).length,v=Math.round(a);
    say(xong?`<p>${xong==='tay'?'Đường tự kéo':'Đường '+DG[xong][0].toLowerCase()}: công của lực điện từ M đến N là <b>${vn(Math.round(a1),0)} nJ</b>. ${n>1?`Cả ${n} đường đã đi cho cùng kết quả, vì công chỉ phụ thuộc điểm đầu và điểm cuối.`:'Thử đường khác, công có đổi không?'}</p>`
      :cur&&cur.s.length>1?`<p>Công từ M đến đây: <b>${vn(v,0)} nJ</b>. ${cur.s.at(-1)[1]>cur.s.at(-2)[1]+.01?'Điện tích đi cùng chiều lực nên lực điện sinh công dương.':cur.s.at(-1)[1]<cur.s.at(-2)[1]-.01?'Điện tích đi ngược chiều lực nên lực điện sinh công âm.':'Đi vuông góc với lực nên lực điện không sinh công.'}</p>`
      :'<p>Đưa điện tích từ M đến N bằng ba đường, hoặc tự kéo theo đường của em. Đoán xem đường nào lực điện sinh công nhiều nhất.</p>')}
  else{const V=U0*h/D,x=X(xp),y=Y(h);hs=[{x,y,on:(a,b)=>{xp=clamp((a-X(0))/pw*RW,.8,RW-3.2);h=Math.round(clamp((14+ph-b)/ph*D,0,D)*10)/10;rh.put(h)}}];
    for(let i=1;i<10;i++)line([[X(0),Y(i)],[X(RW),Y(i)]],'#cfd6e1',1.1,[3,4]);line([[X(0),y],[X(RW),y]],K.vio,2.4);
    // vôn kế hiện số, dây đen nối bản âm, dây đỏ là đầu dò
    const vw=clamp(pw*.2,74,90),vh=ph<190?62:78,vx=X(RW)-vw-8,vy=Y(D)+ph*.5-vh/2;g.beginPath();g.moveTo(vx+vw*.3,vy+vh);g.quadraticCurveTo(vx+vw*.3,Y(0)-6,vx+vw*.2,Y(0)+2);g.strokeStyle='#1f2937';g.lineWidth=2.4;g.stroke();g.beginPath();g.moveTo(vx+vw*.7,vy+vh);g.bezierCurveTo(vx+vw*.7,vy+vh+26,vx-30,vy+vh+20,x+12,y-12);g.strokeStyle='#dc2626';g.stroke();
    box(vx,vy,vw,vh,8,'#facc15','#854d0e',1.6);box(vx+6,vy+6,vw-12,vh*.4,3,'#dfe9d8','#64748b',1.2);T(vn(V,0)+' V',vx+vw/2,vy+6+vh*.2,{s:16,w:700});ball(vx+vw/2,vy+vh*.72,vh*.14,'#334155');line([[vx+vw/2,vy+vh*.72],[vx+vw/2+vh*.08,vy+vh*.64]],'#fff',2);ball(vx+vw*.3,vy+vh-4,3.4,'#1f2937');ball(vx+vw*.7,vy+vh-4,3.4,'#dc2626');
    line([[x+13,y-13],[x+4,y-4]],'#dc2626',6);line([[x+4,y-4],[x,y]],'#475569',2.4);ball(x,y,4,K.vio);
    const ax=axes(gx,gy,gw,gh,{x:[0,10,2],y:[0,300,100],xl:'h (cm)',yl:'V (V)'});line([[ax.X(0),ax.Y(0)],[ax.X(10),ax.Y(U0)]],K.blue,2.5);line([[ax.X(0),ax.Y(V)],[ax.X(h),ax.Y(V)],[ax.X(h),ax.Y(0)]],K.vio,1.3,[4,4]);ball(ax.X(h),ax.Y(V),5.5,K.vio);
    const ok=Math.abs(V-120)<1;
    say(`<p>${ok?'<span class="ok">Đúng 120 V!</span> Kéo đầu dò sang ngang: số chỉ không đổi, vì cả đường tím là một đường đẳng thế.':`V = ${vn(V,0)} V so với bản âm (mốc 0 V). Càng gần bản dương, điện thế càng cao.`}</p><p>${ok?`Độ dốc đồ thị là E = U/d = ${vn(U0/D*100,0)} V/m.`:'<b>Nhiệm vụ:</b> tìm những điểm có điện thế 120 V.'}</p>`)}
},{noPause:true});
if(Q.has('di')){for(const k of Q.get('di').split(',')){di(k);while(run)buoc(.03)}}
