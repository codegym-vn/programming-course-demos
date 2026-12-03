/*{"title":"Chuyển động ném ngang","height":600,"out":68,"label":"Viên bi A bị ném ngang và viên bi B thả rơi cùng lúc, ảnh chụp sau mỗi 0,1 s; chế độ thứ hai là máy bay thả hàng cứu trợ"}*/
const show=(e,on)=>(e.closest('.f')||e).style.display=on?'':'none';
let m='b',v=5,h=4,pv=40,ph=200,pl=150,t=0,run=false,done=false;
const tf=h=>Math.sqrt(2*h/G),reset=()=>{t=0;run=done=false};
const sm=seg('',[['b','Hai viên bi'],['h','Thả hàng cứu trợ']],m,x=>{m=x;reset();ui()});
const c=[range('Vận tốc ném v₀',1,8,1,v,x=>x+' m/s',x=>{v=x;reset()}),range('Độ cao h',1,5,.5,h,x=>vn(x,1)+' m',x=>{h=x;reset()})],
 p=[range('Vận tốc máy bay',30,60,5,pv,x=>x+' m/s',x=>{pv=x;reset()}),range('Độ cao bay',100,300,50,ph,x=>x+' m',x=>{ph=x;reset()}),range('Thả khi còn cách điểm nhận',50,500,5,pl,x=>x+' m',x=>{pl=x;reset()})];
const go=button('Thả',()=>{reset();run=true;running=true},true);
function ui(){c.forEach(e=>show(e,m==='b'));p.forEach(e=>show(e,m==='h'));go.textContent=m==='b'?'Ném A, thả B':'Thả hàng'}
start((W,H,dt)=>{
  if(m==='b'){const T1=tf(h);if(run){t+=dt*.45;if(t>=T1){t=T1;run=false;done=true}}
    const gy=H-24,x0=W<480?58:80,s=Math.min((W-x0-34)/8.3,(gy-32)/5),X=x=>x0+x*s,Y=y=>gy-y*s,r=clamp(W/90,5,8),top=Y(h),xb=x0-30;
    ground(4,W-4,gy);for(let x=0;x<=8;x+=2){line([[X(x),gy],[X(x),gy+5]],K.line,1.4);T(x+(x===8?' m':''),X(x),gy+16,{s:12,min:11,c:K.mut})}
    // giá phóng: cột, bệ và ống đẩy ngang
    line([[xb-18,top-8],[xb-18,gy]],'#94a3b8',6);line([[xb-18,top],[X(0)-r-6,top]],'#94a3b8',4);if(!t){box(X(0)-r-13,top-4,12,8,2,'#64748b','#334155',1)}
    arrow(W-14,(top+gy)/2,W-14,gy,K.line,1.3);arrow(W-14,(top+gy)/2,W-14,top,K.line,1.3);L('h',W-24,(top+gy)/2,{});
    const pt=[];for(let k=0;k<=40;k++){const q=t*k/40;pt.push([X(v*q),Y(h-G*q*q/2)])}if(t)line(pt,K.blue,2.2);
    for(let k=1;k*.1<t;k++){const q=k*.1,y=Y(h-G*q*q/2);line([[xb,y],[X(v*q),y]],'#94a3b8',1,[3,4]);ball(xb,y,r*.8,'rgba(220,38,38,.22)',0,0,'rgba(153,27,27,.4)');ball(X(v*q),y,r*.8,'rgba(251,191,36,.4)',0,0,'rgba(120,80,0,.5)')}
    const y=Y(h-G*t*t/2),ax=X(v*t),k=clamp(W/90,4.2,7);if(t&&!done)line([[xb,y],[ax,y]],'#94a3b8',1,[3,4]);
    if(!done){if(t>.03){vec(ax,y,v*k,0,K.green,'v_x');vec(ax,y,0,G*t*k,K.red,'v_y',{ox:G*t*k<26?-12:0});vec(ax,y,v*k,G*t*k,K.blue,'v');vec(xb,y,0,G*t*k,K.red,'')}else vec(ax,y,v*k,0,K.blue,'v_0')}
    ball(ax,y,r,'#fbbf24');ball(xb,y,r,'#ef4444');T('A',ax,y-r-10,{s:14,w:700,halo:true});T('B',xb,y-r-10,{s:14,w:700,halo:true});
    say(done?`<p><b>A và B chạm đất cùng lúc, sau ${vn(T1,2)} s.</b> Theo phương thẳng đứng cả hai đều rơi tự do. Tầm xa của A là ${vn(v*T1,1)} m. Thử tăng v₀.</p>`
     :run||t?`<p>Hai viên bi luôn ở cùng độ cao. v<sub>x</sub> = ${v} m/s không đổi, v<sub>y</sub> = ${vn(G*t,1)} m/s lớn dần do trọng lực.</p>`
     :`<p>A bị ném ngang đúng lúc B được thả rơi. Dự đoán viên nào chạm đất trước, rồi bấm nút.</p>`);
  }else{const T1=tf(ph),LX=pv*T1,XT=560;if(run){t+=dt*2;if(t>=T1){t=T1;run=false;done=true}}
    const gy=H-22,s=(W-24)/720,sy=Math.min(s,(gy-44)/300)*1,X=x=>12+(x+20)*s,Y=y=>gy-y*s,x0=XT-pl,hs=sy/s;
    const YY=y=>gy-y*s*hs;g.fillStyle='#eaf4fb';g.fillRect(0,0,W,gy);g.fillStyle='#dcebcf';g.fillRect(0,gy,W,H-gy);line([[0,gy],[W,gy]],'#7a9a5b',2);
    const px=X(XT);box(px-10*s,gy-4,20*s,6,1,'#dc2626');line([[px,gy-4],[px,gy-30]],K.ink,1.6);g.beginPath();g.moveTo(px,gy-30);g.lineTo(px+15,gy-25);g.lineTo(px,gy-19);g.closePath();g.fillStyle='#dc2626';g.fill();T('điểm nhận',px,gy-39,{s:12,c:K.red,halo:'#eaf4fb'});
    const y=YY(ph-G*t*t/2),bx=X(x0+pv*t),ya=YY(ph);
    const pt=[];for(let k=0;k<=40;k++){const q=t*k/40;pt.push([X(x0+pv*q),YY(ph-G*q*q/2)])}if(t)line(pt,K.blue,2,[6,4]);
    for(let k=1;k<t;k++)ball(X(x0+pv*k),YY(ph-G*k*k/2),2.6,K.blue,0,0,K.blue);
    if(t&&!done)line([[bx,ya+8],[bx,y]],'#94a3b8',1.2,[3,4]);
    if(!t){const q=gy-9;line([[X(x0),ya+14],[X(x0),gy]],'#94a3b8',1.2,[3,4]);arrow((X(x0)+px)/2,q,px-3,q,K.line,1.5);arrow((X(x0)+px)/2,q,X(x0),q,K.line,1.5);T(pl+' m',(X(x0)+px)/2,q-13,{s:13,w:650,halo:'#eaf4fb'})}
    // máy bay cánh quạt
    g.save();const f=clamp(W/620,.72,1.1);g.translate(Math.min(bx,W-30),ya-8*f);g.scale(f,f);g.beginPath();g.moveTo(30,0);g.quadraticCurveTo(28,-8,14,-9);g.lineTo(6,-15);g.lineTo(-6,-15);g.lineTo(-12,-8);g.lineTo(-32,-5);g.lineTo(-40,-17);g.lineTo(-45,-17);g.lineTo(-42,0);g.quadraticCurveTo(-10,9,16,7);g.quadraticCurveTo(28,6,30,0);g.fillStyle='#f8fafc';g.fill();g.strokeStyle='#334155';g.lineWidth=1.6;g.lineJoin='round';g.stroke();box(-9,-18,24,4,2,'#dc2626','#7f1d1d',1);g.beginPath();g.moveTo(12,-8);g.lineTo(6,-13);g.lineTo(-4,-13);g.lineTo(-8,-8);g.closePath();g.fillStyle='#93c5fd';g.fill();line([[32,-11],[32,11]],'#64748b',2);ball(6,10,3,'#334155');ball(-34,5,2,'#334155');g.restore();
    if(!t)vec(X(x0)+34*f,ya-8*f,pv*1.1*f,0,K.blue,'v_0');
    const q=clamp(W/60,7,11);box(bx-q/2,y-(done?q:0),q,q,1.5,'#d97706','#78350f',1.2);
    const e=x0+LX-XT,ok=Math.abs(e)<=10;
    say(done?`<p><b>Hàng rơi ${vn(T1,1)} s, bay ngang được ${vn(LX,0)} m.</b> ${ok?'<span class="ok">Trúng điểm nhận!</span> Đổi độ cao hoặc vận tốc rồi tính lại trước khi thả.':e<0?`Rơi trước điểm nhận ${vn(-e,0)} m: thả quá sớm.`:`Rơi quá điểm nhận ${vn(e,0)} m: thả quá muộn.`}</p>`
     :t?'<p>Hàng luôn ở ngay dưới máy bay vì vận tốc ngang của nó vẫn bằng vận tốc máy bay. Bỏ qua lực cản không khí.</p>'
     :'<p>Tính thời gian rơi và tầm xa, rồi chọn chỗ thả để hàng rơi trúng điểm nhận (lệch không quá 10 m).</p>');
  }
});
if(innerWidth<480)sm.box.after($('pause'));
if(Q.get('m')==='h'){m='h';sm.set(m)}if(Q.has('l')){pl=+Q.get('l');p[2].put(pl)}if(Q.has('h')){h=+Q.get('h');c[1].put(h);}if(Q.has('v')){v=+Q.get('v');c[0].put(v)}ui();if(Q.has('t')){t=+Q.get('t');run=true;if(t<50)setTimeout(()=>running=false,40)}
