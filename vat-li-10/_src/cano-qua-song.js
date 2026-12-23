/*{"title":"Ca nô qua sông: cộng vận tốc","height":620,"out":66,"label":"Ca nô chạy trên sông có dòng chảy, kèm hình cộng vectơ vận tốc của ca nô so với nước và của nước so với bờ"}*/
const show=(e,on)=>(e.closest('.f')||e).style.display=on?'':'none',C12='#0891b2',C23='#64748b',WD=100;
let m='q',v1=4,v2=2,a=0,dir=1,x=0,y=0,t=0,st=0; // st: 0 chờ, 1 chạy, 2 tới nơi, 3 trôi khỏi khung, 4 không tiến được
const sm=seg('',[['q','Qua sông'],['x','Xuôi, ngược dòng']],m,v=>{m=v;reset();ui()}),sd=seg('',[[1,'Xuôi dòng'],[-1,'Ngược dòng']],dir,v=>{dir=v;reset()});
range('Ca nô so với nước v₁₂',3,6,.5,v1,v=>vn(v,1)+' m/s',v=>{v1=v;reset()});
range('Nước so với bờ v₂₃',0,3,.5,v2,v=>vn(v,1)+' m/s',v=>{v2=v;reset()});
const ra=range('Mũi ca nô',-60,30,1,a,v=>v?`chếch ${Math.abs(v)}° ${v<0?'ngược':'xuôi'} dòng`:'vuông góc với bờ',v=>{a=v;reset()});
button('Cho chạy',()=>{reset();st=1;running=true},true);
function ui(){show(ra,m==='q');show(sd,m==='x')}
function reset(){x=y=t=st=0}
// vận tốc ca nô so với bờ: x dọc dòng chảy, y hướng sang bờ kia
function vel(v1,v2,a){const r=a*Math.PI/180;return[v2+v1*Math.sin(r),v1*Math.cos(r)]}
function boat(px,py,ang,s){g.save();g.translate(px,py);g.rotate(ang);g.scale(s,s);
  if(st===1){for(const k of[-1,1])line([[-5*k,16],[-11*k,32]],'#fff',2)}
  g.beginPath();g.moveTo(0,-21);g.quadraticCurveTo(11,-9,9,17);g.lineTo(-9,17);g.quadraticCurveTo(-11,-9,0,-21);g.fillStyle='#fff';g.fill();g.strokeStyle='#b91c1c';g.lineWidth=2.4;g.stroke();
  g.beginPath();g.moveTo(-6,-4);g.quadraticCurveTo(0,-10,6,-4);g.lineTo(5,0);g.lineTo(-5,0);g.closePath();g.fillStyle='#7dd3fc';g.fill();box(-5.5,3,11,8,2,'#fca5a5','#b91c1c',1);box(-3.5,16,7,5,1,'#334155');g.restore()}
function water(x0,y0,w,h,now){g.save();g.beginPath();g.rect(x0,y0,w,h);g.clip();g.fillStyle='#cfe8f7';g.fillRect(x0,y0,w,h);const n=Math.floor(h/26);
  for(let j=0;j<n;j++)for(let i=-1;i<w/90+1;i++){const X=x0+i*90+(j*37)%90+(now*v2*9)%90,Y=y0+(j+.6)*h/n;line([[X,Y],[X+8,Y-3],[X+16,Y],[X+24,Y-3],[X+32,Y]],'#9ccbe6',1.6)}g.restore()}
const pier=(px,py,up,n,c)=>{box(px-13,py+(up?-12:-4),26,16,2,'#c08a4e','#7c4f1d',1.3);T(n,px,py+(up?-20:21),{w:700,s:14,c:c||K.ink,halo:true})};
let clock=0;
start((W,H,dt)=>{const D=dt*5;clock+=dt;
  if(m==='q'){const PW=clamp(W*.31,112,210),RW=W-PW-10,top=32,bot=H-32,s=(bot-top)/WD,x0=RW*.36,[vx,vy]=vel(v1,v2,a),X=v=>x0+v*s,Y=v=>bot-v*s;
    if(st===1){t+=D;x=vx*t;y=vy*t;if(y>=WD){t=WD/vy;y=WD;x=vx*t;st=2}else if(X(x)>RW-12||X(x)<12)st=3}
    g.fillStyle='#d9e8c8';g.fillRect(0,0,RW,H);water(0,top,RW,bot-top,clock);line([[0,top],[RW,top]],'#8aa86b',2);line([[0,bot],[RW,bot]],'#8aa86b',2);
    line([[X(0),bot],[X(0),top]],'#64748b',1.3,[4,5]);pier(X(0),bot,false,'A');pier(X(0),top,true,'B');
    if(t)line([[X(0),Y(0)],[X(x),Y(y)]],K.blue,2.5);
    const aw=Math.min(44,v2*14+10);if(v2){arrow(RW-aw-12,bot-13,RW-12,bot-13,C23,2.5);T('dòng chảy',RW-12,bot-26,{s:12,min:11,a:'right',c:'#475569',halo:'#cfe8f7'})}
    if(st>1){line([[X(0),Y(y)],[X(x),Y(y)]],K.red,3);if(Math.abs(x)>6)T(vn(Math.abs(x),0)+' m',X(x/2),st===2?top-10:Y(y)+12,{c:K.red,w:650,halo:true,s:13})}
    boat(X(x),Y(y)-(y<1?8:0)+(st===2?10:0),a*Math.PI/180,clamp(s/2.7,.75,1));
    // hình cộng vận tốc
    const px=RW+10;T('Cộng vận tốc',px+PW/2,12,{s:13,w:650});
    const ax=v1*Math.sin(a*Math.PI/180),L0=Math.min(0,ax,vx),L1=Math.max(0,ax,vx),k=Math.min((PW-40)/Math.max(3.4,L1-L0),(H-90)/6),ox=px+PW/2-(L0+L1)/2*k,oy=H/2+vy*k/2+8,A=[ox,oy],B=[ox+ax*k,oy-vy*k],C=[ox+vx*k,oy-vy*k];
    if(v2)arrow(...B,...C,C23,3);arrow(...A,...B,C12,3);arrow(...A,...C,K.blue,3.5);
    const lf=(p,q,n,c,sg)=>{const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);L(n,(p[0]+q[0])/2+dy/l*17*sg,(p[1]+q[1])/2-dx/l*15*sg,{c,v:true})};
    if(v2){lf(A,B,'v_12',C12,1);lf(B,C,'v_23','#475569',1);lf(A,C,'v_13',K.blue,-1)}else lf(A,C,'v_13',K.blue,-1);
    const sp=Math.hypot(vx,vy),hit=Math.abs(x)<=3;
    say(`<p><b>v₁₃ = ${vn(sp,1)} m/s</b>${st===2?`, sang sông hết ${vn(t,0)} s. ${hit?`<span class="ok">Cập đúng bến B!</span> ${v2?'Phần ngược dòng của v₁₂ vừa khử hết v₂₃.':'Nước đứng yên nên không bị trôi. Thử lại khi có dòng chảy.'}`:x>0?`Ca nô bị trôi xuôi ${vn(x,0)} m. Hướng mũi chếch ngược dòng thêm.`:`Ca nô lệch ngược dòng ${vn(-x,0)} m vì mũi chếch quá nhiều.`}`:st===3?'. Ca nô trôi quá xa bến. Đổi hướng mũi để v₁₃ gần vuông góc với bờ hơn.':st===1?'. Mũi ca nô chỉ theo v₁₂, còn ca nô đi theo v₁₃.':' (so với bờ). Cho ca nô chạy thử. Sau đó chọn hướng mũi để từ A cập đúng bến B.'}</p>`);
  }else{const top=26,h=H*.42,bot=top+h,xa=34,xb=W-34,s=(xb-xa)/WD,v=v2+dir*v1,A=dir>0?xa:xb,B=dir>0?xb:xa;
    if(st===1){if(v*dir<=0)st=4;else{t+=D;x=v*t;if(Math.abs(x)>=WD){t=WD/Math.abs(v);x=dir*WD;st=2}}}
    g.fillStyle='#d9e8c8';g.fillRect(0,0,W,bot+26);water(0,top,W,h,clock);line([[0,top],[W,top]],'#8aa86b',2);line([[0,bot],[W,bot]],'#8aa86b',2);
    pier(A,bot,false,'A');pier(B,bot,false,'B');T('100 m',W/2,bot+14,{s:13});if(v2){arrow(12,top+14,12+v2*14+10,top+14,C23,2.5);T('dòng chảy',12,top+29,{s:12,min:11,a:'left',c:'#475569',halo:'#cfe8f7'})}
    boat(A+x*s,top+h*.62,dir*Math.PI/2,clamp(W/600,.85,1.2));
    const k=(W-70)/9.4,L0=Math.min(0,dir*v1,v),L1=Math.max(0,dir*v1,v),ox=W/2-(L0+L1)/2*k,y1=bot+26+(H-bot-26)*.34,y2=bot+26+(H-bot-26)*.78;
    line([[ox,y1-8],[ox,y2+8]],'#94a3b8',1.2,[3,4]);arrow(ox,y1,ox+dir*v1*k,y1,C12,3.5);L('v_12',ox+dir*v1*k/2,y1-15,{c:C12,v:true});
    const o=dir<0?9:0;if(v2){arrow(ox+dir*v1*k,y1+o,ox+v*k,y1+o,C23,3.5);L('v_23',ox+(dir*v1+v2/2)*k,dir<0?y1+o+20:y1-15,{c:'#475569',v:true})}
    if(Math.abs(v)>.01){arrow(ox,y2,ox+v*k,y2,K.blue,4);L('v_13',ox+v*k/2,y2-15,{c:K.blue,v:true})}else T('v₁₃ = 0',ox,y2,{c:K.blue,halo:true,w:650});
    say(`<p><b>v₁₃ = ${vn(v1,1)} ${dir>0?'+':'−'} ${vn(v2,1)} = ${vn(Math.abs(v),1)} m/s</b>${st===2?`, đi 100 m hết ${vn(t,0)} s.`:'.'} ${st===4?'Nước đẩy lùi nhanh bằng ca nô tiến nên ca nô đứng yên so với bờ.':dir>0?'Xuôi dòng, hai vận tốc cùng chiều nên cộng độ lớn.':'Ngược dòng, hai vận tốc ngược chiều nên trừ độ lớn.'}${st===2||st===4?'':' So sánh thời gian đi xuôi với đi ngược.'}</p>`);
  }
});
if(innerWidth<480)sm.box.after($('pause'));
if(Q.get('m')==='x'){m='x';sm.set(m)}if(Q.has('d')){dir=+Q.get('d');sd.set(dir)}if(Q.has('v2'))v2=+Q.get('v2');if(Q.has('a')){a=+Q.get('a');ra.put(a)}ui();if(Q.has('t')){t=+Q.get('t');st=1;if(t<90)setTimeout(()=>running=false,60)}
