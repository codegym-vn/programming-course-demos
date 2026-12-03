/*{"title":"Thử tính chất của acetic acid","height":560,"out":78,"label":"Dung dịch acetic acid được nhỏ vào năm mẫu thử, hoặc phản ứng giữa acetic acid và ethylic alcohol"}*/
// ?che-do=ester, ?xong=0,1,2,3,4 (các mẫu đã thử), ?p=0..1 tiến độ ester, ?dk=1 bật cả hai điều kiện
const TH=[['Quỳ tím','Giấy quỳ tím chuyển sang <b>đỏ</b>: acetic acid là một acid.',''],['Mg','Có <b>bọt khí hydrogen</b>, mảnh Mg tan dần.','2CH₃COOH + Mg → (CH₃COO)₂Mg + H₂'],['CuO','Đun nhẹ, bột đen tan, dung dịch màu <b>xanh</b> của muối đồng.','2CH₃COOH + CuO → (CH₃COO)₂Cu + H₂O'],['NaOH','Màu hồng của phenolphthalein <b>biến mất</b>: acid đã phản ứng hết NaOH.','CH₃COOH + NaOH → CH₃COONa + H₂O'],['CaCO₃','Đá vôi tan, <b>bọt khí CO₂</b> thoát ra nhiều.','2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + CO₂ + H₂O']];
let mode=Q.get('che-do')==='ester'?'es':'th',p=TH.map(()=>-1),sel=-1,t=0,dk=Q.get('dk')?[1,1]:[0,0],e=+Q.get('p')||0;for(const i of(Q.get('xong')||'').split(','))if(i!==''){p[i]=1;sel=+i}
seg('',[['th','Tính acid'],['es','Tạo ester']],mode,v=>{mode=v;hien();info()}).box.style.order=-2;{const s=document.createElement('style');s.textContent='@media(max-width:480px){#pause{order:-1}}';document.head.append(s)}
const st=seg('Nhỏ acetic acid vào',TH.map((x,i)=>[i,x[0]]),sel,i=>{sel=i;p[i]=0;running||$('pause').click();info()});
const w=document.createElement('div');w.className='seg';const bs=['H₂SO₄ đặc','Nước nóng'].map((s,i)=>{const b=document.createElement('button');b.type='button';b.textContent=s;b.onclick=()=>{dk[i]^=1;b.setAttribute('aria-pressed',!!dk[i]);info()};b.setAttribute('aria-pressed',!!dk[i]);w.append(b);return b});field('Điều kiện (bấm để thêm, bớt)',w);
const lai=button('Làm lại',()=>{e=0;dk=[0,0];bs.forEach(b=>b.setAttribute('aria-pressed',false));info()});
const hien=()=>{nhHien(mode==='th',st);nhHien(mode==='es',w,lai)};hien();
function info(){if(mode==='es')return say(e>=1?'<p><b>Nhóm –OH của acid và H của alcohol tách ra thành nước.</b> Hai phần còn lại nối thành ethyl acetate, mùi thơm nhẹ.</p><span class="eq">CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O</span>':dk[0]&&dk[1]?'<p>Phản ứng đang xảy ra. Nhìn nhóm nguyên tử nào tách khỏi mỗi phân tử.</p>':dk[0]||dk[1]?`<p>${dk[0]?'Có H₂SO₄ đặc nhưng còn nguội':'Đã đun nóng nhưng thiếu H₂SO₄ đặc'}: phản ứng quá chậm, chưa thấy ester.</p>`:'<p><b>Acetic acid và ethylic alcohol đang ở cạnh nhau mà chưa thấy gì.</b> Thêm điều kiện để tạo ra ester.</p>');
 if(sel<0)return say('<p><b>Giấm ăn có acetic acid. Nó có giống các acid đã học không?</b> Dự đoán hiện tượng rồi nhỏ vào từng mẫu.</p>');
 const x=TH[sel];say(p[sel]<.75?`<p>Đang nhỏ acetic acid vào ${sel===3?'dung dịch NaOH có phenolphthalein':x[0].toLowerCase()===x[0]?x[0]:sel?x[0]:'giấy quỳ tím'}.</p>`:`<p>${x[1]}</p>`+(x[2]?`<span class="eq">${x[2]}</span>`:''))}info();
const mau=(a,b,k)=>`rgb(${a.map((v,i)=>Math.round(lerp(v,b[i],clamp(k,0,1))))})`;
function ongHut(x,y,s,q){box(x-s*.2,y-s*1.15,s*.4,s*.5,s*.18,'#ef4444','#991b1b',1.2);box(x-s*.1,y-s*.68,s*.2,s*.5,1,'rgba(219,234,254,.9)','#64748b',1.3);line([[x,y-s*.18],[x,y]],'#64748b',2.4);if(q!==undefined)ball(x,lerp(y+4,y+s*1.2,q),3,'#cfe3f7','','','#3b82f6')}
function thu(W,H,dt){const cw=W/5,w=Math.min(cw*.56,H*.17),top=H*.2,h=H*.5,s=H*.15;
 box(W*.015,top+h*.14,W*.97,9,4,'#d9ad78','#7c5a30',1.3);
 for(let i=0;i<5;i++){const x=cw*(i+.5),old=p[i];if(p[i]>=0&&p[i]<1)p[i]=Math.min(1,p[i]+dt/6);if(i===sel&&old<.75&&p[i]>=.75)info();const q=p[i],a=clamp(q/.3,0,1),r=clamp((q-.2)/.7,0,1),on=q>=0;
  if(i===0){const pw=cw*.3,ph=h*.62,y=top+h*.4;box(x-pw/2-6,y-6,pw+12,ph+12,4,'rgba(226,236,246,.9)','#64748b',1.5);box(x-pw/2,y,pw,ph,2,'#8b6fc0','#5b4690',1.2);if(q>.12){g.save();g.beginPath();g.rect(x-pw/2,y,pw,ph);g.clip();g.beginPath();g.arc(x,y+ph*.35,ph*.75*ease(clamp((q-.12)/.5,0,1)),0,TAU);g.fillStyle='#e0455e';g.fill();g.restore();box(x-pw/2,y,pw,ph,2,null,'#5b4690',1.2)}}
  else{const k0=i===3?.26:0,k=lerp(k0,i===3?.5:.46,on?a:0),c=i===3?(q>.62?mau([244,114,182],[238,244,248],(q-.62)*14):on?'rgba(244,114,182,.8)':'#f472b6'):i===2?mau([226,238,247],[92,170,226],r):'#e2eef7';
   hhOng(x,top,w,h,k,c,(Y,Yb)=>{if(i===1){const l=1-.75*r,P=[[x-w*.2*l,Yb-w*(.2+.75*l)],[x+w*.12*l,Yb-w*(.2+.45*l)],[x-w*.1*l,Yb-w*.2]];line(P,'#3f4a59',w*.13+2);line(P,'#c3cad3',w*.13);if(on&&q<1&&a>.3)hhBot(P,Y,t,22,.55,2.8)}
    if(i===2){g.fillStyle='#1f2328';const m=w*.42*(1-.97*r);g.beginPath();g.ellipse(x,Yb,w*.48,m,0,0,TAU);g.fill();if(on&&r>0&&r<1)for(let j=0;j<16;j++)ball(x+(nhNg(j)-.5)*w*.7,lerp(Yb-4,Y+6,(t*.3+nhNg(j+9))%1),1.5,'#1f2328')}
    if(i===4){for(let j=0;j<9;j++){const R=w*.15*(1-.72*r)*(.8+.4*nhNg(j));ball(x+[-.24,0,.24,-.12,.14,-.27,.28,0,.1][j]*w,Yb-w*[.22,.14,.22,.36,.38,.45,.46,.56,.2][j],R,'#ece7da','','','#8d8674')}if(on&&q<1&&a>.2)hhBot([[x-w*.25,Yb-w*.3],[x+w*.25,Yb-w*.3]],Y,t,42,.9,3.2)}});
   if(i===2)nhDen(x,H-26,H*.12,t,on&&q>.15&&q<1,H*.06)}
  if(i===sel&&q<.35)ongHut(x,i?top-2:top+h*.28,s*.9,on?(t*1.8)%1:0);
  const ten=['Quỳ tím','Mg','CuO','NaOH','CaCO₃'][i];if(i===sel)box(x-cw*.46,H-21,cw*.92,20,10,'#dbe7fd');T(ten,x,H-10,{s:14,w:700,c:i===sel?'#1d4ed8':K.ink})}
}
function ester(W,H,dt){const ok=dk[0]&&dk[1],o=e;if(ok&&e<1)e=Math.min(1,e+dt/7);if(o<1&&e>=1)info();
 const u=Math.min(W/8.6,H*.17,74),r=u*.34,y=H*.2+u*.2,k=ease(clamp((e-.12)/.3,0,1)),m=ease(clamp((e-.4)/.35,0,1)),wo=ok&&e<1?1.6:.8,J=(i,c)=>(Math.sin(t*(wo*3)+i)*c),cx=W/2,
 // vị trí: CH3 C O2 | O H ... H O C2H5
 A=lerp(cx-u*3.6,cx-u*1.75,m),B=lerp(cx+u*3.45,cx+u*1.55,m),P={me:[A,y],C:[A+u*1.05,y],O2:[A+u*1.05,y+u*.98],O:[A+u*2.05,y],H:[A+u*2.05+u*.72,y],h:[B-u*2.0,y],o:[B-u*1.15,y],et:[B,y]};
 // nhóm OH của acid và H của alcohol rời ra thành nước
 const wx=cx+u*.1,wy=y+u*1.85;if(k>0){const q=k;P.O=[lerp(A+u*2.05,wx,q),lerp(y,wy,q)];P.H=[lerp(A+u*2.77,wx-u*.36,q),lerp(y,wy+u*.36,q)];P.h=[lerp(B-u*2,wx+u*.36,q),lerp(y,wy+u*.36,q)]}
 for(const n in P){P[n]=[P[n][0]+J(n==='h'||n==='o'||n==='et'?3:0,2.5),P[n][1]+J(n==='h'||n==='o'||n==='et'?5:1,2.5)]}
 const al=(a,f)=>{if(a>0){g.globalAlpha=a;f();g.globalAlpha=1}},lw=Math.max(3.5,u*.075);
 hhLk(P.me,P.C,1,lw);hhLk(P.C,P.O2,2,lw,'#475569',u*.16);al(1-k*2.5,()=>{hhLk(P.C,P.O,1,lw);hhLk(P.h,P.o,1,lw)});hhLk(P.O,P.H,1,lw);al(k*3-2,()=>hhLk(P.O,P.h,1,lw));hhLk(P.o,P.et,1,lw);al(m*4-3,()=>hhLk(P.C,P.o,1,lw,'#dc2626'));
 if(e<.12||!ok&&e<.2){g.setLineDash([5,4]);g.strokeStyle='#f59e0b';g.lineWidth=2;if(ok){g.beginPath();g.roundRect(P.O[0]-r*1.25,y-r*1.45,u*.72+r*2.2,r*2.9,10);g.stroke();g.beginPath();g.arc(P.h[0],P.h[1],r*1.05,0,TAU);g.stroke()}g.setLineDash([])}
 const gr=(q,s)=>{const w=u*.86,h=u*.56;box(q[0]-w/2,q[1]-h/2,w,h,h/2,'#4b5563','#1f2937',1.4);T(s,q[0],q[1]+1,{s:15,w:700,c:'#fff'})};
 gr(P.me,'CH₃');gr(P.et,'C₂H₅');hhNt(...P.C,r,'C');hhNt(...P.O2,r*.94,'O');hhNt(...P.O,r*.94,'O');hhNt(...P.o,r*.94,'O');hhNt(...P.H,r*.68,'H');hhNt(...P.h,r*.68,'H');
 const ly=y-u*.72;if(e<.2){T('acetic acid',A+u*1.3,ly,{s:14,w:700});T('ethylic alcohol',B-u*.8,ly,{s:14,w:700})}else if(m>.95){T('ethyl acetate (ester)',cx,ly,{s:15,w:700,c:K.green});T('nước',wx+u*.85,wy+4,{a:'left',s:14,w:700,c:K.blue})}
 // ống nghiệm trong cốc nước
 const bw=Math.min(W*.24,110),bh=H*.3,bx=W*.04,by=H-bh-8;nhCoc(bx,by,bw,bh,.68,dk[1]&&e<1?'rgba(251,191,146,.5)':'rgba(125,190,240,.35)');const ow=bw*.26,ox=bx+bw*.5;hhOng(ox,by-bh*.42,ow,bh*1.28,.36,'#eef3f0',(Y,Yb)=>{if(e>=1){const z=lerp(Y,Yb,.36);g.fillStyle='#cfe0ee';g.fillRect(ox-ow,z,ow*2,H);line([[ox-ow,z],[ox+ow,z]],'#475569',1.5)}if(ok&&e<1)hhBot([[ox-3,Yb-6],[ox+3,Yb-6]],Y,t,5,.4,1.8)});
 if(dk[1]&&e<1)for(const i of[-1,1]){const p=[];for(let j=0;j<=10;j++)p.push([bx+bw*(.5+i*.32)+Math.sin(j*.9+t*3)*3,by-4-j*bh*.028]);line(p,'#94a3b8',1.8)}
if(e>=1){T('Đổ vào nước muối bão hoà:',bx+bw+12,H-40,{a:'left',s:13,w:600});T('ester không tan, nổi lên trên',bx+bw+12,H-21,{a:'left',s:13,w:600,c:K.green});return}
 T(dk[1]?'60–70 °C':'nguội',bx+bw+12,H-40,{a:'left',s:13,w:600,c:dk[1]?'#c2410c':K.mut});T(dk[0]?'có H₂SO₄ đặc':'chưa có H₂SO₄ đặc',bx+bw+12,H-21,{a:'left',s:13,w:600,c:dk[0]?'#c2410c':K.mut})}
start((W,H,dt)=>{t+=dt;mode==='th'?thu(W,H,dt):ester(W,H,dt)});
