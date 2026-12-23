/*{"title":"Chuyển động tròn đều","height":590,"out":66,"label":"Đĩa tròn có các chấm ở bán kính khác nhau, góc quay, cung tròn và vectơ vận tốc"}*/
let mode=Q.get('mode')||'goc',th=+(Q.get('g')||120),r=+(Q.get('r')||20)/100,w=+(Q.get('w')||2),fi=+(Q.get('fi')||.6),rb=+(Q.get('rb')||15)/100;const RA=.3;
const half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 130px'),show=(b,...r)=>r.forEach(e=>(e.closest('.f')||e).style.display=b?'':'none');
seg('',[['goc','Góc và cung'],['quay','Đĩa quay']],mode,v=>{mode=v;doi()});
const r1=range('Góc',0,360,1,th,v=>v+'°',v=>th=v),r2=range('Bán kính r',10,30,5,r*100,v=>v+' cm',v=>r=v/100),r3=range('Tốc độ góc',1,4,1,w,v=>v+' rad/s',v=>w=v),r4=range('Chấm B cách tâm',5,30,5,rb*100,v=>v+' cm',v=>rb=v/100);half(r1,r2,r3,r4);
function doi(){show(mode==='goc',r1,r2);show(mode==='quay',r3,r4);$('pause').style.display=mode==='quay'?'':'none'}
let hs=[];drags(()=>hs);
start((W,H,dt)=>{
  const wide=W>560,R=Math.min(wide?H/2-40:(H-70)/2-30,wide?W*.27:W/2-44),cx=wide?W*.31:W/2,cy=wide?H/2:R+34,s=R/RA,P=(a,q)=>[cx+q*s*Math.cos(a),cy-q*s*Math.sin(a)],tx=wide?W*.64:0;
  ball(cx,cy,R+9,'#f1f5f9','','','#94a3b8');for(const q of[.1,.2,.3]){g.beginPath();g.arc(cx,cy,q*s,0,TAU);g.strokeStyle='#d5dbe5';g.lineWidth=1.2;g.stroke()}
  if(mode==='goc'){const a=th*Math.PI/180,E=P(a,r),A=P(0,r),one=Math.abs(a-1)<.013,sl=r*a;
    g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,r*s,0,-a,true);g.closePath();g.fillStyle='rgba(124,58,237,.12)';g.fill();g.beginPath();g.arc(cx,cy,r*s,0,TAU);g.strokeStyle='#94a3b8';g.lineWidth=1.6;g.stroke();
    line([[cx,cy],A],K.green,4);line([[cx,cy],E],K.ink,2);g.beginPath();g.arc(cx,cy,r*s,0,-a,true);g.strokeStyle=K.red;g.lineWidth=5;g.stroke();
    if(th>6){g.beginPath();g.arc(cx,cy,24,0,-a,true);g.strokeStyle=K.vio;g.lineWidth=2;g.stroke();}
    // các đoạn cung dài đúng bằng r
    for(let k=1;k<=a+1e-9&&k<7;k++){const u=P(k,r-.012),v=P(k,r+.012);line([u,v],K.ink,2.2);const n=P(k,r+.034);if(r<.28||1)T(k+'',n[0],n[1],{s:13,w:700,halo:true})}
    L('r',(cx+A[0])/2,cy+13,{c:K.green});const m=P(a/2,r+(th>70?.05:.055));if(th>12&&th<320&&Math.abs(a/2%1)>.12)L('s',m[0],m[1],{c:K.red,s:17});ball(E[0],E[1],8,K.red);ball(cx,cy,3.5,K.ink);
    const D=[[`góc = ${th}° = ${vn(a,2)} rad`,K.vio],[`r = ${vn(r*100,0)} cm`,K.green],[`cung s = r × góc = ${vn(sl*100,1)} cm`,K.red]];
    if(wide)D.forEach(([t,c],i)=>T(t,tx,H/2-42+i*36,{a:'left',s:16,w:650,c}));else{T(D[0][0],W/2,H-34,{s:15,w:650,c:K.vio});T(`r = ${vn(r*100,0)} cm,  s = r × góc = ${vn(sl*100,1)} cm`,W/2,H-13,{s:14,w:600,c:K.red})}
    hs=[{x:E[0],y:E[1],r:34,on:(x,y)=>{let q=Math.round(Math.atan2(cy-y,x-cx)*180/Math.PI);if(q<0)q+=360;th=q;r1.put(q)}}];
    say(one?`<p><span class="ok">57° gần đúng 1 radian!</span> Cung đỏ dài bằng bán kính. Đổi bán kính xem góc 1 rad có thay đổi không.</p>`
     :th===360?`<p>Trọn một vòng là 2π ≈ 6,28 rad, vì chu vi gấp 2π lần bán kính.</p>`:th===180?`<p>Nửa vòng là π ≈ 3,14 rad: cung dài hơn 3 lần bán kính một chút.</p>`
     :`<p>Kéo chấm đỏ cho tới khi cung s dài đúng bằng bán kính r. Góc lúc đó là 1 radian, bằng khoảng bao nhiêu độ?</p>`)}
  else{hs=[];fi+=w*dt;const A=P(fi,RA),B=P(fi,rb),va=w*RA,vb=w*rb,k=(wide?R*.62:R*.5)/1.2,t=v=>[-Math.sin(fi)*v*k,-Math.cos(fi)*v*k];
    for(let i=0;i<8;i++){const q=P(fi+i*TAU/8,.02),e=P(fi+i*TAU/8,RA+.015);line([q,e],i?'#dbe2ec':'#94a3b8',i?1:2)}
    for(const[q,c]of[[RA,K.red],[rb,K.green]]){g.beginPath();g.arc(cx,cy,q*s,-fi+Math.min(1.4,w*.35),-fi,true);g.strokeStyle=c;g.globalAlpha=.3;g.lineWidth=6;g.stroke();g.globalAlpha=1}
    vec(B[0],B[1],...t(vb),K.blue,rb<RA?'v_B':'');vec(A[0],A[1],...t(va),K.blue,'v_A');ball(B[0],B[1],10,K.green,'B','#fff');ball(A[0],A[1],10,K.red,'A','#fff');if(rb===RA)T('A ≡ B',cx,cy+18,{s:13,halo:true});ball(cx,cy,4.5,K.ink);
    const D=[[`chu kì T = 2π : ω = ${vn(TAU/w,1)} s`,K.vio],[`A: r = 30 cm, v = ${vn(va,2)} m/s`,K.red],[`B: r = ${vn(rb*100,0)} cm, v = ${vn(vb,2)} m/s`,K.green]];
    if(wide)D.forEach(([x,c],i)=>T(x,tx,H/2-42+i*36,{a:'left',s:16,w:650,c}));else D.forEach(([x,c],i)=>T(x,W/2,H-48+i*19,{s:13,w:650,c}));
    say(Math.abs(rb-RA/2)<.001?`<p>A và B quay cùng một góc nên cùng tốc độ góc. A cách tâm xa gấp đôi B nên đi cung dài gấp đôi, tốc độ cũng gấp đôi.</p>`
     :rb===RA?`<p>Cùng khoảng cách tới tâm thì cùng tốc độ. Dời B vào gần tâm để so lại.</p>`:`<p>v = ω·r: cùng ω, chấm nào xa tâm hơn thì nhanh hơn. Vectơ vận tốc luôn vuông góc với bán kính.</p>`)}
});doi();
if(Q.has('fi'))running=false;
