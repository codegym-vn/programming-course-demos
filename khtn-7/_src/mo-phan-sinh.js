/*{"title":"Cây thân gỗ lớn lên ở đâu?","height":580,"out":66,"label":"Cây thân gỗ cạnh thước đo, có vạch sơn đỏ trên thân ở độ cao 1 m; hai vòng phóng to: ngọn cây và mặt cắt ngang thân"}*/
// ?doan=0..2 ; nam=0..10 ; cat=năm cắt ngọn
let doan=Q.has('doan')?+Q.get('doan'):-1,n=+(Q.get('nam')||0),den=n,cat=Q.has('cat')?+Q.get('cat'):99,tg=0;const N=10;
const hien=(e,on)=>(e.closest('.f')||e).style.display=on?'':'none';
const cao0=t=>2.5+9*(1-Math.exp(-Math.max(-2.2,t)/10)),cao=t=>t>cat?cao0(cat)-.3:cao0(t),kinh=t=>4+1.7*t;
const OP=['Vẫn ở 1 m','Lên khoảng 3 m','Lên gần ngọn'],cd=OP.map((t,i)=>button(t,()=>{doan=i;den=N;ui()},true)),rn=range('Sau khi sơn',0,N,.1,n,v=>vn(Math.floor(v),0)+' năm',v=>{n=den=v}),
 bt=button('Lớn tiếp',()=>{if(n>=N-.01)n=cat<99?cat:0;den=N},true),bc=button('Cắt ngọn',()=>{if(cat<99)cat=99;else{if(n>7)n=5;cat=n;den=N}ui()}),bl=button('Làm lại',()=>{cat=99;n=den=0;doan=-1;ui()});
function ui(){const d=doan<0;cd.forEach(b=>hien(b,d));for(const e of[rn,bt,bc,bl])hien(e,!d);bc.textContent=cat<99?'Không cắt':'Cắt ngọn'}ui();
// cành: độ cao mọc cố định, sinh ra khi ngọn đi qua độ cao đó
const CA=[];{const r=rng(31);for(let i=0,h=1.75;h<9.4;i++,h+=.3+r()*.1){let t=-2.2;while(cao0(t)<h+.25&&t<N)t+=.05;CA.push({h,t,d:i%2?1:-1,a:.62+r()*.25,k:.85+r()*.35,r:r()})}}
function tan(cx,y,s,hc){const la=[];for(const c of CA){if(c.h>hc-.12||n<c.t)continue;const u=n-c.t,gan=cat<n&&cao0(cat)-c.h<2.1?1:0;const l=Math.min((.22+.36*Math.pow(u,.68))*c.k,1.75)+gan*.17*(n-cat),a=c.a-gan*Math.min(.3,.07*(n-cat)),x0=cx,y0=y-c.h*s,L=l*s,P=q=>[x0+c.d*Math.sin(a+.25*q)*L*q,y0-Math.cos(a+.1*q)*L*q];
    const w=Math.max(1.4,Math.min(5,u*.45+1));line([P(0),P(.35),P(.7),P(1)],'#7a5433',w);
    for(const[q,z]of[[.5,.55],[.72,-.5]]){const p=P(q),e=[p[0]+c.d*Math.sin(a+z)*L*.3,p[1]-Math.cos(a+z)*L*.3];line([p,e],'#7a5433',Math.max(1,w*.5));la.push([e[0],e[1],c.r+q,L])}la.push([...P(1),c.r,L],[...P(.8),c.r+.4,L],[...P(.46),c.r+.2,L])}
  const z=clamp(s*.26,6,13);for(const[x,Y,r,L]of la)svE(x,Y,z*1.15*clamp(L/22,.5,1),z*clamp(L/22,.5,1),'#3c8538');for(const[x,Y,r,L]of la)for(let k=0;k<6;k++){const b=r*9+k*1.06;svLa(x,Y,b,z*(.8+nhNg(r*50+k)*.45)*clamp(L/22,.55,1.05),z*.52,['#57b34a','#6cc45a','#43963c'][Math.floor(nhNg(r*91+k*3)*3)],'#2e7030')}}
function cay(cx,y,s){const hc=cao(n),b=Math.max(5,kinh(n)/100*s*2),p=[[cx-b*.68,y],[cx-b*.5,y-b*.5],[cx-1.6,y-hc*s],[cx+1.6,y-hc*s],[cx+b*.5,y-b*.5],[cx+b*.68,y]];
  tan(cx,y,s,hc);g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.fillStyle='#8b6240';g.fill();g.strokeStyle='#5b3d24';g.lineWidth=1.2;g.lineJoin='round';g.stroke();
  for(let h=.2;h<hc-.7;h+=.32){const w=b*.5*(1-h/hc);line([[cx-w*.4,y-h*s],[cx-w*.25,y-(h+.16)*s]],'rgba(60,38,20,.5)',1.1)}
  const w=b*.5*(1-1/hc)+1.6,Y=y-s;box(cx-w,Y-3.5,w*2,7,1.5,'#dc2626','#7f1d1d',1);
  const t=y-hc*s;if(cat<n){line([[cx-5,t+1],[cx+5,t-1]],'#f0c48a',4)}else for(const[a,l]of[[-1.57,13],[-.95,11],[-2.2,11],[-.35,9],[-2.8,9]])svLa(cx,t+3,a,l*clamp(s/34,.7,1.2),6,'#8fd46e','#2e7030');return t}
function kinhLup(x,y,R,f){g.save();g.beginPath();g.arc(x,y,R,0,TAU);g.fillStyle='#f8fafc';g.fill();g.clip();f();g.restore();g.beginPath();g.arc(x,y,R,0,TAU);g.strokeStyle='#475569';g.lineWidth=2.6;g.stroke()}
function ngon(x,y,R){kinhLup(x,y,R,()=>svO(x,y,R/60,()=>{if(cat<n){box(-16,-4,32,80,1,'#b98a5a','#5b3d24',2);svE(0,-4,16,5,'#f3d9ab','#5b3d24',2);const l=clamp((n-cat)*9,4,44);for(const d of[-1,1]){line([[d*15,26],[d*(15+l*.5),26-l*.7]],'#6aa84f',4);svLa(d*(15+l*.5),26-l*.7,d>0?-.8:-2.35,10+l*.35,9,'#8fd46e')}return}
  const p=.5+.5*Math.sin(tg*3);sv('M-17 62L-15 8C-14 -10 14 -10 15 8L17 62Z','#b9dd92','#4c7f2a',1.8);for(const d of[-1,1]){sv(d>0?'M14 22C34 16 44 -8 30 -40C18 -26 10 -8 12 6Z':'M-14 22C-34 16 -44 -8 -30 -40C-18 -26 -10 -8 -12 6Z','#86c95f','#3c7a2c',1.8);sv(d>0?'M16 52C44 48 58 24 54 -6C36 6 20 22 15 38Z':'M-16 52C-44 48 -58 24 -54 -6C-36 6 -20 22 -15 38Z','#6cb84c','#3c7a2c',1.8)}
  sv('M-13 14C-14 -12 14 -12 13 14C6 20 -6 20 -13 14Z',`rgb(${Math.round(250)},${Math.round(190+p*30)},60)`,'#b45309',1.4);for(let i=0;i<11;i++){const a=i%4*6.4-9.6+(i>3?i>7?3:1:0),b=-1+Math.floor(i/4)*6;if(Math.abs(a)<11)svE(a,b+2,2.5,2.3,'rgba(255,255,255,.55)','#b45309',.8)}}))}
function thot(x,y,R){const d=kinh(n),r=R*.9*Math.sqrt(d/kinh(N))*.96+0,k=r/d*2,rg=r*.8;kinhLup(x,y,R,()=>{svE(x,y,r,r,'#7a5536','#4a2f1a',1.6);svE(x,y,r*.93,r*.93,'#e39a62');const p=.5+.5*Math.sin(tg*3);svE(x,y,rg+r*.045,rg+r*.045,`rgb(250,${Math.round(190+p*30)},60)`,'#b45309',1);svE(x,y,rg,rg,'#f1d6a0');const v=2+n;for(let i=1;i<v;i++){const q=rg*(1.2+1.7*(i-1)+1.1)/(1.2+1.7*(v-1)+1.1);svE(x,y,q,q,0,'#a8743c',1.2)}svE(x,y,rg*.045+1,rg*.045+1,'#a8743c')});return{r,rg}}
start((W,H,dt)=>{tg+=dt;if(n<den)n=Math.min(den,n+dt*1.5);rn.put(n);const w=W>560,yg=H-16,s=(H-34)/(w?9.2:9.3),cx=w?W*.3:94,hc=cao(n),R=w?Math.min(H*.19,82):Math.min(H*.17,54),ix=w?W*.69:W-R-8,iy1=w?H*.25:H*.22,iy2=w?H*.74:H*.71;
  // đất, thước
  g.fillStyle='#e7f3dd';g.fillRect(0,yg,W,16);line([[0,yg],[W,yg]],'#6b8f4e',2.4);const rx=w?46:20;line([[rx,yg],[rx,yg-9*s]],'#475569',2);for(let m=0;m<=9;m++){line([[rx,yg-m*s],[rx+7,yg-m*s]],'#475569',1.8);if(m&&(w||m%2))T(m+(w?' m':''),rx-6,yg-m*s,{a:'right',s:13,min:11.5,c:K.mut})}
  line([[rx+8,yg-s],[w?ix-R:W-R*2-14,yg-s]],'rgba(220,38,38,.4)',1.3,[5,5]);
  const t=cay(cx,yg,s);
  line([[rx+9,t],[cx-9,t]],'#15803d',1.3,[4,4]);T(vn(hc,1)+' m',w?rx+14:rx+9,t-9,{a:'left',s:15,min:13,w:750,c:'#15803d',halo:true});T('vạch sơn 1 m',w?cx+kinh(n)/100*s+16:cx+14,yg-s+(w?13:11),{a:'left',s:14,min:12,w:700,c:'#b91c1c',halo:true});
  line([[cx+5,t+3],[ix-R*.96,iy1-R*.2]],'#64748b',1.2);line([[cx+6,yg-s],[ix-R*.9,iy2+R*.4]],'#64748b',1.2);
  ngon(ix,iy1,R);const{r,rg}=thot(ix,iy2,R);T(w?'Ngọn cây':'Ngọn cây',ix,iy1-R-11,{s:15,min:13,w:700});T((w?'Cắt ngang thân ở vạch sơn: ':'Thân rộng ')+vn(kinh(n),0)+' cm',w?ix:ix-2,iy2-R-11,{s:15,min:13,w:700,halo:true});
  if(w){const lx=ix+R+16,nh=(a,b,x,y,ly,c)=>{line([[x,y],[lx-4,ly]],'#475569',1.1);ball(x,y,2.6,'#475569','','','#fff');T(a,lx,ly-(b?8:0),{a:'left',s:14,w:650,c:c||K.ink,min:12.5});if(b)T(b,lx,ly+8,{a:'left',s:14,w:650,c,min:12.5})};
    if(cat>=n)nh('Mô phân','sinh đỉnh',ix+R*.08,iy1+R*.06,iy1,'#b45309');else nh('Chồi bên','mọc dài',ix+R*.43,iy1+R*.17,iy1,'#15803d');const q=(u,a)=>[ix+Math.cos(a)*u,iy2+Math.sin(a)*u];nh('Vỏ',0,...q(r*.965,-.75),iy2-R*.86);nh('Mạch rây',0,...q(r*.89,-.42),iy2-R*.46);nh('Mô phân','sinh bên',...q(rg+r*.02,0),iy2+2,'#b45309');nh('Mạch gỗ',0,...q(rg*.6,.5),iy2+R*.55)}
  else T('Mô phân sinh tô vàng',W-5,iy2+R+12,{a:'right',s:12,min:11.5,w:650,c:'#b45309',halo:true});
  bt.disabled=n<den;bt.textContent=n>=N-.01?'Xem lại':'Lớn tiếp';
  say(doan<0?'<p>Cây cao 2,5 m, có vạch sơn đỏ trên thân cách mặt đất 1 m. <b>Sau 10 năm, vạch sơn ở đâu?</b></p>':n<den-.01?'<p>Cây đang lớn. Nhìn vạch sơn, ngọn cây và bề ngang thân.</p>':cat<n?'<p>Mất ngọn là mất mô phân sinh đỉnh của thân chính nên thân <b>ngừng cao</b>; các chồi bên mọc mạnh, tán rộng ra. Thân vẫn <b>to thêm</b>.</p>':n>=N-.01&&cat>90?`<p>${doan===0?'<span class="ok">Em đoán đúng.</span>':'<span class="no">Không phải.</span>'} Vạch vẫn ở 1 m: cây cao thêm ở <b>ngọn</b> (mô phân sinh đỉnh) và to ra nhờ <b>mô phân sinh bên</b>. Thử cắt ngọn.</p>`:'<p>Kéo thanh trượt để xem từng năm. Mỗi năm thân thêm một vòng gỗ. Thân cây vẽ to gấp đôi cho dễ nhìn.</p>')
},{noPause:true})
