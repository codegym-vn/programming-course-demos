/*{"title":"Sắt và lưu huỳnh: trộn rồi đun","height":550,"out":66,"label":"Hai ống nghiệm chứa bột sắt và bột lưu huỳnh, ống 2 được đun bằng đèn cồn, nam châm đưa lại gần, vòng phóng to cho thấy nguyên tử"}*/
// ?b=0 (chưa trộn) | 1 (đã trộn) | 2 (đã đun) ; d=0..1 tiến độ đun ; nam=1 nam châm ở gần
let b=+(Q.get('b')||0),mx=b?1:0,d=Q.has('d')?+Q.get('d'):b===2?1:0,nam=Q.get('nam')==='1',nk=nam?1:0,tg=0;if(Q.has('d'))b=2;
const N=170,R0=rng(41),hat=Array.from({length:N},(_,i)=>({fe:i%10<4,u:R0(),v:R0(),a:R0(),c:R0()}));
{let i=0,j=0;const nf=hat.filter(h=>h.fe).length;for(const h of hat)h.v0=h.fe?.4*(i++/nf):.4+.6*(j++/(N-nf))}
const chinh=button('Trộn đều',()=>{if(b===0)b=1;else if(b===1){if(!running)$('pause').click();b=2;d=0;nam=false}else{b=0;mx=0;d=0;nam=false;nk=0}nut()},true),bn=button('',()=>{nam=!nam;nut()});
function nut(){chinh.textContent=['Trộn đều','Đun ống 2','Làm lại'][b];bn.textContent=nam?'Cất nam châm':'Đưa nam châm lại';bn.disabled=b===0||b===2&&d<1}nut();
const ong=(x,y,w,h)=>{g.beginPath();g.moveTo(x-w/2,y);g.lineTo(x-w/2,y+h-w/2);g.arc(x,y+h-w/2,w/2,Math.PI,0,true);g.lineTo(x+w/2,y)};
// nam châm chữ U nằm ngang, hai đầu cực hướng sang trái tại x
function chuU(x,y,s){const t=s*.3,e=s*.62;g.lineCap='butt';const p=(c,f)=>{g.beginPath();f();g.strokeStyle=c;g.lineWidth=t;g.stroke()};
  p('#dc2626',()=>{g.moveTo(x,y-s*.36);g.lineTo(x+e,y-s*.36);g.arc(x+e,y,s*.36,-Math.PI/2,0)});p('#2563eb',()=>{g.moveTo(x,y+s*.36);g.lineTo(x+e,y+s*.36);g.arc(x+e,y,s*.36,Math.PI/2,0,true)});
  for(const[k,c]of[[-1,'N'],[1,'S']]){g.fillStyle='#e2e8f0';g.fillRect(x-1,y+k*s*.36-t/2,s*.14,t);T(c,x+s*.42,y+k*s*.36+.5,{s:12,min:11,w:800,c:'#fff'})}}
start((W,H,dt,dr)=>{tg+=dt;const w=W>560,cw=W/2;mx+=((b?1:0)-mx)*(1-Math.exp(-dr*4));nk+=((nam?1:0)-nk)*(1-Math.exp(-dr*5));if(b===2&&d<1){d=Math.min(1,d+dt/9);if(d===1)nut()}
  const th=w?Math.min(250,H*.56):H*.36,ow=w?46:34,cr=w?Math.min(92,cw*.255,H*.3):Math.min(cw*.4,H*.185),day=w?H-24:H-2*cr-32,ds=w?50:32,oy=day-ds-(w?36:24)-th;
  if(w)line([[cw,16],[cw,H-12]],'#e2e8f0',1.5);
  for(let k=0;k<2;k++){const x0=k*cw,x=x0+(w?cw*.22:cw*.33),nung=k&&b===2,q=nung?d:0,lua=nung&&d<.45,nong=nung?clamp(d*4,0,1)*clamp((.96-d)*2.6,0,1):0,fes=clamp((q-.15)/.55,0,1),yb=oy+th;
    // giá đỡ
    const gx=x-(w?50:38);line([[gx,day],[gx,oy+6]],'#64748b',w?4:3);box(gx-8,day-4,x-gx+(w?46:32),5,2,'#64748b');line([[gx,oy+th*.2],[x-ow/2,oy+th*.2]],'#475569',4);
    if(k&&b)nhDen(x,day-4,ds,tg,lua,w?34:24);
    // bột trong ống
    const ph=th*.4,bot=yb-3;g.save();ong(x,oy,ow,th);g.closePath();g.fillStyle='rgba(224,242,254,.45)';g.fill();g.clip();
    if(fes<1){g.globalAlpha=1-fes;const hr=w?3:2.3;for(const h of hat){const v=lerp(h.v0,h.v,mx),hut=h.fe?nk*(1-fes):0;let px=x+(h.u-.5)*(ow-5),py=bot-v*ph;if(hut){const s=.3+.7*h.a;px=lerp(px,x+ow/2-2-h.c*ow*.2,hut*s);py=lerp(py,yb-th*.06-h.c*ph*1.35,hut*s)}g.fillStyle=h.fe?(h.c<.5?'#4b5563':'#374151'):(h.c<.5?'#facc15':'#eab308');g.beginPath();g.arc(px,py,hr,0,TAU);g.fill()}}
    if(fes>0){g.globalAlpha=fes;g.beginPath();g.moveTo(x-ow/2,yb);for(let i=0;i<=8;i++)g.lineTo(x-ow/2+ow*i/8,bot-ph*(.8+.16*nhNg(i+3)));g.lineTo(x+ow/2,yb);g.closePath();g.fillStyle='#34343a';g.fill();for(let i=0;i<26;i++){g.fillStyle=i%2?'#4a4a52':'#222227';g.fillRect(x+(nhNg(i)-.5)*ow*.9,bot-nhNg(i+40)*ph*.78,3,2)}}
    g.globalAlpha=1;if(nong>0){const gr=g.createRadialGradient(x,yb-ph*.35,2,x,yb-ph*.35,ph*1.1);gr.addColorStop(0,`rgba(255,120,20,${nong})`);gr.addColorStop(.6,`rgba(239,68,28,${nong*.75})`);gr.addColorStop(1,'rgba(239,68,28,0)');g.fillStyle=gr;g.fillRect(x-ow,oy,ow*2,th)}
    g.restore();ong(x,oy,ow,th);g.strokeStyle='#64748b';g.lineWidth=2.2;g.stroke();line([[x-ow/2-4,oy],[x+ow/2+4,oy]],'#64748b',3);line([[x-ow/2+6,oy+10],[x-ow/2+6,oy+th*.5]],'rgba(255,255,255,.8)',2.5);
    T('Ống '+(k+1),x,oy-13,{s:15,min:13,w:700});
    const ns=w?46:34;if(nk>.02){g.globalAlpha=Math.min(1,nk*2);chuU(x+ow/2+lerp(w?60:30,5,nk),yb-ph*.4,ns);g.globalAlpha=1}
    // vòng phóng to nguyên tử
    const cx=x0+(w?cw*.715:cw/2),cy=w?H*.36:day+cr+8,c0=[x+ow*.3,yb-ph*.92];
    if(w){const a=Math.atan2(cy-c0[1],cx-c0[0]);line([[cx+Math.cos(a+Math.PI-.5)*cr,cy+Math.sin(a+Math.PI-.5)*cr],c0,[cx+Math.cos(a+Math.PI+.5)*cr,cy+Math.sin(a+Math.PI+.5)*cr]],'#cbd5e1',1.3)}
    ball(cx,cy,cr,nong>.2?`rgb(255,${Math.round(247-nong*20)},${Math.round(237-nong*50)})`:'#f8fafc','','','#94a3b8');g.save();g.beginPath();g.arc(cx,cy,cr-1,0,TAU);g.clip();
    const s=cr*.272,ar=s*.48,rung=1+nong*2.5;
    for(let i=0;i<24;i++){const r=i%4,c=(i-r)/4,fe=c<3,tach=lerp(.4,.12,mx)+nk*(1-fes)*.25;
      // trước: cụm Fe bên phải, cụm S bên trái; sau: xen kẽ 1 : 1
      const m=c%3,X1=(fe?1:-1)*(tach+m+.5)*.9,Y1=(r-1.5)*.95,h0=(fe?m:2-m)*2+((r+(fe?0:1))%2),X2=h0-2.5,Y2=r-1.5,e=ease(fes);ball(cx+lerp(X1,X2,e)*s+Math.sin(tg*9+i*2)*rung*.5,cy+lerp(Y1,Y2,e)*s+Math.cos(tg*8+i*3)*rung*.5+(fe?1:-1)*Math.sin(Math.PI*e)*s*.45,ar,fe?'#8b7d74':'#fde047',fe?'Fe':'S',fe?'#fff':K.ink)}
    g.restore();g.beginPath();g.arc(cx,cy,cr,0,TAU);g.strokeStyle='#64748b';g.lineWidth=2;g.stroke();
    const nh=fes===1?['Chất mới: FeS',K.red]:fes>0?['Đang phản ứng',K.org]:['Vẫn là Fe và S',K.green];T(nh[0],cx,cy+cr+(w?18:13),{s:15,min:13,w:700,c:nh[1]})}
  say('<p>'+(b===0?'Mỗi ống có bột sắt xám và bột lưu huỳnh vàng. Bấm <b>Trộn đều</b>, rồi thử nam châm.':b===1?(nam?'Nam châm hút được sắt vì khi trộn, sắt vẫn là sắt. Không có chất mới: <b>biến đổi vật lí</b>. Giờ hãy đun ống 2.':'Đã trộn đều. Nam châm còn hút được sắt không? Đưa nam châm lại gần để kiểm tra.')
   :d<.45?'Đun mạnh đáy ống 2. Theo dõi các nguyên tử Fe và S trong vòng phóng to.':d<1?'Đã tắt đèn mà khối chất vẫn nóng đỏ vì phản ứng <b>toả nhiệt</b>.':nam?'Ống 1 bị hút, ống 2 thì không: Fe đã kết hợp với S thành chất mới là FeS. Đó là <b>biến đổi hoá học</b>.':'Ống 2 đã nguội. Đoán xem nam châm hút được ống nào, rồi đưa nam châm lại gần.')+'</p>')
});
