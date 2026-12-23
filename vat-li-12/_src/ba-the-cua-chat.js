/*{"title":"Ba thể của chất","height":560,"out":66,"label":"Bình kín chứa các hạt của một chất, một hạt màu cam để lại vết; nhiệt kế bên cạnh"}*/
// Động lực học phân tử hai chiều, lực Lennard-Jones, điều nhiệt Langevin. Đơn vị rút gọn (cỡ hạt = 1). ?nd=0..100 ; chay=số bước chạy trước
const N=40;let nd=+(Q.get('nd')||12),P=[],vet=[],td=22,BW=0,BH=0,khoi=+(Q.get('chay')||0),cu=0,tt=0;
const r0=rng(77),gau=()=>Math.sqrt(-2*Math.log(r0()+1e-9))*Math.cos(TAU*r0());
// nhiệt độ rút gọn theo thanh trượt: rắn < 0,27; lỏng 0,38 đến 0,55; khí > 0,85
const M=[[0,.02],[36,.17],[42,.38],[66,.54],[74,.95],[100,2]],nhiet=s=>{let i=1;while(i<M.length-1&&s>M[i][0])i++;const[a,b]=M[i-1],[c,d]=M[i];return lerp(b,d,(s-a)/(c-a))},the=s=>s<=36?'ran':s<42?'chay':s<=66?'long':s<74?'soi':'khi';
function xep(){const c=BW>18?9:7;P=[];for(let i=0;i<N;i++){const j=Math.floor(i/c);P.push({x:BW/2+(i%c-(c-1)/2+(j%2?.5:0))*1.12,y:.95+j*.97,u:0,v:0,a:0,b:0})}for(const p of P){p.m=p.x;p.n=p.y}vet=[];luc(.02)}
function luc(T){const G0=.3*clamp((.95-T)/.4,.03,1);for(const p of P){p.a=0;p.b=-G0;const d=Math.max(p.y,.6),i4=d**-4;if(d<2.5)p.b+=4*(i4*i4*i4*i4-.5*i4*i4);if(p.x<1)p.a+=24*(1-p.x);if(BW-p.x<1)p.a-=24*(1-BW+p.x);if(BH-p.y<1)p.b-=24*(1-BH+p.y)}
  for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){const p=P[i],q=P[j],x=p.x-q.x,y=p.y-q.y,r=x*x+y*y;if(r<7.3){const s=1/Math.max(r,.64),c=s*s*s,f=24*s*c*(2*c-1);p.a+=f*x;p.b+=f*y;q.a-=f*x;q.b-=f*y}}}
function buoc(T,h,gm){const k=Math.exp(-gm*h),s=Math.sqrt(T*(1-k*k));for(const p of P){p.u+=p.a*h/2;p.v+=p.b*h/2;p.x=clamp(p.x+p.u*h,.3,BW-.3);p.y=clamp(p.y+p.v*h,.3,BH-.3);p.u=p.u*k+s*gau();p.v=p.v*k+s*gau()}luc(T);for(const p of P){p.u+=p.a*h/2;p.v+=p.b*h/2}}
// Ở thể rắn, dao động được vẽ phóng to k lần quanh vị trí trung bình (m, n) cho dễ thấy
let kp=2.2;const px=p=>p.m+(p.x-p.m)*kp,py=p=>p.n+(p.y-p.n)*kp,tb=()=>{for(const p of P){p.m+=(p.x-p.m)*.05;p.n+=(p.y-p.n)*.05}};
const sg=seg('Thể',[['ran','Rắn'],['long','Lỏng'],['khi','Khí']],the(nd),v=>{nd={ran:12,long:56,khi:88}[v];rn.put(nd);if(v==='ran')xep();vet=[]});button('Hạt khác',()=>{td=(td+7)%N;vet=[]});
const rn=range('Nhiệt độ',0,100,1,nd,v=>({ran:'thấp',chay:'nóng chảy',long:'vừa',soi:'đang hoá hơi',khi:'cao'})[the(v)],v=>{nd=v;sg.set(the(v))});
const GT={ran:'Lực liên kết mạnh giữ mỗi hạt <b>dao động quanh một vị trí</b>. Vì vậy khối chất có hình dạng và thể tích riêng.',chay:'Các hạt dao động mạnh, trật tự <b>bắt đầu bị phá vỡ</b>. Chất đang chuyển từ rắn sang lỏng.',long:'Các hạt vẫn ở gần nhau nhưng <b>trượt qua nhau</b>. Vì vậy chất lỏng có thể tích riêng và có hình dạng của phần bình chứa nó.',soi:'Nhiều hạt đủ nhanh để <b>thoát khỏi lực liên kết</b> với các hạt bên cạnh. Chất lỏng đang hoá hơi.',khi:'Các hạt ở xa nhau, lực liên kết rất yếu nên <b>bay tự do</b>. Vì vậy khí chiếm toàn bộ bình, không có hình dạng và thể tích riêng.'};
start((W,H,dt)=>{const w=W>560,m=w?46:34,bx=4,by=12,bw=W-m-12,bh=H-22,B=w?21:16;if(B!==BW||Math.abs(bh/bw*B-BH)>.8){BW=B;BH=bh/bw*B;xep()}BH=bh/bw*B;const s=bw/B,T=nhiet(nd),gm=T>.7?.12:.5;
  kp=lerp(2.2,1,clamp((T-.17)/.2,0,1));if(khoi){for(;khoi>0;khoi--){buoc(T,.01,.5);if(khoi%2)tb();if(T<.27&&khoi%9===0){const u=P.reduce((a,p)=>a+p.u,0)/N;for(const p of P)p.u-=u}if(khoi<3000&&khoi%12===0)vet.push([px(P[td]),py(P[td])])}khoi=0}
  if(T<.27){const u=P.reduce((a,p)=>a+p.u,0)/N;for(const p of P)p.u-=u}
  if(dt){const n=Math.min(8,Math.max(1,Math.round(dt*300)));for(let i=0;i<n;i++){buoc(T,.01,gm);if(i%2)tb()}tt+=dt;if(tt>.035){tt=0;vet.push([px(P[td]),py(P[td])]);if(vet.length>260)vet.shift()}}
  box(bx,by,bw,bh,10,nhMau(nd/100,.07),'#64748b',4);box(bx+bw/2-34,by-9,68,9,3,'#94a3b8','#475569',1.3);
  const X=x=>bx+x*s,Y=y=>by+bh-y*s,R=s*.46;
  P.forEach((p,i)=>{if(i===td)return;const x=X(px(p)),y=Y(py(p)),q=g.createRadialGradient(x-R*.35,y-R*.35,R*.1,x,y,R);q.addColorStop(0,'#dbeafe');q.addColorStop(1,'#6b9ae0');g.beginPath();g.arc(x,y,R,0,TAU);g.fillStyle=q;g.fill();g.strokeStyle='#3b6db5';g.lineWidth=1;g.stroke()});
  const p=P[td];ball(X(px(p)),Y(py(p)),R,'#fdba74','','','#c2410c');if(vet.length>1)line(vet.map(v=>[X(v[0]),Y(v[1])]),'#9a3412',w?1.8:1.4);ball(X(px(p)),Y(py(p)),2.6,'#9a3412');
  nhNhietKe(W-m/2+4,by,bh,.05+nd/108,w?6:5);say(`<p>${GT[the(nd)]}${nd===12?' Tăng nhiệt độ và theo dõi hạt màu cam.':''}</p>`)
});
