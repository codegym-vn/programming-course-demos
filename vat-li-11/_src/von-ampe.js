/*{"title":"Đường đặc trưng vôn – ampe","height":600,"out":66,"label":"Mạch đo gồm nguồn chỉnh được, ampe kế, vôn kế và linh kiện; các điểm đo hiện trên đồ thị I theo U"}*/
// ?lk=r1|r2|den|ntc ; U (V), T (°C) ; do=1 ghi sẵn các điểm
const show=(e,on)=>(e.closest('.f')||e).style.display=on?'':'none',half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 130px');
const LK={r1:['Điện trở R₁','#2563eb'],r2:['Điện trở R₂','#15803d'],den:['Đèn sợi đốt 12 V','#b45309'],ntc:['Điện trở nhiệt NTC','#7c3aed']};
let lk=Q.get('lk')||'r1',U0=+(Q.get('U')||4),Tn=+(Q.get('T')||20),P=[];const R=rng(3);
// dây tóc vonfram: R ~ T^1,2 ; công suất toả ~ T^4 - T0^4 ; 12 V – 5 W ở 2500 K
const T0=293,Th=2500,Rh=28.8,Rt=T=>Rh*(T/Th)**1.2;function Rden(U){let a=T0,b=3000;for(let i=0;i<50;i++){const T=(a+b)/2,pt=U*U/Rt(T),pr=5*(T**4-T0**4)/(Th**4-T0**4);pt>pr?a=T:b=T}return Rt(a)}
const Rntc=t=>1000*Math.exp(3500*(1/(t+273.15)-1/298.15)),RR=(k,U,t)=>k==='r1'?20:k==='r2'?50:k==='den'?Rden(U):Rntc(t),I=(k,U,t)=>U/RR(k,U,t);
select('Linh kiện',Object.keys(LK).map(k=>[k,LK[k][0]]),lk,k=>{lk=k;ui()});
const rU=range('U của nguồn',0,12,.5,U0,v=>vn(v,1)+' V',v=>U0=v),rT=range('Nhiệt độ nước',10,80,10,Tn,v=>v+' °C',v=>Tn=v);half(rU,rT);
const ghi=()=>{P=P.filter(p=>!(p.k===lk&&Math.abs(p.U0-U0)<.01&&(lk!=='ntc'||p.T===Tn)));P.push({k:lk,U0,U:U0,I:I(lk,U0,Tn)*(1+(R()-.5)*.024),T:Tn})};
button('Ghi điểm',ghi,true);button('Xoá điểm',()=>P=P.filter(p=>lk==='ntc'?p.k!=='ntc':p.k==='ntc'));
function ui(){show(rT,lk==='ntc');rU.max=lk==='ntc'?6:12;U0=Math.min(U0,+rU.max);rU.put(U0)}ui();
const may=(x,y,r,t,so,c)=>{ball(x,y,r,'#fff','','',c);g.beginPath();g.arc(x,y+r*.25,r*.72,Math.PI*1.2,Math.PI*1.8);g.strokeStyle='#94a3b8';g.lineWidth=1.6;g.stroke();T(t,x,y+r*.12,{s:16,w:700,c});T(so,x,y+r+11,{s:14,w:700,halo:true})};
const mT=t=>`hsl(${lerp(215,5,(t-10)/70)} 70% 48%)`;
start((W,H)=>{const w=W>560,cw=w?W*.45:W,ch=w?H:H*.5,n=lk==='ntc',i=I(lk,U0,Tn),xa=w?38:30,xb=cw-(w?42:34),y1=24,y2=ch*(w?.52:.53),y3=ch-(w?58:34),xm=(xa+xb)/2,so=n?vn(i*1e3,1)+' mA':vn(i,3)+' A';
  // dây và nguồn
  line([[xm,y1],[xa,y1],[xa,y2],[xb,y2],[xb,y1],[xm,y1]],K.line,2.2);line([[xm-62,y2],[xm-62,y3],[xm+62,y3],[xm+62,y2]],K.line,2);ball(xm-62,y2,3.5,K.line);ball(xm+62,y2,3.5,K.line);
  box(xm-64,4,128,42,6,'#e2e8f0','#475569',1.6);box(xm-32,10,52,20,3,'#0f172a');T(vn(U0,1)+' V',xm-6,20.5,{s:14,min:13,w:700,c:'#86efac'});ball(xm+40,21,9,'#475569');const q=-2.3+U0/12*4.6;line([[xm+40,21],[xm+40+Math.sin(q)*8,21-Math.cos(q)*8]],'#fff',2);T('+',xm-53,14,{s:15,w:800,c:K.red});T('−',xm+57,14,{s:15,w:800,c:K.blue});T('nguồn chỉnh được',xm,38,{s:11,min:10,c:K.mut});
  may(xa+3,(y1+y2)/2-2,18,'A',so,K.org);may(xm,y3,18,'V',vn(U0,1)+' V',K.blue);
  // linh kiện
  if(lk==='den'){const b=clamp((U0/12)**1.6,0,1),r=w?22:18;if(b>.02){const gr=g.createRadialGradient(xm,y2,r*.4,xm,y2,r*3);gr.addColorStop(0,`rgba(251,191,36,${.8*b})`);gr.addColorStop(1,'rgba(251,191,36,0)');g.fillStyle=gr;g.beginPath();g.arc(xm,y2,r*3,0,TAU);g.fill()}ball(xm,y2,r,`rgb(${lerp(241,254,b)},${lerp(245,224,b)},${lerp(249,71,b)})`,'','','#475569');const p=[];for(let j=0;j<=8;j++)p.push([xm+(j-4)*r*.17,y2+(j%2?-1:1)*r*.22*(j&&j<8?1:0)]);line([[xm-r,y2],p[0]],'#78716c',1.6);line([[xm+r,y2],p[8]],'#78716c',1.6);line(p,b>.02?'#ea580c':'#78716c',2)}
  else if(n){const bh=w?84:66,bw=92,by=y2-bh*.62;g.beginPath();g.roundRect(xm-bw/2+2,by+bh*.28,bw-4,bh*.72-2,[0,0,8,8]);g.fillStyle=mT(Tn).replace(')',' / .25)');g.fill();line([[xm-bw/2-4,by],[xm-bw/2,by+4],[xm-bw/2,by+bh-6],[xm-bw/2+6,by+bh],[xm+bw/2-6,by+bh],[xm+bw/2,by+bh-6],[xm+bw/2,by+4],[xm+bw/2+4,by]],'#64748b',2);ball(xm,y2,10,'#15803d','','','#14532d');T('NTC',xm,y2+(w?19:16),{s:12,min:11,w:700,c:'#14532d'});
    const tx=xm+30,ty=by-8;box(tx-3.5,ty,7,bh*.78,3.5,'#fff','#64748b',1.3);ball(tx,ty+bh*.78,5,'#dc2626','','','#991b1b');line([[tx,ty+bh*.76],[tx,ty+bh*(.66-.55*(Tn-10)/70)]],'#dc2626',3);T(Tn+' °C',xm-16,by+bh*.12,{s:14,w:700,c:mT(Tn),halo:true})}
  else{box(xm-32,y2-10,64,20,9,'#f3e3c3','#8a6a35',1.6);['#b91c1c','#1f2937','#1f2937','#d4a017'].forEach((c,j)=>{if(lk==='r2'&&j===0)c='#15803d';box(xm-21+j*11+(j>2?5:0),y2-9.5,5,19,0,c)});T(lk==='r1'?'R₁':'R₂',xm,y2-22,{s:15,w:700})}
  // đồ thị
  const gx=w?cw+50:42,gy=w?34:ch+32,gw=W-gx-28,gh=H-gy-22,ax=axes(gx,gy,gw,gh,n?{x:[0,6,1],y:[0,40,10],xl:'U (V)',yl:'I (mA)'}:{x:[0,12,w?2:2],y:[0,.6,w?.1:.2],yd:1,xl:'U (V)',yl:'I (A)'}),m=n?1e3:1,Y=v=>ax.Y(v*m),gs={};
  for(const p of P)if((p.k==='ntc')===n)(gs[n?p.T:p.k]??=[]).push(p);const lab=[];
  for(const k in gs){const s=gs[k].sort((a,b)=>a.U-b.U),c=n?mT(+k):LK[k][1];if(s.filter(p=>p.U).length>=3){if(k==='den'){const v=[];for(let u=0;u<=s.at(-1).U+.01;u+=.25)v.push([ax.X(u),Y(I('den',u))]);line(v,c,2)}else{const a=s.reduce((z,p)=>z+p.U*p.I,0)/s.reduce((z,p)=>z+p.U*p.U,0),u=Math.min(n?6:12,(n?.04:.6)/a);line([[ax.X(0),Y(0)],[ax.X(u),Y(a*u)]],c,2)}}
    for(const p of s)ball(ax.X(p.U),Y(p.I),4.5,c);const e=s.at(-1);lab.push([ax.X(e.U),Y(e.I),n?k+' °C':({r1:'R₁',r2:'R₂',den:'đèn'})[k],c])}
  for(const[x,y,t,c]of lab)T(t,Math.min(x,gx+gw-14),y-13,{s:13,w:700,c,halo:true});
  g.beginPath();g.arc(ax.X(U0),Y(i),8,0,TAU);g.strokeStyle=n?mT(Tn):LK[lk][1];g.lineWidth=2;g.setLineDash([3,3]);g.stroke();g.setLineDash([]);
  const s=(gs[n?Tn:lk]||[]).filter(p=>p.U),du=s.length>=3,hai=(gs.r1||[]).length>2&&(gs.r2||[]).length>2,nt=Object.keys(gs).length;
  say(n?`<p>${du?`Ở ${Tn} °C, R = ${vn(Rntc(Tn)/10,0)}0 Ω. ${nt>1?'Nước càng nóng, điện trở NTC càng nhỏ nên đường I–U càng dốc.':'Đổi nhiệt độ nước rồi đo lại, đường I–U sẽ dốc hơn hay thoải hơn?'}`:'Giữ nguyên nhiệt độ nước, đổi U và ghi ít nhất 3 điểm. Sau đó đổi nhiệt độ rồi đo lại.'}</p>`
   :!du?`<p>Đổi U rồi bấm Ghi điểm, lấy ít nhất 3 điểm (đã có ${s.length}). ${lk==='den'?'Đoán xem các điểm của đèn có thẳng hàng không.':'Vòng tròn đứt là số đo hiện tại.'}</p>`
   :lk==='den'?`<p>Đường của đèn cong xuống: U tăng thì dây tóc nóng lên, điện trở tăng. Ở ${vn(s[0].U,1)} V, R ≈ ${vn(Rden(s[0].U),0)} Ω; ở ${vn(s.at(-1).U,1)} V, R ≈ ${vn(Rden(s.at(-1).U),0)} Ω.</p>`
   :`<p>Các điểm nằm trên đường thẳng qua gốc nên R = U/I ≈ ${lk==='r1'?20:50} Ω không đổi. ${hai?'R₁ có đường dốc hơn nên điện trở nhỏ hơn.':`Chọn ${lk==='r1'?'R₂':'R₁'} và đo để so sánh độ dốc.`}</p>`)
},{noPause:true});
if(Q.has('do')){const a=lk,b=U0,t=Tn;if(a==='ntc'){for(Tn of[20,50,80])for(U0 of[1,2,4,6])ghi()}else for(lk of['r1','r2','den'])for(U0 of[1,3,6,9,12])ghi();lk=a;U0=b;Tn=t}
