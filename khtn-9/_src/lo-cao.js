/*{"title":"Bên trong lò cao luyện gang","height":600,"out":92,"label":"Lò cao cắt dọc: quặng sắt, than cốc, đá vôi đi xuống; khí nóng đi lên; gang lỏng và xỉ ở đáy"}*/
// ?vung=1..5, ?bo=voi|coc|quang (bỏ bớt nguyên liệu), ?t=giây đã chạy
const V=[
 ['Khí CO lấy oxygen của quặng','3CO + Fe₂O₃ → 2Fe + 3CO₂','CO từ dưới bay lên gặp quặng đang đi xuống, tạo thành sắt.',.36],
 ['Đá vôi tạo xỉ','CaCO₃ → CaO + CO₂;  CaO + SiO₂ → CaSiO₃','CaO kết hợp với cát (SiO₂) lẫn trong quặng thành xỉ lỏng.',.52],
 ['Tạo ra khí CO','C + CO₂ → 2CO','CO₂ gặp than cốc nóng đỏ biến thành CO.',.66],
 ['Than cốc cháy','C + O₂ → CO₂','Không khí nóng thổi vào đốt than cốc. Đây là chỗ nóng nhất trong lò.',.79],
 ['Gang lỏng và xỉ','','Sắt lỏng hoà tan một ít carbon thành gang. Xỉ nhẹ hơn nên nổi lên trên.',.93]];
let z=(+Q.get('vung')||0)-1,co={quang:1,coc:1,voi:1},t=0,gang=.25,xi=.2,heat=1,thao=0,msg='',P=[],next=0;if(Q.get('bo'))co[Q.get('bo')]=0;
const CHU=['coc','quang','coc','quang','voi'],MAU={quang:'#a8452c',coc:'#1f2430',voi:'#e9e5d8'},TEN={quang:'Quặng sắt',coc:'Than cốc',voi:'Đá vôi'};
const nap=()=>{const k=CHU[next++%5];return co[k]?k:null};
for(let i=0;i<110;i++)P.push({s:1-i/110,u:nhNg(i)*2-1,k:nap(),r:nhNg(i+200),id:i});
const w=document.createElement('div');w.className='seg';for(const k in TEN){const b=document.createElement('button');b.type='button';b.textContent=TEN[k];b.onclick=()=>{co[k]^=1;msg='';b.setAttribute('aria-pressed',!!co[k]);z=-1;vs.set(-1);info()};b.setAttribute('aria-pressed',!!co[k]);w.append(b)}field('Nguyên liệu thả vào (bấm để bỏ bớt)',w);
const vs=seg('Xem phản ứng ở vùng',[1,2,3,4,5].map(i=>[i-1,''+i]),z,v=>{z=v;msg='';info()});
button('Tháo gang, xỉ',()=>{if(thao>0)return;if(gang<.05&&xi<.05)msg='<p>Chưa có gang và xỉ để tháo.</p>';else{thao=1;msg='<p><b>Xỉ</b> chảy ra cửa trên, dùng làm vật liệu xây dựng. <b>Gang</b> chảy ra cửa dưới, dùng để đúc hoặc luyện thép.</p>'}z=-1;vs.set(-1);info()});
function info(){if(z>=0){const v=V[z];say(`<p><b>${z+1}. ${v[0]}.</b> ${v[2]}</p>${v[1].split(';  ').map(e=>`<span class="eq">${e}</span>`).join(' &nbsp; ')}`)}
 else if(msg)say(msg);
 else if(!co.coc)say('<p><b>Thiếu than cốc:</b> lò nguội dần và không có khí CO, nên quặng không biến thành sắt.</p>');
 else if(!co.quang)say('<p><b>Thiếu quặng sắt:</b> than vẫn cháy nhưng không có gang.</p>');
 else if(!co.voi)say('<p><b>Thiếu đá vôi:</b> cát (SiO₂) trong quặng không thành xỉ lỏng để tách ra, đọng lại trong lò.</p>');
 else say('<p><b>Chất rắn đi xuống, khí đi lên.</b> Bấm các vùng từ 4 ngược lên 1 để theo một nguyên tử carbon trong than cốc.</p>')}info();
const wr=y=>{const A=[[.1,.5],[.6,1],[.7,1],[.82,.74],[1,.74]];for(let i=1;i<A.length;i++)if(y<=A[i][0]){const k=clamp((y-A[i-1][0])/(A[i][0]-A[i-1][0]),0,1);return lerp(A[i-1][1],A[i][1],k)}return .74};
let geo={cx:0,R:0,Y:y=>y},cat=0;
const buoc=dt=>{t+=dt;heat+=((co.coc?1:.12)-heat)*(1-Math.exp(-dt*.45));cat=clamp(cat+(co.voi||!co.quang?-dt*.1:dt*.05),0,1);
 for(const p of P){p.s+=dt*.045;if(p.s>1){if(p.k==='quang'&&heat>.5&&thao<=0)gang=Math.min(1,gang+.012);if(p.k==='voi'&&co.quang&&heat>.5&&thao<=0)xi=Math.min(1,xi+.02);p.s-=1;p.k=nap();p.u=Math.random()*2-1}}
 if(thao>0){thao-=dt/3.5;gang=Math.max(0,gang-dt*.35);xi=Math.max(0,xi-dt*.35)}};
for(let i=0;i<(+Q.get('t')||0)*20;i++)buoc(.05);if(Q.get('thao')){thao=1}
start((W,H,dt)=>{buoc(dt);const cx=W/2,R=Math.min(W*.27,H*.33),top=6,Y=y=>top+y*(H-top-6);geo={cx,R,Y};const nar=W<480;
 const path=()=>{g.beginPath();const a=[];for(const y of[.1,.6,.7,.82,1])a.push([cx-R*wr(y),Y(y)]);for(const y of[1,.82,.7,.6,.1])a.push([cx+R*wr(y),Y(y)]);a.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p))};
 // vỏ lò
 path();g.closePath();g.lineWidth=Math.max(16,22*U);g.lineJoin='round';g.strokeStyle='#7b4a35';g.stroke();g.lineWidth=Math.max(11,16*U);g.strokeStyle='#c07a55';g.stroke();g.save();path();g.closePath();g.clip();
 const gr=g.createLinearGradient(0,Y(.1),0,Y(1)),hm=(a,b)=>{const f=i=>Math.round(lerp(b[i],a[i],heat));return`rgb(${f(0)},${f(1)},${f(2)})`};
 gr.addColorStop(0,hm([92,82,84],[86,84,88]));gr.addColorStop(.35,hm([150,72,48],[90,86,88]));gr.addColorStop(.62,hm([226,106,36],[94,86,84]));gr.addColorStop(.78,hm([255,214,96],[110,84,74]));gr.addColorStop(1,hm([248,150,50],[100,80,74]));g.fillStyle=gr;g.fillRect(0,0,W,H);
 // khí đi lên
 if(heat>.3)for(let i=0;i<54;i++){const s=(t*.2*(.8+.4*nhNg(i))+nhNg(i+7))%1,y=lerp(.8,.1,s),x=cx+(nhNg(i+31)*1.7-.85)*R*wr(y)*(s<.12?1:.95)+Math.sin(t*2+i)*3,CO=y<.7&&!(y<.45&&i%2);g.globalAlpha=.85*heat;ball(x,Y(y),Math.max(2.2,2.8*U),CO?'#c4b5fd':'#e5e7eb','','',CO?'#5b21b6':'#475569');g.globalAlpha=1}
 // nguyên liệu rắn
 for(const p of P){if(!p.k)continue;const y=lerp(.08,.84,p.s),x=cx+p.u*.9*R*wr(y),r=Math.max(3.6,5.6*U)*(.8+.5*p.r);let c=MAU[p.k],R0=r;
  if(p.k==='coc')R0=r*clamp((1.0-p.s)/.2,.2,1);
  if(p.k==='quang'&&heat>.5){const f=clamp((p.s-.3)/.35,0,1);c=f<.5?'#a8452c':f<1?'#7d7470':'#5b6270';if(p.s>.78){g.beginPath();g.ellipse(x,Y(y),r*.5,r*.9,0,0,TAU);g.fillStyle='#fff2b3';g.fill();g.strokeStyle='#b45309';g.lineWidth=1;g.stroke();continue}}
  if(p.k==='voi'&&heat>.5&&p.s>.75){g.beginPath();g.ellipse(x,Y(y),r*.5,r*.8,0,0,TAU);g.fillStyle='#b9c48a';g.fill();g.strokeStyle='#5d6b2f';g.lineWidth=1;g.stroke();continue}
  if(p.k==='coc'||p.k==='quang'){g.beginPath();for(let q=0;q<6;q++){const a=q/6*TAU+p.r*6,m=R0*(.8+.35*nhNg(q+p.id));q?g.lineTo(x+Math.cos(a)*m,Y(y)+Math.sin(a)*m):g.moveTo(x+Math.cos(a)*m,Y(y)+Math.sin(a)*m)}g.closePath();g.fillStyle=c;g.fill();g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=.8;g.stroke()}else ball(x,Y(y),R0*.9,c,'','','#57534e')}
 // gang và xỉ
 const gy=Y(1-.075*gang-.004),xy=gy-(Y(.055)-Y(0))*xi;g.fillStyle='#93a05a';g.fillRect(0,xy,W,gy-xy);g.fillStyle=heat>.5?'#ff7a1a':'#a14a1c';g.fillRect(0,gy,W,H);if(cat>.05)for(let i=0;i<40*cat;i++)ball(cx+(nhNg(i)*1.8-.9)*R*.74,xy-3-nhNg(i+3)*8,2.4,'#e7c98b','','','#92703a');
 if(z>=0){const a=[[.1,.45],[.45,.59],[.59,.725],[.725,.85],[.85,1]][z];g.fillStyle='rgba(15,23,42,.42)';g.fillRect(0,0,W,Y(a[0]));g.fillRect(0,Y(a[1]),W,H);g.strokeStyle='#fff';g.lineWidth=2;g.setLineDash([6,4]);g.beginPath();g.moveTo(0,Y(a[0]));g.lineTo(W,Y(a[0]));g.moveTo(0,Y(a[1]));g.lineTo(W,Y(a[1]));g.stroke();g.setLineDash([])}
 g.restore();
 // miệng lò: phễu
 const m=R*.5,e=Math.max(8,11*U);box(cx-m-e,Y(.1)-e,2*m+2*e,e,2,'#94a3b8','#475569',1.2);line([[cx-m*1.15,Y(0)],[cx-m*.55,Y(.1)-e]],'#475569',4);line([[cx+m*1.15,Y(0)],[cx+m*.55,Y(.1)-e]],'#475569',4);
 let j=0;for(const k in co)if(co[k]){for(let q=0;q<3;q++){const s=(t*.55+q/3+j*.13)%1;ball(cx+(j-1)*m*.45+(q-1)*4,lerp(Y(0)-4,Y(.1)-2,s),Math.max(3,4*U),MAU[k],'','','#57534e')}j++}
 // ống khí lò, cửa gió, cửa tháo
 const ex=cx+R*wr(.16)+e*.4,s=nar?12:14,lx=cx-R-e-(nar?4:20),rx=cx+R+e+(nar?4:20),pipe=(x1,y1,x2,y2)=>{line([[x1,y1],[x2,y2]],'#475569',e*1.35);line([[x1,y1],[x2,y2]],'#cbd5e1',e*.95)};
 pipe(ex,Y(.17),ex+R*.5,Y(.1));if(heat>.3)arrow(ex+R*.5+4,Y(.1)-3,ex+R*.5+26,Y(.1)-13,'#64748b',2.2);T('Khí thải',ex+R*.5+(nar?14:34),Y(.1)+(nar?27:0),{a:nar?'center':'left',s,w:600});
 const tx=R*wr(.79);for(const d of[-1,1]){pipe(cx+d*(tx-2),Y(.79),cx+d*(tx+R*.42),Y(.765));arrow(cx+d*(tx+R*.42+24),Y(.765)-2,cx+d*(tx+R*.42+5),Y(.765),'#dc2626',2.4)}
 const bx=R*.74+e*.6;pipe(cx-bx+4,Y(.925),cx-bx-R*.26,Y(.935));pipe(cx+bx-4,Y(.965),cx+bx+R*.26,Y(.975));
 if(thao>0){const a=clamp(thao*4,0,1);g.globalAlpha=a;line([[cx-bx-R*.27,Y(.936)],[cx-bx-R*.31,Y(.94)],[cx-bx-R*.36,H]],'#93a05a',6);line([[cx+bx+R*.27,Y(.976)],[cx+bx+R*.31,Y(.98)],[cx+bx+R*.36,H]],'#ff7a1a',6);g.globalAlpha=1}
 if(nar){T('Không khí',4,Y(.765)-30,{a:'left',s,w:600,c:'#b91c1c'});T('nóng',4,Y(.765)-15,{a:'left',s,w:600,c:'#b91c1c'});T('Xỉ',cx-bx-R*.44,Y(.93),{a:'right',s,w:700,c:'#5d6b2f'});T('Gang',cx+bx+R*.44,Y(.965),{a:'left',s,w:700,c:'#c2410c'})}
 else{T('Không khí nóng',cx-tx-R*.42-32,Y(.765),{a:'right',s,w:600,c:'#b91c1c'});T('Không khí nóng',cx+tx+R*.42+32,Y(.765),{a:'left',s,w:600,c:'#b91c1c'});T('Cửa tháo xỉ',cx-bx-R*.46,Y(.935),{a:'right',s,w:700,c:'#5d6b2f'});T('Cửa tháo gang',cx+bx+R*.46,Y(.965),{a:'left',s,w:700,c:'#c2410c'})}
 // chú giải
 const lgx=nar?4:W*.02,lg=[[MAU.quang,'quặng sắt'],[MAU.coc,'than cốc'],[MAU.voi,'đá vôi'],['#c4b5fd','khí CO'],['#e5e7eb','khí CO₂']];lg.forEach(([c,n],i)=>{const y=Y(.05)+i*(nar?16:20);ball(lgx+6,y,5,c,'','','#475569');T(n,lgx+16,y,{a:'left',s:13})});
 V.forEach((v,i)=>{const y=Y(i===4?.9:v[3]);ball(cx,y,Math.max(10,12*U),i===z?'#1d4ed8':'#fff',''+(i+1),i===z?'#fff':'#1d4ed8','#1d4ed8')});
 if(!nar){const x=cx+R+e+52;['400–900 °C','khoảng 1000 °C','1000–1500 °C','tới 2000 °C'].forEach((s,i)=>{if(i<3)T(s,x,Y(V[i][3]),{a:'left',s:13,c:K.mut})})}
});
$('stage').firstElementChild.addEventListener('click',e=>{const{cx,R,Y}=geo;if(Math.abs(e.offsetX-cx)>R)return;const y=e.offsetY;z=[.45,.59,.725,.85,1.1].findIndex(q=>y<Y(q));vs.set(z);info()});
