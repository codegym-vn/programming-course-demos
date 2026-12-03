/*{"title":"Dòng điện Foucault hãm chuyển động","height":580,"out":66,"label":"Nam châm rơi trong ba ống nhựa, đồng xẻ rãnh, đồng; hoặc hai tấm đồng dao động giữa hai cực nam châm"}*/
// ?che-do=ong|lac ; d (mm) bề dày thành ống đồng ; t: chạy sẵn t giây sau khi thả
// Ống dài 1 m. Lực hãm tỉ lệ với tốc độ: m v' = mg − kv; hệ số k lấy theo cỡ thí nghiệm thật (nam châm neodymium trong ống đồng rơi đều cỡ 0,1 đến 0,3 m/s).
const ONG=[['nhựa',0,'#dbe4ee','#64748b'],['đồng xẻ rãnh',0,'#e7b27e','#9a5b22'],['đồng',0,'#df9a5b','#8a4b12']],show=(e,on)=>(e.closest('.f')||e).style.display=on?'':'none';
let che=Q.get('che-do')==='lac'?'lac':'ong',d=+(Q.get('d')||2),V,t=0,tha=false,lan=0,C,ht=[];
const km=i=>[0,6,32.7][i]*d,dat=()=>{V=ONG.map(()=>({y:0,v:0,xong:0}));t=0;C=[0,1].map(()=>({a:.52,v:0}));ht=[]};dat();
const sm=seg('',[['ong','Rơi trong ống'],['lac','Tấm dao động']],che,v=>{che=v;tha=false;dat();ui()}),b=button('Thả',()=>{dat();tha=true;lan++},true),rd_=range('Bề dày thành ống đồng',1,3,.5,d,v=>vn(v,1)+' mm',v=>{d=v;tha=false;dat()});function ui(){show(rd_,che==='ong')}ui();
// tấm có bề rộng góc WP đi qua vùng từ trường bề rộng góc WB: diện tích phủ và tốc độ biến thiên
const WP=.2,WB=.2,phu=a=>clamp((WP+WB-Math.abs(a))/(2*WB),0,1),HAM=[1.9,.05];
function buoc(dt){if(!tha||!dt)return;const n=20,h=dt/n;if(che==='ong'){for(let j=0;j<n;j++){let con=0;V.forEach((o,i)=>{if(o.xong)return;con=1;const k=km(i);o.v=k?G/k+(o.v-G/k)*Math.exp(-k*h):o.v+G*h;o.y+=o.v*h;if(o.y>=1){o.y=1;o.xong=t+h}});if(con)t+=h}}
  else{if(t>=12)return;for(let j=0;j<n;j++){t+=h;C.forEach((o,i)=>{const p=phu(o.a);o.v+=(-27*Math.sin(o.a)-(.05+HAM[i]*(p>0?1:0))*o.v)*h;o.a+=o.v*h})}ht.push([t,C[0].a,C[1].a])}}
if(Q.has('t')){tha=true;lan=1;for(let i=0;i<+Q.get('t')*60;i++)buoc(1/60)}
const tru=(P,r,y,n=40)=>Array.from({length:n+1},(_,i)=>P([r*Math.cos(i/n*TAU),y,r*Math.sin(i/n*TAU)]));
function ong(W,H){const wide=W>560,w=W*(wide?.5:.52),y0=26,y1=H-58,dai=y1-y0,r=Math.min(w*.085,20);
  ONG.forEach((o,i)=>{const x=w*(i+.5)/3,q=V[i],ry=r*.34,my=lerp(y0+14,y1+6,q.y);g.globalAlpha=1;box(x-r,y0,2*r,dai,0,o[2]+'88');g.beginPath();g.ellipse(x,y0,r,ry,0,0,TAU);g.fillStyle='#f8fafc';g.fill();g.strokeStyle=o[3];g.lineWidth=2;g.stroke();
    const yy=q.xong?y1-13:Math.min(my,y1-13),mr=r*.6;box(x-mr,yy-15,2*mr,15,[4,4,0,0],'#2563eb','#1f2937',1);box(x-mr,yy,2*mr,15,[0,0,4,4],'#dc2626','#1f2937',1);T('S',x,yy-7,{s:11,min:11,w:800,c:'#fff'});T('N',x,yy+8,{s:11,min:11,w:800,c:'#fff'});
    g.fillStyle=o[2]+'66';g.fillRect(x-r,y0,2*r,dai);line([[x-r,y0],[x-r,y1]],o[3],2.2);line([[x+r,y0],[x+r,y1]],o[3],2.2);g.beginPath();g.ellipse(x,y1,r,ry,0,0,Math.PI);g.strokeStyle=o[3];g.lineWidth=2;g.stroke();
    if(i===1){line([[x+r*.45,y0+ry],[x+r*.45,y1+ry*.8]],'#fff',4);line([[x+r*.45-2.6,y0+ry],[x+r*.45-2.6,y1+ry*.8]],o[3],1);line([[x+r*.45+2.6,y0+ry],[x+r*.45+2.6,y1+ry*.8]],o[3],1)}
    if(wide||i!==1)T(o[0],x,y1+23,{s:14,w:650,c:o[3]});else{T('đồng xẻ',x,y1+23,{s:14,w:650,c:o[3]})}T(q.xong?vn(q.xong,2)+' s':tha?vn(t,2)+' s':'0,00 s',x,y1+43,{s:16,w:750,c:q.xong?K.green:K.ink})});
  // phóng to đoạn ống đồng quanh nam châm
  const x=w+(W-w)/2,s=Math.min((W-w)/(wide?4.6:3.5),H/6.2),P=V3.cam(0,.4,s,x,H*.5,18),q=V[2],v=tha&&!q.xong?q.v:0,R=1.12,k=v/(G/65);box(w+6,6,W-w-10,H-12,10,'#fffaf5','#e7c9a9',1.3);T(wide?'phóng to: ống đồng':'ống đồng',x,21,{s:14,w:650,c:'#8a4b12'});
  const A=tru(P,R,2.05),B=tru(P,R,-2.05);line([P([-R,2.05,0]),P([-R,-2.05,0])],'#b98b5e',2);line([P([R,2.05,0]),P([R,-2.05,0])],'#b98b5e',2);g.globalAlpha=.16;V3.poly([...B.slice(0,21),...A.slice(20)],'#d97706');g.globalAlpha=1;line(A,'#b98b5e',1.6);line(B,'#b98b5e',1.6);
  const f=h=>Math.pow(1.3+h*h,-1.5),ys=[-1.45,-.95,-.45,.45,.95,1.45],e=ys.map(h=>{const m=-1,df=(f(h+.01)-f(h-.01))/.02;return -(m*df*v)*1}),dl=V3.cross([0,1,0],[0,0,1])[0],mx=.07;
  const vg=(truoc)=>ys.forEach((h,i)=>{const a=clamp(Math.abs(e[i])/mx,0,1);if(a<.03)return;const p=[];for(let j=0;j<=24;j++){const u=(truoc?0:Math.PI)+j/24*Math.PI;p.push(P([R*Math.cos(u),h,R*Math.sin(u)]))}line(p,`rgba(234,88,12,${truoc?.35+.65*a:.2+.3*a})`,1.6+2.6*a)});
  vg(0);const c=P([0,0,0]),mw=s*.5,mh=s*.62;g.save();box(c[0]-mw,c[1]-mh,2*mw,mh,[7,7,0,0],'#2563eb','#1f2937',1.3);box(c[0]-mw,c[1],2*mw,mh,[0,0,7,7],'#dc2626','#1f2937',1.3);T('S',c[0]-mw*.6,c[1]-mh*.45,{s:17,w:800,c:'#fff'});T('N',c[0]-mw*.6,c[1]+mh*.5,{s:17,w:800,c:'#fff'});g.restore();vg(1);
  ys.forEach((h,i)=>{const a=Math.abs(e[i])/mx;if(a<.2)return;const D=Math.sign(e[i])*dl,q=P([0,h,R]);arrow(q[0]-D*s*.3,q[1],q[0]+D*s*.3,q[1],'#c2410c',3)});
  arrow(c[0]+mw*.35,c[1],c[0]+mw*.35,c[1]+s*.95,'#1f2937',3);L('P',c[0]+mw*.35+14,c[1]+s*.9,{v:true,s:16});if(v>.02){const l=Math.min(1,v*km(2)/G)*s*.95;arrow(c[0]+mw*.35,c[1],c[0]+mw*.35,c[1]-l,K.red,3);L('F',c[0]+mw*.35+14,c[1]-l+4,{v:true,c:K.red,s:16});}
  T(`v = ${vn(v,2)} m/s`,x,H-20,{s:15,w:700})}
function lac(W,H){const wide=W>560,w=wide?W*.58:W,h=wide?H:H*.62,ln=Math.min(h*.56,w*.285),ps=ln*.4;
  [0,1].forEach(i=>{const x=w*(i+.5)/2,y=Math.max(18,(h-ln*1.5-50)/2),o=C[i],R=ln+ps*.5,by=y+R,r=ps*.62;line([[x-34,y],[x+34,y]],K.line,4);
    // cực S phía sau, từ trường hướng vào trong
    box(x-r,by-r,2*r,2*r,6,'#93b4f5','#2563eb',1.6);for(const a of[-.55,0,.55])for(const b of[-.55,0,.55]){const u=x+a*r,v=by+b*r;ball(u,v,5,'#fff','','',K.green);line([[u-2.6,v-2.6],[u+2.6,v+2.6]],K.green,1.3);line([[u-2.6,v+2.6],[u+2.6,v-2.6]],K.green,1.3)}
    g.save();g.translate(x,y);g.rotate(-o.a);line([[0,0],[0,ln]],'#475569',4);g.beginPath();g.rect(-ps/2,ln,ps,ps);if(i)for(const k of[-.3,-.1,.1,.3])g.rect(k*ps-2.5,ln+ps*.2,5,ps*.8+1);g.fillStyle='rgba(223,140,70,.82)';g.fill('evenodd');g.strokeStyle='#8a4b12';g.lineWidth=1.6;g.stroke();
    // dòng điện xoáy: chiều chống lại sự biến thiên từ thông (B hướng vào trong, −z)
    const p=phu(o.a),sp=-Math.sign(o.a)*Math.sign(o.v)*(p>0&&p<1?1:0),Bz=-1,I=-Bz*sp,k=clamp(Math.abs(o.v)/2,0,1)*(sp?1:0);
    if(k>.08){const cx=clamp(-o.a*(ln+ps/2)*.5,-ps*.2,ps*.2),veo=(X,Y,a,b,lw)=>{const q=[];for(let j=0;j<=26;j++){const u=-I*j/30*TAU;q.push([X+a*Math.cos(u),Y+b*Math.sin(u)])}line(q,`rgba(154,52,18,${.35+.6*k})`,lw);const m=q[26],n=q[24];arrow(n[0],n[1],m[0]+(m[0]-n[0])*.7,m[1]+(m[1]-n[1])*.7,`rgba(154,52,18,${.35+.6*k})`,lw)};
      if(!i){veo(cx,ln+ps/2,ps*.24,ps*.32,3)}else for(const q of[-.4,-.2,0,.2,.4])veo(q*ps,ln+ps*.6,ps*.045,ps*.2,1)}
    g.restore();ball(x,y,4.5,'#1f2937');T(i?'tấm xẻ rãnh':'tấm liền khối',x,by+r+20,{s:15,w:650,c:'#8a4b12',halo:true})});
  const gx=wide?w+44:34,gw=W-gx-20,gy=wide?30:h+22,gh=H-gy-(wide?22:8),A=axes(gx,gy,gw,gh,{x:[0,12,wide?2:3],y:[-40,40,wide?10:20],xl:'t (s)',yl:'góc lệch (°)'});for(const[j,c]of[[2,'#2563eb'],[1,'#c2410c']])if(ht.length>1)line(ht.map(q=>[A.X(q[0]),A.Y(q[j]*180/Math.PI)]),c,j===1?2.8:1.5);
  T('liền khối',gx+gw,gy+6,{a:'right',s:13,w:650,c:'#c2410c',halo:true});T('xẻ rãnh',gx+gw,gy+22,{a:'right',s:13,w:650,c:'#2563eb',halo:true})}
start((W,H,dt)=>{buoc(dt);if(che==='ong'){ong(W,H);const x=V.map(o=>o.xong);say(`<p>${!tha?lan?'Bề dày đã đổi. Bấm <b>Thả</b> để so sánh thời gian rơi.':'Ba nam châm giống nhau, ba ống cùng dài 1 m, đồng không hút nam châm. Đoán xem nam châm nào ra khỏi ống cuối cùng rồi bấm <b>Thả</b>.':!x[2]?'Nam châm rơi làm từ thông qua thành ống đồng biến thiên, sinh ra dòng điện xoáy. Dòng này chống lại chuyển động nên lực F hướng lên.':`Ống đồng: ${vn(x[2],1)} s, ống nhựa: ${vn(x[0],2)} s. Rãnh xẻ cắt đứt các vòng dòng điện lớn nên lực hãm yếu hơn nhiều.`}</p>`)}
  else{lac(W,H);say(`<p>${!tha?'Hai tấm đồng cùng cỡ, dao động qua vùng từ trường hướng vào trong (dấu ⊗). Tấm nào dừng trước? Bấm <b>Thả</b>.':t<3?'Dòng điện xoáy chỉ xuất hiện khi tấm đang đi vào hoặc đi ra khỏi vùng từ trường, và luôn cản chuyển động.':'Tấm liền khối dừng nhanh vì có dòng điện xoáy mạnh. Rãnh xẻ làm tăng điện trở đối với dòng xoáy nên tấm kia dao động lâu hơn.'}</p>`)}
},{noPause:true});
