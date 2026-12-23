/*{"title":"Nhận biết đường, tinh bột, protein","height":600,"out":110,"label":"Các ống nghiệm chứa mẫu thử, đổi màu hoặc có lớp bạc, kết tủa sau khi thử"}*/
// ?che-do=duong|tinh-bot|protein|an-danh; ?lam=thao tác nối bằng dấu phẩy (xem A), ?p=tiến độ thao tác cuối; ?an=glu,sac,sta,pro thứ tự mẫu ẩn danh
// Chất: glu glucose, sac saccharose, sta hồ tinh bột, pro lòng trắng trứng
const TEN={glu:'glucose',sac:'saccharose',sta:'hồ tinh bột',pro:'lòng trắng trứng'};
const M={duong:['Đường',[['glu','Glucose'],['sac','Saccharose']],[['ag','AgNO₃/NH₃, đun'],['ta','Đun với acid']]],
 'tinh-bot':['Tinh bột',[['sta','Ống 1: có HCl'],['sta','Ống 2: nước']],[['io','Nhỏ iodine'],['soi','Đun sôi, để nguội']]],
 protein:['Protein',[['pro','Ống 1'],['pro','Ống 2'],['pro','Ống 3']],[['hcl','Nhỏ HCl'],['nhe','Hơ nóng nhẹ'],['manh','Đun mạnh']]],
 'an-danh':['Mẫu ẩn danh',[['glu','A'],['sac','B'],['sta','C'],['pro','D']],[['ag','AgNO₃/NH₃, đun'],['io','Iodine'],['nhe','Đun nóng']]]};
let mode=M[Q.get('che-do')]?Q.get('che-do'):'duong',act='',p=0,tp=0,t=0,da=[0,0,0],ghi={},hoi=0,kq='',an;
const xao=()=>{an=Q.get('an')?Q.get('an').split(','):Object.keys(TEN).sort(()=>Math.random()-.5);ghi={};hoi=0;kq=''};xao();
const reset=()=>{act='';p=0;tp=0;da=[0,0,0];for(const k in S)S[k].set('');info()};
const ms=seg('',Object.keys(M).map(k=>[k,M[k][0]]),mode,v=>{mode=v;hien();if(v==='an-danh')xao();reset()});ms.box.style.order=-2;
const S={};for(const k in M)S[k]=seg(k==='an-danh'?'Thử cả bốn ống bằng':k==='protein'?'Mỗi ống làm một cách':'Thử cả hai ống',M[k][2],'',a=>lam(a));
const tl=seg('Trả lời',['A','B','C','D'].map(x=>[x,x]),'',x=>{const i='ABCD'.indexOf(x),can=['glu','sta','pro','sac'][hoi];if(hoi<4){if(an[i]===can){hoi++;kq=`<span class="ok">Đúng.</span> `}else kq=`<span class="no">Chưa đúng.</span> ${{glu:'Glucose tạo lớp bạc với AgNO₃/NH₃.',sta:'Hồ tinh bột đổi màu với iodine.',pro:'Protein đông tụ khi đun nóng.',sac:'Saccharose không đổi trong cả ba phép thử.'}[can]} `}setTimeout(()=>tl.set(''),250);info()});
const lai=button('Làm lại',()=>{if(mode==='an-danh')xao();reset()});
const hien=()=>{for(const k in S)nhHien(k===mode,S[k]);nhHien(mode==='an-danh',tl)};{const s=document.createElement('style');s.textContent='.gh{border-collapse:collapse;width:100%;font-size:13px;line-height:1.25;margin-bottom:3px}.gh td,.gh th{border:1px solid #d5dbe5;padding:1px 3px;text-align:center}';document.head.append(s)}hien();
function lam(a){if(mode==='protein'){const i=['hcl','nhe','manh'].indexOf(a);da[i]=.001}
 if(mode==='duong'&&a==='ta'||mode==='tinh-bot'&&a==='soi'){if(act==='ag'||act==='io'){da=[0,0,0];tp=0}}
 act=a;p=0;kq='';info()}
// kết quả của chất c ở ống i
function rs(c,i){const thuy=tp&&(mode==='duong'||mode==='tinh-bot'&&i===0);
 if(act==='ag')return c==='glu'||c==='sac'&&thuy?'bac':c==='pro'?'dong':'';if(act==='io')return c==='sta'&&!thuy?'xanh':'vang';if(act==='nhe')return c==='pro'?'dong':'';return''}
const CH={bac:'lớp bạc',dong:'đông tụ',xanh:'xanh tím',vang:'vàng','':'không'};
function info(){const x=p>=1;if(mode==='an-danh'){if(x)ghi[act]=an.map(rs).map(k=>CH[k]);const A=M[mode][2];
  return say(`<table class="gh"><tr><th></th>${'ABCD'.split('').map(c=>`<th>${c}</th>`).join('')}</tr>${A.map(([a,n])=>`<tr><th>${{ag:'AgNO₃/NH₃',io:'Iodine',nhe:'Đun nóng'}[a]}</th>${an.map((_,i)=>`<td>${ghi[a]?ghi[a][i]:'?'}</td>`).join('')}</tr>`).join('')}</table><p>${hoi>3?kq+'Em đã nhận biết đủ bốn chất.':kq+(act&&!x?'Đang thử. ':'')+`<b>Ống nào chứa ${TEN[['glu','sta','pro','sac'][hoi]]}?</b>`}</p>`)}
 if(mode==='duong')return say(!act?'<p><b>Hai loại đường đều không màu và ngọt. Làm sao phân biệt?</b></p><p>Cho AgNO₃ trong dung dịch NH₃ vào rồi ngâm ống trong nước nóng.</p>':!x?'<p>Đang đun. Nhìn thành hai ống nghiệm.</p>':act==='ta'?'<p><b>Nhìn bề ngoài chưa thấy gì khác.</b> Trung hoà acid, rồi thử lại bằng AgNO₃/NH₃ xem saccharose có đổi khác không.</p>':tp?'<p><b>Cả hai ống đều có lớp bạc.</b> Đun với acid, saccharose bị thuỷ phân, tạo ra glucose.</p><span class="eq">C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ + C₆H₁₂O₆</span>':'<p><b>Chỉ glucose tạo lớp bạc sáng trên thành ống.</b> Saccharose không phản ứng. Thử đun với acid trước.</p><span class="eq">C₆H₁₂O₆ + Ag₂O → C₆H₁₂O₇ + 2Ag</span>');
 if(mode==='tinh-bot')return say(!act?'<p><b>Hai ống đều chứa hồ tinh bột, ống 1 có thêm HCl.</b></p><p>Nhỏ iodine ngay xem màu. Sau đó làm lại: đun sôi trước rồi mới nhỏ iodine.</p>':!x?`<p>${act==='io'?'Đang nhỏ iodine.':'Đang đun sôi 10 phút (đã rút ngắn).'}</p>`:act==='soi'?'<p>Đã đun và để nguội. <b>Đoán màu từng ống</b> rồi nhỏ iodine.</p>':tp?'<p><b>Ống 1 không có màu xanh tím:</b> tinh bột đã bị thuỷ phân hết thành glucose. Ống 2 thiếu acid nên tinh bột còn nguyên.</p><span class="eq">(C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆</span>':'<p><b>Cả hai ống chuyển xanh tím:</b> iodine nhận ra tinh bột.</p><p>Bây giờ bấm Đun sôi để làm lại với hai ống mới.</p>');
 const R=[['hcl','Acid làm lòng trắng trứng <b>đông tụ</b>: protein đổi tính chất, tách ra thành khối trắng.'],['nhe','Nhiệt cũng làm protein <b>đông tụ</b>, giống khi luộc trứng.'],['manh','Đun mạnh tới cạn khô, protein bị <b>phân huỷ</b>, cháy đen và có <b>mùi khét</b> như tóc cháy.']].find(r=>r[0]===act);
 say(!R?'<p><b>Ba ống đều chứa lòng trắng trứng.</b> Nhỏ acid, hơ nóng nhẹ và đun mạnh khác nhau thế nào? Thử từng cách.</p>':!x?'<p>Nhìn lòng trắng trứng trong ống đang thử.</p>':`<p>${R[1]}</p>`+(da.every(v=>v>=1)?'<p>Ba ống: đông tụ, đông tụ, phân huỷ.</p>':''))}
function tien(dt){if(!act)return;const o=p;p=Math.min(1,p+dt/4.5);if(mode==='protein'){const i=['hcl','nhe','manh'].indexOf(act);da=da.map((v,j)=>j===i?p:v?Math.min(1,v+dt/4.5):0)}if(o<1&&p>=1){if(act==='ta'||act==='soi')tp=1;info()}}
for(const a of(Q.get('lam')||'').split(','))if(a){S[mode].set(a);act=a;p=0;tien(Q.has('p')&&!Q.get('lam').split(a)[1]?+Q.get('p')*4.5:99)}info();
const mix=(a,b,k)=>`rgb(${a.map((v,i)=>Math.round(lerp(v,b[i],clamp(k,0,1))))})`;
start((W,H,dt)=>{tien(dt);if(act&&p<1)t+=dt;const L=M[mode][1],n=L.length,cw=Math.min(W/n,200),x0=W/2-cw*n/2,w=Math.min(cw*.5,H*.2,74),top=H*.13,h=H*.64,bot=top+h,on=act&&p<1,bath=['ag','ta','soi'].includes(act)||mode==='an-danh'&&act==='nhe',bx=Math.max(8,x0+cw/2-w*.95),bw=Math.min(W-16,cw*(n-1)+w*1.9),by=top+h*.42;
 if(bath){nhCoc(bx,by,bw,bot-by+16,.82,'rgba(253,196,160,.45)');if(on)for(let i=0;i<n+1;i++){const q=[];const X=bx+bw*(i+.5)/(n+1);for(let j=0;j<=10;j++)q.push([X+Math.sin(j*.9+t*3+i)*3,by-6-j*H*.011]);line(q,'#94a3b8',1.8)}
  for(const k of[.25,.5,.75])nhLua(bx+bw*k,bot+16+H*.085,H*.06,t+k*7);T(act==='soi'||act==='ta'?'nước sôi':'nước nóng',bx+bw/2,bot+8,{s:12,w:600,c:'#9a3412',halo:true})}
 else{const y=top+h*.16;box(x0+4,y,cw*n-8,9,4,'#d9ad78','#7c5a30',1.3)}
 L.forEach(([c0,ten],i)=>{const c=mode==='an-danh'?an[i]:c0,x=x0+cw*(i+.5),P=mode==='protein'?da[i]:p,a=mode==='protein'?(P?['hcl','nhe','manh'][i]:''):act,k=ease(clamp((P-.2)/.75,0,1)),r=mode==='protein'?(a==='manh'?'khet':a?'dong':''):a?rs(c,i):'';
  const nen=mode==='an-danh'?[232,238,243]:c==='sta'?[228,233,238]:c==='pro'?[240,236,205]:[228,239,248],base=r==='xanh'?[46,33,110]:r==='vang'?[243,208,128]:r==='dong'?[247,246,240]:r==='khet'?[240,236,205]:nen;
  const lv=r==='khet'?lerp(.46,.14,k):.46;hhOng(x,top,w,h,lv,mix(nen,base,k),(Y,Yb)=>{
   if(r==='dong'&&k>.05)for(let j=0;j<44;j++){const R=w*(.06+.11*nhNg(j+5))*k;ball(x+(nhNg(j)-.5)*w*.8,lerp(Y+6,Yb-6,nhNg(j+20)),R,'#fffefa','','','rgba(148,140,110,.3)')}
   if(r==='khet'){if(k<.5)for(let j=0;j<12;j++)ball(x+(nhNg(j)-.5)*w*.7,lerp(Yb,Y,(t*.9+nhNg(j+4))%1),2+2*nhNg(j),'#fffef2','','','#a8a27c');const d=clamp((k-.35)/.6,0,1);g.globalAlpha=d;for(let j=0;j<26;j++)ball(x+(nhNg(j)-.5)*w*.8,Yb-3-nhNg(j+20)*h*.12,w*(.06+.07*nhNg(j+5)),j%4?'#2b1d14':'#5b3a22','','','#1c120b');g.globalAlpha=1}
   if(r==='bac'&&k>0){const G=g.createLinearGradient(x-w/2,0,x+w/2,0);[[0,'#6f7b88'],[.14,'#e8edf2'],[.3,'#a5b0bc'],[.52,'#fbfdff'],[.74,'#9aa5b2'],[.9,'#dfe5eb'],[1,'#6f7b88']].forEach(q=>G.addColorStop(...q));g.globalAlpha=k;g.fillStyle=G;g.fillRect(x-w,Y-w*.12,w*2,h);g.globalAlpha=1}
   if((a==='io'||a==='hcl')&&P<.75){const q=(t*1.7)%1;ball(x,lerp(top+4,Y,q*q),3.2,a==='io'?'#b4641e':'#dbeafe','','',a==='io'?'#7c3f0c':'#3b82f6');if(r==='xanh'||r==='vang'){g.globalAlpha=.5*(1-k);ball(x,Y+6,w*.25,`rgb(${base})`,'','','rgba(0,0,0,0)');g.globalAlpha=1}}});
  if((a==='io'||a==='hcl')&&P<.75){box(x-4,top-H*.07,8,H*.07,1,a==='io'?'#c9803a':'#dbeafe','#64748b',1.3);box(x-7,top-H*.12,14,H*.055,6,'#ef4444','#991b1b',1.2)}
  if(mode==='protein'&&i){const s=H*.1,yd=H-25;if(P>0&&P<1)nhDen(x,yd,s,t,true,i===1?s*.38:s*.62);else nhDen(x,yd,s,t,false);}
  if(r==='khet'&&k>.4)for(const q of[-1,1]){const z=[];for(let j=0;j<=10;j++)z.push([x+q*w*.2+Math.sin(j*.8+t*2.5+q)*4,top-2-j*H*.01]);line(z,'#78716c',2)}
  T(W<480&&mode==='tinh-bot'?ten.split(':')[0]+(i?' (nước)':' (HCl)'):ten,x,H-10,{s:15,w:700})})
},{noPause:true});
