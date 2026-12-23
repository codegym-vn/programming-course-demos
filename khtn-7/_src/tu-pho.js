/*{"title":"Từ phổ và đường sức từ","height":600,"out":64,"label":"Nam châm dưới tấm nhựa rắc mạt sắt, các đường sức từ và một kim nam châm kéo đi được"}*/
(()=>{'use strict'; // tách tên biến khỏi base.js
// ?nc=thang|u|bi-mat ; xem=mat-sat|duong-suc ; go=0..3 số lần đã gõ ; x, y vị trí kim ; seed
// Nam châm từ hoá đều: từ trường bên ngoài do "từ tích" trên hai mặt đầu cực, mỗi phần nhỏ tạo trường tỉ lệ 1/r² trong không gian. Bỏ qua từ trường Trái Đất.
const NL=[['thang','Nam châm thẳng'],['u','Chữ U'],['bi-mat','Bị che']],DEF={thang:[3.4,1.6],u:[3.1,.3],'bi-mat':[0,2.1]};
let nc=DEF[Q.get('nc')]?Q.get('nc'):'thang',xem=Q.get('xem')||'mat-sat',go=+(Q.get('go')||0),gv=go/3,mx=+(Q.get('x')||DEF[nc][0]),my=+(Q.get('y')||DEF[nc][1]),th=9,om=0,cham=Q.has('x'),key='',LS=[],FS=[],lac=0,dao=1,tl='',R0=rng(+(Q.get('seed')||Date.now()%1e6));R0();
const HL=2.4,HW=.52,UX=2,UY=1.25,UH=.45,UC=-1.2,P=[];
function napCuc(){P.length=0;const u=nc==='u',m=u?UH:HW,d=nc==='bi-mat'?dao:1;for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++){const a=i/2*m*.86,z=j*m*.6;if(u)P.push([UX,UY+a,z,1],[UX,-UY+a,z,-1]);else P.push([HL*d,a,z,1],[-HL*d,a,z,-1])}}
function B(x,y){let p=0,q=0;for(const[a,b,z,k]of P){const u=x-a,v=y-b,r=u*u+v*v+z*z+.012,w=k/(r*Math.sqrt(r));p+=u*w;q+=v*w}return[p/15,q/15]}
const trong=(x,y,e=0)=>nc==='u'?(x>UC?x<UX+e&&Math.abs(Math.abs(y)-UY)<UH+e:Math.abs(Math.hypot(x-UC,y)-UY)<UH+e):Math.abs(x)<HL+e&&Math.abs(y)<HW+e;
// đi theo từ trường từ (x,y); dừng khi chạm nam châm hoặc ra quá xa
function duong(x,y,dir,ax,ay){const p=[[x,y]],h=.06*dir;for(let i=0;i<1500;i++){let[a,b]=B(x,y),m=Math.hypot(a,b)||1;const u=x+a/m*h/2,v=y+b/m*h/2;[a,b]=B(u,v);m=Math.hypot(a,b)||1;x+=a/m*h;y+=b/m*h;p.push([x,y]);if(Math.abs(x)>ax||Math.abs(y)>ay){p.ra=1;return p}if(i>3&&trong(x,y,.005))return p}return p}
function vien(){const L=[];const n=240;if(nc==='u'){const S=[];for(const s of[1,-1]){for(let i=0;i<60;i++)S.push([lerp(UC,UX,i/60),s*(UY+UH),0,s],[lerp(UC,UX,i/60),s*(UY-UH),0,-s]);for(let i=0;i<=24;i++)S.push([UX,s*UY+lerp(-UH,UH,i/24),1,0])}return S.map(([x,y,a,b])=>[x+a*.05,y+b*.05,a,b])}
  for(let i=0;i<n;i++){const t=(i+.5)/n*(4*HL+4*HW);let q;if(t<2*HW)q=[HL,t-HW,1,0];else if(t<2*HW+2*HL)q=[HL-(t-2*HW),HW,0,1];else if(t<4*HW+2*HL)q=[-HL,HW-(t-2*HW-2*HL),-1,0];else q=[-HL+(t-4*HW-2*HL),-HW,0,-1];L.push([q[0]+q[2]*.05,q[1]+q[3]*.05,q[2],q[3]])}return L}
function dung(W,H,s){napCuc();const a=W/2/s,b=H/2/s,r=rng(5),st=11/s;FS=[];LS=[];for(let x=-a+st/2;x<a;x+=st)for(let y=-b+st/2;y<b;y+=st){const u=x+(r()-.5)*st*.9,v=y+(r()-.5)*st*.9;if(trong(u,v,.05))continue;const f=B(u,v);FS.push([u,v,Math.atan2(f[1],f[0])+(r()-.5)*.2,clamp(.24+.2*Math.log(Math.hypot(...f)*55+1),.2,1),r()*TAU])}
  // gieo đường sức đều theo lượng từ trường đi qua viền nam châm
  for(const d of[1,-1]){const V=vien().map(q=>{const f=B(q[0],q[1]);return[q[0],q[1],Math.max(0,d*(f[0]*q[2]+f[1]*q[3]))]}),t=V.reduce((s,q)=>s+q[2],0),N=nc==='u'?20:22;let c=0,k=.5;for(const q of V){c+=q[2]/t*N;if(c>=k){k++;const p=duong(q[0],q[1],d,a*2.6,b*2.6);if(d>0)LS.push(p);else if(p.ra)LS.push(p.reverse())}}}}
const s1=seg('',NL,nc,v=>{nc=v;[mx,my]=DEF[v];cham=false;tl='';go=0;gv=0;key='';if(v==='bi-mat')cau();hien()});s1.box.style.flex='1 1 300px';
const s2=seg('',[['mat-sat','Mạt sắt'],['duong-suc','Đường sức từ']],xem,v=>{xem=v;hien()}),bg=button('',()=>{if(go>2){go=0;gv=0}else{go++;lac=1}hien()},true);
const t1=button('N bên trái',()=>{tl=-1}),t2=button('N bên phải',()=>{tl=1}),t3=button('Thanh khác',()=>{cau();tl='';key=''});
const rx=range('Kim: ngang',-5.4,5.4,.1,mx,v=>vn(v,1),v=>{mx=v;cham=true}),ry=range('Kim: dọc',-3,3,.1,my,v=>vn(v,1),v=>{my=v;cham=true});[rx,ry].forEach(r=>r.closest('.f').style.flex='1 1 44%');
function cau(){dao=R0()<.5?-1:1}if(nc==='bi-mat')cau();
function hien(){const b=nc==='bi-mat';nhHien(!b,s2.box);nhHien(!b&&xem==='mat-sat',bg);nhHien(b,t1,t2,t3);bg.textContent=go>2?'Rắc lại':'Gõ nhẹ';rx.put(mx);ry.put(my)}hien();
let hs=[];drags(()=>hs);
function net(p,X,Y,c,w,W,H){line(p.map(q=>[X(q[0]),Y(q[1])]),c,w);const n=p.length;if(n<14)return;const ms=n>150?[.22,.78]:[.5];for(const m of ms){const i=Math.floor(n*m),a=p[i-2],b=p[i+2],x=X(p[i][0]),y=Y(p[i][1]);if(x<8||x>W-8||y<8||y>H-8||trong(p[i][0],p[i][1],.3))continue;const t=Math.atan2(Y(b[1])-Y(a[1]),X(b[0])-X(a[0]));g.beginPath();for(const[k,r]of[[0,7],[2.5,6.5],[-2.5,6.5]])g.lineTo(x+r*Math.cos(t+k),y+r*Math.sin(t+k));g.fillStyle=c;g.fill()}}
start((W,H,_,dt)=>{const s=Math.min(W/(W>560?11.6:8.1),H/6.6),X=x=>W/2+x*s,Y=y=>H/2-y*s,k=[nc,dao,W,H].join();if(k!==key){dung(W,H,s);key=k}gv+=(go/3-gv)*Math.min(1,dt*7);lac=Math.max(0,lac-dt*3.5);
  const R=s*.6,lx=(W/2-R*1.5)/s,ly=(H/2-R*1.5)/s;mx=clamp(mx,-lx,lx);my=clamp(my,-ly,ly);const sx=Math.sin(lac*40)*lac*3,bm=nc==='bi-mat';g.save();g.translate(sx,0);
  box(1,1,W-2,H-2,9,xem==='mat-sat'||bm?'#faf8f2':'#fbfdff','#cbd5e1',1.4);g.save();g.beginPath();g.roundRect(2,2,W-4,H-4,8);g.clip();
  if(xem==='mat-sat'||bm){const e=bm?1:gv;for(let b=0;b<4;b++){g.beginPath();for(const f of FS){if(Math.min(3,f[3]*4|0)!==b)continue;let d=f[4]-f[2];d=Math.atan2(Math.sin(2*d),Math.cos(2*d))/2;const a=f[2]+d*(1-e),l=2.6+f[3]*4.2*e,x=X(f[0]),y=Y(f[1]);g.moveTo(x-l*Math.cos(a),y+l*Math.sin(a));g.lineTo(x+l*Math.cos(a),y-l*Math.sin(a))}g.strokeStyle=`rgba(51,56,66,${lerp(.55,.2+b*.25,e)})`;g.lineWidth=lerp(1.4,.9+b*.35,e);g.lineCap='round';g.stroke()}}
  else for(const p of LS)net(p,X,Y,'#15803d',1.7,W,H);
  // nam châm
  if(nc==='u'){const r1=(UY+UH)*s,r2=(UY-UH)*s;for(const[e,c,t]of[[-1,'#dc2626','N'],[1,'#2563eb','S']]){g.beginPath();g.moveTo(X(UX),Y(0)+e*r2);g.lineTo(X(UC),Y(0)+e*r2);g.arc(X(UC),Y(0),r2,e*Math.PI/2,Math.PI,e<0);g.lineTo(X(UC)-r1,Y(0));g.arc(X(UC),Y(0),r1,Math.PI,e*Math.PI/2,e>0);g.lineTo(X(UX),Y(0)+e*r1);g.closePath();g.fillStyle=c;g.fill();g.strokeStyle='#1f2937';g.lineWidth=1.7;g.stroke();T(t,X(UX-.4),Y(0)+e*UY*s+1,{s:20,w:800,c:'#fff'})}}
  else{const x=X(-HL),y=Y(HW),w=2*HL*s,h=2*HW*s,d=bm?dao:1;if(bm&&!tl){box(x-3,y-3,w+6,h+6,4,'#d6c3a1','#78716c',2);for(let i=1;i<9;i++)line([[x+w*i/9,y],[x+w*i/9-8,y+h]],'#c4ad84',1.4);T('?',X(0),Y(0)+1,{s:24,w:800,c:'#57534e'})}else{box(x,y,w,h,3,'#2563eb');box(d>0?x+w/2:x,y,w/2,h,3,'#dc2626');g.fillStyle='rgba(255,255,255,.2)';g.fillRect(x,y+1,w,h*.28);box(x,y,w,h,3,null,'#1f2937',1.7);T(d>0?'S':'N',x+w*.1,y+h/2+1,{s:20,w:800,c:'#fff'});T(d>0?'N':'S',x+w*.9,y+h/2+1,{s:20,w:800,c:'#fff'})}}
  // kim nam châm quay về hướng từ trường tại chỗ
  const b=B(mx,my),p0=Math.atan2(b[1],b[0]),ml=Math.hypot(...b);if(th===9)th=p0+(cham?0:.9);if(Math.abs(Math.sin(th-p0))<1e-3&&Math.cos(th-p0)<0)th+=.02;for(let i=0;i<4;i++){om+=(-90*Math.sin(th-p0)-7*om)*dt/4;th+=om*dt/4}
  const x=X(mx),y=Y(my),c=Math.cos(th),n=-Math.sin(th);ball(x,y,R,'rgba(255,255,255,.95)','','','#475569');for(const[e,q]of[[1,K.red],[-1,K.blue]]){g.beginPath();g.moveTo(x+e*c*R*.9,y+e*n*R*.9);g.lineTo(x-n*R*.27,y+c*R*.27);g.lineTo(x+n*R*.27,y-c*R*.27);g.closePath();g.fillStyle=q;g.fill()}ball(x,y,2.6,'#fff','','','#1f2937');T('N',x+c*R*1.3,y+n*R*1.3,{s:14,w:800,c:K.red,halo:true});
  // thang mạnh yếu tại chỗ đặt kim
  const lv=clamp(Math.round((Math.log10(ml)+2.05)*2.6),1,6),bw=W>560?196:150;box(8,8,bw,28,7,'rgba(255,255,255,.93)','#94a3b8',1.2);T('Từ trường ở kim',15,22,{s:13,a:'left',min:11.5});const x6=W>560?128:106;for(let i=0;i<6;i++)box(x6+i*((bw-x6+2)/6),28-6-i*2,(bw-x6+2)/6-2.5,8+i*2,1,i<lv?'#7c3aed':'#e2e8f0');
  g.restore();g.restore();
  hs=[{x,y,r:34,on:(u,v)=>{mx=clamp(Math.round((u-W/2)/s*10)/10,-5.4,5.4);my=clamp(Math.round((H/2-v)/s*10)/10,-3,3);rx.put(mx);ry.put(my);cham=true}}];
  const trg=trong(mx,my,.1);let m;
  if(bm)m=tl?(tl===dao?'<span class="ok">Đúng.</span> Ở ngoài nam châm, đường sức từ đi ra từ cực N và đi vào cực S nên kim chỉ theo chiều đó.':'<span class="no">Chưa đúng.</span> Đầu N của kim luôn chỉ ra xa cực N và chỉ vào cực S của nam châm. Thử <b>Thanh khác</b>.'):'Nam châm bị bọc giấy, mạt sắt không cho biết cực nào là cực N. Kéo kim tới hai đầu để tìm.';
  else if(trg)m='Kéo kim ra ngoài nam châm để xem chiều của từ trường.';
  else if(xem==='mat-sat')m=!go?'Mạt sắt vừa rắc đang nằm lộn xộn. Bấm <b>Gõ nhẹ</b> vài lần để tấm nhựa rung: chúng xếp thành hình gì.':go<3?'Mỗi mạt sắt đang xoay theo từ trường. Gõ thêm nữa.':cham?`Kim nằm dọc theo đường mạt sắt. ${lv>3?'Chỗ này gần cực, mạt sắt dày và từ trường mạnh.':'Chỗ này mạt sắt thưa hơn, từ trường yếu hơn.'}`:'Hình này là <b>từ phổ</b>. Mạt sắt dày nhất ở gần hai cực, nơi từ trường mạnh nhất. Bấm <b>Đường sức từ</b> để vẽ lại.';
  else m=nc==='u'?'Giữa hai nhánh, ngay đầu hai cực, các đường sức từ dày và đi từ cực N sang cực S: từ trường ở đó mạnh nhất.':!cham?'Kéo kim nam châm đi dọc một đường sức từ, từ cực N sang cực S. Đầu N của kim chỉ theo chiều nào?':`Đầu N của kim chỉ theo chiều mũi tên: <b>ra từ cực N, vào cực S</b>. ${lv>3?'Đường sức ở đây dày nên từ trường mạnh.':'Đường sức ở đây thưa nên từ trường yếu hơn.'}`;
  say(`<p>${m}</p>`)},{noPause:true});
})();
