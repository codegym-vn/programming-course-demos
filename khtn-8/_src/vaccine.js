/*{"title":"Miễn dịch và vaccine","height":600,"out":66,"label":"Đồ thị lượng kháng thể và lượng mầm bệnh theo ngày; phía trên là mầm bệnh, kháng thể và tế bào nhớ trong máu"}*/
// ?che-do=nhiem|vaccine ; n=ngày đang xem (0..100) ; so=1 hiện nét đứt của trường hợp kia
// Lần đầu: kháng thể xuất hiện sau khoảng 5 ngày, nhiều nhất khoảng ngày 14. Lần sau (đã có tế bào nhớ): sau khoảng 1,5 ngày, cao gấp 4.
// Mầm bệnh dM/dt = M(1,1(1 - M) - 5A). Đơn vị tương đối; thật ra lần sau có thể cao hơn nữa.
const TM=100,L2=50,dap=(x,d,p,a,q)=>{const y=x-d;return y<=0?0:y<p?a*ease(y/p):a*(.08+.92*Math.exp(-(y-p)/q))},KTHE=t=>dap(t,5,9,1,16)+dap(t-L2,1.5,7,4,45);
function tinh(vac){const M=[],h=.05;let m=vac?0:.01;for(let i=0;i<=TM/h;i++){const t=i*h;if(Math.abs(t-L2)<h/2)m+=.01;if(i%5===0)M.push(m);m=Math.max(0,m+h*m*(1.1*(1-m)-5*KTHE(t)));if(m<1e-4)m=0}return t=>{const i=clamp(t/.25,0,M.length-1),a=Math.floor(i);return lerp(M[a],M[Math.min(a+1,M.length-1)],i-a)}}
const MB={nhiem:tinh(0),vaccine:tinh(1)};
let mode=Q.get('che-do')==='vaccine'?'vaccine':'nhiem',n=+(Q.get('n')||0),den=n,tg=0,xong={nhiem:+Q.has('so'),vaccine:+Q.has('so')};
const sg=seg('',[['nhiem','Chưa tiêm vaccine'],['vaccine','Tiêm vaccine trước']],mode,v=>{mode=v;n=den=0}),nt=button('',()=>{if(n>=TM)n=den=0;else den=n<L2?L2:TM},true);
function ytv(x,y,s,a,c='#2563eb'){g.save();g.translate(x,y);g.rotate(a);const L=w=>k=>{line([[0,s*.8],[0,0],[-s*.5,-s*.6]],k,w);line([[0,0],[s*.5,-s*.6]],k,w)};L(s*.28+1.6)('#1e3a8a');L(s*.28)('#60a5fa');g.restore()}
function mam(x,y,r,q,yeu){const c=yeu?'#a8b3a0':'#4d9a3a',d=yeu?'#6b7565':'#2c6420';for(let i=0;i<9;i++){if(yeu&&i%3===1)continue;const a=q+i/9*TAU;line([[x+Math.cos(a)*r*.8,y+Math.sin(a)*r*.8],[x+Math.cos(a)*r*1.4,y+Math.sin(a)*r*1.4]],d,2);ball(x+Math.cos(a)*r*1.45,y+Math.sin(a)*r*1.45,r*.2,'#dc2626','','','transparent')}ball(x,y,r,c,'','',d);if(yeu)line([[x-r*.5,y-r*.6],[x,y],[x-r*.2,y+r*.3],[x+r*.5,y+r*.7]],'#fff',2);else ball(x-r*.25,y-r*.25,r*.25,'rgba(255,255,255,.45)','','','transparent')}
function nho(x,y,r){ball(x,y,r,'#ddd0f7','','','#6d28d9');ball(x-r*.1,y+r*.05,r*.55,'#8b5cf6','','','#5b21b6');for(let i=0;i<5;i++){const a=i/5*TAU+.3;ytv(x+Math.cos(a)*r*1.22,y+Math.sin(a)*r*1.22,r*.36,a+Math.PI/2)}}
function mat(x,y,r,om,vac){ball(x,y,r,om>.3?'#f7b7a3':'#f6d3b3','','','#a8673f');g.beginPath();g.arc(x,y-r*.1,r*1.03,Math.PI*1.02,Math.PI*1.98);g.quadraticCurveTo(x+r*.2,y-r*.35,x-r*1.02,y-r*.12);g.fillStyle='#3b2a20';g.fill();for(const d of[-1,1]){if(om>.3)line([[x+d*r*.5,y+r*.05],[x+d*r*.22,y+r*.1]],K.ink,2);else ball(x+d*r*.36,y+r*.06,r*.09,K.ink);ball(x+d*r*.55,y+r*.38,r*.17,om>.3?'rgba(220,38,38,.5)':'rgba(240,130,110,.3)','','','transparent')}
  g.beginPath();om>.3?g.arc(x,y+r*.78,r*.3,Math.PI*1.2,Math.PI*1.8):g.arc(x,y+r*.35,r*.34,.25,Math.PI-.25);g.strokeStyle='#7f1d1d';g.lineWidth=2.2;g.stroke();if(om>.3){line([[x+r*.12,y+r*.5],[x+r*.85,y+r*.25]],'#475569',5);line([[x+r*.12,y+r*.5],[x+r*.83,y+r*.26]],'#fff',3);line([[x+r*.12,y+r*.5],[x+r*.6,y+r*.34]],'#dc2626',1.6)}}
start((W,H,dt,rd)=>{tg+=dt;if(den>n)n=Math.min(den,n+rd*9);if(n>=TM)xong[mode]=1;const v=mode==='vaccine',A=KTHE(n),M=MB[mode](n),wide=W>560,dau=n===0&&den===0,coNho=n>9;
  // giọt máu
  const th=wide?132:122,mx=wide?92:70,bx=mx+(wide?14:8),bw=W-bx-2;mat(mx/2,th*.42,wide?32:25,M);T(M>.3?'đang ốm':'khoẻ',mx/2,th-(wide?20:22),{s:16,min:14,w:750,c:M>.3?'#b91c1c':'#15803d'});
  g.save();g.beginPath();g.roundRect(bx,2,bw,th-4,14);g.clip();g.fillStyle='#fff0ea';g.fillRect(bx,2,bw,th);
  const c=wide?1:.62,at=(i,k)=>[bx+14+(bw-28)*((nhNg(i*7+k)+tg*.012*(1+nhNg(i+k)))%1),18+(th-42)*nhNg(i*13+k*3+5)+Math.sin(tg*1.2+i*2+k)*4];
  if(v&&n>0&&n<16)for(let i=0;i<8*c*(1-n/16)+.5;i++)mam(...at(i,90),wide?9:7.5,i,1);
  const nm=n>0?Math.ceil(M*20*c-.08):0;for(let i=0;i<nm;i++)mam(...at(i,40),wide?9.5:8,i+tg*.3);
  const na=Math.round(Math.min(34,A*9)*c);for(let i=0;i<na;i++)ytv(...at(i,1),wide?9:7.5,i*2.1+tg*.4);
  if(coNho)for(let i=0;i<(n>L2+8?5:3)*(wide?1:.7);i++)nho(...at(i,170),wide?12:9.5);g.restore();box(bx,2,bw,th-4,14,'','#d98b7a',1.6);T('trong máu',bx+bw-8,th-13,{a:'right',s:13,min:12,c:K.mut,halo:'#fff0ea'});
  // chú giải
  const ly=th+14,LG=[['mầm bệnh',(x,y)=>mam(x,y,5,0)],['kháng thể',(x,y)=>ytv(x,y,8,0)],['tế bào nhớ',(x,y)=>nho(x,y,6.5)]];if(v)LG.splice(1,0,[wide?'mầm bệnh đã làm yếu':'đã làm yếu',(x,y)=>mam(x,y,5,0,1)]);const cw=W/LG.length;LG.forEach(([t,f],i)=>{const q=wide||LG.length<4;f(cw*i+(q?16:11),ly);T(t,cw*i+(q?30:21),ly,{a:'left',s:14,min:q?12.5:11})});
  // đồ thị
  const gx=wide?34:24,gy=ly+38,gw=W-gx-20,gh=H-gy-24,X=axes(gx,gy,gw,gh,{x:[0,TM,wide?10:20],y:[0,5,5],xl:'ngày',yl:''}),Y=X.Y;box(gx-19,gy-8,17,gh+16,0,'#fff');g.save();g.translate(gx-11,gy+gh/2);g.rotate(-Math.PI/2);T('lượng',0,0,{s:13,min:12,c:K.mut});g.restore();
  const kia=v?'nhiem':'vaccine';if(xong[kia]){plot(X,t=>MB[kia](t)*3,0,TM,'rgba(77,154,58,.55)',2,[5,5],300)}
  if(n>0){g.beginPath();g.moveTo(X.X(0),Y(0));for(let t=0;t<=n;t+=.25)g.lineTo(X.X(t),Y(MB[mode](t)*3));g.lineTo(X.X(n),Y(0));g.closePath();g.fillStyle='rgba(77,154,58,.28)';g.fill();plot(X,t=>MB[mode](t)*3,0,n,'#3b7d2c',2.6,0,300);plot(X,KTHE,0,n,K.blue,3.2,0,300);ball(X.X(n),Y(A),5,K.blue)}
  const ev=(t,s,on,c)=>{if(!on)return;const x=X.X(t);line([[x,gy-2],[x,gy+gh]],c,1.6,[4,4]);T(s,x+(t?0:3),gy-13,{a:t?'center':'left',s:14,min:12.5,w:700,c,halo:true})};ev(0,v?'tiêm vaccine':wide?'gặp mầm bệnh':'gặp lần 1',n>0,v?'#6d28d9':'#3b7d2c');ev(L2,v?'gặp mầm bệnh':wide?'gặp lại mầm bệnh':'gặp lần 2',n>L2,'#3b7d2c');
  if(n>18)T('kháng thể',X.X(21),Y(KTHE(21))-13,{a:'left',s:14,min:12.5,w:700,c:K.blue,halo:true});if(n>9&&!v)T('mầm bệnh',X.X(10.5),Y(2.75),{a:'left',s:14,min:12.5,w:700,c:'#3b7d2c',halo:true});if(xong[kia]&&!xong[mode]||xong[kia]&&v)T(v?'nét đứt: khi chưa tiêm':'nét đứt: khi đã tiêm',X.X(98),Y(.45),{a:'right',s:13,min:12,c:'#3b7d2c',halo:true});
  const chay=den>n;nt.disabled=chay;const s=n>=TM?'Làm lại':n<L2?(v?'Tiêm vaccine':'Gặp mầm bệnh'):(v?'Gặp mầm bệnh':'Gặp lại mầm bệnh');if(nt.textContent!==s)nt.textContent=s;
  say('<p>'+(dau?(v?'Vaccine chứa mầm bệnh đã chết hoặc bị làm yếu. Bấm <b>Tiêm vaccine</b>, rồi cho cơ thể gặp mầm bệnh thật.':'Cơ thể chưa từng gặp mầm bệnh này. Bấm <b>Gặp mầm bệnh</b> và xem kháng thể xuất hiện nhanh hay chậm.')
   :n<L2&&n<6?(v?'Mầm bệnh trong vaccine không nhân lên được như mầm bệnh thật. Bạch cầu bắt đầu nhận diện kháng nguyên.':'Mầm bệnh nhân lên nhanh. Cơ thể cần vài ngày mới tạo được kháng thể khớp với nó.')
   :n<L2?(v?'Cơ thể tạo kháng thể và <b>tế bào nhớ</b> mà không phải mắc bệnh.':'Kháng thể tăng, mầm bệnh bị tiêu diệt. Một số bạch cầu trở thành <b>tế bào nhớ</b>.')
   :n===L2&&!chay?'Kháng thể đã giảm nhưng tế bào nhớ vẫn còn. Lần gặp tới sẽ khác thế nào? Đoán rồi bấm nút.'
   :`<span class="ok">Đáp ứng nhanh và mạnh hơn.</span> Tế bào nhớ nhận ra mầm bệnh nên kháng thể tăng ngay, mầm bệnh chưa kịp nhân lên${v?', dù đây là lần đầu gặp bệnh thật':''}.`)+'</p>')},{noPause:true});
