/*{"title":"Đun nước đá tới khi sôi","height":560,"label":"Cốc nước đá trên đèn cồn, nhiệt kế và đồ thị nhiệt độ theo thời gian"}*/
// 100 g nước đá từ −10 °C, nhận đều 100 W. ?t=phút đã đun ; ?lanh=phút sau khi cho vào ngăn đông −18 °C
kaCho(46,66);const P=100,m=.1,Cd=2100,Cn=4200,La=3.34e5,Lh=2.26e6,k=.4,TN=-18;
// Trạng thái: n nhiệt độ, d phần đá, h khối lượng nước đã thành hơi (kg), dong_: đá do nước đông lại (thành khối)
let dong_=false,n=-10,d=1,h=0,t=0,den=true,ve=[[0,-10]],tg=0,qt='',tn=0,xong=false;
function buoc(dt){const M=m-h;let W=(den?P:0)-(den?0:k*(n-TN));t+=dt;let Q_=W*dt;
  if(Q_>0){if(d>0&&n<0){n=Math.min(0,n+Q_/(M*Cd))}else if(d>0){d=Math.max(0,d-Q_/(M*La));n=0}else if(n<100)n=Math.min(100,n+Q_/(M*Cn));else h=Math.min(m*.55,h+Q_/Lh)}
  else if(d<1&&n>0)n=Math.max(0,n+Q_/(M*Cn));else if(d<1){n=0;dong_=true;d=Math.min(1,d-Q_/(M*La))}else n=Math.max(TN,n+Q_/(M*Cd))}
const pha=()=>den?(d>0?n<0?'ran+':'tan':n<100?'long+':'soi'):d>=1?'ran-':d>0||n<=0?'dong':'long-';
const het=()=>t>=(den?20:138)*60;function chay(s){while(s>0&&!het()){const u=Math.min(.5,s);buoc(u);s-=u;if(t-ve[ve.length-1][0]>=3)ve.push([t,n])}}
const bd=button('',()=>doi(!den),true),bl=button('Làm lại',()=>{n=-10;d=1;h=0;dong_=false;doi(true)});
function doi(v){den=v;t=0;ve=[[0,n]];bd.textContent=den?'Cho vào ngăn đông':'Đun lại trên đèn cồn'}doi(true);
chay(+(Q.get('t')||0)*60);if(Q.get('lanh')){doi(false);chay(+Q.get('lanh')*60)}
const TEN={'ran+':'nước đá nóng lên',tan:'NÓNG CHẢY','long+':'nước nóng lên',soi:'SÔI','long-':'nước nguội đi',dong:'ĐÔNG ĐẶC','ran-':'nước đá lạnh đi'},MAU={'ran+':K.mut,tan:'#b45309','long+':K.mut,soi:K.red,'long-':K.mut,dong:K.blue,'ran-':K.mut};
const GT={'ran+':'Nước ở <b>thể rắn</b>, đang nóng lên từ −10 °C. Chờ xem khi tới 0 °C thì sao.',tan:'Nước đá đang <b>nóng chảy</b>: rắn thành lỏng. Nhiệt độ đứng yên ở 0 °C tới khi đá tan hết.','long+':'Nước lỏng nóng dần. Nước đã <b>bay hơi</b> từ mặt thoáng, dù chưa sôi.',soi:'Nước <b>sôi</b> ở 100 °C: hoá hơi cả trên mặt và trong lòng nước. Nhiệt độ không tăng nữa.','long-':'Nước nguội dần. Hơi nước gặp thành cốc lạnh <b>ngưng tụ</b> thành giọt.',dong:'Nước đang <b>đông đặc</b>: lỏng thành rắn. Nhiệt độ lại đứng yên ở 0 °C.','ran-':'Nước đã đông hết thành đá và lạnh tiếp. Nước đông ở 0 °C, đúng bằng nhiệt độ đá tan.'};
start((W,H,dt)=>{tg+=dt;if(dt)chay(dt*(!den?300:pha()==='ran+'?5:36));const w=W>560,p=pha(),cw=w?W*.4:W,ch=w?H:H*.47;
  // giá, đèn, cốc
  const bx=w?cw*.36:W*.3,yd=ch-(w?8:4),s=w?54:36,yl=yd-(w?112:74),bw=w?148:92,bh=w?Math.min(200,yl-80):yl-32,x=bx-bw/2,y=yl-bh-3;
  if(den){line([[bx-bw*.62,yd],[bx-bw*.5,yl],[bx+bw*.5,yl],[bx+bw*.62,yd]],'#475569',3.5);line([[bx-bw*.58,yl],[bx+bw*.58,yl]],'#334155',5);nhDen(bx,yd,s,tg,den,(yd-yl)-s*.95)}
  else{const a=w?3:x-22,b=w?cw+4:W-14;box(a,w?28:2,b-a,yd-(w?28:2),12,'#e0effc','#7aa7d6',2.4);for(let i=0;i<14;i++)T('·',a+10+nhNg(i)*(b-a-20),(w?40:12)+nhNg(i+40)*(yl-60),{s:22,c:'#fff',w:800});line([[a+4,yl+2],[b-4,yl+2]],'#7aa7d6',4);for(let X=a+14;X<b-6;X+=14)line([[X,yl+2],[X,yl+9]],'#7aa7d6',2);T('ngăn đông −18 °C',(a+b)/2,yl+(yd-yl)*.55,{s:15,min:13,w:650,c:'#1d4ed8'})}
  const M=(m-h)/m,mn=.62*M,kk=(d<1?mn*(1-d)+mn*d*.55:0);const Y=nhCoc(x,y,bw,bh,d<1?clamp(mn*(1-d*.25),.03,1):0,'rgba(125,195,240,.5)');
  // đá: khối viên khi đun, lớp băng khi đông lại
  if(d>0){if(!dong_){const e=bw*.27*Math.cbrt(Math.max(d,.02));for(let i=0;i<9;i++){const c=i%3,r=(i-c)/3,X=x+bw*(.2+.3*c)+(r%2?4:-3),y0=yl-7-e/2-r*(e+1),yy=d<1?Math.min(y0,Y+e*.32-r*1.5+(c%2)*3):y0;g.save();g.translate(X,yy);g.rotate(Math.sin(i*2.3)*.13+(d<1?Math.sin(tg*1.4+i)*.04:0));box(-e/2,-e/2,e,e,e*.16,'rgba(226,241,253,.93)','#60a5fa',1.4);line([[-e*.28,e*.1],[-e*.05,-e*.26]],'#fff',2);g.restore()}}
    else{const hh=(bh-6)*mn*d*1.05,yt=d>=1?yl-5-hh:Y;box(x+2,yt,bw-4,hh,[2,2,9,9],'rgba(219,238,253,.95)','#60a5fa',1.4);for(let i=0;i<5;i++)line([[x+14+nhNg(i)*(bw-28),yt+4+nhNg(i+5)*hh*.5],[x+14+nhNg(i)*(bw-28)+9,yt+9+nhNg(i+5)*hh*.5+hh*.2]],'#fff',2)}}
  const hl=yl-Y-6;if(p==='soi')for(let i=0;i<18;i++){const q=(tg*(.7+nhNg(i+50)*.5)+nhNg(i))%1,X=x+12+nhNg(i+20)*(bw-24)+Math.sin(tg*5+i)*2;ball(X,yl-7-q*hl,1.5+q*4,'rgba(255,255,255,.85)','','','#60a5fa')}
  const hoi=d<=0&&n>45?(p==='soi'?1:clamp((n-45)/90,0,.5)):0;if(hoi)for(let i=0;i<6;i++){const q=(tg*.4+nhNg(i+7))%1;g.globalAlpha=hoi*.7*(1-q);line([0,1,2,3,4].map(j=>[x+bw*(.14+i*.145)+Math.sin(j*1.5+tg*3+i)*4,Y-5-q*bh*.5-j*6]),'#94a3b8',3);g.globalAlpha=1}
  if(p==='long-'||p==='soi')for(let i=0;i<10;i++){const a=nhNg(i+31),X=a<.5?x+5+a*10:x+bw-10+a*5,yy=y+8+nhNg(i+60)*Math.max(4,Y-y-18);ball(X,yy,1.8+nhNg(i)*1.3,'#bfdbfe','','','#3b82f6')}
  const nh=w?bh+46:bh+22;nhNhietKe(x+bw*.8,yl-nh-8,nh,(n+15)/125,w?6:5,K.red);
  const tx=w?x+bw+17:x+bw+20;T(vn(Math.abs(n)<.05?0:n,0)+' °C',tx,yl-bh*.55,{s:22,min:19,w:750,a:'left',c:K.red});T(TEN[p],w?bx:tx,w?15:yl-bh*.55+26,{s:17,min:13,w:750,a:w?'center':'left',c:MAU[p]});
  // đồ thị
  const gx=w?cw+52:38,gy=w?34:ch+24,gw=W-gx-24,gh=H-gy-24,xm=den?Math.max(14,Math.ceil(t/120)*2):140,A=axes(gx,gy,gw,gh,{x:[0,xm,den?2:20],y:[-20,120,20],xl:'phút',yl:'°C'});
  for(const v of[0,100])line([[gx,A.Y(v)],[gx+gw,A.Y(v)]],v?'#fca5a5':'#93c5fd',1.6,[6,5]);line([...ve,[t,n]].map(q=>[A.X(q[0]/60),A.Y(q[1])]),K.red,3.2);ball(A.X(t/60),A.Y(n),5.5,K.red,'','','#fff');
  // gọi tên hai đoạn nằm ngang
  for(const[v,z,c]of[[0,den?'nóng chảy':'đông đặc',den?'#b45309':K.blue],[100,'sôi',K.red]]){const f=ve.filter(q=>Math.abs(q[1]-v)<.01);if(f.length>9&&(den||!v)){const a=A.X(f[0][0]/60),b=A.X(f[f.length-1][0]/60);if(b-a>(v?24:58))T(z,(a+b)/2,A.Y(v)-12,{s:15,min:12,w:700,c,halo:true})}}
  say('<p>'+GT[p]+(p==='soi'&&h>.006?' Thử <b>cho vào ngăn đông</b>.':'')+'</p>')});
