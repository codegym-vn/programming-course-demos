/*{"title":"Bàn thử ống nghiệm","height":590,"out":88,"label":"Ống nghiệm chứa một chất, ống nhỏ giọt thêm chất thứ hai, hiện tượng xảy ra và sổ ghi kết quả"}*/
// ?che-do=acid | base | oxide | muoi (có tham số thì ẩn thanh chọn) ; a = chất trong ống ; b = chất nhỏ vào ; doan = 0.. ; t = 0..1 ; them=1 (sục thêm CO₂) ; so=1 (sổ ghi đầy, để chụp)
// Kết quả: [đáp án đúng, hiện tượng, phương trình, hình]. Hình: l màu dung dịch sau; b mức bọt khí; k màu kết tủa; s phần chất rắn còn lại; p màu lớp bám; g màu giấy
const XL='rgba(45,140,225,.6)',KM='rgba(205,228,244,.5)',HG='rgba(236,72,153,.62)',DO='#dc2626',XA='#2447c5',
CHAT={quy:['Giấy quỳ tím','quỳ tím','giay'],Mg:['Mg','Mg','kl','#d3d9e2'],Fe:['Fe','Fe','kl','#7b8087'],Cu:['Cu','Cu','kl','#c2693a'],pp:['Phenolphthalein','phenolphthalein','dd',KM],nao:['NaOH + phenolphthalein','NaOH (hồng)','dd',HG],cuoh:['Cu(OH)₂','Cu(OH)₂','bot','#4aa3e0'],
 CuO:['CuO','CuO','bot','#26262b'],MgO:['MgO','MgO','bot','#ffffff'],voi:['Nước vôi trong','Ca(OH)₂','dd',KM],dinh:['Đinh sắt','Fe','dinh','#7b8087'],BaCl2:['BaCl₂','BaCl₂','dd',KM],Na2CO3:['Na₂CO₃','Na₂CO₃','dd',KM],CuSO4:['CuSO₄','CuSO₄','dd',XL]},
KO='không có hiện tượng',
CD={acid:['Acid',['Sủi bọt khí','Đổi màu','Không có gì'],{
 quy:{'HCl':[1,'giấy quỳ hoá đỏ','',{g:DO}],'H₂SO₄ loãng':[1,'giấy quỳ hoá đỏ','',{g:DO}]},
 Mg:{'HCl':[0,'sủi bọt mạnh','Mg + 2HCl → MgCl₂ + H₂',{b:1,s:0}],'H₂SO₄ loãng':[0,'sủi bọt mạnh','Mg + H₂SO₄ → MgSO₄ + H₂',{b:1,s:0}]},
 Fe:{'HCl':[0,'sủi bọt chậm','Fe + 2HCl → FeCl₂ + H₂',{b:.35,s:.8,l:'rgba(205,232,214,.55)'}],'H₂SO₄ loãng':[0,'sủi bọt chậm','Fe + H₂SO₄ → FeSO₄ + H₂',{b:.35,s:.8,l:'rgba(205,232,214,.55)'}]},
 Cu:{'HCl':[2,KO,'',{}],'H₂SO₄ loãng':[2,KO,'',{}]}}],
base:['Base',['Đổi màu','Chất rắn tan','Không có gì'],{
 quy:{'NaOH':[0,'giấy quỳ hoá xanh','',{g:XA}],'HCl':[0,'giấy quỳ hoá đỏ','',{g:DO}]},
 pp:{'NaOH':[0,'hoá hồng','',{l:HG}],'HCl':[2,'vẫn không màu','',{}]},
 nao:{'HCl':[0,'mất màu hồng','NaOH + HCl → NaCl + H₂O',{l:KM}],'NaOH':[2,'vẫn màu hồng','',{}]},
 cuoh:{'HCl':[1,'tan, dung dịch xanh lam','Cu(OH)₂ + 2HCl → CuCl₂ + 2H₂O',{s:0,l:XL}],'NaOH':[2,'không tan','',{}]}}],
oxide:['Oxide',['Chất rắn tan','Vẩn đục','Không có gì'],{
 CuO:{'H₂SO₄ loãng':[0,'tan, dung dịch xanh lam','CuO + H₂SO₄ → CuSO₄ + H₂O',{s:0,l:XL}],'HCl':[0,'tan, dung dịch xanh lam','CuO + 2HCl → CuCl₂ + H₂O',{s:0,l:XL}],'NaOH':[2,'không tan','',{}]},
 MgO:{'H₂SO₄ loãng':[0,'tan, không màu','MgO + H₂SO₄ → MgSO₄ + H₂O',{s:0}],'HCl':[0,'tan, không màu','MgO + 2HCl → MgCl₂ + H₂O',{s:0}],'NaOH':[2,'không tan','',{}]},
 voi:{'Khí CO₂':[1,'vẩn đục trắng','Ca(OH)₂ + CO₂ → CaCO₃ + H₂O',{k:'#ffffff',b:.5}]}}],
muoi:['Muối',['Kết tủa','Có khí','Kim loại bám','Không'],{
 dinh:{'CuSO₄':[2,'đồng đỏ bám vào đinh','Fe + CuSO₄ → FeSO₄ + Cu',{p:'#b4532a',l:'rgba(150,205,215,.5)'}]},
 BaCl2:{'H₂SO₄ loãng':[0,'kết tủa trắng','BaCl₂ + H₂SO₄ → BaSO₄ + 2HCl',{k:'#ffffff'}],'Na₂SO₄':[0,'kết tủa trắng','BaCl₂ + Na₂SO₄ → BaSO₄ + 2NaCl',{k:'#ffffff'}],'NaNO₃':[3,KO,'',{}]},
 Na2CO3:{'CaCl₂':[0,'kết tủa trắng','Na₂CO₃ + CaCl₂ → CaCO₃ + 2NaCl',{k:'#ffffff'}],'HCl':[1,'sủi bọt khí','Na₂CO₃ + 2HCl → 2NaCl + CO₂ + H₂O',{b:1}]},
 CuSO4:{'NaOH':[0,'kết tủa xanh lam','CuSO₄ + 2NaOH → Cu(OH)₂ + Na₂SO₄',{k:'#4aa3e0',l:'rgba(205,228,244,.5)'}],'NaNO₃':[3,'vẫn xanh lam','',{}]}}]},
VI={acid:{0:'Nguyên tử kim loại thay thế nguyên tử H của acid, giải phóng khí H₂.',1:'Dung dịch acid làm quỳ tím hoá đỏ.',2:'Đồng không phản ứng với dung dịch acid này.'},
 base:{quyNaOH:'Dung dịch kiềm làm quỳ tím hoá xanh.',quyHCl:'Acid làm quỳ tím hoá đỏ, khác với base.',pp0:'Kiềm làm phenolphthalein từ không màu hoá hồng.',pp2:'Acid không làm đổi màu phenolphthalein.',nao0:'Acid trung hoà hết base nên màu hồng mất.',nao2:'Ống vẫn còn base nên màu không đổi.',cuoh1:'Base không tan cũng phản ứng với acid, tạo muối và nước.',cuoh2:'Cu(OH)₂ không phản ứng với dung dịch NaOH loãng.'},
 oxide:{0:'Oxide base phản ứng với acid, tạo muối và nước. Ống được lắc và đun nhẹ.',1:'Oxide acid phản ứng với base tạo muối CaCO₃ không tan.',2:'Oxide base không phản ứng với dung dịch kiềm.'},
 muoi:{0:'Một chất sản phẩm không tan nên tách ra thành kết tủa.',1:'Một sản phẩm là khí CO₂ nên thoát ra.',2:'Sắt đẩy đồng ra khỏi muối, đồng bám lên đinh.',3:'Không tạo được chất kết tủa hay chất khí nên phản ứng không xảy ra.'}};
const khoa=CD[Q.get('che-do')];let cd=khoa?Q.get('che-do'):'acid',a=Q.get('a')||Object.keys(CD[cd][2])[0],b=Q.get('b')||Object.keys(CD[cd][2][a])[0],doan=Q.has('doan')?+Q.get('doan'):-1,t=+(Q.get('t')||0),th=Q.get('them')==='1'?1:0,tt=th,tg=0,so={},ghi=0;
if(!khoa)seg('',Object.entries(CD).map(([k,v])=>[k,v[0]]),cd,v=>{cd=v;a=Object.keys(CD[cd][2])[0];so={};napA();napB()});
const sa=select('Trong ống',[],'',v=>{a=v;napB()}),sb=select('Nhỏ vào',[],'',v=>{b=v;moi()});sa.style.width=sb.style.width='100%';sa.parentNode.style.flex='1 1 140px';sb.parentNode.style.flex='1 1 120px';
let sd=null;const bt=button('Sục thêm CO₂',()=>{th=1;nut()});
const R=()=>CD[cd][2][a][b];
function napA(){sa.replaceChildren(...Object.keys(CD[cd][2]).map(k=>new Option(CHAT[k][0],k,false,k===a)));if(sd)sd.box.remove();sd=seg('Đoán hiện tượng để bắt đầu thử',CD[cd][1].map((x,i)=>[i,x]),doan,v=>{doan=v;t=0;th=tt=0;ghi=0;nut()});ctl.insertBefore(sd.box,bt)}
function napB(){const K=Object.keys(CD[cd][2][a]);if(!K.includes(b))b=K[0];sb.replaceChildren(...K.map(k=>new Option(k,k,false,k===b)));moi()}
function moi(){doan=-1;t=0;th=tt=0;ghi=0;sd.set(-1);nut()}function nut(){nhHien(a==='voi'&&t>=1&&!th,bt)}
{const d0=doan,t0=t,h0=th;napA();napB();doan=d0;t=t0;th=tt=h0;sd.set(doan);nut()}
const ong=(x,y,w,h)=>{g.beginPath();g.moveTo(x-w/2,y);g.lineTo(x-w/2,y+h-w/2);g.arc(x,y+h-w/2,w/2,Math.PI,0,true);g.lineTo(x+w/2,y)};
const tron=(c1,c2,k)=>{const p=c=>c[0]==='#'?[...[1,3,5].map(i=>parseInt(c.substr(i,2),16)),1]:c.match(/[\d.]+/g).map(Number),u=p(c1),v=p(c2);return`rgba(${[0,1,2].map(i=>Math.round(lerp(u[i],v[i],k)))},${lerp(u[3],v[3],k).toFixed(3)})`};
if(Q.has('so'))for(const[k,o]of Object.entries(CD[cd][2]))for(const j in o)so[k+j]=[`${CHAT[k][1]} + ${j.replace(' loãng','').replace('Khí ','')}`,o[j][1]];
start((W,H,_,dt)=>{tg+=dt;const r=R(),V=r[3],c=CHAT[a],w=W>560,khi=b==='Khí CO₂';
 if(doan>=0&&t<1){t=Math.min(1,t+dt/5);if(t===1)nut()}if(th)tt=Math.min(1,tt+dt/4);if(t===1&&!ghi){ghi=1;so[a+b]=[`${c[1]} + ${b.replace(' loãng','').replace('Khí ','')}`,r[1],doan===r[0]]}
 const x=w?W*.19:62,ow=w?64:48,top=w?H*.3:H*.32,oh=H-top-12,roi=clamp(t/.4,0,1),q=ease(clamp((t-.12)/.75,0,1)),giay=c[2]==='giay',day=top+oh,mu=doan>=0&&t>0;
 // ống nhỏ giọt hoặc ống dẫn khí
 const mau=b==='CuSO₄'?XL:'rgba(170,212,240,.8)';
 if(khi){line([[x+ow*.9,10],[x,10],[x,day-ow*.55]],'#64748b',7);line([[x+ow*.9,10],[x,10],[x,day-ow*.55]],'#eef6fb',3.6)}
 else{const y2=top-(w?24:18),y1=12,ym=y1+(y2-y1)*.36,rr=w?9:7;box(x-rr*.62,ym,rr*1.24,y2-ym-12,2,'#f8fafc','#64748b',1.5);const lv=lerp(ym+6,y2-13,roi);box(x-rr*.4,lv,rr*.8,y2-13-lv,1,mau);V3.poly([[x-rr*.62,y2-13],[x+rr*.62,y2-13],[x+1.6,y2],[x-1.6,y2]],roi<1?mau:'#f8fafc','#64748b',1.3);box(x-rr,y1,rr*2,ym-y1+3,[rr,rr,4,4],'#dc2626','#991b1b',1.4)}
 T(b,x+(khi?ow*.95:w?20:15),w?30:26,{s:17,min:14,w:700,a:'left'});
 const yo=top+oh*.92,dichY=giay?day-ow*.35:0;
 if(giay){const pw=w?190:116,py=day-18;g.beginPath();g.ellipse(x,py,pw/2,14,0,0,TAU);g.fillStyle='#eef6fb';g.fill();g.strokeStyle='#64748b';g.lineWidth=2;g.stroke();const l=pw*.66,hh=w?13:11;V3.poly([[x-l/2,py+hh/2-1],[x-l/2+6,py-hh/2-1],[x+l/2,py-hh/2-1],[x+l/2-6,py+hh/2-1]],'#9a7fc7','#6d4fa3',1.2);
  if(V.g&&q>0){g.save();g.beginPath();g.moveTo(x-l/2,py+hh/2-1);g.lineTo(x-l/2+6,py-hh/2-1);g.lineTo(x+l/2,py-hh/2-1);g.lineTo(x+l/2-6,py+hh/2-1);g.clip();g.beginPath();g.ellipse(x,py,l*.34*q,hh*1.3,0,0,TAU);g.fillStyle=V.g;g.fill();g.restore()}
  T('quỳ tím',x,py+(w?-34:-28),{s:15,min:13,w:650,c:'#5b3f95'})}
 else{const dd=c[2]==='dd',k0=dd?.3:0,k1=khi?.42:.52,lv=dd?khi?.42:lerp(k0,k1,roi):lerp(0,.46,roi),Y=day-oh*lv,ml0=dd?c[3]:b==='CuSO₄'?XL:KM,l=V.l?tron(ml0,V.l,q):ml0;
  g.save();ong(x,top,ow,oh);g.closePath();g.fillStyle='rgba(240,247,252,.7)';g.fill();g.clip();if(lv>.01){g.fillStyle=l;g.fillRect(x-ow,Y,ow*2,oh)}
  // kết tủa: lơ lửng rồi lắng
  if(V.k){const tan=1-tt,n=q*tan;if(n>0){const lang=clamp((t-.6)/.4,0,1)*(khi?.35:.8);g.globalAlpha=(V.k==='#ffffff'?.85:.6)*n*(1-lang*.75);g.fillStyle=V.k==='#ffffff'?'#f1f3f5':V.k;g.fillRect(x-ow,Y,ow*2,oh);g.globalAlpha=n;const h=oh*.16*lang;g.fillStyle=V.k;g.beginPath();g.moveTo(x-ow/2,day);for(let i=0;i<=8;i++)g.lineTo(x-ow/2+ow*i/8,day-ow*.22-h-nhNg(i+5)*4);g.lineTo(x+ow/2,day);g.closePath();g.fill();g.strokeStyle='#94a3b8';g.lineWidth=1;g.stroke();for(let i=0;i<46;i++){const u=nhNg(i)-.5,v=nhNg(i+70);ball(x+u*ow*.86,lerp(Y+5+v*(day-Y-12),day-ow*.15-v*h,lang),w?2.6:2,V.k,'','','#9fb0c3')}g.globalAlpha=1}}
  // chất rắn
  const s=V.s===undefined?1:lerp(1,V.s,q);
  if(c[2]==='kl'&&s>.02){const n=3,e=ow*.2*Math.sqrt(s);for(let i=0;i<n;i++)box(x-e+(i-1)*ow*.2,day-ow*.3-e*.6-(i%2)*e*.9,e*2*.8,e*1.1,e*.3,c[3],'#475569',1.2)}
  if(c[2]==='dinh'){const hh=oh*.42,y=day-ow*.22;g.save();g.translate(x-ow*.1,y);g.rotate(.13);const nail=(m,f)=>{V3.poly([[-4,-hh*f],[4,-hh*f],[3.6,-8],[0,0],[-3.6,-8]],m,'#3f4650',1.2)};nail('#8b9199',1);if(q>0){g.globalAlpha=q;nail(V.p,.96);for(let i=0;i<34;i++)ball((nhNg(i)-.5)*11,-nhNg(i+30)*hh*.94,2.2,'#b4532a','','','#8a3b1b');g.globalAlpha=1}box(-9,-hh-4,18,5,2,'#8b9199','#3f4650',1.2);g.restore()}
  if(c[2]==='bot'&&s>.02){const h=ow*.5*s;g.beginPath();g.moveTo(x-ow/2,day);g.lineTo(x-ow/2,day-ow*.16-h*.5);for(let i=0;i<=8;i++)g.lineTo(x-ow/2+ow*i/8,day-ow*.1-h-nhNg(i+2)*3*s);g.lineTo(x+ow/2,day);g.closePath();g.globalAlpha=Math.min(1,s*3);g.fillStyle=c[3];g.fill();g.strokeStyle='#7c8796';g.lineWidth=1.2;g.stroke();g.globalAlpha=1}
  // bọt khí
  const bk=V.b&&t>.15&&(khi?(t<1||th&&tt<1):1)?V.b*(khi?1:t<1?1:V.s===0?0:.7):0;if(bk)for(let i=0;i<34*bk;i++){const z=(tg*(.6+nhNg(i)*.7)+nhNg(i+30))%1;ball(x+(nhNg(i+60)-.5)*ow*(khi?.4:.7),lerp(day-ow*.4,Y+3,z),1.4+z*2.2,'#fff','','','#7ba7cc')}
  if(lv>.01){line([[x-ow/2,Y],[x+ow/2,Y]],'rgba(51,100,150,.55)',1.4)}
  g.restore();ong(x,top,ow,oh);g.strokeStyle='#64748b';g.lineWidth=2.3;g.stroke();line([[x-ow/2-5,top],[x+ow/2+5,top]],'#64748b',3);line([[x-ow/2+7,top+12],[x-ow/2+7,top+oh*.42]],'rgba(255,255,255,.95)',3);
  if(w)T(c[1],x+ow/2+10,day-ow*.35,{s:16,w:700,a:'left'});else if(c[1].length<9)T(c[1],x,top+oh*.2,{min:12.5,w:700,halo:'rgba(255,255,255,.9)'})}
 // giọt rơi
 if(mu&&roi<1&&!khi){const yt=top-(w?22:16),yb=giay?day-22:day-oh*.3;for(let i=0;i<3;i++){const z=(tg*1.3+i/3)%1,y=lerp(yt,yb,z*z);g.beginPath();g.moveTo(x,y-7);g.quadraticCurveTo(x+5,y,x,y+3);g.quadraticCurveTo(x-5,y,x,y-7);g.fillStyle=b==='CuSO₄'?'#3b8fe0':'#8fc4ea';g.fill();g.strokeStyle='#3b82c4';g.lineWidth=1;g.stroke()}}
 // sổ ghi
 const nx=w?W*.42:134,nw=W-nx-4,tong=Object.values(CD[cd][2]).reduce((n,o)=>n+Object.keys(o).length,0),ds=Object.values(so),ny=w?10:44,nh=H-ny-6,rh=Math.min(w?36:26,(nh-40)/tong);
 box(nx,ny,nw,nh,8,'#fffdf5','#d6c9a0',1.5);T(`Sổ ghi: ${ds.length}/${tong} phép thử`,nx+12,ny+18,{s:16,min:13,a:'left',w:700});line([[nx,ny+34],[nx+nw,ny+34]],'#d6c9a0',1.3);
 ds.forEach(([p,h,ok],i)=>{const y=ny+38+rh*(i+.5);if(w){T(p,nx+12,y,{s:15,a:'left',w:650});T(h,nx+nw-12,y,{s:15,a:'right'})}else{g.font='600 12px system-ui';const s=`${p}: ${h==='tan, dung dịch xanh lam'?'tan':h===KO?'không':h==='đồng đỏ bám vào đinh'?'có Cu bám':h.replace('giấy quỳ ','').replace('mất màu hồng','mất màu').replace('vẫn màu hồng','hồng').replace('vẫn không màu','không').replace('hoá hồng','hồng').replace('kết tủa xanh lam','tủa xanh').replace('vẫn xanh lam','không')}`.replace('(hồng)','hồng');T(s,nx+8,y,{min:12,s:12,a:'left',w:600})}line([[nx+6,y+rh/2],[nx+nw-6,y+rh/2]],'#eee5c8',1)});
 if(!ds.length)T('Kết quả sẽ ghi ở đây',nx+nw/2,ny+nh*.5,{s:15,min:12.5,c:K.mut});
 const vi=cd==='base'?VI.base[a+b]||VI.base[a+r[0]]:VI[cd][r[0]];
 say(doan<0?`<p>${ds.length?'':`Chọn hai chất. `}Nhỏ <b>${b.replace('Khí CO₂','khí CO₂').replace('loãng','loãng')}</b> vào <b>${c[0].toLowerCase()===c[0]||/^[A-Z][a-z]?([^a-zà-ỹ]|$)/.test(c[0])?c[0]:c[0][0].toLowerCase()+c[0].slice(1)}</b> thì thấy gì? Bấm vào điều em đoán để thử.</p>`
  :t<1?'<p>Quan sát kĩ ống nghiệm...</p>':th?`<p>${tt<1?'Tiếp tục sục khí CO₂...':'Ống trong trở lại vì kết tủa CaCO₃ tan trong nước có dư CO₂.'}</p><p class="eq">CaCO₃ + CO₂ + H₂O → Ca(HCO₃)₂</p>`
  :`<p>${doan===r[0]?'<span class="ok">Đoán đúng:</span>':'<span class="no">Khác dự đoán:</span>'} ${r[1]}. ${vi}</p>${r[2]?`<p class="eq">${r[2]}</p>`:''}`)
},{noPause:true});
