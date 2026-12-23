/*{"title":"Lực và phản lực","height":560,"out":70,"label":"Hai người trượt băng đẩy nhau, hai lực bằng nhau nhưng gia tốc khác nhau; chế độ thứ hai là hai lực kế móc vào nhau"}*/
const show=(e,on)=>(e.closest('.f')||e).style.display=on?'':'none',F=120,TP=.5; // lực đẩy không đổi 120 N trong 0,5 s, băng không ma sát
let m='b',A=40,B=60,t=0,st=0,f=3,mv=0,ph=0,fs=3;
const reset=()=>{t=0;st=0};
const sm=seg('',[['b','Hai người trượt băng'],['k','Hai lực kế']],m,v=>{m=v;reset();ui()});
const ra=range('Khối lượng bạn A',30,90,5,A,v=>v+' kg',v=>{A=v;reset()}),rb=range('Khối lượng bạn B',30,90,5,B,v=>v+' kg',v=>{B=v;reset()});
const go=button('Đẩy nhau',()=>{t=0;st=1;running=true},true);
const rf=range('Hai bạn kéo mạnh',0,5,.5,f,v=>vn(v,1)+' N',v=>f=v),sv=seg('Hai lực kế',[[0,'đứng yên'],[1,'cùng đi đều sang phải']],mv,v=>{mv=v;ph=0});
function ui(){for(const e of[ra,rb,go])show(e,m==='b');for(const e of[rf,sv])show(e,m==='k')}
// quãng đường đã trượt sau t giây
const sx=(M,t)=>t<TP?F/M*t*t/2:F/M*TP*TP/2+F/M*TP*(t-TP);
function skater(x,gy,s,dir,c,reach,name,M){const b=Math.sqrt(M/60);g.save();g.translate(x,gy);g.scale(s*dir,s);const ln=(p,w,c)=>line(p,c,w);
  ln([[-3,-46],[-10,-24],[-7,-5]],11*b,'#334155');ln([[3,-46],[9,-25],[6,-5]],11*b,'#475569');for(const q of[-6,7]){box(q-8,-9,17,7,3,'#111827');line([[q-10,0],[q+11,0]],'#94a3b8',2.5);line([[q-4,-2],[q-4,0]],'#94a3b8',2);line([[q+5,-2],[q+5,0]],'#94a3b8',2)}
  g.beginPath();g.ellipse(0,-64,12*b,23,0,0,TAU);g.fillStyle=c;g.fill();ln([[2,-76],[2+reach*.5,-69+(36-reach)*.35],[2+reach,-73]],7*Math.sqrt(b),c);ball(4+reach,-73,4.5,'#f3c9a5',0,0,'#b98560');
  ball(2,-98,12,'#f3c9a5',0,0,'#b98560');g.beginPath();g.arc(1,-101,12.5,Math.PI*.95,TAU*.98);g.fillStyle='#4b3527';g.fill();ball(8,-97,1.5,'#1f2937');g.restore();T(name,x-dir*2*s,gy-64*s,{c:'#fff',w:700,s:16})}
function gauge(x,y,dir,f,s,c){g.save();g.translate(x,y);g.scale(dir*s,s);const ex=f*13; // x là móc trước, thân nằm phía sau
  const bx=-132-ex;box(bx,-13,118,26,6,'rgba(226,240,250,.75)','#475569',1.8);
  const z0=bx+10,z1=bx+36+ex,p=[];for(let i=0;i<=18;i++)p.push([lerp(z0,z1,i/18),i===0||i===18?0:i%2?-6:6]);line(p,'#475569',1.7);line([[z1,0],[0,0]],'#64748b',3);line([[z1,-12],[z1,12]],K.red,3);
  for(let i=0;i<=5;i++)line([[bx+36+i*13,-13],[bx+36+i*13,-6]],'#1f2937',1.2);line([[bx,0],[bx-12,0]],'#475569',4);
  g.beginPath();g.arc(dir>0?3:3,0,5.5,Math.PI*.6,TAU*1.02);g.strokeStyle='#475569';g.lineWidth=2.8;g.stroke();g.restore();
  for(let i=0;i<=5;i+=s<.9?5:1)T(i,x+dir*s*(bx+36+i*13),y-21*s,{s:11,min:10,c:K.mut});return x+dir*s*(bx-12)}
function hand(x,y,dir,s){g.save();g.translate(x,y);g.scale(dir*s,s);box(-48,-13,20,26,3,dir>0?'#0ea5a4':'#f59e0b');box(-34,-10,20,20,4,'#f3c9a5');box(-18,-14,22,28,8,'#f3c9a5','#b98560',1.5);for(const q of[-6,1,8])line([[-10,q],[2,q]],'#b98560',1.2);g.restore()}
start((W,H,dt)=>{
  if(m==='b'){if(st===1){t+=dt*(t<TP?.25:.7);}
    const gy=H-34,s=clamp(Math.min(W/330,(gy-70)/118),.75,1.9),k=s*28,push=st===1&&t<TP,a=sx(A,t),b=sx(B,t),c=W/2,h0=st?clamp((a+b)*k/s/2+22,22,36):22,xa=c-(26*s)-a*k,xb=c+(26*s)+b*k;
    if(st===1&&(xa<46||xb>W-46))st=2;
    g.fillStyle='#e3f2fb';g.fillRect(0,gy,W,H-gy);line([[0,gy],[W,gy]],'#7fb3d3',2.5);for(let i=0;i<12;i++)line([[i*W/12+8,gy+9+i%3*7],[i*W/12+34,gy+9+i%3*7]],'#b9dcf0',1.6);line([[c,gy],[c,gy+10]],K.red,2);
    skater(xa,gy,s,1,'#0f766e',h0,'A',A);skater(xb,gy,s,-1,'#b45309',h0,'B',B);
    const q=.36*s*F/60*30,yh=gy-73*s,yt=gy-118*s;
    if(st===0||push){const l=F*.42*s;vec(xa-10*s,yh+2,-l,0,K.red,'F_BA');vec(xb+10*s,yh+2,l,0,K.red,'F_AB');
      vec(xa,yt-8,-F/A*17*s,0,K.vio,'a_A');vec(xb,yt-8,F/B*17*s,0,K.vio,'a_B')}
    else{const u=30*s;if(xa>-20)vec(xa,yt-8,-F/A*TP*u,0,K.blue,'v_A');if(xb<W+20)vec(xb,yt-8,F/B*TP*u,0,K.blue,'v_B')}
    const w=A===B?'Hai bạn nặng bằng nhau nên gia tốc cũng bằng nhau.':`Bạn ${A<B?'A':'B'} nhẹ hơn nên gia tốc lớn hơn.`;
    say(st&&!push?`<p><b>Rời tay: v<sub>A</sub> = ${vn(F/A*TP,2)} m/s, v<sub>B</sub> = ${vn(F/B*TP,2)} m/s.</b> Không còn lực đẩy nên mỗi bạn trượt đều. ${A===B?'':`Bạn ${A<B?'A':'B'} nhẹ hơn nên đi nhanh hơn.`}</p>`
     :`<p><b>F<sub>AB</sub> = F<sub>BA</sub> = ${F} N</b>, còn a<sub>A</sub> = ${vn(F/A,1)} m/s², a<sub>B</sub> = ${vn(F/B,1)} m/s². ${w}</p>${st?'':'<p>Đổi khối lượng: hai mũi tên đỏ có khác nhau không?</p>'}`);
  }else{fs+=(f-fs)*Math.min(1,dt*9);if(mv)ph+=dt;const s=Math.min((W-12)/500,1.4),y=H*.52,o=mv?((ph*28+40)%80-40)*Math.min(1,W/700)*.6:0,cx=W/2;
    box(0,y+60*s+22,W,12,0,'#ecd9b6','#a9854d',1.4);if(mv){const z=(ph*45)%60;for(let x=-z;x<W;x+=60)line([[x,y+60*s+22],[x-7,y+60*s+34]],'#a9854d',1.6)}else for(let x=0;x<W;x+=60)line([[x,y+60*s+22],[x-7,y+60*s+34]],'#a9854d',1.6);
    const l=gauge(cx-2*s,y,1,fs,s),r=gauge(cx+2*s,y,-1,fs,s);hand(l+2,y,1,s);hand(r-2,y,-1,s);
    const F1=fs*17*Math.max(.75,s);if(fs>.2){vec(cx-10,y-42*s-14,F1,0,K.red,'F_BA',{});vec(cx+10,y+36*s+4,-F1,0,'#9f1239','F_AB')}
    T('lực kế A: '+vn(f,1)+' N',W*.25,y-76*s-18,{s:16,w:650});T('lực kế B: '+vn(f,1)+' N',W*.75,y-76*s-18,{s:16,w:650});
    if(mv){arrow(W/2-28,24,W/2+28,24,K.blue,3);L('v',W/2+42,24,{c:K.blue,v:true})}
    say(`<p><b>Hai số chỉ luôn bằng nhau: ${vn(f,1)} N.</b> ${!f?'Không bên nào kéo thì cả hai lực cùng mất.':mv?'Khi cả hai cùng đi sang phải, hai lực vẫn bằng nhau.':'A kéo B bao nhiêu thì B kéo A bấy nhiêu. Thử cho cả hai cùng đi sang phải.'}</p>`)}
});
if(innerWidth<480)sm.box.after($('pause'));
if(Q.get('m')==='k'){m='k';sm.set(m)}if(Q.has('f')){fs=f=+Q.get('f');rf.put(f)}if(Q.has('mv')){mv=1;sv.set(1)}ui();if(Q.has('t')){t=+Q.get('t');st=1;running=false}
