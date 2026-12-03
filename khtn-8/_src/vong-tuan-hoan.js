/*{"title":"Tim và hai vòng tuần hoàn","height":620,"out":66,"label":"Tim bốn ngăn đang đập, vòng tuần hoàn nhỏ qua phổi và vòng tuần hoàn lớn qua các cơ quan"}*/
// Hệ toạ độ chung 400 x 480, tim ở giữa; bên trái hình là bên phải cơ thể. ?che-do=hai-vong|tim ; nhip=70|100|150 ; s=0..9.99 (vị trí giọt máu) ; pha=0..1
const CH=[['Tâm thất trái',[[248,196],[246,232],[228,256],[214,228],[213,186],[213,150]],1,'Tâm thất trái co mạnh, đẩy máu giàu oxygen vào động mạch chủ. Bắt đầu vòng tuần hoàn lớn.'],
 ['Động mạch chủ',[[213,150],[214,122],[236,101],[280,100],[322,122],[336,180],[337,280],[326,360],[290,404],[252,424]],1,'Động mạch chủ và các nhánh đưa máu giàu oxygen đến mọi cơ quan.'],
 ['Mao mạch ở các cơ quan',[[252,424],[225,436],[200,428],[175,436],[148,424]],2,'Oxygen và chất dinh dưỡng vào tế bào, carbon dioxide và chất thải vào máu. Máu đổi sang đỏ sẫm.'],
 ['Tĩnh mạch chủ',[[148,424],[110,404],[74,360],[63,280],[64,180],[78,128],[106,112],[134,124],[146,150]],0,'Tĩnh mạch chủ đưa máu nghèo oxygen trở về tim.'],
 ['Tâm nhĩ phải',[[146,150],[150,172],[152,196]],0,'Tâm nhĩ phải nhận máu từ cơ thể rồi đẩy xuống tâm thất phải.'],
 ['Tâm thất phải',[[152,196],[157,230],[175,252],[187,228],[187,186],[187,150]],0,'Tâm thất phải co, đẩy máu nghèo oxygen lên phổi. Bắt đầu vòng tuần hoàn nhỏ.'],
 ['Động mạch phổi',[[187,150],[185,122],[164,104],[140,88],[136,66],[152,50]],0,'Động mạch phổi chở máu nghèo oxygen. Gọi là động mạch vì nó dẫn máu rời khỏi tim.'],
 ['Mao mạch phổi',[[152,50],[176,40],[200,48],[224,40],[248,50]],3,'Máu nhận oxygen từ phế nang và thải carbon dioxide ra. Máu đổi sang đỏ tươi.'],
 ['Tĩnh mạch phổi',[[248,50],[264,66],[264,94],[256,122],[253,150]],1,'Tĩnh mạch phổi đưa máu giàu oxygen về tâm nhĩ trái.'],
 ['Tâm nhĩ trái',[[253,150],[250,172],[248,196]],1,'Tâm nhĩ trái nhận máu từ phổi rồi đẩy xuống tâm thất trái. Giọt máu sắp đi tiếp vòng lớn.']];
const TUOI='#e0232e',SAM='#7d1420',tr=p=>{const q=[],a=i=>p[clamp(i,0,p.length-1)];for(let i=0;i<p.length-1;i++)for(let j=0;j<10;j++){const t=j/10,[A,B,E,F]=[a(i-1),a(i),a(i+1),a(i+2)];q.push([0,1].map(k=>.5*(2*B[k]+(E[k]-A[k])*t+(2*A[k]-5*B[k]+4*E[k]-F[k])*t*t+(3*B[k]-A[k]-3*E[k]+F[k])*t*t*t)))}q.push(p[p.length-1]);return q};
const D=CH.map(c=>tr(c[1])),LEN=D.map(p=>p.reduce((s,q,i)=>i?s+Math.hypot(q[0]-p[i-1][0],q[1]-p[i-1][1]):0,0)),TONG=LEN.reduce((a,b)=>a+b);
// s = chặng + phần đã đi trong chặng
const vt=s=>along(D[Math.floor(s)],s%1),mau=s=>{const k=Math.floor(s),f=s%1,m=CH[k][2];return m===1?TUOI:m===0?SAM:tron(m===2?1-f:f)},tron=f=>{const a=[125,20,32],b=[224,35,46];f=ease(f);return`rgb(${a.map((v,i)=>Math.round(lerp(v,b[i],f)))})`};
let zoom=Q.get('che-do')==='tim',nhip=+(Q.get('nhip')||70),s0=clamp(+(Q.get('s')||.35),0,9.99),ph=+(Q.get('pha')||.3),keo=0,cam=null,dich0=null,bam=Q.has('s');
seg('',[['v','Hai vòng tuần hoàn'],['t','Phóng to tim']],zoom?'t':'v',v=>{zoom=v==='t';hien()});
seg('Nhịp tim mỗi phút',[[70,'Nghỉ: 70'],[100,'Đi bộ: 100'],[150,'Chạy: 150']],nhip,v=>nhip=v);
const pha=()=>{const T=60/nhip,a=Math.min(.1,T*.15)/T,v=Math.min(.3,T*.52)/T;return[a,v]};
const dt1=button('Đi tiếp',()=>{const k=Math.floor(dich0??s0);dich0=(k+1)%10+.5;bam=true},true),rg=range('Giọt máu',0,9.99,.01,s0,v=>CH[Math.floor(v)][0],v=>{s0=v;dich0=null;bam=true}),PH=v=>{const[a,b]=pha();return v<a?'tâm nhĩ co':v<a+b?'tâm thất co':'dãn'},rp=range('Một nhịp tim',0,.99,.01,ph,v=>PH(v),v=>{ph=v;keo=4});function hien(){nhHien(!zoom,rg);nhHien(zoom,rp);dt1.style.display=zoom?'none':''}hien();rg.closest('.f').style.flex='1 1 120px';
const N=64,H0=Array.from({length:N},(_,i)=>{let d=(i+.35)/N*TONG,k=0;while(d>LEN[k]){d-=LEN[k];k++}return k+d/LEN[k]});
// phần của chu kì tim: nhĩ co, thất co, dãn chung. Nhịp nhanh thì pha dãn ngắn lại nhiều nhất.
// tốc độ hạt máu: qua van nhĩ thất chỉ khi thất không co, qua van động mạch chỉ khi thất co
function buoc(s,d,thatCo,v){let k=Math.floor(s),f=s%1;const ra=(k===0||k===5)&&f>.42||(k===1||k===6)&&f<.06,vao=k===9||k===4||((k===0||k===5)&&f<=.42),m=ra?(thatCo?1/v:0):vao?(thatCo?0:1/(1-v)):1;f+=d*m/LEN[k];while(f>=1){f=(f-1)*LEN[k]/LEN[(k+1)%10];k=(k+1)%10}return k+Math.min(f,.9999)}
function blob(p,c,st,w=1.4){const n=p.length,q=new Path2D();q.moveTo(...p[0]);for(let i=0;i<n;i++){const A=p[(i+n-1)%n],B=p[i],C=p[(i+1)%n],E=p[(i+2)%n];q.bezierCurveTo(B[0]+(C[0]-A[0])/6,B[1]+(C[1]-A[1])/6,C[0]-(E[0]-B[0])/6,C[1]-(E[1]-B[1])/6,C[0],C[1])}q.closePath();if(c){g.fillStyle=c;g.fill(q)}if(st){g.strokeStyle=st;g.lineWidth=w;g.stroke(q)}return q}
const guong=p=>p.map(([x,y])=>[400-x,y]),co=(p,c,k)=>p.map(([x,y])=>[c[0]+(x-c[0])*k,c[1]+(y-c[1])*k]);
const ong=(k,w,a=0,b=1e3)=>{const p=D[k].slice(a,b);line(p,'#5b1a1a',w+2.6);const m=CH[k][2];if(m<2)line(p,m?TUOI:SAM,w);};
function mao(k){const a=D[k][0],b=D[k][D[k].length-1],x=k===2?1:-1;for(const pass of[0,1])for(let i=-2;i<=2;i++){const n=12,P=[];for(let j=0;j<=n;j++){const t=j/n;P.push([lerp(a[0],b[0],t),lerp(a[1],b[1],t)+Math.sin(t*Math.PI)*i*9+Math.sin(t*Math.PI)*(k===2?4:-4)+Math.sin(t*9+i*2)*2.4*Math.sin(t*Math.PI)])}if(!pass)line(P,'#5b1a1a',5.4);else for(let j=0;j<n;j++)line([P[j],P[j+1]],tron(k===2?1-(j+.5)/n:(j+.5)/n),3.4)}}
function timVe(nc,tc){// nc, tc: mức co của tâm nhĩ, tâm thất 0..1
  const e=1-tc*.035;g.save();g.translate(200,220);g.scale(e,e);g.translate(-200,-220);
  blob([[122,146],[140,130],[166,134],[184,142],[200,138],[216,142],[236,134],[262,130],[280,148],[284,178],[285,215],[275,256],[250,296],[225,314],[198,304],[160,272],[131,228],[118,186]],'#c9584f','#7a2620',2.4);
  const ka=1-nc*.17,kv=1-tc*.2,RA=[[131,150],[148,141],[168,148],[173,166],[170,188],[164,196],[140,196],[129,178]],RV=[[137,202],[167,202],[176,192],[179,170],[179,150],[195,150],[195,200],[194,250],[193,285],[168,268],[143,232]],LV=[[260,202],[233,202],[224,192],[221,170],[221,150],[205,150],[205,200],[207,250],[217,286],[243,266],[259,230]];
  const r=CH[4][2]?TUOI:SAM;blob(co(RA,[151,172],ka),SAM,'#4a0c14',1.2);blob(co(guong(RA),[249,172],ka),TUOI,'#8f1620',1.2);
  const cv=(P,cx,c,s)=>blob(P.map(([x,y])=>y<196?[x,y]:[cx+(x-cx)*kv,y>200?200+(y-200)*(1-tc*.12):y]),c,s,1.2);cv(RV,178,SAM,'#4a0c14');cv(LV,222,TUOI,'#8f1620');g.restore();
  // cửa nhĩ thất rồi van
  g.fillStyle=SAM;g.fillRect(142,190,22,16);g.fillStyle=TUOI;g.fillRect(236,190,22,16);
  const mo=1-tc,V=(x1,x2,y,o,up)=>{const m=(x1+x2)/2,h=up?-1:1,w=(x2-x1)/2;for(const[a,d]of[[x1,1],[x2,-1]]){const px=lerp(m,a+d*1.5,o),py=y+h*(up?lerp(2,9,o):lerp(5,14,o));line([[a,y],[lerp(a,px,.55),lerp(y,py,.35)],[px,py]],'#fff7e0',3.2);line([[a,y],[lerp(a,px,.55),lerp(y,py,.35)],[px,py]],'#f0c96a',1.7)}};
  V(141,165,199,mo,0);V(235,259,199,mo,0);V(179,195,150,tc,1);V(205,221,150,tc,1)}
start((W,H,dt)=>{const Tk=60/nhip,cham=zoom?1/8:1;keo=Math.max(0,keo-dt);if(!zoom||!keo)ph=(ph+dt*cham/Tk)%1;if(zoom&&!keo)rp.put(ph);const[a,v]=pha(),nc=ph<a?Math.sin(ph/a*Math.PI):0,thatCo=ph>=a&&ph<a+v,tc=thatCo?Math.min(1,Math.sin((ph-a)/v*Math.PI)*1.5):0;
  const d=dt*TONG/22*nhip/70*(zoom?(keo?0:.3):1);for(let i=0;i<N;i++)H0[i]=buoc(H0[i],d,thatCo,v);if(dt&&dich0!=null){for(let i=0;i<4&&dich0!=null;i++){s0=buoc(s0,d*.6,thatCo,v);if(Math.floor(s0)===Math.floor(dich0)&&s0%1>=.5)dich0=null}rg.put(s0)}
  const wide=W>560,dich=zoom?[200,212,wide?214:250]:[200,240,486];cam=cam&&dt?cam.map((c,i)=>c+(dich[i]-c)*Math.min(1,dt*5)):cam||dich.slice();if(!dt)cam=dich.slice();
  const k=Math.min(H/cam[2],W/(zoom?190:332)),X=x=>W/2+(x-cam[0])*k,Y=y=>H/2+(y-cam[1])*k;
  g.save();g.translate(W/2-cam[0]*k,H/2-cam[1]*k);g.scale(k,k);
  // phổi và các cơ quan
  const P=[[190,14],[170,4],[146,12],[126,40],[120,72],[132,84],[160,78],[186,72],[192,44]];blob(P,'#f7b9bf','#c9747d',1.4);blob(guong(P),'#f7b9bf','#c9747d',1.4);box(128,397,144,66,26,'#fbe3cc','#cfa27a',1.4);for(let i=0;i<9;i++)ball(142+i*14.5,(i%2?409:455)+0,5.4,'#fff3e2','','','#d8b08a');for(let i=0;i<9;i++)ball(142+i*14.5,(i%2?409:455),1.7,'#b7791f','','','transparent');
  mao(7);mao(2);ong(8,13);ong(3,14);ong(6,13);ong(1,15);timVe(nc,tc);ong(6,13,0,5);ong(1,14,0,5);line([[187,154],[187,140]],SAM,12);line([[213,154],[213,140]],TUOI,12);
  const mo=1-tc;for(const[x1,x2]of[[179,195],[205,221]]){const m=(x1+x2)/2;for(const[q,e]of[[x1,1],[x2,-1]]){const z=[[q,152],[lerp(m,q+e*1.5,tc),152-lerp(-3,9,tc)]];line(z,'#fff7e0',3);line(z,'#f0c96a',1.6)}}
  for(let i=0;i<N;i++){const p=vt(H0[i]);ball(p[0],p[1],2.1,mau(H0[i])===TUOI?'#ff9a94':'#c4606a','','','transparent')}
  if(!zoom)for(const[s,c]of[[1.45,TUOI],[1.75,0],[3.3,0],[3.62,0],[6.5,0],[8.4,0]]){const p=vt(s),q=vt(s+.03),b=Math.atan2(q[1]-p[1],q[0]-p[0]);g.save();g.translate(...p);g.rotate(b);line([[-4,-4.2],[2.5,0],[-4,4.2]],'#fff',2.6);g.restore()}
  if(!zoom){const p=vt(s0);ball(p[0],p[1],10.5,'#fff','','','#1d4ed8');ball(p[0],p[1],7.4,mau(s0),'','','rgba(0,0,0,.3)')}g.restore();
  const t=(s,x,y,o={})=>s.split('\n').forEach((l,i,A)=>T(l,X(x),Y(y)+(i-(A.length-1)/2)*(wide?16:14),{s:14,min:12,w:650,halo:true,...o}));
  if(zoom){const e=wide?1:0;t(e?'Tâm nhĩ phải':'Nhĩ\nphải',151,e?168:170,{c:'#fff',halo:0});t(e?'Tâm nhĩ trái':'Nhĩ\ntrái',249,e?168:170,{c:'#fff',halo:0});t(e?'Tâm thất phải':'Thất\nphải',e?167:168,230,{c:'#fff',halo:0});t(e?'Tâm thất trái':'Thất\ntrái',e?232:230,230,{c:'#fff',halo:0});
    const lab=(s,x,y,x2,y2,al)=>{line([[X(x),Y(y)],[X(x2),Y(y2)]],'#fff',3.6);line([[X(x),Y(y)],[X(x2),Y(y2)]],K.ink,1.2);t(s,x,y,{a:al})};
    if(e){lab('Van nhĩ thất',113,212,143,204,'right');lab('Van nhĩ thất',291,212,257,204,'left');lab('Van động mạch',117,149,181,151,'right')}else{lab('van\nđộng mạch',200,112,200,147,'center');lab('van nhĩ thất',148,300,153,207,'center')}
    T('Quay chậm 8 lần',wide?X(320):W-6,H-10,{a:'right',s:13,min:12,c:K.mut,halo:true});
    T(ph<a?'Tâm nhĩ co':thatCo?'Tâm thất co':'Tim dãn',6,16,{a:'left',s:20,min:16,w:800,c:K.blue,halo:true});
    say('<p>'+(!keo?'Van nhĩ thất và van động mạch thay nhau mở. Kéo thanh <b>Một nhịp tim</b> để dừng ở từng lúc và tìm xem van nào đang đóng.':ph<a?'Van nhĩ thất mở, tâm nhĩ đẩy nốt máu xuống tâm thất.':thatCo?'Van nhĩ thất đóng nên máu không chảy ngược; van động mạch mở, máu ra khỏi tim.':'Van động mạch đóng, van nhĩ thất mở, máu từ tĩnh mạch chảy vào tim. Đây là lúc cơ tim nghỉ.')+'</p>')}
  else{const o=wide?348:0;if(wide){t('Động mạch chủ',350,230,{a:'left'});t('Tĩnh mạch chủ',50,230,{a:'right'});t('Động mạch phổi',112,92,{a:'right'});t('Tĩnh mạch phổi',288,78,{a:'left'});t('Phổi',108,40,{a:'right',s:16});t('Các cơ quan',284,448,{a:'left',s:16});t('Vòng tuần hoàn nhỏ',30,128,{a:'right',c:K.blue,s:16,w:750});t('Vòng tuần hoàn lớn',30,340,{a:'right',c:K.blue,s:16,w:750});
      for(const[i,c,s]of[[0,TUOI,'máu giàu O₂'],[1,SAM,'máu nghèo O₂']]){ball(W-124,16+i*22,6,c);T(s,W-112,16+i*22,{a:'left',s:14})}}
    else{t('Động mạch\nchủ',316,322,{a:'right',c:'#8f1620'});t('Tĩnh mạch\nchủ',84,322,{a:'left',c:SAM});t('Phổi',96,18);t('Các cơ quan',200,390);t('vòng nhỏ',338,30,{c:K.blue});t('vòng lớn',338,440,{c:K.blue});t('Động mạch\nphổi',82,72,{});t('Tĩnh mạch\nphổi',318,78,{})}
    say(`<p><b>${CH[Math.floor(s0)][0]}.</b> ${bam?CH[Math.floor(s0)][3]:'Bấm <b>Đi tiếp</b> để theo giọt máu viền xanh đi hết hai vòng. Máu đổi màu ở những chỗ nào?'}</p>`)}
});
