/*{"title":"Từ trường, từ phổ và đường sức từ","height":600,"out":66,"label":"Nam châm hoặc dây dẫn có dòng điện trên tấm nhựa rắc mạt sắt, cùng một kim nam châm kéo đi được"}*/
// ?che-do=nam-cham|hai-nam-cham|day|ong-day ; xem=mat-sat|duong-suc ; x, y vị trí kim ; dao=1 đảo
// Từ trường tính từ các vòng dây tròn (tích phân elliptic, trục x) và dây thẳng dài (trục z). Đơn vị độ dài tuỳ ý, bỏ qua từ trường Trái Đất.
const N0=[['nam-cham','Nam châm thẳng'],['hai-nam-cham','Hai nam châm'],['day','Dây dẫn thẳng'],['ong-day','Ống dây']],DEF={'nam-cham':[3.7,1.6],'hai-nam-cham':[0,1.5],day:[2.2,1],'ong-day':[4,1.3]};
let ng=DEF[Q.get('che-do')]?Q.get('che-do'):'nam-cham',xem=Q.get('xem')||'mat-sat',dao=+(Q.get('dao')||0),mx=+(Q.get('x')||DEF[ng][0]),my=+(Q.get('y')||DEF[ng][1]),th=2,om=0,cham=Q.has('x'),go=0,key='',LN=[],FS=[],ME=null,mk='',ph=0;
const half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 42%');
function ke(m){let a=1,b=Math.sqrt(1-m),c=Math.sqrt(m),s=m/2,p=1;while(Math.abs(c)>1e-7){const n=(a+b)/2;c=(a-b)/2;b=Math.sqrt(a*b);a=n;s+=p*c*c;p*=2}const k=Math.PI/2/a;return[k,k*(1-s)]}
// vòng tròn bán kính a, tâm (x0,0,0), dòng điện dương theo chiều nắm tay phải quanh trục +x
function vong(x,y,a){const r=Math.abs(y),X=x*x+.004,q=(a+r)**2+X,d=(a-r)**2+X,[k,e]=ke(clamp(4*a*r/q,0,.9999)),s=1/Math.sqrt(q);return[s*(k+(a*a-r*r-X)/d*e),r<1e-4?0:Math.sign(y)*s*x/r*(-k+(a*a+r*r+X)/d*e)]}
const ong=(x,y,x0,l,a,n,k)=>{let p=0,q=0;for(let i=0;i<n;i++){const v=vong(x-x0+l-2*l*(i+.5)/n,y,a);p+=v[0];q+=v[1]}return[k*p/n,k*q/n]};
const NC={'nam-cham':()=>[[0,dao?-1:1]],'hai-nam-cham':()=>[[-3.1,1],[3.1,dao?-1:1]]},HL=()=>ng==='nam-cham'?2.4:1.75,HW=.52;
function B(x,y){const s=dao?-1:1;if(ng==='day'){const v=V3.cross([0,0,s],[x,y,0]),r=x*x+y*y+.01;return[v[0]/r,v[1]/r]}
  if(ng==='ong-day')return ong(x,y,0,2.2,1.05,44,s);let p=0,q=0;for(const[x0,k]of NC[ng]()){const v=ong(x,y,x0,HL(),.4,40,k);p+=v[0];q+=v[1]}return[p,q]}
function duong(x,y,dir,mx,my,giua=1,n=900){const p=[[x,y]],h=.07*dir,X=x,Y=y;for(let i=0;i<n;i++){let[a,b]=B(x,y),m=Math.hypot(a,b);if(m<.0035&&ng==='hai-nam-cham'&&Math.hypot(x,y)<.3)return p;const u=x+a/m*h/2,v=y+b/m*h/2;[a,b]=B(u,v);m=Math.hypot(a,b)||1;x+=a/m*h;y+=b/m*h;p.push([x,y]);if(Math.abs(x)>mx||Math.abs(y)>my)return p;if(giua&&ng!=='hai-nam-cham'&&i>12&&x*p[i][0]<=0){p.nua=1;return p}if(i>12&&Math.hypot(x-X,y-Y)<.075){p.push([X,Y]);p.kin=1;return p}}return p}
const trong=(x,y,e=0)=>ng==='day'?Math.hypot(x,y)<.3+e:ng==='ong-day'?0:NC[ng]().some(([x0])=>Math.abs(x-x0)<HL()+e&&Math.abs(y)<HW+e);
const s1=select('Nguồn từ trường',N0,ng,v=>{ng=v;dao=0;[mx,my]=DEF[v];cham=false;ui()}),bd=button('',()=>{dao=1-dao;cham=true;ui()}),s2=seg('Cách xem',[['mat-sat','Mạt sắt'],['duong-suc','Đường sức từ']],xem,v=>{xem=v;go=0}),rx=range('Kim: ngang',-5.5,5.5,.1,mx,v=>vn(v,1),v=>{mx=v;cham=true}),ry=range('Kim: dọc',-3,3,.1,my,v=>vn(v,1),v=>{my=v;cham=true});half(rx,ry);
function ui(){bd.textContent=ng==='nam-cham'?'Đảo cực':ng==='hai-nam-cham'?'Đảo cực bên phải':'Đảo dòng điện';rx.put(mx);ry.put(my);go=0}ui();if(Q.has('x')||Q.has('t'))go=1,th=9;
function dungLai(W,H,s,k){key=k;const a=W/2/s,b=H/2/s;LN=[];FS=[];const r=rng(5),st=11.5/s;for(let x=-a+st/2;x<a;x+=st)for(let y=-b+st/2;y<b;y+=st){const u=x+(r()-.5)*st*.9,v=y+(r()-.5)*st*.9;if(trong(u,v,.06))continue;const f=B(u,v);FS.push([u,v,Math.atan2(f[1],f[0])+(r()-.5)*.22,clamp(.3+.2*Math.log(Math.hypot(...f)*30+1),.22,.95),r()*TAU])}
  if(ng==='day'){for(let q=.62;q<7;q*=1.42)LN.push(Array.from({length:97},(_,i)=>{const t=i/96*TAU*(dao?-1:1);return[q*Math.cos(t),q*Math.sin(t)]}))}
  else{const S=[];if(ng!=='hai-nam-cham')for(const y of ng==='ong-day'?[0,.19,.38,.57,.75,.89,.97]:[0,.95,1.25,1.65,2.25,3.1,4.6,7])S.push([0,y],...(y?[[0,-y]]:[]));else for(const[x0]of NC[ng]())for(const y of[-.37,-.32,-.25,-.15,0,.15,.25,.32,.37])S.push([x0,y]);
    for(const[x,y]of S){const p=duong(x,y,1,a*2.2,b*2.6);if(p.kin)LN.push(p);else if(p.nua)LN.push(p.slice().reverse().map(v=>[-v[0],v[1]]).concat(p));else{const q=duong(x,y,-1,a*2.2,b*2.6);LN.push(q.reverse().concat(p))}}}}
let hs=[];drags(()=>hs);
function net(p,X,Y,c,w,W,H,ar){line(p.map(q=>[X(q[0]),Y(q[1])]),c,w);let d=0,n=60;for(let i=3;i<p.length;i++){const x=X(p[i][0]),y=Y(p[i][1]),u=X(p[i-3][0]),v=Y(p[i-3][1]),m=Math.hypot(x-X(p[i-1][0]),y-Y(p[i-1][1]));d+=m;if(d>n&&x>12&&x<W-12&&y>12&&y<H-12&&!trong(...p[i],.1)){n=d+ar;const t=Math.atan2(y-v,x-u);g.beginPath();for(const[k,r]of[[0,5.5],[2.5,5],[-2.5,5]])g.lineTo(x+r*Math.cos(t+k),y+r*Math.sin(t+k));g.fillStyle=c;g.fill()}}}
const thanh=(X,Y,s,x0,l,k)=>{const x=X(x0-l),y=Y(HW),w=2*l*s,h=2*HW*s;box(x,y,w,h,3,'#2563eb');box(k>0?x+w/2:x,y,w/2,h,3,'#dc2626');g.fillStyle='rgba(255,255,255,.2)';g.fillRect(x,y+1,w,h*.28);box(x,y,w,h,3,null,'#1f2937',1.6);T(k>0?'S':'N',x+w*.12,y+h/2+1,{s:19,w:800,c:'#fff'});T(k>0?'N':'S',x+w*.88,y+h/2+1,{s:19,w:800,c:'#fff'})};
start((W,H,dt,ui)=>{const s=Math.min(W/(W>560?11.8:ng==='hai-nam-cham'?9.9:8),H/6.6),X=x=>W/2+x*s,Y=y=>H/2-y*s,k=[ng,dao,W,H].join();if(k!==key)dungLai(W,H,s,k);go=Math.min(1,go+ui*1.1);if(running)ph+=dt*.35;const R=s*.62,lx=(W/2-R*1.6)/s,ly=(H/2-R*1.5)/s;mx=clamp(mx,-lx,lx);my=clamp(my,-ly,ly);
  box(1,1,W-2,H-2,9,xem==='mat-sat'?'#f7f5ef':'#fbfdff','#cbd5e1',1.4);g.save();g.beginPath();g.roundRect(2,2,W-4,H-4,8);g.clip();
  const cu=[0,1,2,3,4,5,6,7,8,9,10].map(i=>-2.1+i*.42),sg=dao?-1:1,vd=(i,t)=>[X(cu[i]-.21+.42*t/TAU+.13*Math.sin(t)),Y(1.05*Math.cos(t))];
  const nua=(f,c,w)=>{for(let i=0;i<cu.length;i++){const p=[];for(let j=0;j<=16;j++)p.push(vd(i,(f?0:Math.PI)+j/16*Math.PI));line(p,'#7c4a12',w+1.6);line(p,c,w)}};
  if(ng==='ong-day')nua(0,'#d9a066',3);
  if(xem==='mat-sat'){const e=ease(clamp(go*1.4-.2,0,1));for(let b=0;b<4;b++){g.beginPath();for(const f of FS){if(Math.min(3,f[3]*4|0)!==b)continue;let d=f[4]-f[2];d=Math.atan2(Math.sin(2*d),Math.cos(2*d))/2;const a=f[2]+d*(1-e),l=2.6+f[3]*4.2*e,x=X(f[0]),y=Y(f[1]);g.moveTo(x-l*Math.cos(a),y+l*Math.sin(a));g.lineTo(x+l*Math.cos(a),y-l*Math.sin(a))}g.strokeStyle=`rgba(51,56,66,${.3+b*.2})`;g.lineWidth=1.1+b*.2;g.lineCap='round';g.stroke()}}
  else for(const p of LN)net(p,X,Y,'#4d9a68',1.5,W,H,170);
  // đường sức đi qua tâm kim
  const ck=[key,mx.toFixed(2),my.toFixed(2)].join();if(ck!==mk){mk=ck;if(trong(mx,my))ME=null;else{const a=duong(mx,my,1,W/s,H/s*1.3,0);ME=a.kin?a:duong(mx,my,-1,W/s,H/s*1.3,0).reverse().concat(a)}}if(ME&&xem!=='mat-sat')net(ME,X,Y,K.green,3,W,H,190);
  if(NC[ng])for(const[x0,q]of NC[ng]())thanh(X,Y,s,x0,HL(),q);
  if(ng==='ong-day'){nua(1,'#e8a33d',4.2);const y=V3.cross([1,0,0],[0,0,1])[1]*sg;for(const i of[1,5,9]){const x=X(cu[i]+.13);arrow(x,Y(-y*.42),x,Y(y*.42),'#b45309',3)}L('I',X(cu[5]+.13),Y(-1.38),{s:17,w:800,c:K.org,halo:true});for(const e of[-1,1])T(e*sg>0?'N':'S',X(e*2.55),Y(0),{s:18,w:800,c:e*sg>0?K.red:K.blue,halo:true})}
  if(ng==='day'){ball(X(0),Y(0),s*.3,'#fdba74','','','#9a3412');if(sg>0)ball(X(0),Y(0),s*.1,'#9a3412');else{const r=s*.19;line([[X(0)-r,Y(0)-r],[X(0)+r,Y(0)+r]],'#9a3412',3);line([[X(0)-r,Y(0)+r],[X(0)+r,Y(0)-r]],'#9a3412',3)}
    // hình phối cảnh nhỏ: dây xuyên qua tấm nhựa
    const w=W>560?168:118,h=W>560?118:92;box(W-w-7,7,w,h,8,'#fff','#94a3b8',1.2);const P=V3.cam(-.3,.5,w*.2,W-w*.5-7,h*.66,14);V3.poly([[-1.8,1.3,0],[1.8,1.3,0],[1.8,-1.3,0],[-1.8,-1.3,0]].map(v=>P([v[0],v[2],-v[1]])),'#eef2f7','#94a3b8',1.2);
    const M=v=>P([v[0],v[2],-v[1]]),c=[];for(let i=0;i<=30;i++){const t=(i/30*.86+.27)*TAU*sg;c.push(M([.95*Math.cos(t),.95*Math.sin(t),0]))}line(c,K.green,2.2);const e=c.at(-1),f=c.at(-3);arrow(f[0],f[1],e[0]+(e[0]-f[0])*.6,e[1]+(e[1]-f[1])*.6,K.green,2.2);const o=M([0,0,-.9]),m=M([0,0,0]),t=M([0,0,1.5]);line([o,m],'#e8b98a',3,[4,4]);line([m,t],'#ea580c',4);const[a,b]=sg>0?[M([0,0,.5]),M([0,0,1.5])]:[M([0,0,1.2]),M([0,0,.2])];arrow(a[0],a[1],b[0],b[1],'#b45309',4);L('I',t[0]+13,t[1]+6,{s:15,w:800,c:K.org})}
  if(th===9)th=Math.atan2(B(mx,my)[1],B(mx,my)[0]);
  // kim nam châm: quay tắt dần về hướng của vectơ cảm ứng từ
  const b=B(mx,my),ph0=Math.atan2(b[1],b[0]);if(Math.abs(Math.sin(th-ph0))<1e-3&&Math.cos(th-ph0)<0)th+=.02;for(let i=0;i<4;i++){om+=(-90*Math.sin(th-ph0)-7*om)*ui/4;th+=om*ui/4}
  if(!cham&&go<.05){th=ph0+.9;om=0}
  const x=X(mx),y=Y(my),c=Math.cos(th),n=-Math.sin(th);ball(x,y,R,'rgba(255,255,255,.93)','','','#475569');for(const[e,q]of[[1,K.red],[-1,K.blue]]){g.beginPath();g.moveTo(x+e*c*R*.9,y+e*n*R*.9);g.lineTo(x-n*R*.27,y+c*R*.27);g.lineTo(x+n*R*.27,y-c*R*.27);g.closePath();g.fillStyle=q;g.fill()}ball(x,y,2.6,'#fff','','','#1f2937');T('N',x+c*R*1.28,y+n*R*1.28,{s:13,w:800,c:K.red,halo:true});g.restore();
  hs=[{x,y,r:34,on:(u,v)=>{mx=clamp(Math.round((u-W/2)/s*10)/10,-5.5,5.5);my=clamp(Math.round((H/2-v)/s*10)/10,-3,3);rx.put(mx);ry.put(my);cham=true}}];
  const ml=Math.hypot(...b),t=mx*(dao?-1:1);let m;
  if(ng==='nam-cham')m=!cham?'Kéo kim nam châm đi một vòng quanh nam châm. Đầu N của kim hướng ra xa cực nào, hướng vào cực nào?':t>2?'Đầu N của kim chỉ ra xa cực Bắc, vì cảm ứng từ ở ngoài nam châm hướng ra khỏi cực Bắc.':t<-2?'Đầu N của kim chỉ về phía cực Nam, vì các đường sức từ đi vào cực Nam.':'Ở ngang thân nam châm, kim song song với thanh và đầu N quay về phía cực Nam của nó.';
  else if(ng==='hai-nam-cham')m=!cham?'Hai cực khác tên đang đối diện. Kéo kim vào khe giữa, rồi bấm Đảo cực để so sánh.':dao?'Hai cực cùng tên đẩy nhau: đường sức từ bị dồn ra hai bên. Ở chính giữa khe, hai từ trường triệt tiêu nhau.':'Hai cực khác tên hút nhau: đường sức từ đi từ cực Bắc của thanh này sang cực Nam của thanh kia.';
  else if(ng==='day')m=!cham?'Tấm nhựa nhìn từ trên xuống, dây đi xuyên qua tấm. Kéo kim một vòng quanh dây rồi đảo chiều dòng điện.':`Dòng điện đi ${dao?'<b>vào trong</b> tấm nhựa (dấu ⊗)':'<b>về phía em</b> (dấu ⊙)'}, nên đường sức từ là các đường tròn ${dao?'cùng chiều':'ngược chiều'} kim đồng hồ. Kiểm lại bằng quy tắc nắm bàn tay phải.`;
  else m=!cham?'Đưa kim vào lòng ống dây rồi ra ngoài hai đầu. Chỗ nào các đường sức song song và cách đều?':Math.abs(mx)<1.7&&Math.abs(my)<.9?'Trong lòng ống, các đường sức từ gần như song song, cách đều: từ trường gần đều.':'Bên ngoài, ống dây giống một nam châm thẳng. Đầu có đường sức từ đi ra là cực Bắc của ống.';
  say(`<p>${m}${cham&&xem==='mat-sat'&&ng==='nam-cham'?' Chuyển sang <b>Đường sức từ</b> để xem đường đi qua kim.':''}</p>`)
},{noPause:true});
