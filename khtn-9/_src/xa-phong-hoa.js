/*{"title":"Từ chất béo thành xà phòng","height":540,"out":76,"label":"Phân tử chất béo có ba liên kết ester, mỗi phân tử NaOH cắt một liên kết"}*/
// ?che-do=tinh-tan, ?n=số NaOH đã dùng (0..3), ?q=tiến độ từng liên kết (0..1), ?l=giây sau khi lắc
// Liên kết bị cắt là C–O cạnh C=O: O cũ ở lại với glycerol và nhận H, nhóm còn lại nhận O–Na.
let mode=Q.get('che-do')==='tinh-tan'?'tan':'cat',p=[0,0,0],chay=[0,0,0],t=0,lac=Q.has('l')?+Q.get('l'):-1,hit=[];for(let i=0;i<(+Q.get('n')||0);i++)p[i]=chay[i]=1;
(Q.get('q')||'').split(',').forEach((v,i)=>{if(v)p[i]=+v,chay[i]=1});
seg('',[['cat','Cắt bằng NaOH'],['tan','Dầu ăn tan ở đâu?']],mode,v=>{mode=v;hien();info()});
const b1=button('Thêm 1 NaOH',()=>cat(chay.indexOf(0)),true),b2=button('Lắc hai ống',()=>{lac=0;running||$('pause').click();info()},true);
button('Làm lại',()=>{p=[0,0,0];chay=[0,0,0];lac=-1;info()});
const hien=()=>{b1.style.display=mode==='cat'?'':'none';b2.style.display=mode==='tan'?'':'none'};hien();
function cat(i){if(i<0||chay[i])return;chay[i]=1;running||$('pause').click();info()}
function info(){const n=chay.reduce((a,b)=>a+b),x=p.filter(q=>q>=1).length;b1.disabled=n===3;
 if(mode==='tan')return say(lac<0?'<p><b>Vừa nhỏ dầu ăn vào nước và vào xăng.</b> Đoán xem sau khi lắc, ống nào còn hai lớp?</p>':lac<2?'<p>Đang lắc.</p>':lac<7?'<p>Dừng lắc. Chờ xem chất lỏng trong hai ống thay đổi thế nào.</p>':'<p><b>Trong nước:</b> dầu tách ra và nổi lên, vì chất béo không tan trong nước và nhẹ hơn nước.</p><p><b>Trong xăng:</b> dầu tan hết, chỉ còn một lớp.</p>');
 say(x===3?'<p><b>3 NaOH cắt 3 liên kết ester</b>, được 3 phân tử muối (xà phòng) và 1 glycerol.</p><span class="eq">(RCOO)₃C₃H₅ + 3NaOH → 3RCOONa + C₃H₅(OH)₃</span>':x?`<p>Đã dùng <b>${x} NaOH</b>, được <b>${x} muối RCOONa</b>. Phân tử còn ${3-x} liên kết ester.</p>`:n?'<p>Liên kết ester bị cắt: một phần nhận O–Na, phần kia nhận H.</p>':'<p><b>Phân tử chất béo có 3 liên kết ester (khoanh cam).</b> Cần mấy phân tử NaOH để cắt hết? Dự đoán rồi thêm từng phân tử.</p>')}info();
function ve(W,H,dt){const u=Math.min(W/10.6,H*.135,56),x0=Math.max(u*.9,W/2-u*6.2),row=H/3,r=u*.36,lw=Math.max(3,u*.07),gx=x0;hit=[];
 const gr=(x,y,s,c)=>{const w=u*1.02,h=u*.68;box(x-w/2,y-h/2,w,h,h/2,c||'#4b5563','#1f2937',1.3);T(s,x,y+1,{s:15,w:700,c:'#fff'})};
 line([[gx,row*.5],[gx,row*2.5]],'#334155',lw+1);const xong=p.every(q=>q>=1);
 for(let i=0;i<3;i++){if(chay[i]&&p[i]<1){const o=p[i];p[i]=Math.min(1,p[i]+dt/3.2);if(o<1&&p[i]>=1)info()}const q=p[i],y=row*(i+.5),k=ease(clamp(q/.45,0,1)),m=ease(clamp((q-.4)/.5,0,1)),J=Math.sin(t*2+i*2)*1.5;
  const d=m*u*1.85,O=[gx+u*1.15,y],C=[gx+u*2.25+d,y+J*(m+.2)],O2=[C[0],C[1]-u*.82],te=Math.min(gx+u*7.3+d,W-8),n=15,st=(Math.min(gx+u*7.3,W-u*2.9-8)-gx-u*2.8)/n,P=[[C[0],C[1]]];for(let j=1;j<=n;j++)P.push([C[0]+u*.5+st*j*(innerWidth<480?1-.28*m:1),C[1]+(j%2?1:-1)*u*.14+Math.sin(t*1.4+j*.5+i)*1.4]);
  // NaOH bay từ mép phải, lượn phía dưới mạch carbon và quay lại để H hướng về glycerol; rồi ba nguyên tử về chỗ mới
  const sx=W-u*1.6,ok=ease(clamp(k*2.6,0,1)),f=Math.PI*ok,ox=lerp(sx,gx+u*1.95,k),oy=lerp(y,y+u*.86,ok),mv=(a,b)=>[lerp(a[0],b[0],m),lerp(a[1],b[1],m)],
   no=mv([ox,oy],[C[0]-u*1.02,C[1]]),na=mv([ox-Math.cos(f)*u*.74,oy-Math.sin(f)*u*.3],[C[0]-u*1.02,C[1]+u*.82]),h=mv([ox+Math.cos(f)*u*.64,oy+Math.sin(f)*u*.3],[gx+u*1.9,y]);
  line([[gx,y],O],'#334155',lw);g.globalAlpha=1-clamp(m*3,0,1);line([O,C],'#334155',lw);g.globalAlpha=1;line(P,'#b7791f',Math.max(3.5,u*.085));hhLk(C,O2,2,lw,'#334155',u*.17);
  line([na,no],'#334155',lw);g.globalAlpha=1-clamp(m*3,0,1);line([no,h],'#334155',lw);g.globalAlpha=clamp(m*3-2,0,1);line([no,C],'#dc2626',lw);line([O,h],'#dc2626',lw);g.globalAlpha=1;
  if(!chay[i]){const mx=(O[0]+C[0])/2;g.beginPath();g.ellipse(mx,y,u*.42,u*.52,0,0,TAU);g.strokeStyle='#f59e0b';g.lineWidth=2.6;g.setLineDash([5,4]);g.stroke();g.setLineDash([]);hit.push([mx,y,i])}
  gr(gx,y,['CH₂','CH','CH₂'][i]);hhNt(...O,r,'O');hhNt(...C,r*1.04,'C');hhNt(...O2,r*.94,'O');hhNt(...no,r*.94,'O');hhNt(...na,r*1.05,'Na');hhNt(...h,r*.66,'H');
  if(!i&&!chay[0])T('mạch carbon dài (R)',(C[0]+P[n][0])/2+u*.3,y-u*.5,{s:13,w:600,c:'#8a5a12'});
  if(m>.95){T('muối natri',P[8][0],y-u*.52,{s:13,w:700,c:K.vio})}}
 if(xong)T('glycerol',gx+u*.2,row*2.5+u*.66,{s:13,w:700,c:K.ink})}
function tan(W,H,dt){const o=lac;if(lac>=0){lac+=dt;for(const v of[2,7])if(o<v&&lac>=v)info()}const w=Math.min(W*.2,H*.26,92),top=H*.07,h=H*.78,rung=lac>=0&&lac<2?Math.sin(lac*26)*w*.1:0,s=lac<0?1:lac<2?0:ease(clamp((lac-2)/5,0,1));
 ['Nước','Xăng'].forEach((n,i)=>{const x=W*(i?.7:.3)+rung,A=[225,178,40],oil='#e8b93a';hhOng(x,top,w,h,.62,i?(lac<0?'#fdf3e0':`rgb(250,${Math.round(lerp(222,226,s))},150)`):'#cfe5f8',(Y,Yb)=>{const L=(Yb-Y)*.2;
   if(!i){const k=lac<0?1:s;g.fillStyle=oil;g.fillRect(x-w,Y,w*2,L*k);line([[x-w,Y+L*k],[x+w,Y+L*k]],'#b7861a',1.4);if(k<1)for(let j=0;j<46;j++){const y0=lerp(Y+8,Yb-w*.2,nhNg(j)),y=lerp(y0,Y,clamp(s*1.7-nhNg(j+90)*.6,0,1));if(y>Y+L*k-2)ball(x+(nhNg(j+30)-.5)*w*.84,y,w*(.035+.05*nhNg(j+60)),oil,'','','#b7861a')}}
   else if(lac<0){const b=Yb-L*1.35;g.fillStyle=oil;g.fillRect(x-w,b,w*2,H);line([[x-w,b],[x+w,b]],'#b7861a',1.4)}});
  T(n+' + dầu ăn',x-rung,H-16,{s:15,w:700});const tx=x-rung+w/2+(W<480?5:14),Yt=top+h*.38;if(lac<0||s>.95){if(!i){T('dầu',tx,Yt+h*.06,{a:'left',s:13,w:600,c:'#92650e'});T('nước',tx,Yt+h*.36,{a:'left',s:13,w:600,c:K.blue})}else if(lac<0){T('xăng',tx,Yt+h*.2,{a:'left',s:13,w:600,c:K.mut});T('dầu',tx,Yt+h*.53,{a:'left',s:13,w:600,c:'#92650e'})}else{T('một',tx,Yt+h*.26,{a:'left',s:13,w:600,c:'#92650e'});T('lớp',tx,Yt+h*.26+16,{a:'left',s:13,w:600,c:'#92650e'})}}})}
start((W,H,dt)=>{t+=dt;mode==='cat'?ve(W,H,dt):tan(W,H,dt)});
$('stage').firstElementChild.addEventListener('click',e=>{if(mode!=='cat')return;for(const[x,y,i]of hit)if(Math.hypot(x-e.offsetX,y-e.offsetY)<32)return cat(i)});
