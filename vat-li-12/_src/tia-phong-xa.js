/*{"title":"Tia phóng xạ","height":600,"out":66,"label":"Các tia alpha, beta, gamma đi qua vật chắn hoặc qua điện trường; người làm việc cạnh nguồn phóng xạ với máy đo liều"}*/
// ?che-do=chan|dien|an-toan ; v=0..3 vật chắn ; cm: bề dày chì ; cuc=1|-1 ; E=0..10 ; d, c, ph (an toàn)
// gamma 0,66 MeV (Cs-137): chì 0,65 cm giảm một nửa, nhôm hệ số 0,2 /cm. beta năng lượng cực đại 2,3 MeV, alpha 5 MeV.
const show=(e,on)=>(e.closest('.f')||e).style.display=on?'':'none',half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 130px');
const MU=Math.LN2/.65,qua=(v,cm)=>[[1,1,1],[0,.95,1],[0,0,Math.exp(-.1)],[0,0,Math.exp(-MU*cm)]][v],lieu=(d,c,ph)=>100*ph/10/d/d*Math.exp(-MU*c);
let che=['chan','dien','an-toan'].includes(Q.get('che-do'))?Q.get('che-do'):'chan',v=+(Q.get('v')||0),cm=+(Q.get('cm')||2),cuc=+(Q.get('cuc')||1),E=+(Q.get('E')||0),d=+(Q.get('d')||1),ch=+(Q.get('c')||0),ph=+(Q.get('ph')||10),t=+(Q.get('t')||3),Pt=[],nx=0;const rd=rng(7);
seg('Xem',[['chan','Vật chắn'],['dien','Điện trường'],['an-toan','An toàn']],che,x=>{che=x;ui()});
const sv=seg('Đặt vật chắn',[[0,'không'],[1,'giấy'],[2,'nhôm'],[3,'chì']],v,x=>{v=x;ui()}),rc=range('Bề dày chì',1,10,1,cm,x=>x+' cm',x=>cm=x);
const sc=seg('Bản phía trên',[[1,'dương'],[-1,'âm']],cuc,x=>cuc=x),rE=range('Điện trường',0,10,1,E,x=>x?x+'/10':'tắt',x=>E=x);
const rd1=range('Khoảng cách',1,6,.1,d,x=>vn(x,1)+' m',x=>d=x),rd2=range('Tấm chì dày',0,4,.5,ch,x=>x?vn(x,1)+' cm':'không có',x=>ch=x),rd3=range('Thời gian',1,30,1,ph,x=>x+' phút',x=>ph=x);half(rc,rE,rd1,rd2,rd3);
function ui(){show(sv,che==='chan');show(rc,che==='chan'&&v===3);for(const e of[sc,rE])show(e,che==='dien');for(const e of[rd1,rd2,rd3])show(e,che==='an-toan')}ui();
const C3=['#dc2626','#2563eb','#15803d'],TEN=['α','β⁻','γ'];
const hat=(k,x,y,r,a=0)=>{if(k===0){const q=r*.5;for(const[i,j,c]of[[-q,-q,'#ef4444'],[q,-q,'#94a3b8'],[-q,q,'#94a3b8'],[q,q,'#ef4444']])ball(x+i,y+j,q*1.15,c,'','','#334155')}else if(k===1)ball(x,y,r*.62,K.blue,'−','#fff','#1e3a8a');else if(k===3)ball(x,y,r*.62,'#f472b6','+','#831843','#831843');else{const p=[],c=Math.cos(a),s=Math.sin(a);for(let i=-14;i<=14;i++){const u=i*1.05,w=Math.sin(i*1.35)*4.2*Math.cos(i/14*1.5);p.push([x+u*c-w*s,y+u*s+w*c])}line(p,C3[2],2.1)}};
const toxa=(x,y,r)=>{ball(x,y,r,'#facc15','','','#1f2937');g.fillStyle='#1f2937';for(let i=0;i<3;i++){const a=-Math.PI/2+i*TAU/3+Math.PI;g.beginPath();g.moveTo(x+Math.cos(a-.5)*r*.25,y+Math.sin(a-.5)*r*.25);g.arc(x,y,r*.82,a-.5,a+.5);g.arc(x,y,r*.28,a+.5,a-.5,true);g.fill()}ball(x,y,r*.16,'#1f2937')};
function chan(W,H,dt){const w=W>560,x0=w?96:56,xb=W*(w?.5:.48),x1=W-(w?118:78),Y=[.2,.5,.8].map(k=>H*k),q=qua(v,cm),bd=[0,w?5:4,w?16:12,(w?12:9)+cm*(w?6:3.4)][v],xe=xb+bd;
  const moi=(k,x)=>({k,x,f:1,yy:(rd()-.5)*10}),buoc=w?46:40,vt=150*(W/700*.5+.5);
  if(!Pt.length)for(let k=0;k<3;k++)for(let x=x0+k*12;x<x1;x+=buoc)if(x<xb||rd()<q[k])Pt.push({...moi(k,x),o:x<xb?undefined:1}),nx=buoc;
  nx-=dt*vt;if(nx<=0&&dt){nx=buoc;for(let k=0;k<3;k++)Pt.push(moi(k,x0))}
  for(let k=0;k<3;k++){line([[x0,Y[k]],[x1,Y[k]]],'#eef2f7',w?26:22);box(x0-(w?84:50),Y[k]-(w?26:21),w?84:50,w?52:42,5,'#64748b','#334155',1.6);g.fillStyle='#f8fafc';g.fillRect(x0-(w?30:18),Y[k]-7,w?31:19,14);toxa(x0-(w?36:26),Y[k],w?14:10);T(TEN[k],x0-(w?66:42),Y[k]-(w?0:0),{s:w?22:16,min:13,c:'#fff',w:800})}
  if(v){const G1=['','#fdf6e3','#cbd5e1','#64748b'][v],o=w?14:9;g.beginPath();g.moveTo(xb,22);g.lineTo(xb+o,10);g.lineTo(xe+o,10);g.lineTo(xe+o,H-20);g.lineTo(xe,H-8);g.lineTo(xb,H-8);g.closePath();g.fillStyle=G1;g.fill();g.strokeStyle='#334155';g.lineWidth=1.4;g.stroke();line([[xe,H-8],[xe,22],[xb,22]],'#334155',1.2);line([[xe,22],[xe+o,10]],'#334155',1.2)}
  for(const p of Pt){if(p.o===undefined&&p.x>=xb){p.o=rd()<q[p.k];p.dung=xb+(p.k===0?3:p.k===1?bd*.5:clamp(-Math.log(1-rd()*.98)/MU*(w?6:3.4),3,Math.max(4,bd-3)))}if(p.o!==false||p.x<p.dung)p.x+=dt*vt;else{p.x=p.dung;p.f-=dt*2.2}const y=Y[p.k]+p.yy;if(p.f>0){g.globalAlpha=p.f;hat(p.k,p.x,y,w?11:9);if(p.f<1&&p.k<2){g.beginPath();g.arc(p.x,y,14*(1.2-p.f),0,TAU);g.strokeStyle='#f59e0b';g.lineWidth=2;g.stroke()}g.globalAlpha=1}}Pt=Pt.filter(p=>p.f>0&&p.x<x1);
  for(let k=0;k<3;k++){const n=q[k]*100,bx=x1,bw=W-x1-4,s=n===0?'0%':n>=1?vn(n,0)+'%':n<.1?'< 0,1%':vn(n,1)+'%';box(bx,Y[k]-(w?27:23),bw,w?54:46,7,'#1f2937','#0f172a',1.5);box(bx-7,Y[k]-10,8,20,3,'#94a3b8','#334155',1);T(s,bx+bw/2,Y[k]-(w?7:6),{s:20,min:15,w:750,c:n>50?'#86efac':n>0?'#fde68a':'#fca5a5'});T('đi qua',bx+bw/2,Y[k]+14,{s:12,c:'#cbd5e1'})}
  if(v)T(['','tờ giấy','nhôm 5 mm',`chì ${cm} cm`][v],xe+(w?22:13),(Y[0]+Y[1])/2,{s:14,w:650,a:'left',halo:true});
  say(`<p>${['Ba nguồn, ba loại tia (coi khoảng giữa là chân không). Chọn vật chắn <b>mỏng nhất</b> chặn được tia β⁻, và đoán trước tia nào còn đi qua.','<b>Giấy chặn hết α</b>: hạt α nặng, mang điện +2e, ion hoá rất mạnh nên mất hết năng lượng ngay trong tờ giấy.','<span class="ok">Nhôm 5 mm chặn được β⁻.</span> Tia γ không mang điện nên vẫn gần như qua hết.',`Chì chỉ làm <b>yếu dần</b> tia γ: cứ khoảng 0,65 cm chì thì còn một nửa. ${cm<5?'Tăng bề dày để γ giảm tiếp.':'Chì rất dày mới cản được gần hết.'}`][v]}</p>`)}
// lệch y = qEL²/(2pv): α 5 MeV có pv ≈ 10 MeV và q = 2e; β 1 MeV có pv ≈ 1,34 MeV và q = e
const LE=[[0,2/10],[1,-1/1.338],[2,0],[3,1/1.338]];
function dien(W,H,dt){t+=dt;const w=W>560,x0=w?116:70,x1=W*(w?.8:.76),cy=H/2,h=Math.min(H*.4,170),yt=cy-h,yb=cy+h,amp=h*.8/.7474*E/10;
  for(const[y,s]of[[yt,cuc],[yb,-cuc]]){box(x0,y-(y<cy?14:0),x1-x0,14,3,s>0?'#fecaca':'#bfdbfe','#475569',1.4);for(let x=x0+18;x<x1-8;x+=w?42:34)T(s>0?'+':'−',x,y+(y<cy?-7:7),{s:15,w:800,c:s>0?K.red:K.blue})}
  if(E){const n=w?8:5;for(let i=0;i<n;i++){const x=x0+(i+.5)/n*(x1-x0);cuc>0?arrow(x,yt+8,x,yb-8,'#ddd0fa',2):arrow(x,yb-8,x,yt+8,'#ddd0fa',2)}L('E',x0+(x1-x0)/n/2+14,cuc>0?yt+24:yb-22,{v:true,c:K.vio,s:17})}
  const ng=x1+(w?60:40),f=(a,x)=>x<x0?0:x<x1?a*((x-x0)/(x1-x0))**2:a*(1+2*(x-x1)/(x1-x0));
  for(const[k,a]of LE){const A=a*amp*cuc,c=k===3?'#db2777':C3[k],p=[];for(let x=x0-20;x<=ng;x+=6)p.push([x,cy+f(A,x)]);line(p,c,2,k===2?[7,5]:[]);if(E||k===2){const y=cy+f(A,ng);T(k===3?'β⁺':TEN[k],ng+14,clamp(y,12,H-12)+(E?0:0),{s:18,min:15,w:800,c})}}
  if(!E)T('α, β⁻, β⁺',ng+6,cy-22,{s:14,w:700,halo:true});
  for(const[k,a]of LE){const A=a*amp*cuc,n=(t*.32+k*.25)%1,x=lerp(x0-16,ng-22,n),y=cy+f(A,x);hat(k,x,y,11);if(E&&k!==2&&x>x0&&x<x1){const z=(k===0?60:30)*E/10;vec(x,y+Math.sign(A)*8,0,Math.sign(A)*z,K.red,'F',{gap:11,s:13})}}
  box(x0-(w?108:66),cy-24,w?92:50,48,5,'#64748b','#334155',1.6);g.fillStyle='#f8fafc';g.fillRect(x0-(w?46:34),cy-7,w?31:19,14);toxa(x0-(w?66:42),cy,w?15:12);
  say(E?`<p>Tia γ đi thẳng vì không mang điện. <b>α và β⁺</b> lệch về bản âm, <b>β⁻</b> lệch về bản dương. α lệch ít hơn dù lực lớn gấp đôi, vì hạt α nặng hơn nhiều.</p>`:`<p>Tăng cường độ điện trường rồi xem mỗi tia lệch về bản nào. Đoán trước: tia nào vẫn đi thẳng?</p>`)}
let hs=[];drags(()=>che==='an-toan'?hs:[]);
function antoan(W,H,dt){t+=dt;const w=W>560,gy=H-(w?42:40),x0=w?60:34,s=(W-x0-(w?60:38))/6,px=x0+d*s,L1=lieu(d,ch,ph),u=Math.min(1.7*s/121,(H-115)/121),cy=gy-72*u,xs=x0+clamp(d*s*.52,34,90*u);
  const bw=Math.min(W-30,w?420:300),bx=(W-bw)/2,by=w?38:32,m=14;ground(0,W,gy);
  for(let i=0;i<m*3;i++){const a=(i*2.399)%TAU,r=((t*.55+i*.137)%1)*Math.max(W*.9,300);const x=x0+Math.cos(a)*r,y=cy+Math.sin(a)*r;if(y>gy-6||x<-10||y<by+42)continue;const sau=ch&&x>xs&&Math.abs(y-cy-(0))<(70*u)*(x-x0)/(xs-x0);if(sau&&((i*.618)%1)>Math.exp(-MU*ch))continue;g.globalAlpha=.75;hat(2,x,y,8,a);g.globalAlpha=1}
  box(x0-20,cy+14*u,40,gy-cy-14*u,3,'#e2e8f0','#64748b',1.4);box(x0-15,cy-18*u,30,32*u,4,'#94a3b8','#334155',1.5);toxa(x0,cy-2*u,11*u);
  if(ch){const b=4+ch*4;box(xs-b/2,cy-64*u,b,gy-cy+64*u,2,'#475569','#1e293b',1.5);T('chì',xs,cy-64*u-11,{s:13,w:650,halo:true})}
  // người đeo máy đo liều
  const hx=px,hy=gy;line([[hx-6*u,hy],[hx-5*u,hy-44*u]],'#1e3a8a',9*u);line([[hx+7*u,hy],[hx+5*u,hy-44*u]],'#1e3a8a',9*u);box(hx-14*u,hy-92*u,28*u,52*u,8*u,'#f8fafc','#475569',1.5);line([[hx-12*u,hy-84*u],[hx-27*u,hy-62*u],[hx-30*u,hy-60*u]],'#e2e8f0',7*u);line([[hx+12*u,hy-84*u],[hx+21*u,hy-56*u]],'#e2e8f0',7*u);ball(hx,hy-106*u,12.5*u,'#f5c9a3');g.beginPath();g.arc(hx,hy-109*u,13*u,Math.PI,TAU);g.fillStyle='#facc15';g.fill();g.strokeStyle='#854d0e';g.lineWidth=1.2;g.stroke();line([[hx-16*u,hy-109*u],[hx+16*u,hy-109*u]],'#854d0e',2);box(hx-3*u,hy-82*u,11*u,15*u,2,L1<10?'#22c55e':L1<60?'#f59e0b':'#ef4444','#1f2937',1);
  line([[x0,gy+16],[px,gy+16]],K.ink,1.5);for(const x of[x0,px])line([[x,gy+11],[x,gy+21]],K.ink,1.5);T(vn(d,1)+' m',(x0+px)/2,gy+29,{s:14,w:650,halo:true});
  // thang liều
  T(`Liều nhận được: ${L1>=10?vn(L1,0):vn(L1,L1<1?2:1)}% so với mức chuẩn`,W/2,by-17,{s:15,min:13,w:700,halo:true});const gr=g.createLinearGradient(bx,0,bx+bw,0);gr.addColorStop(0,'#22c55e');gr.addColorStop(.5,'#facc15');gr.addColorStop(1,'#ef4444');box(bx,by,bw,13,6,gr,'#475569',1);const kx=bx+clamp((Math.log10(L1)+1)/4,0,1)*bw;ball(kx,by+6.5,9,'#fff','','','#1f2937');for(let i=0;i<=4;i++)T(['0,1%','1%','10%','100%','1000%'][i],bx+bw*i/4,by+25,{a:i===4?'right':'center',s:12,min:11,c:K.mut,halo:true});
  hs=[{x:hx,y:hy-60*u,r:50,on:x=>{d=Math.round(clamp((x-x0)/s,1,6)*10)/10;rd1.put(d)}}];
  const ly=[d>1&&`xa gấp ${vn(d,1)} lần nên liều giảm ${vn(d*d,1)} lần`.replace(/,0/g,''),ch&&'chì hút bớt tia γ',ph<10&&'ở gần nguồn ít thời gian hơn'].filter(Boolean);
  say(L1<1?`<p><span class="ok">Đạt: liều chỉ còn ${vn(L1,2)}%.</span> Ba cách giảm liều: đứng xa nguồn, có tấm chắn, rút ngắn thời gian.</p>`:`<p>Giảm liều xuống <b>dưới 1%</b>. Mức chuẩn 100%: đứng cách 1 m trong 10 phút, không có chì.${ly.length?' Đang có lợi: '+ly.join('; ')+'.':''}</p>`)}
start((W,H,dt)=>({chan,dien,'an-toan':antoan})[che](W,H,dt));
