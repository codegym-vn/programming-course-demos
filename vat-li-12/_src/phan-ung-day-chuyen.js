/*{"title":"Phản ứng dây chuyền","height":610,"out":66,"label":"Khối uranium-235 với neutron gây phân hạch lan truyền và các thanh điều khiển; hoặc lò phản ứng với đồng hồ công suất"}*/
// ?che-do=khoi|lo ; sau=0..100 (độ cắm thanh điều khiển, %) ; t: số giây chạy trước
// Khối: mỗi neutron đi thẳng, gặp U-235 thì gây phân hạch, sinh 2 hoặc 3 neutron (trung bình 2,43); thành khối phản xạ phần lớn neutron; neutron bay 5 s không gặp gì coi như bị chất khác hút.
// Lò: dP/dt = P·(k − 1)/τ, τ hiệu dụng lớn nhờ neutron trễ; k giảm khi cắm thanh sâu.
const show=(e,on)=>(e.closest('.f')||e).style.display=on?'':'none';let rd=rng(Q.has('t')?11:Date.now()%1e6);
let che=Q.get('che-do')==='lo'?'lo':'khoi',sau=+(Q.get('sau')||0),nc=18,nr=11,U5=[],nt=[],mv=[],gen=[],chay=false,tg=0;const r0=.2,VT=2.6;const HUT=.6; // thanh điều khiển còn nằm ở các lớp trước và sau mặt cắt: xác suất bị hút trên mỗi ô đường đi
seg('Xem',[['khoi','Khối uranium'],['lo','Lò phản ứng']],che,v=>{che=v;if(v==='lo'){sau=LO.s;rs.put(sau)}else{LO.s=sau;sau=0;rs.put(0);nap()}ui()});
const rs=range('Thanh điều khiển',0,100,1,sau,v=>v+'%',v=>{sau=v}),bb=button('Bắn neutron',()=>banN(),true),bn=button('Làm lại',()=>che==='lo'?mo():nap());
function ui(){show(bb,che==='khoi');show(bn,che==='lo');rs.closest('.f').style.flex='1 1 130px'}
// ---- khối uranium ----
function nap(){U5=[];nt=[];mv=[];gen=[];chay=false;tg=0;for(let i=0;i<nc;i++)for(let j=0;j<nr;j++)U5.push({x:i+.5+(rd()-.5)*.3,y:j+.5+(rd()-.5)*.3,on:1});ui()}
function banN(){if(gen.length||chay)nap();chay=true;const q=U5.filter(u=>u.x<1.2&&Math.abs(u.y-nr/2)<1.5).sort((a,b)=>a.x-b.x)[0],y=q.y;nt.push({x:-.6,y,vx:VT,vy:0,g:1,dau:q});ui()}
const thanh=()=>{const l=[];for(let x=3;x<nc-.5;x+=3)l.push(x);return l};
function phan(u,g,n){u.on=0;u.t=0;gen[g]=(gen[g]||0)+1;const a=rd()*TAU;mv.push({x:u.x,y:u.y,a,t:0});const m=rd()<.43?3:2,b=rd()*TAU;for(let i=0;i<m;i++){const c=b+i/m*TAU+(rd()-.5)*1.2;nt.push({x:u.x+Math.cos(c)*.25,y:u.y+Math.sin(c)*.25,vx:VT*Math.cos(c),vy:VT*Math.sin(c),g:g+1})}}
function buoc(dt){tg+=dt;const L=thanh(),d=sau/100*nr;for(const n of nt){const x0=n.x;n.x+=n.vx*dt;n.y+=n.vy*dt;if(!n.dau){if(n.y<d&&rd()<HUT*VT*dt)n.xong=1;for(const x of L)if((x0-x)*(n.x-x)<=0&&n.y<d){n.xong=1;n.hap=1}if(n.y<0||n.y>nr){if(rd()<.85){n.vy=-n.vy;n.y=clamp(n.y,0,nr)}else n.xong=1}if(n.x<0||n.x>nc){if(rd()<.85){n.vx=-n.vx;n.x=clamp(n.x,0,nc)}else n.xong=1}}n.t=(n.t||0)+dt;if(n.t>5)n.xong=1;if(n.xong)continue;
    for(const u of U5)if(u.on&&Math.hypot(u.x-n.x,u.y-n.y)<r0+.04){n.xong=1;phan(u,n.g,n);break}}
  nt=nt.filter(n=>!n.xong);for(const m of mv)m.t+=dt;mv=mv.filter(m=>m.t<1.6);if(chay&&!nt.length){chay=false;ui()}}
nap();
// ---- lò phản ứng ----
const LO={P:30,s:50,h:[],t:0,giu:0,dap:0,dat:0},kl=s=>1.05-.1*s/100;
function mo(){Object.assign(LO,{P:30,h:[],t:0,giu:0,dap:0,dat:0});sau=50;rs.put(50)}
const kt=()=>kl(sau)+.006*Math.sin(LO.t*.35);
function chayLo(dt){if(!dt)return;LO.t+=dt;if(LO.dap){sau=Math.min(100,sau+dt*160);rs.put(sau)}LO.P=clamp(LO.P*Math.exp((kt()-1)*14*dt),.5,400);if(LO.P>150&&!LO.dap){LO.dap=1;LO.giu=0}LO.giu=LO.P>=90&&LO.P<=110?LO.giu+dt:0;if(LO.giu>=10)LO.dat=1;if(!LO.h.length||LO.t-LO.h.at(-1)[0]>.1)LO.h.push([LO.t,LO.P]);if(LO.h.length>420)LO.h.shift()}
if(che==='lo'&&!Q.has('sau')){sau=50;rs.put(50)}ui();
let truoc=+(Q.get('t')||0);
const U235=(x,y,r)=>{const gr=g.createRadialGradient(x-r*.3,y-r*.35,r*.1,x,y,r);gr.addColorStop(0,'#fef08a');gr.addColorStop(1,'#d9a514');ball(x,y,r,gr,'','','#854d0e')};
function khoi(W,H,dt){const w=W>560,c2=w?18:12,r2=w?11:10;if(c2!==nc){nc=c2;nr=r2;nap()}
  if(truoc){banN();for(let i=0;i<truoc*60;i++)buoc(1/60);truoc=0}for(let i=0;i<2;i++)buoc(dt/2);
  const bw=w?W*.235:W,bh=w?H:H*.25,mw=w?W-bw-14:W,mh=w?H:H-bh-12,top=40,s=Math.min((mw-32)/nc,(mh-top-6)/nr),x0=(mw-s*nc)/2+(w?6:6),y0=top+(mh-top-6-s*nr)/2,X=x=>x0+x*s,Y=y=>y0+y*s;
  box(X(0)-5,Y(0)-5,s*nc+10,s*nr+10,8,'#f8fafc','#64748b',3);
  const d=sau/100*nr;for(const x of thanh()){box(X(x)-3.5,Y(0)-24,7,18+d*s+(d?6:0),3,'#334155','#0f172a',1)}T('thanh điều khiển (hút neutron)',X(nc/2),Y(0)-33,{s:12,w:600,halo:true});
  const R=Math.max(6,s*r0*1.15);for(const u of U5)if(u.on)U235(X(u.x),Y(u.y),R);else{g.beginPath();g.arc(X(u.x),Y(u.y),R*.35,0,TAU);g.fillStyle='#e2e8f0';g.fill()}
  for(const m of mv){const f=1-m.t/1.6,e=.5*(1-Math.exp(-m.t*4)),q=R*.8;g.globalAlpha=f;if(m.t<.35){g.beginPath();g.arc(X(m.x),Y(m.y),R*(1.2+m.t*5),0,TAU);g.fillStyle=`rgba(251,146,60,${.55*(1-m.t/.35)})`;g.fill()}for(const k of[1,-1])ball(X(m.x)+Math.cos(m.a)*e*s*k,Y(m.y)+Math.sin(m.a)*e*s*k,k>0?q:q*.82,k>0?'#fb923c':'#f97316','','','#7c2d12');g.globalAlpha=1}
  for(const n of nt){const a=X(n.x),b=Y(n.y);line([[a-n.vx*s*.09,b-n.vy*s*.09],[a,b]],'#94a3b8',1.5);ball(a,b,Math.max(3,s*.075),'#64748b','','','#1f2937')}
  if(!gen.length&&!chay){const q=U5.filter(u=>u.x<1.2&&Math.abs(u.y-nr/2)<1.5).sort((a,b)=>a.x-b.x)[0];arrow(X(0)-12<14?2:X(0)-34,Y(q.y),X(0)+2,Y(q.y),'#64748b',3)}
  const gx=w?mw+38:34,gy=w?42:mh+30,gw=W-gx-6,gh=H-gy-(w?38:22),n=Math.max(w?7:10,gen.length-1),mx=Math.max(8,...gen.filter(x=>x)),b=gw/n;
  T('Số phân hạch theo thế hệ',w?gx-28:gx-24,gy-(w?22:14),{a:'left',s:13,min:12,w:600});const st=mx>40?20:mx>16?10:4;for(let v=0;v<=mx;v+=st){const y=gy+gh-v/mx*gh;line([[gx,y],[gx+gw,y]],'#e5e9f0',1);T(''+v,gx-5,y,{a:'right',s:12,min:11,c:K.mut})}
  for(let i=1;i<=n;i++){const v=gen[i]||0,h=v/mx*gh;if(v)box(gx+(i-1)*b+1.5,gy+gh-h,b-3,h,2,'#f97316');if(n<11||i%2)T(''+i,gx+(i-.5)*b,gy+gh+11,{s:12,min:11,c:K.mut})}line([[gx,gy+gh],[gx+gw,gy+gh]],K.line,1.5);if(w)T('thế hệ',gx+gw,gy+gh+27,{a:'right',s:12,c:K.mut});
  const tong=gen.reduce((a,x)=>a+(x||0),0),f=gen.slice(1,6),k=f.length>1?f.slice(1).reduce((a,x)=>a+x,0)/f.slice(0,f.length===5?4:f.length).reduce((a,x)=>a+x,0):0;
  say(!tong?'<p>Bấm <b>Bắn neutron</b> rồi đếm số phân hạch tăng thế nào. Sau đó cắm thanh điều khiển sâu hơn và so sánh.</p>':chay?`<p>Đã có <b class="num">${tong}</b> phân hạch. Mỗi hạt nhân vỡ ra lại phóng 2 hoặc 3 neutron, và chúng đi phá vỡ hạt nhân khác.</p>`:`<p>Dừng sau <b>${gen.length-1} thế hệ</b>, ${tong} phân hạch${k?`; lúc đầu <b>k ≈ ${vn(k,1)}</b> (số phân hạch mới do mỗi phân hạch gây ra)`:''}. ${tong>U5.length*.6?'Dừng vì gần hết hạt nhân U-235. Thử cắm thanh điều khiển.':sau>=30?'Thanh điều khiển hút bớt neutron nên phản ứng tắt.':'Neutron thoát ra ngoài hết nên phản ứng tắt, hãy bắn lại.'}</p>`)}
function lo(W,H,dt){const w=W>560;if(truoc){for(let i=0;i<truoc*60;i++)chayLo(1/60);truoc=0}chayLo(dt);
  const vw=w?W*.44:W,vh=w?H:H*.55,cx=vw/2,bw=Math.min(vw*.56,230),top=vh*.24,bot=vh-10,h=bot-top,x1=cx-bw/2,f=clamp(LO.P/110,0,1.4);
  // ống nước vào, ra
  for(const[y,c,k]of[[top+h*.25,'#f87171',1],[top+h*.78,'#60a5fa',-1]]){box(cx+bw/2-4,y-8,vw*.22,16,2,c,'#475569',1.4);const a=cx+bw/2+8,b=cx+bw/2+vw*.16;k>0?arrow(a,y,b,y,'#fff',2.4):arrow(b,y,a,y,'#fff',2.4)}
  box(x1,top,bw,h,22,'#dbeafe','#475569',4);const gr=g.createRadialGradient(cx,top+h*.58,4,cx,top+h*.58,bw*.55);gr.addColorStop(0,`rgba(37,99,235,${.6*f})`);gr.addColorStop(1,'rgba(37,99,235,0)');g.save();g.beginPath();g.roundRect(x1+3,top+3,bw-6,h-6,19);g.clip();g.fillStyle=gr;g.fillRect(x1,top,bw,h);g.restore();
  const n=5,d=bw*.8/(2*n-1),fy=top+h*.3,fh=h*.6,q=fh*sau/100;for(let i=0;i<n;i++){const x=cx+(i-(n-1)/2)*d*2;box(x-d*.36,fy,d*.72,fh,3,'#facc15','#854d0e',1.4);for(let y=fy+10;y<fy+fh-3;y+=10)line([[x-d*.33,y],[x+d*.33,y]],'#ca8a04',1);}
  box(cx-d*3.6,top*.36+q*.3,d*7.2,7,3,'#64748b','#334155',1);for(let i=0;i<n-1;i++){const x=cx+(i-(n-2)/2)*d*2;box(x-d*.24,top*.36+q*.3+6,d*.48,fy+q-top*.36-q*.3-6,2,'#334155','#0f172a',1)}
  const r5=rng(Math.floor(LO.t*9)+3),m=Math.round(LO.P/3.2);for(let i=0;i<m;i++)ball(x1+10+r5()*(bw-20),fy+r5()*fh,2,'#fff','','','#334155');
  T('thanh điều khiển',cx,Math.max(9,top*.36+q*.3-12),{s:13,w:600,halo:true});T('nhiên liệu',x1-6,fy+fh*.5,{s:13,a:'right',w:600,c:'#854d0e',halo:true});T('nước nóng',cx+bw/2+8,top+h*.25-17,{s:12,a:'left',c:K.red});T('nước vào',cx+bw/2+8,top+h*.78+18,{s:12,a:'left',c:K.blue});
  const gx=w?vw+52:38,gy=w?44:vh+30,gw=W-gx-12,gh=H-gy-(w?30:24),t1=Math.max(30,LO.t),Y=v=>gy+gh-Math.min(v,165)/165*gh,Xt=t=>gx+(t-t1+30)/30*gw;g.fillStyle='#dcfce7';g.fillRect(gx,Y(110),gw,Y(90)-Y(110));line([[gx,Y(150)],[gx+gw,Y(150)]],K.red,1.6,[6,4]);T('tự dập lò',gx+gw-4,Y(150)-9,{a:'right',s:12,c:K.red,halo:true});for(const v of[0,50,100,150])T(v+'%',gx-5,Y(v),{a:'right',s:12,min:11,c:K.mut});
  arrow(gx,gy+gh,gx+gw+8,gy+gh,K.line,1.5);arrow(gx,gy+gh,gx,gy-10,K.line,1.5);T('Công suất',gx+8,gy-12,{a:'left',s:13,w:600});T('30 giây gần nhất',gx+gw,gy+gh+12,{a:'right',s:12,c:K.mut});
  const p=LO.h.filter(a=>a[0]>=t1-30).map(a=>[Xt(a[0]),Y(a[1])]);if(p.length>1)line(p,K.org,2.8);const X1=Xt(LO.t),Y1=Y(LO.P);ball(X1,Y1,5,K.org,'','','#fff');T(vn(LO.P,0)+'%',clamp(X1,gx+26,gx+gw-22),Y1-17<gy+4?Y1+17:Y1-17,{s:16,w:750,c:K.org,halo:true});
  const k=kt();say(LO.dap?'<p><span class="no">Công suất vượt 150% nên lò tự dập:</span> các thanh điều khiển cắm hết xuống, hút neutron làm k nhỏ hơn 1. Bấm Làm lại.</p>':LO.dat?`<p><span class="ok">Đạt: giữ ổn định 10 giây.</span> Muốn công suất không đổi phải giữ k ≈ 1, tức mỗi phân hạch gây ra đúng một phân hạch tiếp theo.</p>`:`<p>Chỉnh thanh điều khiển để công suất vào vùng xanh và giữ 10 giây${LO.giu>.5?` (<b class="num">${vn(LO.giu,0)} s</b>)`:''}. Lúc này <b class="num">k = ${vn(k,3)}</b>${Math.abs(k-1)<.003?' nên công suất gần như không đổi.':k>1?' > 1 nên công suất tăng dần.':' < 1 nên công suất giảm dần.'}</p>`)}
start((W,H,dt)=>(che==='lo'?lo:khoi)(W,H,dt));
