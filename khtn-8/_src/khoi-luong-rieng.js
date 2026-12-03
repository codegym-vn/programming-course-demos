/*{"title":"Khối lượng riêng","height":600,"out":64,"label":"Cân điện tử, các thỏi kim loại, thước và ống đong để tìm khối lượng riêng"}*/
// ?che-do=khoi (nhom=the-tich|khoi-luong|cung-chat, can=so thỏi đã cân) | do (vat=hop|long|da, buoc=0.., so=hạt ngẫu nhiên, dap=, chat=)
let mode=Q.get('che-do')==='do'?'do':'khoi';
const KL={sat:['Sắt',7.8,'#8d99a8'],nhom:['Nhôm',2.7,'#d7dee7'],dong:['Đồng',8.96,'#d08a52']};
const NH={'the-tich':[['sat',20],['nhom',20],['dong',20]],'khoi-luong':[['sat',156/7.8],['nhom',156/2.7],['dong',156/8.96]],'cung-chat':[['sat',10],['sat',20],['sat',30]]};
let nh=NH[Q.get('nhom')]?Q.get('nhom'):'the-tich',da=[0,0,0],chon=-1;
for(let i=0;i<+(Q.get('can')||0);i++){da[i]=1;chon=i}
// ---- đo rồi tính ----
const CH={hop:[['Gỗ',.8,'#d9a35f'],['Nhôm',2.7,'#d7dee7'],['Sắt',7.8,'#8d99a8'],['Chì',11.3,'#6b7487']],long:[['Nước',1,'rgba(125,190,240,.55)'],['Cồn',.79,'rgba(190,215,235,.5)'],['Dầu ăn',.92,'rgba(250,210,90,.65)'],['Mật ong',1.4,'rgba(217,130,30,.8)']],da:[['Đá',2.6,'#a8a095'],['Sắt',7.8,'#7d8794'],['Chì',11.3,'#5b6478']]};
const ONG=62.4,TEN={hop:'khối hộp',long:'chất lỏng',da:'vật này'};
let vat=CH[Q.get('vat')]?Q.get('vat'):'hop',buoc=+(Q.get('buoc')||0),O,sai=0,kq='',xong=false,seed=+(Q.get('so')||Math.floor(Math.random()*1e6));
function taoVat(v,r){const i=Math.floor(r()*CH[v].length),[t,D,c]=CH[v][i],n=(a,b)=>a+Math.floor(r()*(b-a+1)),e=1+(r()-.5)*.006,o={t,D,mau:c};
  if(v==='hop'){o.a=n(42,62);o.b=n(26,38);o.c=n(12,22);o.V=o.a*o.b*o.c/1000}else if(v==='long')o.V=n(31,46);else{o.V=n(9,16);o.V1=n(20,27)}
  o.m=Math.round(D*o.V*e*10)/10;return o}
function moi(){const r=rng(seed+=7919);for(let i=0;i<4;i++)r();O=taoVat(vat,r);sai=0;kq='';xong=false}
moi();
seg('',[['khoi','So các thỏi kim loại'],['do','Đo rồi tính']],mode,v=>{mode=v;doi()});
const sN=seg('Ba thỏi',[['the-tich','Cùng thể tích'],['khoi-luong','Cùng khối lượng'],['cung-chat','Cùng là sắt']],nh,v=>{nh=v;da=[0,0,0];chon=-1;ten()});
const bt=[0,1,2].map(i=>button('',()=>{chon=i;da[i]=1}));const ten=()=>bt.forEach((b,i)=>b.textContent='Cân '+(nh==='cung-chat'?'thỏi '+(i+1):KL[NH[nh][i][0]][0].toLowerCase()));ten();
const sV=seg('',[['hop','Khối hộp'],['long','Chất lỏng'],['da','Vật bất kì']],vat,v=>{vat=v;buoc=0;moi();doi()});
const BU={hop:['Cạnh a','Cạnh b','Cạnh c','Cân'],long:['Cân ống','Rót vào','Cân lại'],da:['Cân vật','Nước','Thả vật']},sB={};
for(const k in BU)sB[k]=seg('',BU[k].map((t,i)=>[i,t]),buoc,v=>buoc=v);
const inp=document.createElement('input');Object.assign(inp,{type:'text',inputMode:'decimal',autocomplete:'off'});inp.setAttribute('aria-label','Khối lượng riêng, gam trên xentimét khối');inp.style.cssText='font:inherit;width:92px;min-height:38px;border:1px solid #aeb8c7;border-radius:8px;padding:5px 9px';inp.onkeydown=e=>{if(e.key==='Enter')cham()};field('D (g/cm³)',inp);
const sC=select('Đó là chất gì?',[['','Chọn']],'',()=>{}),bC=button('Chấm',()=>cham(),true);
function doi(){const k=mode==='khoi';nhHien(k,sN,...bt);nhHien(!k,sV,inp,sC,bC);for(const q in sB){nhHien(!k&&q===vat,sB[q]);sB[q].set(buoc)}
  sC.innerHTML='';sC.add(new Option('Chọn',''));for(const[t,D]of CH[vat])sC.add(new Option(`${t} (${vn(D,vat==='long'?2:1)})`,t));inp.value='';bC.textContent='Chấm'}
// Trả về [đúng số, lời nhắc]
function soi(x,o,v){const t=v==='long'?.025:.05,g=(a,b)=>Math.abs(a-b)<=t*b,D=o.m/o.V;if(g(x,D))return[true,''];
  if(g(x/1000,D))return[false,'Em đang tính theo kg/m³. Chia cho 1000 để đổi sang g/cm³.'];if(g(x,1/D))return[false,'Em đã lấy thể tích chia khối lượng. Hãy làm ngược lại.'];
  if(v==='hop'&&(g(x*1000,D)||g(x*10,D)||g(x*100,D)))return[false,'Đổi các cạnh ra cm trước khi nhân: 10 mm = 1 cm.'];
  if(v==='long'&&g(x,(o.m+ONG)/o.V))return[false,'Số cân lần sau gồm cả ống đong. Nhớ trừ khối lượng ống rỗng.'];if(v==='da'&&g(x,o.m/(o.V+o.V1)))return[false,'Thể tích đó gồm cả nước. Thể tích vật bằng phần nước dâng thêm.'];
  return[false,v==='hop'?'Xem lại: thể tích = a × b × c, rồi lấy khối lượng chia thể tích.':v==='long'?'Khối lượng chất lỏng = số cân lần sau trừ số cân ống rỗng.':'Thể tích vật = mực nước sau trừ mực nước trước.']}
function giai(){const o=O,m=vn(o.m,1);return vat==='hop'?`V = ${vn(o.a/10,1)} × ${vn(o.b/10,1)} × ${vn(o.c/10,1)} = ${vn(o.V,1)} cm³, D = ${m} : ${vn(o.V,1)} = ${vn(o.m/o.V,1)} g/cm³`:vat==='long'?`D = (${vn(o.m+ONG,1)} − ${vn(ONG,1)}) : ${o.V} = ${vn(o.m/o.V,2)} g/cm³`:`D = ${m} : (${o.V1+o.V} − ${o.V1}) = ${vn(o.m/o.V,1)} g/cm³`}
function cham(){if(xong){moi();buoc=0;doi();return}const x=parseFloat(inp.value.trim().replace(',','.'));if(!(x>0)){kq='Đo đủ các bước, tính D rồi gõ kết quả vào ô.';return}
  const[d,l]=soi(x,O,vat);if(d&&sC.value===O.t){kq=`<span class="ok">Đúng, đó là ${O.t.toLowerCase()}.</span> ${giai()}.`;xong=true}else if(d)kq=`<span class="ok">D đúng rồi.</span> ${sC.value?'Nhưng chất em chọn có khối lượng riêng khác. So lại với các số trong ngoặc.':'So với các số trong ngoặc để chọn chất.'}`;
  else if(++sai>=3){kq=`Cách tính: ${giai()}. Thử lại với vật mới.`;xong=true}else kq=`<span class="no">Chưa đúng.</span> ${l}`;if(xong)bC.textContent='Vật mới'}
doi();if(Q.has('dap')){inp.value=Q.get('dap');sC.value=Q.get('chat')||'';cham()}
// ---- hình ----
function can(x,y,w,s){box(x-5,y+4,10,10,0,'#94a3b8');g.beginPath();g.moveTo(x-w*.44,y+12);g.lineTo(x+w*.44,y+12);g.lineTo(x+w/2,y+50);g.lineTo(x-w/2,y+50);g.closePath();g.fillStyle='#f1c84b';g.fill();g.strokeStyle='#7a5c10';g.lineWidth=1.5;g.stroke();box(x-w*.45,y,w*.9,7,3.5,'#e2e8f0','#475569',1.5);
  box(x-w*.3,y+18,w*.6,25,4,'#16302a');T(s+' g',x,y+31,{s:17,min:15,w:700,c:'#a7f3d0'})}
function tru(x,y,r,h,c){const e=r*.26,G1=g.createLinearGradient(x-r,0,x+r,0);G1.addColorStop(0,V3.sh(c,-.22));G1.addColorStop(.35,V3.sh(c,.4));G1.addColorStop(1,V3.sh(c,-.3));g.beginPath();g.moveTo(x-r,y-h);g.lineTo(x-r,y-e);g.ellipse(x,y-e,r,e,0,Math.PI,0,true);g.lineTo(x+r,y-h);g.closePath();g.fillStyle=G1;g.fill();g.strokeStyle='#334155';g.lineWidth=1.3;g.stroke();g.beginPath();g.ellipse(x,y-h,r,e,0,0,TAU);g.fillStyle=V3.sh(c,.3);g.fill();g.stroke()}
let vt=[];
function khoi(W,H){const w=W>560,by=w?H-14:H-112,r=w?27:13,k=r/1.262/5,cx=w?W*.12:62,cw=w?136:112,N=NH[nh],x=i=>(w?W*.275:152)+i*(w?W*.1:66);
  line([[4,by],[w?W*.54:W-4,by]],'#8b6b45',4);can(cx,by-52,cw,vn(chon<0?0:N[chon][1]*KL[N[chon][0]][1],1));vt=[];
  N.forEach(([c,V],i)=>{const on=i===chon,X=on?cx:x(i),Y=on?by-52:by-2,h=V*k;if(on){g.globalAlpha=.16;tru(x(i),by-2,r,h,'#94a3b8');g.globalAlpha=1}tru(X,Y,r,h+r*.26,KL[c][2]);T(nh==='cung-chat'?['V','2V','3V'][i]:KL[c][0],on?X:x(i),Y-h-r*.52-12,{s:14,min:13,w:650,halo:true});vt.push([X,Y-h/2,Math.max(26,h/2+8)])});
  const tx=w?W*.575:2,tw=W-tx-4,rh=w?34:26,f=(a,d)=>a.map((v,i)=>v===null?'':vn(v,d)),D=N.map(([c,V],i)=>[V,da[i]?V*KL[c][1]:null,da[i]?KL[c][1]:null]);
  nhBang(tx,w?H/2-rh*2.2:H-rh*4,tw,rh,w?78:74,3,[['',K.ink,N.map(([c],i)=>nh==='cung-chat'?'Thỏi '+(i+1):KL[c][0])],['V (cm³)',K.blue,f(D.map(d=>d[0]),1)],['m (g)',K.org,f(D.map(d=>d[1]),1)],['m : V',K.vio,D.map(d=>d[2]===null?'?':vn(d[2],d[2]===8.96?2:1))]]);
  if(w)T('m : V tính bằng g/cm³',tx+tw/2,H/2+rh*1.8+18,{s:13,c:K.mut});
  say('<p>'+(da.includes(0)?`${nh==='the-tich'?'Ba thỏi to bằng nhau. Đoán xem thỏi nào có khối lượng lớn nhất':nh==='khoi-luong'?'Ba thỏi to nhỏ khác nhau. Khối lượng của chúng có khác nhau không':'Ba thỏi sắt to nhỏ khác nhau. Đoán xem tỉ số m : V có đổi không'}? <b>Cân cả ba</b> để kiểm tra.`
   :nh==='the-tich'?'Cùng thể tích nhưng khối lượng khác nhau, vì <b>1 cm³</b> mỗi chất có khối lượng khác nhau. Tỉ số m : V cho biết điều đó.':nh==='khoi-luong'?'Cùng khối lượng, nhưng thỏi nhôm lớn nhất vì 1 cm³ nhôm chỉ có 2,7 g. Vậy nói "sắt nặng hơn nhôm" là so khối lượng riêng.':'Thỏi to gấp mấy lần thì khối lượng gấp bấy nhiêu lần, nên m : V không đổi. Đó là <b>khối lượng riêng</b> của sắt.')+'</p>')}
function cuc(x,y,r,c){g.beginPath();[[-1,.1],[-.75,-.6],[-.1,-.85],[.6,-.65],[1,-.05],[.8,.6],[.2,.85],[-.6,.75]].forEach(([a,b],i,A)=>{const n=A[(i+1)%8],mx=x+(a+n[0])/2*r,my=y+(b+n[1])/2*r;i?g.quadraticCurveTo(x+a*r,y+b*r,mx,my):g.moveTo(mx,my)});g.quadraticCurveTo(x-r,y+.1*r,x-.875*r,y-.25*r);g.closePath();g.fillStyle=c;g.fill();g.strokeStyle='#3f3f46';g.lineWidth=1.5;g.stroke();line([[x-r*.4,y-r*.45],[x+r*.1,y-r*.6]],'rgba(255,255,255,.6)',3);line([[x-r*.2,y+r*.4],[x+r*.35,y+r*.3]],'rgba(0,0,0,.2)',2)}
// Ống đong 50 mL: đáy y, cao h; V: mực chất lỏng. Trả về y của vạch V
function ong(x,y,h,V,c,vat){const r=h*.115,y0=y-10,u=(h-34)/50,Y=v=>y0-v*u;if(V){g.fillStyle=c;g.fillRect(x-r,Y(V),2*r,V*u);line([[x-r,Y(V)],[x+r,Y(V)]],K.blue,1.8)}if(vat){const q=Math.min(r*.82,Math.sqrt(vat*u*2*r/3.1)*.95);cuc(x,y0-q*.9,q,O.mau);line([[x,y0-q*1.6],[x,y-h-16]],'#b45309',1.2)}
  line([[x-r-3,y-h],[x-r,y-h+5],[x-r,y0],[x+r,y0],[x+r,y-h+3]],'#64748b',2);box(x-r*1.9,y0,r*3.8,9,3,'#cbd5e1','#64748b',1.4);for(let v=0;v<=50;v+=h>200?1:5){const m=v%10===0;line([[x+r,Y(v)],[x+r-(m?r*.8:v%5?r*.35:r*.55),Y(v)]],'#475569',m?1.4:.8);if(m&&v)T(v,x-r*.35,Y(v),{s:11,min:10,w:600,halo:'rgba(255,255,255,.7)'})}return Y(V)}
function kinh(x,y,w,h,V,c,X,Yv){const u=h/11,lo=V-5.5+((V%5+5)%5>2?.6:-.6),Y=v=>y+h-(v-lo)*u;line([[X,Yv],[x,y+h*.5]],'#94a3b8',1.4,[4,4]);g.save();box(x,y,w,h,12,'#fff');g.clip();g.fillStyle=c;g.fillRect(x,Y(V),w,h*2);line([[x,Y(V)],[x+w,Y(V)]],K.blue,3);for(let v=Math.max(0,Math.ceil(lo));v<=Math.min(50,lo+11);v++){const m=v%5===0;line([[x+w,Y(v)],[x+w-(m?w*.42:w*.25),Y(v)]],K.ink,m?2.2:1.4);if(m)T(v,x+w*.4,Y(v),{s:16,min:15,w:700,halo:'rgba(255,255,255,.8)'})}g.restore();box(x,y,w,h,12,null,'#475569',2.5);T('phóng to (mL)',x+w/2,y-11,{s:13,min:12,c:K.mut})}
function hopG(x,y,w,h,d){const c=O.mau;V3.poly([[x,y-h],[x+d,y-h-d*.6],[x+w+d,y-h-d*.6],[x+w,y-h]],V3.sh(c,.3),'#3f3f46',1.4);V3.poly([[x+w,y],[x+w,y-h],[x+w+d,y-h-d*.6],[x+w+d,y-d*.6]],V3.sh(c,-.2),'#3f3f46',1.4);box(x,y-h,w,h,0,c,'#3f3f46',1.4);if(O.t==='Gỗ')for(let i=1;i<4;i++)line([[x+5,y-h*i/4],[x+w*.5,y-h*i/4+(i%2?3:-3)],[x+w-5,y-h*i/4]],'#b07a38',1.2)}
function doD(W,H){const o=O,yb=H-8,cx=W/2,hc=H-96;
  if(vat==='hop'&&buoc<3){const n='abc'[buoc],L0=o[n],h=buoc===2?o.b:o.c,s=Math.min((W-56)/70,(H-104)/40),x0=(W-70*s)/2+2,yr=H*.5+Math.max(o.b,24)*s*.42;hopG(x0,yr-4,L0*s,h*s,Math.min(26,o.b*s*.3));line([[x0,yr-4],[x0+L0*s,yr-4]],K.vio,4);T('cạnh '+n,x0+L0*s/2,yr-4-Math.min(h*s/2,40),{s:16,w:700,c:K.vio,halo:true});
    box(x0-9,yr,70*s+18,46,4,'#fde68a','#a16207',1.5);for(let i=0;i<=70;i++)line([[x0+i*s,yr+1],[x0+i*s,yr+(i%10?i%5?9:14:20)]],'#1f2937',i%10?1:1.6);for(let i=0;i<=7;i++)T(i,x0+i*10*s,yr+32,{s:14,min:13,w:600});T('cm',x0+65*s,yr+32,{s:12,c:K.mut})}
  else if(vat==='hop'){const s=Math.min(3.2,W/130),yb=H/2+74;can(cx,yb-52,170,vn(o.m,1));hopG(cx-o.a*s/2-6,yb-52,o.a*s,o.c*s,16)}
  else if(buoc===1||vat==='da'&&buoc===2){const V=vat==='long'?o.V:buoc===1?o.V1:o.V1+o.V,h=H-(vat==='da'?30:16),x=W*.33,c=vat==='long'?o.mau:'rgba(125,190,240,.55)',y=ong(x,yb,h,V,c,buoc===2?o.V:0);kinh(W*.58,H*.2,Math.min(150,W*.36),H*.62,V,c,x+h*.115,y)}
  else if(vat==='da'){const yb=H/2+74;can(cx,yb-52,170,vn(o.m,1));cuc(cx,yb-52-26,32,o.mau)}
  else{can(cx,yb-52,170,vn(ONG+(buoc?o.m:0),1));ong(cx,yb-52,H-72,buoc?o.V:0,o.mau)}
  const HD={hop:['Mép trái trùng vạch 0. Đọc cạnh a tới milimét và ghi lại.','Xoay khối hộp. Đọc cạnh b và ghi lại.','Đọc cạnh c, rồi tính thể tích V = a × b × c.','Ghi khối lượng m. Tính D = m : V rồi gõ vào ô.'],long:['Ghi khối lượng ống đong rỗng.','Đọc thể tích chất lỏng ở vạch ngang mặt thoáng.','Ống đong có chất lỏng. Trừ khối lượng ống rỗng rồi tính D = m : V.'],da:['Ghi khối lượng m của vật.','Đọc mực nước V₁ khi chưa có vật.','Đọc mực nước V₂. Nước dâng thêm bao nhiêu thì vật có thể tích bấy nhiêu.']};
  say('<p>'+(kq||HD[vat][buoc])+'</p>')}
for(const s of Object.values(sB))s.addEventListener('click',()=>{if(!xong)kq=''});
$('stage').firstElementChild.addEventListener('click',e=>{if(mode!=='khoi')return;const i=vt.findIndex(([x,y,r])=>Math.abs(e.offsetX-x)<26&&Math.abs(e.offsetY-y)<r);if(i>=0){chon=i;da[i]=1}});
start((W,H)=>mode==='khoi'?khoi(W,H):doD(W,H),{noPause:true});
