/*{"title":"Dòng điện làm được những gì?","height":560,"out":62,"label":"Mạch điện thí nghiệm về tác dụng nhiệt, phát sáng và hoá học của dòng điện"}*/
// ?che-do=nhiet | sang | hoa-hoc ; dong=1 ; muc=1..10 ; dao=1 (LED quay ngược) ; nhac=1 (nhấc thỏi than) ; giay=số giây đã chạy
let cd=Q.get('che-do')||'nhiet',on=Q.has('dong'),muc=+(Q.get('muc')||3),dao=Q.has('dao'),nhac=Q.has('nhac'),t=0,nd=25,cu=0,ph=0,hn=nhac?1:0;
const giay=[.24,.42,.6,.78].map(x=>({x,c:0,y:0,v:0}));
seg('Tác dụng',[['nhiet','Nhiệt'],['sang','Phát sáng'],['hoa-hoc','Hoá học']],cd,v=>{cd=v;on=false;lai()});
const bk=button('',()=>{on=!on;if(on)nhac=false;ui()},true),bd=button('Đảo hai chân đèn',()=>{dao=!dao;ui()}),bn=button('',()=>{nhac=!nhac;if(nhac)on=false;ui()}),bl=button('Làm lại',()=>{on=false;lai()});
range('Dòng điện',1,10,1,muc,v=>v<4?'yếu':v<8?'vừa':'mạnh',v=>muc=v).closest('.f').style.flex='1 1 150px';
function lai(){nd=25;cu=ph=0;nhac=false;for(const p of giay)p.c=p.y=p.v=0;ui()}
function ui(){nhHien(cd==='sang',bd);nhHien(cd==='hoa-hoc',bn);nhHien(cd!=='sang',bl);bk.textContent=on?'Ngắt công tắc':'Đóng công tắc';bn.textContent=nhac?'Nhúng lại':'Nhấc thỏi than'}ui();
// nhiệt độ ổn định của dây nicrom theo mức dòng điện: 90 °C (mức 1) tới khoảng 950 °C (mức 10)
const ndy=m=>25+900*Math.pow(m/10,1.15);
function buoc(dt){ph+=on?dt:0;
  if(cd==='nhiet'){nd+=((on?ndy(muc):25)-nd)*Math.min(1,dt*1.3);for(const p of giay){if(!p.y&&nd>160)p.c=Math.min(1,p.c+dt*(nd-160)/240);if(p.c>=1){p.v+=dt*260;p.y+=p.v*dt}}}
  if(cd==='hoa-hoc'&&on)cu=Math.min(1,cu+dt*muc*.016)}
for(let s=+(Q.get('giay')||0);s>0;s-=.02)buoc(.02);
const mauDay=T=>T<420?V3.sh('#8b8f98',0):`rgb(${Math.round(lerp(120,255,clamp((T-420)/250,0,1)))},${Math.round(lerp(60,185,clamp((T-520)/450,0,1)))},${Math.round(lerp(50,90,clamp((T-600)/400,0,1)))})`;
start((W,H,dt)=>{t+=dt;buoc(dt);const w=W>560,x0=w?W*.13:26,x1=W-x0,yb=H-(w?44:36),s=w?70:52,xm=W/2,pw=w?130:98,xk=x0+(w?100:64),xp=xm+(w?90:64);
  const chay=on&&!(cd==='sang'&&dao)&&!(cd==='hoa-hoc'&&hn>.05),day=(yt,a,b)=>{const P1=[[xp+pw/2,yb],[x1,yb],[x1,yt],[b,yt]],P2=[[a,yt],[x0,yt],[x0,yb],[xp-pw/2,yb]];DN.day(P1,'#b91c1c');DN.day(P2);if(chay){const k=t*.02*(2+muc),p=u=>((u+k)%1);DN.chieu(P1,[0,.33,.66].map(p),w?7:6);DN.chieu(P2,[0,.25,.5,.75].map(p).filter(u=>{const q=along(P2,u);return!(q[1]===yb&&Math.abs(q[0]-xk)<s*.75)}),w?7:6)}
    DN.ct(xk,yb,s,on);DN.pin(xp,yb,pw,cd==='sang'?2:4);T('+',xp+pw/2+10,yb-13,{s:17,w:800,c:K.red});T('−',xp-pw/2-10,yb-13,{s:17,w:800,c:K.blue})};
  if(cd==='nhiet'){const yt=H*(w?.4:.36),a=x0+(w?60:26),b=x1-(w?60:26);day(yt,a,b);for(const[x,n]of[[a,'A'],[b,'B']]){box(x-7,yt-13,14,30,2,'#d6a64a','#78500f',1.3);T(n,x,yt-25,{s:16,w:700})}
    const c=mauDay(nd);if(nd>480)line([[a+7,yt],[b-7,yt]],`rgba(251,113,32,${clamp((nd-480)/900,0,.45)})`,15);line([[a+7,yt],[b-7,yt]],c,4);
    T('dây nicrom',xm,yt-(w?32:26),{s:14,min:12,c:K.mut});T(`dây khoảng ${vn(Math.round(nd/5)*5,0)} °C`,xm,w?20:14,{s:17,min:14,w:700,c:nd>160?K.red:K.ink});
    const gw=w?52:36,gh=w?62:46,san=yb-(w?30:26);for(const p of giay){const x=lerp(a,b,p.x),y=Math.min(yt+p.y,san-gh*.55),d=Math.min(1,p.c),roi=p.y>0;
      g.save();g.translate(x,y);if(roi)g.rotate(clamp(p.y/240,0,.35)*(p.x>.5?1:-1));g.beginPath();g.moveTo(-gw/2,-5);g.lineTo(gw/2,-5);g.lineTo(gw/2,gh*.55);g.lineTo(-gw/2,gh*.55);g.closePath();const q=g.createLinearGradient(0,-5,0,gh*.55);q.addColorStop(0,d?`rgb(${lerp(250,70,d)|0},${lerp(250,48,d)|0},${lerp(245,35,d)|0})`:'#fbfaf5');q.addColorStop(clamp(.25+d*.5,0,1),d>.05?`rgb(${lerp(250,170,d)|0},${lerp(250,120,d)|0},${lerp(245,70,d)|0})`:'#fbfaf5');q.addColorStop(1,'#fbfaf5');g.fillStyle=q;g.fill();g.strokeStyle='#a8a29e';g.lineWidth=1.3;g.stroke();g.restore();
      if(d>.12&&!roi)for(let i=0;i<3;i++){const u=(t*.7+i/3+p.x)%1;g.globalAlpha=.5*(1-u);ball(x+Math.sin(u*6+i)*7,yt-10-u*42,3+u*7,'#cbd5e1','','','#cbd5e1');g.globalAlpha=1}}
    const het=giay.every(p=>p.c>=1),roi=giay.some(p=>p.c>=1);
    say(`<p>${!on&&!roi&&nd<80?'Bốn mảnh giấy vắt trên dây kim loại. Đóng công tắc xem có gì xảy ra với giấy.':roi?'Giấy cháy đen rồi rơi xuống: dây đã <b>nóng lên</b> vì có dòng điện chạy qua. Thí nghiệm này chỉ làm cùng thầy cô.':nd>160?'Dây nóng làm giấy sém dần. Đó là tác dụng nhiệt của dòng điện.':`Dây nóng lên nhưng chưa đủ làm giấy cháy. Tăng dòng điện rồi quan sát tiếp.`}</p>`)}
  if(cd==='sang'){const yt=H*(w?.58:.46),S2=w?126:112,k=chay?.18+.082*muc:0;day(yt,xm-S2*.58,xm+S2*.58);const xr=x0+(xm-S2*.7-x0)*.5;
    // LED phóng to: dòng điện vào từ bên phải
    const rs=w?30:20;line([[xr-rs,yt],[xr+rs,yt]],'#fff',5);line([[xr-rs,yt],[xr+rs,yt]],'#94a3b8',2);box(xr-rs*.62,yt-rs*.3,rs*1.24,rs*.6,rs*.2,'#e7cfa0','#92703a',1.3);['#dc2626','#dc2626','#92400e'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(xr-rs*.4+i*rs*.28,yt-rs*.28,rs*.12,rs*.56)});T('điện trở bảo vệ đèn',w?xr:x0+10,yt+(w?rs*.3+14:S2*.2+12),{s:13,min:12,a:w?'center':'left',c:K.mut});
    DN.led(xm,yt,S2,k,'239,68,68',dao);T(dao?'chân (−) nối về cực (+)':'chân (+) nối về cực (+)',w?xm+S2*.75:x0+10,yt-(w?22:-(S2*.2+31)),{s:14,min:12,w:650,a:'left',c:dao?K.red:K.green,halo:true});
    say(`<p>${!on?(dao?'Đã đảo hai chân đèn. Đóng công tắc xem đèn LED có sáng không.':'Đóng công tắc cho đèn LED sáng, rồi đảo hai chân đèn và so sánh.'):dao?'Đèn tắt. Đèn LED chỉ cho dòng điện đi theo <b>một chiều</b>, vào từ chân (+).':`Dòng điện làm đèn phát sáng. Dòng điện ${muc<8?'càng mạnh, đèn càng sáng. Kéo thanh trượt để thử.':'mạnh nên đèn sáng mạnh.'}`}</p>`)}
  if(cd==='hoa-hoc'){hn+=((nhac?1:0)-hn)*Math.min(1,dt*5);if(!running)hn=nhac?1:0;
    const bw=w?190:140,bh=H*(w?.4:.36),by=yb-bh-(w?42:40),bx=xm-bw/2,d=bw*.23,tr=w?26:20,ng=bh*.5,yt=by-tr-hn*(ng+9);day(yt,xm-d,xm+d);
    const tw=w?24:18,th=tr+bh*.21+ng,y0=yt,ve=(x,am)=>{box(x-tw/2,y0,tw,th,3,'#374151','#111827',1.4);line([[x-tw*.25,y0+5],[x-tw*.25,y0+th-6]],'#6b7280',2);if(am&&cu>.01){const yl=y0+th-ng,e=1+cu*5;g.globalAlpha=clamp(cu*5,0,1);box(x-tw/2-e,yl,tw+2*e,y0+th-yl+e,4,'#c2703d','#8a4419',1.3);for(let i=0;i<14;i++)ball(x-tw/2+nhNg(i)*tw,yl+4+nhNg(i+9)*(y0+th-yl-6),1.5,'#e09a68','','','#e09a68');g.globalAlpha=1}box(x-6,y0-7,12,12,2,'#d6a64a','#78500f',1.2);T(am?'−':'+',x+(am?-1:1)*(tw/2+(w?16:13)),y0+4,{s:20,w:800,c:am?K.blue:K.red,halo:true})};
    const mn=`${lerp(40,110,cu)|0},${lerp(130,185,cu)|0},235`,Yn=nhCoc(bx,by,bw,bh,.8,`rgba(${mn},.42)`);ve(xm-d,1);ve(xm+d,0);if(y0+th>Yn)for(const x of[-1,1]){g.fillStyle=`rgba(${mn},.16)`;g.fillRect(xm+x*d-tw,Yn,tw*2,y0+th-Yn+6)}
    if(chay)for(let i=0;i<muc+2;i++){const u=(t*.5+nhNg(i))%1;ball(xm+d+(i%2?1:-1)*(tw/2+2+nhNg(i+5)*4),by+bh*.9-u*bh*.66,1.4+u*1.8,'rgba(255,255,255,.9)','','','#60a5fa')}
    T('dung dịch CuSO₄',w?bx+bw+18:xm,w?by+bh*.6:by+bh+13,{s:14,min:12,a:w?'left':'center',c:K.mut,halo:true});T('hai thỏi than',w?bx-18:x0+6,w?by+bh*.6:by+bh*.5,{s:14,min:12,a:w?'right':'left',c:K.mut,halo:true});
    say(`<p>${nhac?(cu>.03?'Thỏi than nối với <b>cực âm</b> có lớp đồng màu đỏ nâu bám vào. Dòng điện đã tách đồng ra khỏi dung dịch: tác dụng hoá học.':'Hai thỏi than vẫn đen. Nhúng lại, đóng công tắc cho dòng điện chạy một lúc.'):on?`Dòng điện đang chạy qua dung dịch. ${cu>.15?'Lớp bám trên thỏi nối cực âm dày dần; dòng điện mạnh hơn thì bám nhanh hơn.':'Theo dõi màu của từng thỏi than.'}`:cu>.03?'Nhấc hai thỏi than lên để so màu.':'Đoán xem thỏi than nào sẽ đổi màu, rồi đóng công tắc.'} ${!nhac&&!on&&!cu?'(Thời gian chạy nhanh hơn thật.)':''}</p>`)}
},{noPause:true});
