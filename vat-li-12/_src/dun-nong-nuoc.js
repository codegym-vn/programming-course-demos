/*{"title":"Đun nước đá tới khi sôi cạn","height":600,"out":62,"label":"Cốc nước đá trên bếp điện, nhiệt kế, hai cột động năng và thế năng phân tử, đồ thị nhiệt độ theo thời gian"}*/
// Từ -20 °C, áp suất 1 atm, bỏ qua hao phí. ?che-do=doc-do-thi ; ?t=phút ; P (W) ; m (kg) ; cau=0..2 ; tl=0..3
const Cd=2100,Cn=4200,La=3.34e5,Lh=2.26e6,DT=Q.get('che-do')==='doc-do-thi';let P=+(Q.get('P')||500),m=+(Q.get('m')||.2),t=+(Q.get('t')||0)*60,cau=+(Q.get('cau')||0),tl=+(Q.get('tl')||-1),tg=0;
// các mốc thời gian (s): hết nóng tới 0 °C, tan hết, tới 100 °C, cạn
const moc=(m,P)=>{let s=0;return[Cd*20,La,Cn*100,Lh].map(q=>s+=q*m/P)};
function tt(t,m,P){const[a,b,c,d]=moc(m,P);return t<a?{g:0,n:-20+20*t/a,f:0,h:0}:t<b?{g:1,n:0,f:(t-a)/(b-a),h:0}:t<c?{g:2,n:100*(t-b)/(c-b),f:1,h:0}:t<d?{g:3,n:100,f:1,h:(t-c)/(d-c)}:{g:4,n:100,f:1,h:1}}
const CH=[{m:.36,P:500,x:12,h:'Cốc có <b>0,36 kg</b> nước đá, λ = 3,34·10⁵ J/kg. Đọc thời gian nóng chảy rồi tính công suất mà nước đá nhận.',o:['500 W','250 W','30 060 W','1 000 W'],d:0,g:'Đoạn nằm ngang ở 0 °C dài 4 phút = 240 s, nên 𝒫 = λm/τ ≈ 500 W.'},{m:.54,P:600,x:14,h:'Nước đá nhận đều <b>600 W</b>, λ = 3,34·10⁵ J/kg. Cốc có bao nhiêu nước đá?',o:['0,08 kg','0,27 kg','0,54 kg','0,009 kg'],d:2,g:'Nóng chảy mất 5 phút = 300 s, nên m = 𝒫τ/λ ≈ 0,54 kg.'},{m:.2,P:500,x:10,h:'<b>0,2 kg</b> nước nhận đều <b>500 W</b>, L = 2,26·10⁶ J/kg. Từ lúc bắt đầu sôi, sau bao lâu thì nước cạn?',o:['2 phút','15 phút','30 phút','9 phút'],d:1,g:'τ = Lm/𝒫 ≈ 904 s, khoảng 15 phút.'}];
let so=null;function nap(){const c=CH[cau];m=c.m;P=c.P;tl=-1;t=0;if(so)so.remove();so=seg('Trả lời',c.o.map((v,i)=>[i,v]),-1,v=>tl=v).box;ctl.prepend(so)}
const rt=range('Thời gian đun',0,1,.001,0,v=>vn(v*tm()/60,1)+' phút',v=>t=v*tm());function tm(){return DT?CH[cau].x*60:moc(m,P)[3]*1.02}
if(DT){nhNua(120,rt);const k=tl;nap();tl=k;if(k>=0)so.lastChild.set(k);button('Câu khác',()=>{cau=(cau+1)%CH.length;nap()})}
else{const a=range('Công suất',300,900,100,P,v=>v+' W',v=>{P=v}),b=range('Khối lượng',.1,.3,.05,m,v=>vn(v,2)+' kg',v=>{m=v});nhNua(130,a,b);button('Đun lại',()=>t=0)}
const GT=['Nước đá nóng lên: năng lượng nhận được chủ yếu làm tăng <b>động năng</b> của phân tử.','Nước đá đang tan, nhiệt độ <b>không đổi</b>: năng lượng dùng để phá vỡ trật tự của mạng tinh thể nên thế năng tăng.','Nước nóng lên: năng lượng nhận được chủ yếu làm tăng <b>động năng</b> của phân tử.','Nước đang sôi, nhiệt độ <b>không đổi</b>: năng lượng dùng để tách các phân tử ra xa nhau nên thế năng tăng mạnh.','Nước đã cạn. Đổi công suất hoặc khối lượng rồi đun lại để xem đồ thị thay đổi ra sao.'];
const ng=i=>{const v=Math.sin(i*78.233+1)*43758.5;return v-Math.floor(v)};
const hop=Array.from({length:9},(_,i)=>i);
start((W,H,dt)=>{tg+=dt;if(!DT)t=Math.min(t+dt*60,tm());else t=Math.min(t+dt*30,tm());t=Math.min(t,tm());if(document.activeElement!==rt||dt)rt.put(t/tm());
  const w=W>560,s=tt(t,m,P),cw=w?W*.43:W,ch=w?H:H*.46,bw=w?180:120,bh=w?Math.min(250,H-(DT?90:170)):ch-54,bx=w?78:54,by=w?(DT?(H-bh)/2-10:24):12,yb=by+bh;
  // bếp điện
  const px=bx-14,pw=bw+28;box(px,yb+4,pw,w?22:17,4,'#475569','#1f2937',1.4);box(px+10,yb,pw-20,6,2,s.g<4?`rgb(${Math.round(150+P*.11)},${Math.round(90-P*.05)},40)`:'#64748b');T(P===0?'':DT&&cau===0?'? W':P+' W',bx+bw/2,yb+(w?16:13),{s:13,min:11,w:700,c:'#fff'});
  // nước, đá
  const M=DT?m*.45:m,k=clamp(M/.3*.6*s.f*(1-s.h),0,.95),Y=nhCoc(bx,by,bw,bh,k,`rgba(${Math.round(lerp(125,150,s.n/100))},195,240,.5)`);
  if(s.f<1){const e=Math.sqrt(M/.3*.6*bw*bh/9)*.98*Math.cbrt(1-s.f);hop.forEach(i=>{const c=i%3,r=(i-c)/3,x=bx+bw*(.2+.3*c)+(r%2?5:-4),y0=yb-4-e/2-r*(e+1),y=Math.min(y0,s.f>0?Y+e*.3-r*1.5+(c%2)*3:y0);g.save();g.translate(x,y);g.rotate(Math.sin(i*2.3)*.14+(s.f?Math.sin(tg*1.5+i)*.04:0));box(-e/2,-e/2,e,e,e*.16,'rgba(226,241,253,.92)','#60a5fa',1.3);line([[-e*.28,e*.1],[-e*.05,-e*.26]],'#fff',2);g.restore()})}
  if(s.g===3){const h=yb-Y-6;for(let i=0;i<16;i++){const q=(tg*(.7+ng(i+50)*.5)+ng(i))%1,x=bx+14+ng(i+20)*(bw-28)+Math.sin(tg*5+i)*2;if(h>6)ball(x,yb-5-q*h,1.5+q*4,'rgba(255,255,255,.8)','','','#60a5fa')}for(let i=0;i<5;i++){const q=(tg*.45+ng(i+7))%1,x=bx+bw*(.2+i*.15);g.globalAlpha=.6*(1-q);line([0,1,2,3,4].map(j=>[x+Math.sin(j*1.5+tg*3+i)*5,Math.min(Y-4,yb)-q*bh*.5-j*6]),'#94a3b8',3);g.globalAlpha=1}}
  else if(s.g===2&&s.n>60)for(let i=0;i<7;i++){const q=(tg*.4+ng(i))%1;ball(bx+16+i*(bw-32)/6,yb-5-q*14,1.6,'rgba(255,255,255,.8)','','','#60a5fa')}
  const hk=bh*.86;nhNhietKe(bx-(w?30:28),yb-hk,hk,(s.n+25)/130);T(vn(s.n,0)+' °C',w?bx-34:bx-26,yb-hk-11,{s:15,min:13,w:700,c:K.org,halo:true});
  // hai cột năng lượng phân tử
  if(!DT){const E=[[.2+.6*(s.n+20)/120,'Động năng',K.org,s.g===0||s.g===2],[.08+.16*s.f+.7*s.h,'Thế năng',K.vio,s.g===1||s.g===3]];
    if(w){T('Năng lượng trung bình của mỗi phân tử',12,H-76,{s:13,a:'left',c:K.mut});E.forEach(([v,n,c,up],i)=>{const y=H-60+i*30,x=92,l=cw-x-26;T(n,x-8,y+10,{s:14,a:'right',w:650,c});box(x,y,l,20,3,'#f1f5f9','#cbd5e1',1);box(x,y,l*v,20,3,c);if(up)arrow(x+l*v+3,y+10,x+l*v+21,y+10,c,2.6)})}
    else{const x0=bx+bw+38,eh=bh-20;T('mỗi phân tử',x0+48,yb-eh-8,{s:13,min:11,c:K.mut});E.forEach(([v,n,c,up],i)=>{const x=x0+i*62;box(x,yb-eh+6,30,eh-6,3,'#f1f5f9','#cbd5e1',1);box(x,yb-(eh-6)*v,30,(eh-6)*v,3,c);if(up&&v<.8)arrow(x+15,yb-(eh-6)*v-3,x+15,yb-(eh-6)*v-19,c,2.6);T(n,x+15,yb+13,{s:13,min:11,w:650,c})})}}
  // đồ thị
  const gx=w?cw+54:40,gy=w?34:ch+26,gw=W-gx-26,gh=H-gy-24,gd=.2,tot=Math.max(tm(),DT?0:moc(.2,500)[3])/60,st=DT?1:[1,2,5,10,20].find(q=>tot/q<=(w?7:6)),xm=DT?CH[cau].x:Math.ceil(tot/st)*st,A=axes(gx,gy,gw,gh,{x:[0,xm,st],y:[-20,120,20],xl:'τ (phút)',yl:'t (°C)'});
  const duong=(m,P,den,c,lw,ds)=>{const M=moc(m,P),V=[-20,0,0,100,100],p=[];[0,...M].forEach((q,i)=>{if(q<=den)p.push([A.X(q/60),A.Y(V[i])])});const e=Math.min(den,M[3]);p.push([A.X(e/60),A.Y(tt(e,m,P).n)]);line(p,c,lw,ds)};
  if(DT)duong(m,P,xm*60,'#2563eb',3);else{if(m!==.2||P!==500){duong(.2,500,1e9,'#94a3b8',2,[6,5]);T('0,2 kg; 500 W',A.X(moc(.2,500)[3]/60),A.Y(100)-12,{s:12,min:11,a:'right',c:K.mut,halo:true})}duong(m,P,t,'#2563eb',3.2)}
  if(t<=moc(m,P)[3])ball(A.X(t/60),A.Y(s.n),6,K.org,'','','#fff');
  const c=CH[cau];say(DT?`<p>${tl<0?c.h:tl===c.d?`<span class="ok">Đúng.</span> ${c.g}`:`<span class="no">Chưa đúng.</span> ${c.h} Nhớ đổi phút ra giây.`}</p>`:`<p>${GT[s.g]}${t<60?' Một giây ở đây bằng một phút thật.':''}</p>`)
},{noPause:DT});
