/*{"title":"Giá trị hiệu dụng của dòng điện xoay chiều","height":580,"out":66,"label":"Hai cốc nước giống nhau có dây đốt giống nhau: một dây có dòng điện xoay chiều, một dây có dòng điện không đổi; kèm đồ thị theo thời gian"}*/
// ?I0 (A) ; I (A) ; t: giây đã đun (0-300) ; xem=dong|cong
// Hai dây đốt R = 10 Ω, mỗi cốc 200 g nước, bỏ qua mất nhiệt. Công suất trung bình của dòng xoay chiều: R I0²/2.
const R=10,C=.2*4200,TD=25,TM=300,half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 40%');
let I0=+(Q.get('I0')||4),I=+(Q.get('I')||4),t=+(Q.get('t')||0),chay=false,xem=Q.get('xem')||'dong',ph=0,xong=[],thu=0;
const b=button('Đun 5 phút',()=>{t=0;chay=true;thu++},true),sx=seg('Đồ thị',[['dong','dòng điện'],['cong','công suất']],xem,v=>xem=v),r0=range('Xoay chiều, I₀',2,4,.5,I0,v=>vn(v,1)+' A',v=>{I0=v;t=0;chay=false}),r1=range('Không đổi, I',1,4,.05,I,v=>vn(v,2)+' A',v=>{I=v;t=0;chay=false});half(r0,r1);
const nd=(p,t)=>TD+p*t/C,P1=()=>I0*I0*R/2,P2=()=>I*I*R;
const ket=()=>{const d=P2()/P1()-1;return Math.abs(d)<.03?0:Math.sign(d)};
function coc(x,y,w,h,T0,k,ac,I_,i){const f=clamp((T0-TD)/30,0,1),c=`rgb(${lerp(147,252,f)|0},${lerp(197,165,f)|0},${lerp(253,130,f)|0})`,wy=y+h*.16;box(x+3,wy,w-6,h-(wy-y)-3,[0,0,9,9],c);line([[x+4,wy],[x+w-4,wy]],'rgba(255,255,255,.9)',2);
  // dây đốt
  const a=Math.min(1,i*i/16),cx=x+w*.4,cy=y+h*.78,cw=w*.46,p=[];for(let j=0;j<=90;j++){const q=j/90;p.push([cx-cw/2+cw*q+3.5*Math.sin(q*TAU*8),cy-7*Math.cos(q*TAU*8)])}const m=`rgb(${lerp(100,239,a)|0},${lerp(80,68,a)|0},${lerp(80,40,a)|0})`;line([[cx-cw/2,y-13],p[0]],'#475569',2.2);line([[cx+cw/2,y-13],p[90]],'#475569',2.2);if(a>.02){line(p,`rgba(251,146,60,${a*.55})`,9)}line(p,m,3);
  // hơi bóng khí nhỏ khi nóng
  // nguồn
  line([[cx-cw/2,y-13],[cx-cw/2,y-28],[cx-13,y-28]],'#475569',2.2);line([[cx+cw/2,y-13],[cx+cw/2,y-28],[cx+13,y-28]],'#475569',2.2);if(ac){ball(cx,y-28,13,'#fff','','','#475569');const s=[];for(let j=0;j<=20;j++)s.push([cx-7+14*j/20,y-28-4.5*Math.sin(j/20*TAU)]);line(s,'#c2410c',2)}else{g.clearRect(cx-13,y-30,26,4);line([[cx-13,y-28],[cx-4,y-28]],'#475569',2.2);line([[cx+4,y-28],[cx+13,y-28]],'#475569',2.2);line([[cx-4,y-38],[cx-4,y-18]],'#1f2937',2.4);line([[cx+4,y-34],[cx+4,y-22]],'#1f2937',5)}
  if(Math.abs(i)>.05){const d=Math.sign(i),yy=y-28,X=cx+cw/2,u=Math.min(9,Math.abs(i)*2.6);arrow(X,yy+8-d*u,X,yy+8+d*u,'#c2410c',2.6)}
  // nhiệt kế
  const tx=x+w*.82,ty=y-h*.12,th=h*.86;box(tx-5,ty,10,th,5,'#fff','#64748b',1.3);ball(tx,ty+th,8,K.red,'','','#64748b');const lv=th*clamp((T0-10)/80,.05,1);box(tx-2.2,ty+th-lv,4.4,lv,2,K.red);for(let j=1;j<7;j++)line([[tx+2,ty+th*j/7],[tx+5,ty+th*j/7]],'#64748b',1);
  line([[x,y],[x,y+h-10],[x+10,y+h],[x+w-10,y+h],[x+w,y+h-10],[x+w,y]],'#64748b',2.6);
  T(vn(T0,1)+' °C',x+w/2,y+h+17,{s:18,min:15,w:750,c:'#b45309'});T(k,x+w/2,y+h+36,{s:14,w:600,c:ac?'#c2410c':K.vio})}
start((W,H,dt)=>{if(chay){t=Math.min(TM,t+dt*75);if(t>=TM){chay=false;if(!ket()&&!xong.some(q=>q[0]===I0))xong.push([I0,I])}}ph+=dt*.5;const wide=W>560,w=wide?W*.5:W,h=wide?H:H*.6,cw=Math.min(w*.38,150),ch=Math.min(h-(wide?118:108),170),y=(wide?(h-ch)/2+6:52),on=chay,iac=on?I0*Math.sin(ph*TAU*2):0;
  coc(w*.25-cw/2,y,cw,ch,nd(P1(),t),'xoay chiều',1,I0,iac);coc(w*.75-cw/2,y,cw,ch,nd(P2(),t),'không đổi',0,I,on?I:0);
  T(`${vn(t/60,1)} phút`,w/2,y+ch+17,{s:15,w:700,c:K.mut});
  // đồ thị 40 ms (hai chu kì 50 Hz)
  const gx=wide?w+46:38,gy=wide?30:h+20,gw=W-gx-20,gh=H-gy-(wide?22:8),A=xem==='dong'?axes(gx,gy,gw,gh,{x:[0,40,10],y:[-4,4,wide?1:2],xl:'t (ms)',yl:'i (A)'}):axes(gx,gy,gw,gh-(wide?0:10),{x:[0,40,10],y:[0,160,wide?20:80],xl:'t (ms)',yl:'p = Ri² (W)'});
  if(xem==='dong'){plot(A,q=>I0*Math.sin(TAU*q/20),0,40,'#c2410c',2.6);plot(A,q=>I,0,40,K.vio,2.6)}
  else{const f=q=>R*(I0*Math.sin(TAU*q/20))**2,p=[[A.X(0),A.Y(0)]];for(let i=0;i<=120;i++)p.push([A.X(i/3),A.Y(f(i/3))]);p.push([A.X(40),A.Y(0)]);V3.poly(p,'rgba(234,88,12,.16)');plot(A,f,0,40,'#c2410c',2.6);plot(A,q=>R*I*I,0,40,K.vio,2.6);if(xong.length){plot(A,q=>P1(),0,40,'#c2410c',1.6,[6,5])}}
  const k=ket(),x=xong.find(q=>q[0]===I0),bang=xong.length>1?` Các lần đạt: ${xong.map(q=>`${vn(q[1],2)}/${vn(q[0],1)} = ${vn(q[1]/q[0],2)}`).join('; ')}.`:'';
  say(`<p>${chay?'Hai cốc giống hệt nhau. Dòng điện nào toả nhiệt nhiều hơn thì nước nóng nhanh hơn.':t<TM?!thu?'Dòng xoay chiều có lúc mạnh tới I₀, có lúc bằng 0. Theo em, dòng không đổi bằng bao nhiêu thì toả nhiệt như nó? Bấm <b>Đun 5 phút</b>.':'Chỉnh dòng điện không đổi I rồi đun lại, sao cho hai cốc nóng như nhau.':k?`Cốc dòng không đổi <span class="no">${k>0?'nóng hơn':'nguội hơn'}</span>: I ${k>0?'lớn':'nhỏ'} hơn giá trị hiệu dụng. ${k>0?'Giảm':'Tăng'} I rồi đun lại.`:`<span class="ok">Toả nhiệt như nhau.</span> I = ${vn(I,2)} A ≈ ${vn(I/I0,2)} I₀, đó là giá trị hiệu dụng I₀/√2.${bang||' Đổi I₀ rồi thử lại.'}`}</p>`)
},{noPause:true});
if(t>=TM){thu=1;if(!ket())xong.push([I0,I])}
