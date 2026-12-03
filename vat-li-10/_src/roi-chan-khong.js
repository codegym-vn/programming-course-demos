/*{"title":"Rơi trong không khí và rơi trong chân không","height":560,"out":70,"label":"Ống thuỷ tinh cao 2 m có viên bi thép và lông chim rơi, ảnh của chúng được ghi lại sau mỗi 0,1 s kèm bảng quãng đường rơi"}*/
const HT=2,VB=40,VL=1.5;let air=1,t=0,run=false,done=false;
// rơi có lực cản tỉ lệ với bình phương tốc độ, vận tốc giới hạn u; chân không: s = gt²/2
const fall=(t,u)=>air&&u?u*u/G*Math.log(Math.cosh(G*t/u)):G*t*t/2,tEnd=u=>air?u/G*Math.acosh(Math.exp(G*HT/u/u)):Math.sqrt(2*HT/G);
const sm=seg('Trong ống',[[1,'có không khí'],[0,'đã hút hết không khí']],air,v=>{air=v;t=0;run=done=false});
button('Thả cùng lúc',()=>{t=0;run=true;done=false;running=true},true);
function feather(x,y,s,a,al){g.save();g.globalAlpha=al;g.translate(x,y);g.rotate(a);g.scale(s,s);g.beginPath();g.moveTo(-15,0);g.bezierCurveTo(-8,-9,8,-8,16,-1);g.bezierCurveTo(8,6,-6,6,-15,0);g.fillStyle='#f5f0ff';g.fill();g.strokeStyle='#6d5b9a';g.lineWidth=1.2;g.stroke();for(let i=-8;i<=8;i+=5){line([[i,0],[i+5,-5]],'#a594cf',.9);line([[i,0],[i+5,4]],'#a594cf',.9)}line([[-22,2],[14,-1]],'#6d5b9a',1.3);g.restore()}
start((W,H,dt)=>{const tb=tEnd(VB),tl=tEnd(VL);if(run){t+=dt*.35;if(t>=Math.max(tb,tl)){t=Math.max(tb,tl);run=false;done=true}}
  const top=30,bot=H-18,s=(bot-top)/HT,w=clamp(W*.24,86,150),x0=W<480?38:W*.12,xb=x0+w*.28,xl=x0+w*.68,Y=m=>top+m*s,rb=clamp(W/75,6,9),sc=clamp(W/560,.75,1.05);
  box(x0,top-18,w,bot-top+26,[16,16,4,4],air?'#e3f0fa':'#fbfcfe','#7c93ab',2);box(x0-5,bot+7,w+10,9,3,'#64748b');
  if(air){const R=rng(5);g.fillStyle='#a3c4dd';for(let i=0;i<70;i++){g.beginPath();g.arc(x0+6+R()*(w-12),top-10+R()*(bot-top+10),1.4,0,TAU);g.fill()}}
  for(let i=0;i<=8;i++){line([[x0-(i%2?5:9),Y(i/4)],[x0,Y(i/4)]],K.line,1.3);if(i%2===0)T(vn(i/4,1),x0-12,Y(i/4),{s:12,min:11,a:'right',c:K.mut})}T('s (m)',x0-8,top-18,{s:12,min:11,a:'right',c:K.mut});
  const py=(q,r)=>Y(Math.min(q,HT))-r+(q<=0?0:0);
  for(let k=1;k*.1<t+1e-9;k++){const a=fall(k*.1,VB),b=fall(k*.1,VL);if(a<HT){ball(xb,py(a,0),rb*.85,'rgba(148,163,184,.35)',0,0,'rgba(71,85,105,.45)');if(!air)line([[xb+rb,Y(a)],[xl-14*sc,Y(a)]],'#94a3b8',1,[3,3])}if(b<HT&&(!air||k%2===0))feather(xl,Y(b),sc*.85,air?Math.sin(k*1.6)*.4:0,.4)}
  const a=Math.min(fall(t,VB),HT),b=Math.min(fall(t,VL),HT),sw=air&&b<HT?Math.sin(t*16)*.4:0;ball(xb,Y(a),rb,'#64748b',0,0,'#1f2937');ball(xb-rb*.3,Y(a)-rb*.3,rb*.25,'#e2e8f0',0,0,'#e2e8f0');feather(xl+(air?Math.sin(t*8)*w*.05:0),Y(b),sc,sw,1);
  // bảng số liệu
  const tx=x0+w+(W<480?12:W*.08),tw=W-tx-(W<480?4:W*.07),rh=Math.min(36,(H-40)/8),y0=(H-rh*7)/2+4,hd=air?['t (s)','s bi (m)','s lông (m)']:['t (s)','s (m)','so với s₁'],cw=[.26,.35,.39];
  T('Ảnh chụp sau mỗi 0,1 s',tx+tw/2,y0-14,{s:13,w:650});box(tx,y0,tw,rh,0,'#eef3fd');
  for(let r=0;r<7;r++){const on=r&&t>=r*.1-1e-9;let x=tx;const q=r?[vn(r*.1,1),on?vn(fall(r*.1,VB),air?2:3):'',on?air?vn(fall(r*.1,VL),2):'gấp '+r*r:'']:hd;
    q.forEach((c,i)=>{const ww=tw*cw[i];box(x,y0+r*rh,ww,rh,0,0,'#d5dbe5',1);T(c,x+ww/2,y0+(r+.5)*rh,{s:14,w:r&&i===2&&!air?650:500,c:r&&i===2&&!air?K.blue:K.ink});x+=ww})}
  say(done?air?`<p><b>Bi rơi hết ống sau ${vn(tb,2)} s, lông chim ${vn(tl,2)} s.</b> Lực cản nhỏ so với trọng lượng của bi nhưng đáng kể so với lông chim. Hãy hút hết không khí rồi thả lại.</p>`
     :`<p><b>Bi và lông chim chạm đáy cùng lúc, sau ${vn(tb,2)} s.</b> Không còn lực cản, cả hai rơi tự do. Thời gian gấp 2, gấp 3 thì quãng đường gấp 4, gấp 9: s tỉ lệ với t².</p>`
   :run?`<p>Quay chậm gần 3 lần. ${air?'Lông chim nhẹ và xoè rộng nên bị không khí cản nhiều.':'Chỉ còn trọng lực tác dụng nên hai vật luôn ngang nhau.'}</p>`
   :`<p>Dự đoán ${air?'vật nào chạm đáy trước':'lần này vật nào chạm đáy trước'}, rồi thả bi thép và lông chim cùng lúc.</p>`);
});
if(Q.has('a')){air=+Q.get('a');sm.set(air)}if(Q.has('t')){t=+Q.get('t');running=false;run=true}
