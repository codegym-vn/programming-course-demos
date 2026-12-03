/*{"title":"Đường đi của khí khi hít thở","height":580,"out":66,"label":"Người nhìn thẳng với khoang mũi, hầu, thanh quản, khí quản, phế quản và hai lá phổi; hoặc một phế nang phóng to bọc bởi mao mạch"}*/
// ?che-do=duong|phe-nang ; dt=vao|ra ; u=0..1 vị trí khí ; nin=1 ; t: giây đã nín thở
let che=Q.get('che-do')==='phe-nang'?'phe-nang':'duong',vao=Q.get('dt')!=='ra',u=+(Q.get('u')||0),tg=0,nin=Q.get('nin')==='1',ao=1,tn=0,tu=!Q.has('u');
const TR=[['Khoang mũi','Mũi lọc bụi, làm ẩm và làm ấm không khí.'],['Hầu','Hầu là ngã ba: khí đi tiếp xuống thanh quản, thức ăn đi vào thực quản.'],['Thanh quản','Thanh quản có dây thanh, nơi phát ra giọng nói.'],['Khí quản','Khí quản là ống có các vòng sụn nên luôn mở cho khí đi qua.'],['Phế quản','Khí quản chia thành hai phế quản, dẫn khí vào hai lá phổi.'],['Phế nang','Phế quản chia nhỏ dần và tận cùng là rất nhiều túi nhỏ gọi là phế nang.']];
const hien=(e,on)=>(e.closest('.f')||e).style.display=on?'':'none',tram=()=>Math.min(5,Math.floor((vao?u:1-u)*5.999));
const sc=seg('Xem',[['duong','Đường dẫn khí'],['phe-nang','Trong phế nang']],che,v=>{che=v;ui()}),sd=seg('Động tác',[['vao','Hít vào'],['ra','Thở ra']],vao?'vao':'ra',v=>{vao=v==='vao';u=0;tu=1;ru.put(0)}),
 sn=seg('Người này',[['tho','Đang thở'],['nin','Nín thở']],nin?'nin':'tho',v=>{nin=v==='nin';tn=0}),ru=range('Khí ở',0,1,.01,u,()=>TR[tram()][0],v=>{u=v;tu=0});
ru.closest('.f').style.flex='1 1 120px';
function ui(){hien(sd,che==='duong');hien(ru,che==='duong');hien(sn,che!=='duong')}ui();
const PT='M124 170C100 176 78 230 70 296C67 318 79 323 92 316C108 306 126 306 137 312C143 300 141 262 139 236C139 210 141 174 124 170Z',PP='M176 170C200 176 222 230 230 296C233 318 221 323 208 316C196 308 186 308 178 315C168 308 180 292 172 278C160 268 160 250 161 236C161 210 159 174 176 170Z';
// cây phế quản: các đoạn [x1,y1,x2,y2,dày] và chùm phế nang ở ngọn
const CQ=[],PN=[];(function(){const r=rng(5);const b=(x,y,a,l,w,d)=>{const X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l;CQ.push([x,y,X,Y,w]);if(!d){PN.push([X,Y]);return}for(const s of[-1,1])b(X,Y,a+s*(.36+r()*.22),l*(.7+r()*.12),w*.66,d-1)};
 b(128,240,2.0,24,5,3);b(128,240,3.9,24,4.4,3);b(172,240,1.2,25,5,3);b(172,240,-.75,23,4.4,3)})();
const DN=[[[50,104],[78,94],[92,86],[106,78],[122,74],[138,82]],[[138,82],[143,98],[144,120]],[[144,120],[147,138]],[[147,138],[150,152],[150,222]],0,0],
 nhanh=s=>s?[[[150,222],[172,240]],[[172,240],[181,263],[176,280],[190,296]]]:[[[150,222],[128,240]],[[128,240],[118,262],[104,280],[92,296]]],
 vt=(q,s)=>{q=clamp(q,0,.9999)*6;const i=Math.floor(q),p=i<4?DN[i]:nhanh(s)[i-4];return along(p,q-i)};
const O2='#2563eb',CO='#b7794a';
function khi(x,y,r,o){ball(x,y,r,o?O2:CO,r>8?(o?'O₂':'CO₂'):'','#fff','#fff')}
function duong(W,H,dt){const w=W>560;if(tu&&u<1){u=Math.min(1,u+dt/9);if(dt)ru.put(u)}
  const k=vao?ease(clamp(u*1.15,0,1)):1-ease(clamp(u*1.15,0,1)),HB=352,s=(H-2)/HB,x0=w?W*.36-150*s:-34*s,X=x=>x0+x*s,Y=y=>2+y*s,LP=(x,y)=>[150+(x-150)*(1+.07*k),168+(y-168)*(1+.09*k)];
  g.save();g.beginPath();g.rect(0,0,w?W:X(292),H);g.clip();svO(x0,2,s,()=>{svO(150,0,[1+.025*k,1],()=>svO(-150,0,1,svNguoi));
    // khoang ngực, xương sườn, cơ hoành
    const yh=318+16*k,cd=`M62 330C60 270 72 196 112 166C136 158 164 158 188 166C228 196 240 270 238 330`;sv(cd,'#f7c9b4');
    g.lineWidth=5;g.strokeStyle='rgba(255,250,240,.85)';g.lineCap='round';for(let i=0;i<6;i++){const y=186+i*24,a=50+i*8;for(const q of[-1,1]){g.beginPath();g.moveTo(150+q*8,y+6);g.quadraticCurveTo(150+q*a*.7,y-14,150+q*Math.min(a+18,86),y+14);g.stroke()}}
    g.beginPath();g.moveTo(60,352);g.lineTo(62,yh+18);g.bezierCurveTo(90,yh-14+12*k,120,yh-12+12*k,150,yh+2);g.bezierCurveTo(180,yh-12+12*k,212,yh-12+12*k,238,yh+18);g.lineTo(240,352);g.fillStyle='#f3b79f';g.fill();g.beginPath();g.moveTo(62,yh+18);g.bezierCurveTo(90,yh-14+12*k,120,yh-12+12*k,150,yh+2);g.bezierCurveTo(180,yh-12+12*k,212,yh-12+12*k,238,yh+18);g.strokeStyle='#b4534a';g.lineWidth=6;g.stroke();
    svO(150,168,[1+.07*k,1+.09*k],()=>svO(-150,-168,1,()=>{for(const d of[PT,PP]){const p=sv(d,'#f2a0a6','#b9545f',1.8);g.save();g.clip(p);for(const[a,b,c,e,h]of CQ)line([[a,b],[c,e]],'#fff3ea',h+1.2);for(const[a,b]of PN)for(const[i,j]of[[0,0],[4,2],[-4,2],[0,5]])svE(a+i,b+j,3,3,'#f9c6c6','#d4707a',.7);g.restore()}
      sv('M80 262C100 250 122 262 140 254M93 212C108 220 124 222 139 220M221 262C206 244 184 232 161 226',0,'rgba(185,84,95,.55)',1.4)}));
    // khí quản, phế quản
    const[a,b]=LP(150,222),[c,d]=LP(128,241),[e,f]=LP(172,241);for(const[q,h]of[['#b98a72',14],['#fff3ea',11]])line([[143,128],[147,140],[150,154],[a,b-2]],q,h);for(const[q,h]of[['#b98a72',11],['#fff3ea',8]]){line([[a,b],[c,d]],q,h);line([[a,b],[e,f]],q,h)}line([[150,160],[a,b-4]],'#fff3ea',11);
    for(let y=152;y<b-4;y+=8)line([[145,y],[150,y+1.6],[155,y]],'#c9a08a',2);sv('M137 124C139 120 151 120 152 124L154 140C150 145 142 145 140 140Z','#fde5c8','#b98a72',1.3)});
  // khí
  for(let i=0;i<12;i++){const q=clamp((vao?u:1-u)*1.02-(i%6)*.012*(vao?1:-1),0,1),[a,b]=vt(q,i%2),P=q>.5?LP(a,b):[a,b],o=vao?i%6!==5:i%6<3,j=q<.16?1:q<.66?.35:.9;khi(X(P[0]+Math.sin(i*2.4+tg*3)*6*j),Y(P[1]+Math.cos(i*1.7+tg*2.6)*6*j),Math.max(3.4,4*s),o)}
  g.restore();
  // nhãn
  const N=[[118,78,24],[143,104,62],[146,132,102],[150,182,146],[170,239,190],[196,290,236]],i0=tram(),lx=w?X(300)+6:Math.min(X(258),W-92);
  N.forEach(([a,b,ly],i)=>{const on=i===i0,P=i>3?LP(a,b):[a,b],y=Y(ly);line([[X(P[0]),Y(P[1])],[lx-14,y],[lx-4,y]],on?K.blue:'rgba(71,85,105,.75)',on?2:1.1);ball(X(P[0]),Y(P[1]),on?3.6:2.4,on?K.blue:'#475569','','','#fff');T(TR[i][0],lx,y,{a:'left',s:15,min:13,w:on?750:500,c:on?K.blue:K.ink,halo:true})});
  const yh=Y(320+16*k);T('Cơ hoành '+(vao?'hạ xuống':'nâng lên'),lx-(w?0:24),w?Y(290):Y(320),{a:'left',s:w?15:13,min:11.5,c:'#9f3f36',w:600,halo:true});if(w)line([[X(232),yh+6],[lx-14,Y(290)],[lx-4,Y(290)]],'#b4534a',1.1);
  if(w){const bx=W-150,by=H*.2;T(vao?'Không khí hít vào':'Không khí thở ra',bx+70,by-14,{s:14,w:650});[['O₂',vao?21:16,O2,vao?'21%':'16%'],['CO₂',vao?.04:4,CO,vao?'0,04%':'4%']].forEach(([n,v,c,t],i)=>{const x=bx+20+i*62,h=150;box(x,by+18,36,h,4,'#f1f5f9','#cbd5e1',1);const q=Math.max(1.5,h*v/100);box(x,by+18+h-q,36,q,2,c);T(t,x+18,by+8+h-q,{s:14,w:700,c:i?'#8a5a30':O2});T(n,x+18,by+h+32,{s:14,w:700})});T('còn lại chủ yếu là N₂',bx+70,by+206,{s:12.5,c:K.mut})}
  say(u>=1?`<p>${vao?'Phổi phồng lên, khí đã tới phế nang. Chọn <b>Thở ra</b> để xem khí quay lại.':'Phổi xẹp bớt, khí mang nhiều CO₂ ra ngoài. Vào <b>Trong phế nang</b> xem O₂ đã đi đâu.'}</p>`:u<.02&&vao?'<p>Theo các hạt khí từ mũi vào phổi. Kéo thanh trượt để dừng ở từng nơi và đọc tên.</p>':`<p><b>${TR[i0][0]}.</b> ${TR[i0][1]}</p>`)}
// ---- phế nang ----
let hb=Array.from({length:13},(_,i)=>i/13),HK=[],sp=0;const rd=rng(11),goc=o=>o?1.75+rd()*.72:.68+rd()*.72;for(let i=0;i<14;i++)HK.push({a:goc(i%2===0),p:rd(),o:i%2===0});
if(nin){tn=+(Q.get('t')||0);ao=Math.max(.25,1-tn*.05)}
const tron=(a,b,k)=>`rgb(${a.map((v,i)=>Math.round(lerp(v,b[i],k)))})`,mau=k=>tron([122,24,40],[239,60,60],k);
function phenang(W,H,dt){const w=W>560;if(nin){tn+=dt;ao=Math.max(.25,ao-dt*.05)}else ao=Math.min(1,ao+dt*.6);
  const th=nin?.6:.5+.5*Math.sin(tg*1.6),R0=Math.min(H*.3,W*.27),R=R0*(1+.045*th),cx=w?W*.4:W*.5,cy=H*.46,tw=R0*.36,Rm=R+tw*.62;
  // mao mạch: cung dưới từ trái sang phải
  const A0=Math.PI*1.06,A1=-Math.PI*.06,ar=q=>{const a=lerp(A0,A1,q);return[cx+Math.cos(a)*Rm,cy+Math.sin(a)*Rm]},VA=[];for(let i=-9;i<=49;i++){const q=i/40;if(i<0){const p=ar(0);VA.push([p[0]-(-i)**1.5*R0*.075,p[1]-(-i)*R0*.11])}else if(i>40){const p=ar(1);VA.push([p[0]+(i-40)**1.5*R0*.075,p[1]-(i-40)*R0*.11])}else VA.push(ar(q))}
  // thành phế nang và các phế nang bên cạnh
  const nb=[[-1.02,-.72,.5],[1.02,-.72,.5],[-.56,-1.06,.42],[.56,-1.06,.42]];for(const[a,b,r]of nb)svE(cx+a*R,cy+b*R,r*R,r*R,'#fde3e0','#d4707a',3);
  line(VA,'#9f1239',tw+5);const gr=g.createLinearGradient(cx-Rm,0,cx+Rm,0);gr.addColorStop(0,'#d9a3ab');gr.addColorStop(1,tron([217,163,171],[255,200,200],ao));line(VA,gr,tw);
  // tế bào hồng cầu
  for(let i=0;i<hb.length;i++){hb[i]=(hb[i]+dt*.075)%1;const q=hb[i],p=along(VA,q),p2=along(VA,Math.min(1,q+.01)),a=Math.atan2(p2[1]-p[1],p2[0]-p[0]||.001),k=ease(clamp((q-.2)/.45,0,1))*ao;svE(p[0],p[1],tw*.4,tw*.3,mau(k),'#6b0f1f',1.2,a);svE(p[0],p[1],tw*.2,tw*.12,'rgba(60,0,10,.22)',0,0,a)}
  const tb=R*.2;line([[cx,0],[cx,cy-R*.8]],'#d4707a',tb*2+6);svE(cx,cy,R,R,'#fff1ee','#d4707a',3.4);line([[cx,-9],[cx,cy-R*.72]],'#fff1ee',tb*2);
  // khí trong phế nang
  const n1=Math.round(12*ao),n2=2+Math.round(8*(1-ao));for(let i=0;i<n1+n2;i++){const a=i*2.4+tg*.22,r=R*.64*Math.sqrt((i+.6)/(n1+n2));khi(cx+Math.cos(a)*r,cy+R*.08+Math.sin(a)*r*.8,w?8.6:7,i<n1)}
  if(!nin){const v=Math.cos(tg*1.6);const y=cy-R*1.32;arrow(cx,v>0?y-18:y+18,cx,v>0?y+18:y-18,v>0?O2:CO,4);T(v>0?'hít vào':'thở ra',cx+tb+14,y-4,{a:'left',s:15,min:13,w:650,halo:true})}else T('không có khí mới',cx+tb+14,cy-R*1.32,{a:'left',s:15,min:13,w:650,c:K.red,halo:true});
  // khuếch tán qua thành
  const toc=clamp((ao-.2)/.8,.04,1);for(const h of HK){h.p+=dt*.42*(.25+.75*toc);if(h.p>1){h.p=0;h.a=goc(h.o)}if(h.p<.02||(HK.indexOf(h)/HK.length)>toc+.1)continue;const q=h.o?h.p:1-h.p,r=lerp(R*.74,Rm+2,q);khi(cx+Math.cos(h.a)*r,cy+Math.sin(h.a)*r,w?9.5:8,h.o)}
  for(const[a,o]of[[2.72,1],[.42,0]]){const c=Math.cos(a),s=Math.sin(a),r1=R*.82,r2=Rm+tw*.2;if(toc>.12)o?arrow(cx+c*r1,cy+s*r1,cx+c*r2,cy+s*r2,O2,3.4):arrow(cx+c*r2,cy+s*r2,cx+c*r1,cy+s*r1,'#8a5a30',3.4)}
  T('Phế nang',cx,cy-R*.68,{s:16,min:14,w:700,halo:true});const yb=cy+Rm+tw*.5+16;T('Mao mạch phổi',cx,Math.min(yb,H-9),{s:15,min:13,w:650,c:'#9f1239',halo:true});
  const L1=VA[0],L2=VA.at(-1),yl=w?cy+R*.5:cy+Rm*.93,dx=w?W*.11:42;T('Máu đến:',dx,yl,{s:14,w:650,c:'#7a1828',halo:true});T('nghèo O₂',dx,yl+17,{s:14,c:'#7a1828',halo:true});T('Máu đi:',w?cx+Rm+R0*.85:W-40,yl,{s:14,w:650,c:ao>.6?'#dc2626':'#7a1828',halo:true});T(ao>.6?'giàu O₂':'ít O₂',w?cx+Rm+R0*.85:W-40,yl+17,{s:14,c:ao>.6?'#dc2626':'#7a1828',halo:true});
  {const x=w?W-146:38,y=w?H-50:H-16,q=w?0:W*.36;khi(x,y,11,1);T('khí oxygen',x+18,y,{a:'left',s:14});khi(x+q,y+(w?30:0),11,0);T('khí carbon dioxide',x+q+18,y+(w?30:0),{a:'left',s:14,min:12})}
  say(nin?ao>.6?'<p>Nín thở: O₂ trong phế nang vẫn sang máu mà không có khí mới vào. Chờ xem số hạt O₂ thay đổi.</p>':'<p>O₂ trong phế nang đã giảm, CO₂ tăng, nên khí trao đổi chậm hẳn và máu đi ra <b>ít O₂</b>. Vì thế cơ thể phải thở liên tục.</p>':'<p>Phế nang nhiều O₂ hơn máu nên <b>O₂ khuếch tán sang máu</b>; máu nhiều CO₂ hơn nên <b>CO₂ khuếch tán sang phế nang</b>. Thử nín thở xem sao.</p>')}
start((W,H,dt)=>{tg+=dt;(che==='duong'?duong:phenang)(W,H,dt)})
