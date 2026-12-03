/*{"title":"Chọn lọc tự nhiên","height":600,"out":66,"label":"Bướm có màu khác nhau đậu trên vỏ cây; người học làm chim săn bướm, biểu đồ màu của quần thể qua các thế hệ"}*/
// ?nen=sang|sam ; th: số thế hệ chim tự săn sẵn
const rd=rng(Q.has('th')?23:Date.now()%1e6),N=20,AN=10,NEN={sang:.14,sam:.86};let nen=Q.get('nen')==='sam'?'sam':'sang',P=[],LS=[],an=0,cho=0,tu=0,doi=0;
const mau=v=>{const a=[226,220,203],b=[62,53,46];return`rgb(${a.map((x,i)=>Math.round(lerp(x,b[i],clamp(v,0,1)))).join()})`},tb=a=>a.reduce((s,m)=>s+m.v,0)/a.length;
seg('Vỏ cây',[['sang','Sáng'],['sam','Sẫm']],nen,v=>{if(v!==nen)doi=LS.length;nen=v});
const bt=button('Chim tự săn',()=>{if(!tu&&!cho)tu=.01}),b5=button('Qua 5 thế hệ',()=>{if(cho||tu)return;for(let i=0;i<5;i++)the()}),bx=button('Làm lại',()=>lam());
// màu mỗi con: 0 sáng .. 1 sẫm. Con giống bố mẹ, lệch chút ít do biến dị
function xep(a){const o=Array.from({length:N},(_,i)=>i).sort(()=>rd()-.5);P=a.map((v,i)=>({v,o:o[i],x:rd(),y:rd(),a:rd()*TAU,s:rd()*1e3|0,die:0}));an=0;LS.push({m:P.map(p=>p.v).sort((a,b)=>a-b),nen});if(LS.length>60)LS.shift()}
function lam(){LS=[];cho=tu=doi=0;xep(Array.from({length:N},(_,i)=>clamp(.04+.92*(i+.5)/N+(rd()-.5)*.04,0,1)))}
function sinh(){const s=P.filter(p=>!p.die).slice(0,N-AN),a=[];for(const p of s)for(let i=0;i<2;i++)a.push(clamp(p.v+(rd()+rd()+rd()-1.5)*.13,0,1));xep(a)}
// chim tự săn: con càng khác màu vỏ cây càng dễ bị thấy
function moi1(){const s=P.filter(p=>!p.die),w=s.map(p=>.02+Math.pow(Math.abs(p.v-NEN[nen]),1.6));let r=rd()*w.reduce((a,b)=>a+b,0);for(let i=0;i<s.length;i++)if((r-=w[i])<0)return s[i];return s[s.length-1]}
function bat(p){if(p.die||an>=AN||cho||!P.includes(p))return;p.die=.001;an++;if(an>=AN)cho=.001}
function the(){while(an<AN){const p=moi1();p.die=1;an++}cho=0;sinh()}
lam();for(let i=+(Q.get('th')||0);i-->0;)the();
// bướm đêm đậu: hai cánh trước xoè, thân, vân sẫm nhẹ
function buom(x,y,s,p){const u=p.die;g.save();g.translate(x,y-u*30);g.rotate(p.a);g.globalAlpha=1-u;g.scale(1-u*.5,1-u*.5);const c=mau(p.v),d=mau(p.v+.13),r=rng(p.s*7919+3);g.lineWidth=.9;g.strokeStyle=d;for(const k of[-1,1]){g.beginPath();g.moveTo(0,-s*.3);g.quadraticCurveTo(k*s*.6,-s*.5,k*s,s*.1);g.quadraticCurveTo(k*s*.85,s*.5,k*s*.42,s*.46);g.quadraticCurveTo(k*s*.2,s*.5,0,s*.1);g.closePath();g.fillStyle=c;g.fill();g.stroke();for(let i=0;i<6;i++){g.beginPath();g.arc(k*s*(.2+r()*.55),s*(-.2+r()*.5),s*.05,0,TAU);g.fillStyle=d;g.fill()}line([[k*s*.5,-s*.28],[k*s*.38,s*.4]],d,.9)}
  g.beginPath();g.ellipse(0,s*.05,s*.11,s*.42,0,0,TAU);g.fillStyle=d;g.fill();for(const k of[-1,1])line([[0,-s*.36],[k*s*.2,-s*.6]],d,1);g.restore()}
function vo(x,y,w,h){const v=NEN[nen];g.save();g.beginPath();g.roundRect(x,y,w,h,10);g.clip();g.fillStyle=mau(v);g.fillRect(x,y,w,h);for(let i=0;i<w/5;i++){const a=x+nhNg(i)*w,b=y+nhNg(i+500)*h,l=16+nhNg(i+900)*46;line([[a,b],[a+3*nhNg(i+7)-1,b+l*.5],[a+4*nhNg(i+9)-2,b+l]],mau(v+(i%3?.11:-.1)),1+nhNg(i+77)*2)}
  for(let i=0;i<w/13;i++){const a=x+nhNg(i+1300)*w,b=y+nhNg(i+1700)*h,r=3+nhNg(i+33)*6;g.beginPath();g.ellipse(a,b,r*1.3,r*.8,nhNg(i)*3,0,TAU);g.fillStyle=mau(v+(nhNg(i+5)-.5)*.2);g.fill()}g.restore()}
let hb=[];function draw(W,H,dt,rt){const w=W>560,hs=H*(w?.66:.64),c=w?7:5,r=Math.ceil(N/c),cw=(W-8)/c,ch=(hs-8)/r,s=Math.min(cw*.3,ch*.36,24);for(const p of P)if(p.die)p.die=Math.min(1,p.die+rt*3);
  if(tu){tu+=rt;if(tu>.22){tu=.01;bat(moi1());if(an>=AN)tu=0}}if(cho){cho+=rt;if(cho>.9){cho=0;sinh()}}
  vo(0,0,W,hs);hb=[];for(const p of P){const x=4+cw*(p.o%c+.5)+(p.x-.5)*(cw-2*s),y=4+ch*((p.o/c|0)+.5)+(p.y-.5)*(ch-2*s);if(p.die<1)buom(x,y,s,p);if(!p.die)hb.push({x,y,p})}
  T(`đã bắt ${an}/${AN}`,W-2,hs+12,{a:'right',s:15,min:13,w:750,c:K.red});
  const gy=hs+24,gh=H-gy-17,m=w?16:9,x0=4,cc=(W-8)/m,D=LS.slice(-m),k0=LS.length-D.length;T('Màu của 20 con bướm ở mỗi thế hệ',2,hs+12,{a:'left',s:13,min:12,w:650});D.forEach((q,i)=>{const X=x0+cc*i+2,h=gh/N;q.m.forEach((v,j)=>{g.fillStyle=mau(v);g.fillRect(X,gy+h*j,cc-5,h+.4)});g.strokeStyle='#64748b';g.lineWidth=1.2;g.strokeRect(X,gy,cc-5,gh);T(''+(k0+i+1),X+cc/2-2,H-7,{s:12,min:11,w:i===D.length-1?750:500,c:K.mut})});
  const n=LS.length,d=Math.abs(tb(P)-NEN[nen]);
  say(cho?'<p>Những con còn lại sinh sản. Con non <b>giống bố mẹ</b> về màu cánh.</p>':n===1&&an<1?'<p>Em là chim. Bấm thật nhanh vào <b>10 con bướm</b> em thấy trước tiên.</p>':n<4?`<p>Thế hệ ${n}. Con dễ thấy bị ăn, con lẫn vào vỏ cây thì sống sót. Săn tiếp vài thế hệ và nhìn các cột màu.</p>`:d<.16?`<p><span class="ok">Phần lớn bướm đã giống màu vỏ cây.</span> Không con nào tự đổi màu; chỉ là con khó thấy sống sót và sinh nhiều con hơn. ${doi?'':`Thử đổi vỏ cây.`}</p>`:doi&&n-doi<3?'<p>Vỏ cây đổi màu, bướm trước đây khó thấy nay lại <b>dễ thấy</b>. Săn tiếp xem quần thể đổi thế nào.</p>':'<p>Màu của quần thể đang dịch dần về phía màu vỏ cây qua từng thế hệ.</p>')}
$('stage').firstElementChild.addEventListener('pointerdown',e=>{const r=e.target.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;let b=null,m=28;for(const h of hb){const d=Math.hypot(h.x-x,h.y-y);if(d<m){m=d;b=h}}if(b){tu=0;bat(b.p)}});$('stage').firstElementChild.style.cursor='crosshair';
start(draw,{noPause:true});
