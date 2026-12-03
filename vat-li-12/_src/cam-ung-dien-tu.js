/*{"title":"Cảm ứng điện từ: nam châm và cuộn dây","height":600,"out":66,"label":"Nam châm thẳng kéo ra vào cuộn dây nối với điện kế, cạnh đồ thị từ thông và suất điện động theo thời gian"}*/
// ?che-do=lenz ; cuc=1 đổi cực ; v (cm/s) ; N ; t: chạy sẵn t giây kể từ lúc đưa vào ; x vị trí đầu
// Trục x sang phải, pháp tuyến cuộn dây chọn theo +x, 1 đơn vị = 3 cm. Từ thông qua một vòng của nam châm thẳng mảnh; suất điện động e = -N ΔΦ/Δt.
const HL=1.35,CL=1.05,CR=.95,PHI0=1e-4,XA=-4.15,XB=0,half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 40%');
let cuc=Q.get('cuc')?-1:1,lenz=Q.get('che-do')==='lenz',V=+(Q.get('v')||20),N=+(Q.get('N')||300),x=+(Q.get('x')||XA),dich=null,keo=0,e=0,kim=0,vk=0,t=0,yen=9,dinh=0,lan=0,ht=[],pv=0;
const mot=(d)=>.5*((d+HL)/Math.hypot(d+HL,CR)-(d-HL)/Math.hypot(d-HL,CR)),phi=(x,k)=>{let s=0;for(let i=0;i<7;i++)s+=mot(x-CL+2*CL*i/6);return k*PHI0*s/7};
const bv=button('Đưa vào',()=>{const v=dich===null?x<(XA+XB)/2:dich===XA;dich=v?XB:XA;keo=0;dinh=0;lan++},true),bc=button('Đổi cực',()=>{cuc=-cuc}),bl=seg('',[[false,'Đo đạc'],[true,'Lenz']],lenz,v=>lenz=v),rv=range('Tốc độ',5,50,5,V,v=>v+' cm/s',v=>V=v),rn=range('Số vòng dây N',100,500,100,N,v=>v,v=>N=v);half(rv,rn);
function buoc(dt){if(dt<=0)return;const x0=x;if(dich!==null){const v=V/3;x+=clamp(dich-x,-v*dt,v*dt);if(x===dich&&!keo)dich=null}
  const vx=(x-x0)/dt;pv+=(vx-pv)*Math.min(1,dt*30);if(Math.abs(pv)<.005)pv=0;const h=1e-3,d=(phi(x+h,cuc)-phi(x-h,cuc))/(2*h);e=-N*d*pv;yen=pv?0:yen+dt;dinh=Math.abs(e)>Math.abs(dinh)?e:dinh;
  vk+=((clamp(e/.15,-1.05,1.05)-kim)*220-22*vk)*dt;kim+=vk*dt;if(yen<.7){t+=dt;ht.push([t,phi(x,cuc),e])}while(ht.length&&ht[0][0]<t-4)ht.shift()}
if(Q.has('t')){bv.onclick();for(let i=0;i<+Q.get('t')*100;i++)buoc(.01)}
bv.style.minWidth='92px';let hs=[];drags(()=>hs);$('stage').firstElementChild.addEventListener('pointerup',()=>{if(keo){keo=0;dich=null}});
const thanh=(a,y,w,h,k)=>{box(a,y,w,h,3,'#2563eb');box(k>0?a+w/2:a,y,w/2,h,3,'#dc2626');g.fillStyle='rgba(255,255,255,.2)';g.fillRect(a,y+1,w,h*.28);box(a,y,w,h,3,null,'#1f2937',1.6);T(k>0?'S':'N',a+w*.14,y+h/2+1,{s:19,w:800,c:'#fff'});T(k>0?'N':'S',a+w*.86,y+h/2+1,{s:19,w:800,c:'#fff'})};
start((W,H,dt)=>{for(let i=0;i<3;i++)buoc(dt/3*(lenz?.25:1));const wide=W>560,w=wide?W*.62:W,h=wide?H:H*.64,s=Math.min(w/7.4,h/(lenz?5.9:5.3)),X=u=>w-s*1.95+u*s,y0=lenz?h*.4:h*.34,Y=v=>y0-v*s,n=11,p=2*CL/(n-1),hx=(i,a)=>[X(-CL-p/2+p*i+p*a/TAU+.12*Math.sin(a)),Y(CR*Math.cos(a))],dl=V3.cross([1,0,0],[0,0,1]),Is=Math.abs(e)<.002?0:Math.sign(e),Bc=V3.cross(V3.mul(dl,Is||1),[0,0,-1]);
  // dây nối xuống điện kế: đầu trái cuộn tới chốt (−), đầu phải tới chốt (+)
  const gy=Math.min(h-s*1.0-8,Y(-CR)+s*1.95),gw=Math.max(96,s*2.5),gh=gw*.62,gx=X(0),tl=gx-gw*.26,tr=gx+gw*.26,by=gy+gh*.36,a=hx(0,0),b=hx(n-1,TAU),yl=gy+gh/2+9,o1=gx-gw/2-14,o2=gx+gw/2+14;
  const d1=[a,[o1,a[1]],[o1,yl],[tl,yl],[tl,by]],d2=[b,[o2,b[1]],[o2,yl],[tr,yl],[tr,by]];
  const nua=(f,c,lw)=>{for(let i=0;i<n;i++){const q=[];for(let j=0;j<=16;j++)q.push(hx(i,(f?0:Math.PI)+j/16*Math.PI));line(q,'#7c4a12',lw+1.6);line(q,c,lw)}};nua(0,'#d9a066',2.6);
  for(const d of[d1,d2]){line(d,'#7c4a12',3.6);line(d,'#e8a33d',2.2)}
  // đường sức của nam châm
  for(const u of[-.55,0,.55])for(const k of[-1,1]){const q=[];for(let j=0;j<=14;j++){const r=j/14;q.push([X(x+k*(HL+r*1.15)),Y(u*(.3+r*r*1.15+r*.5))])}line(q,'#86c79b',1.5);const m=q[8],z=q[10];cuc*k>0?arrow(m[0],m[1],z[0],z[1],'#4d9a68',1.5):arrow(z[0],z[1],m[0],m[1],'#4d9a68',1.5)}
  thanh(X(x-HL),Y(.34),2*HL*s,.68*s,cuc);const thanhX=X(x),vx0=X(x-clamp((x+2.9)/1.2,0,1)*(HL+.75));
  nua(1,'#e8a33d',3.6);
  if(Is)for(const i of[2,5,8]){const q=X(-CL+p*i+.12),m=dl[1]*Is*.36;arrow(q,Y(-m),q,Y(m),'#c2410c',3)}
  if(Is)L('i_c',X(.05),Y(-CR-.24),{c:'#c2410c',s:17});
  if(pv)vec(vx0-Math.sign(pv)*18,Y(.34)-13,Math.sign(pv)*38,0,K.ink,'v',{gap:11,s:15});
  // điện kế
  box(gx-gw/2,gy-gh/2,gw,gh,8,'#334155','#0f172a',1.6);box(gx-gw/2+6,gy-gh/2+6,gw-12,gh*.62,5,'#fffdf5');const cy=gy+gh*.12,r=gh*.46;for(let i=-5;i<=5;i++){const q=-Math.PI/2+i*.19;line([[gx+Math.cos(q)*r,cy+Math.sin(q)*r],[gx+Math.cos(q)*(r-(i%5?4:7)),cy+Math.sin(q)*(r-(i%5?4:7))]],K.line,i%5?1.2:2)}
  const q=-Math.PI/2+clamp(kim,-1.1,1.1)*.95;line([[gx,cy],[gx+Math.cos(q)*(r-2),cy+Math.sin(q)*(r-2)]],K.red,2.4);ball(gx,cy,3,'#1f2937');for(const[u,m]of[[tl,'−'],[tr,'+']]){ball(u,by,5,'#e8a33d','','','#fff');T(m,u+(u<gx?13:-13),by,{s:16,w:800,c:'#fff'})}
  // định luật Lenz
  if(lenz){const F=phi(x,cuc)/PHI0,y1=Y(CR+.42),y2=Y(CR+.95),u=X(0);const l1=F*s*1.6,l2=Bc[0]*(Is?clamp(Math.abs(e)/.12,.3,1):0)*s*1.3;if(Math.abs(l1)>8){arrow(u-l1/2,y1,u+l1/2,y1,K.green,3.4);L('B',u+l1/2+Math.sign(l1)*13,y1,{v:true,c:K.green,s:16})}
    if(Is){arrow(u-l2/2,y2,u+l2/2,y2,'#0891b2',3.4);L('B_c',u+l2/2+Math.sign(l2)*16,y2,{v:true,c:'#0891b2',s:16});const c=Bc[0]>0;if(x<-2.2)T(c?'S':'N',X(-CL-.36),Y(.62),{s:18,w:800,c:c?K.blue:K.red,halo:true});const d=phi(x+.001,cuc)-phi(x-.001,cuc),f=Math.sign(e*d);vec(vx0-f*s*.45,Y(-.34)+16,f*s*.9,0,K.red,'F',{gap:12,s:16})}}
  if(wide){T(`Φ = ${vn(phi(x,cuc)*1e6,0)} µWb`,12,h-64,{a:'left',s:18,w:700,c:K.green});T(`e = ${vn(Math.abs(e)<5e-4?0:e*1e3,0)} mV`,12,h-36,{a:'left',s:18,w:700,c:'#c2410c'});if(lenz)T('chiếu chậm 4 lần',12,h-10,{a:'left',s:13,c:K.mut})}else if(lenz)T('chiếu chậm 4 lần',6,12,{a:'left',s:13,c:K.mut});
  // đồ thị
  const Rg=ht.some(v=>Math.abs(v[2])>.1)?300:100,gxx=wide?w+50:40,gww=W-gxx-16,hh=wide?(H-74)/2:(H-h-44)/2,t0=Math.max(0,t-4),dr=(y,o,k,c,u)=>{const ax=axes(gxx,y,gww,hh,o);if(ht.length>1)line(ht.map(v=>[ax.X(v[0]-t0),ax.Y(clamp(v[k]*u,o.y[0],o.y[1]))]),c,2.4)};
  dr(wide?26:h+16,{x:[0,4,1],y:[-100,100,100],yl:'Φ (µWb)',xl:wide?'t (s)':''},1,K.green,1e6);dr(wide?H-hh-16:H-hh-6,{x:[0,4,1],y:[-Rg,Rg,wide?Rg/2:Rg],yl:'e (mV)',xl:wide?'t (s)':''},2,'#c2410c',1e3);
  hs=[{x:thanhX,y:y0,r:s*1.2,on:(u)=>{if(!keo){keo=1;dinh=0;lan++}dich=clamp((u-X(0))/s,XA,XB)}}];
  const vao=dich===null||keo?x<(XA+XB)/2:dich===XA;bv.textContent=vao?'Đưa vào':'Kéo ra';const gan=pv>0,c=cuc>0?'Bắc':'Nam';
  say(`<p>${!lan?'Bấm <b>Đưa vào</b> (hoặc kéo nam châm) rồi <b>Kéo ra</b>, nhìn kim điện kế. Khi nào kim lệch, khi nào kim về 0?':pv?lenz?`Nam châm ${gan?'lại gần, từ thông tăng: <b>B<sub>c</sub> ngược chiều B</b> để chống lại sự tăng đó, nên nam châm bị đẩy ra.':'ra xa, từ thông giảm: <b>B<sub>c</sub> cùng chiều B</b> để chống lại sự giảm đó, nên nam châm bị hút lại.'}`:`Nam châm ${gan?'lại gần':'ra xa'} làm độ lớn từ thông ${gan?'tăng':'giảm'}, nên có dòng điện cảm ứng và kim lệch sang <b>${e>0?'phải':'trái'}</b>.`:x>-.6?`Nam châm nằm yên: từ thông lớn nhưng không đổi nên không có dòng điện.${dinh?` Lúc đưa vào, suất điện động lớn nhất ${vn(Math.abs(dinh)*1e3,0)} mV.`:''}`:`Từ thông ngừng biến thiên nên kim về 0.${dinh?` Vừa rồi suất điện động lớn nhất ${vn(Math.abs(dinh)*1e3,0)} mV; thử tăng tốc độ hoặc số vòng dây.`:''}`}</p>`)
});
