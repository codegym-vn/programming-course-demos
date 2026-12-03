/*{"title":"Đo tốc độ truyền âm","height":530,"out":124,"label":"Ống thuỷ tinh có loa ở một đầu và pit-tông di chuyển, thang đo độ to và bảng số liệu"}*/
// Ống kín ở pit-tông: to nhất khi ℓ + e = λ/4 + nλ/2, e: phần hiệu chỉnh ở miệng ống. Phòng 25 °C.
document.head.insertAdjacentHTML('beforeend','<style>#out table{border-collapse:collapse;width:100%;table-layout:fixed;margin:0 0 4px;font-size:13.5px;line-height:1.35;text-align:center;font-variant-numeric:tabular-nums}#out td,#out th{border:1px solid var(--line);padding:0 2px;font-weight:500;white-space:nowrap}#out th{background:var(--soft)}#out th:first-child{width:24%}@media(max-width:480px){#out table{font-size:13px}#out p{line-height:1.35}}</style>');
const V=331.4*Math.sqrt(1+25/273.15),E=.9,R=rng(Date.now()%1e6);let f=+(Q.get('f')||500),l=+(Q.get('l')||6),d=[],l1=0,loi='',t=0,ac=null,os=null,gn=null,ky=0;
const lam=()=>V/f*100,muc=()=>.12/Math.hypot(Math.cos(TAU*(l+E)/lam()),.12); // độ to tương đối 0..1
const nhac=()=>[0,1,2,3].map(n=>lam()/4+n*lam()/2-E).filter(x=>x<96);
const rl=range('Vị trí pit-tông ℓ',5,95,.1,l,v=>'khoảng '+Math.round(v)+' cm',v=>{l=v;loi=''});rl.closest('.f').style.flex='1 1 260px';
const sf=select('Tần số loa',[['500','500 Hz'],['600','600 Hz'],['800','800 Hz']],f+'',v=>{f=+v;lai()});
const bg=button('',ghi,true),ba=button('Bật tiếng',()=>{if(os){tat();return}try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();os=ac.createOscillator();gn=ac.createGain();gn.gain.value=0;os.connect(gn).connect(ac.destination);os.start();ba.textContent='Tắt tiếng'}catch(e){os=null}});
function tat(){if(os){os.stop();os=null;ba.textContent='Bật tiếng'}}document.addEventListener('visibilitychange',()=>{if(document.hidden)tat()});
function lai(){d=[];l1=0;loi='';lab()}
function lab(){bg.textContent=d.length>2?'Đo lại từ đầu':`Ghi ℓ${l1?'₂':'₁'} lần ${d.length+1}`}
function ghi(){if(d.length>2){lai();return}loi='';const n=nhac(),i=n.findIndex(x=>Math.abs(x-l)<1.6),doc=Math.round((l+(R()+R()-1)*.25)*10)/10;
  if(i<0){loi='Chỗ này chưa phải to nhất. Dịch pit-tông chậm, tìm nơi thang độ to lên cao nhất rồi mới ghi.';return}
  if(!l1){l1=[doc,i]}
  else if(i===l1[1]){loi='Vẫn là vị trí ℓ₁. Kéo pit-tông ra xa loa tới lần to tiếp theo.';return}
  else if(Math.abs(i-l1[1])>1){loi='Hai vị trí phải liên tiếp nhau, em đã bỏ qua một lần to ở giữa. Tìm lại ℓ₂.';return}
  else{d.push([l1[0],doc].sort((a,b)=>a-b));l1=0;l=6;rl.put(l)}lab()}
let hs=[];drags(()=>hs);
start((W,H,_,dt)=>{t+=dt;const wide=W>560,x0=wide?96:58,x1=W-14,X=v=>x0+v/100*(x1-x0),ht=wide?80:48,cy=(wide?24:20)+ht/2,m=muc(),P=X(l);ky+=(m*(1+.025*Math.sin(t*7.3)+.015*Math.sin(t*17))-ky)*Math.min(1,dt*9);
  if(os){os.frequency.value=f;gn.gain.setTargetAtTime(.1*m*m+.003,ac.currentTime,.04)}
  // ống, cột khí, pit-tông
  box(x0,cy-ht/2,P-x0,ht,0,'#eff6ff');
  // sóng dừng li độ của không khí (chỉ minh hoạ)
  const k=TAU/lam(),a=m*ht*.4,c=Math.cos(t*5);for(const q of[1,-1]){const p=[];for(let i=0;i<=80;i++){const v=l*i/80;p.push([X(v),cy+q*Math.sin(k*(l-v))*a])}line(p,'#93c5fd',1.4,[4,3])}const p=[];for(let i=0;i<=80;i++){const v=l*i/80;p.push([X(v),cy+c*Math.sin(k*(l-v))*a])}line(p,K.blue,2.2);
  line([[P,cy],[W,cy]],'#64748b',5);box(P,cy-ht/2+2,wide?13:10,ht-4,2,'#b45309','#78350f',1.3);
  for(const q of[-1,1])line([[x0,cy+q*ht/2],[x1,cy+q*ht/2]],'#64748b',3);
  // loa
  const s=wide?1:.78,xl=x0-9*s;box(xl-62*s,cy-16*s,20*s,32*s,3,'#334155','#0f172a',1.3);g.beginPath();g.moveTo(xl-42*s,cy-13*s);g.lineTo(xl-6*s+c*1.5,cy-34*s);g.lineTo(xl-6*s+c*1.5,cy+34*s);g.lineTo(xl-42*s,cy+13*s);g.closePath();g.fillStyle='#94a3b8';g.fill();g.strokeStyle='#1f2937';g.lineWidth=1.5;g.stroke();g.beginPath();g.ellipse(xl-9*s+c*1.5,cy,5*s,13*s,0,0,TAU);g.fillStyle='#1f2937';g.fill();
  // thước
  const ry=cy+ht/2+12;box(x0,ry,x1-x0,25,2,'#fde9b8','#b98a2f',1.2);for(let i=0;i<=100;i+=wide?1:2)line([[X(i),ry],[X(i),ry+(i%10?i%5?4:6:9)]],'#6b4e12',i%10?.8:1.4);for(let i=wide?10:20;i<100;i+=wide?10:20)T(i+'',X(i),ry+17,{s:12,min:11,c:'#5b430f'});T('cm',X(wide?3.5:7),ry+17,{s:12,min:11,c:'#5b430f'});
  line([[P,cy+ht/2-2],[P,ry+25]],K.red,2);ball(P+5,cy,9,'#fde68a','','',K.org);hs=[{x:P+5,y:cy,r:40,on:x=>{l=clamp(Math.round((x-5-x0)/(x1-x0)*1000)/10,5,95);rl.put(l);loi=''}}];
  // vạch đã đánh dấu
  if(l1){line([[X(l1[0]),ry-9],[X(l1[0]),ry+25]],K.green,2.4);T('ℓ₁',X(l1[0]),ry+36,{s:14,w:700,c:K.green})}
  // máy phát tần số và thang độ to
  const by=ry+54,bh=clamp(H-by-8,60,92),gw=wide?150:112;box(8,by,gw,bh,6,'#475569','#1f2937',1.5);box(18,by+8,gw-20,bh*.42,3,'#1f2937');T(f+' Hz',8+gw/2,by+9+bh*.21,{c:'#86efac',w:700,s:17,min:15});T('máy phát tần số',8+gw/2,by+bh-11,{s:12,min:11,c:'#fff'});g.beginPath();g.moveTo(xl-52*s,cy+16*s);g.bezierCurveTo(xl-60*s,cy+70,26,by-30,26,by);g.strokeStyle='#1f2937';g.lineWidth=2;g.stroke();
  const mx=gw+(wide?40:26),mw=W-mx-14,n=24,on=ky*n;T('độ to của âm nghe được',mx,by+6,{a:'left',s:13,c:K.mut});for(let i=0;i<n;i++)box(mx+i*mw/n,by+20,mw/n-2.5,bh-24,2,i<on?(i<n*.6?'#22c55e':i<n*.85?'#eab308':'#ef4444'):'#e5e9f0');
  const vv=d.map(q=>2*(q[1]-q[0])/100*f),full=d.length>2,tb=vv.reduce((a,b)=>a+b,0)/3,sai=vv.reduce((a,b)=>a+Math.abs(b-tb),0)/3;
  const r1=[0,1,2].map(i=>`<td>${d[i]?vn(d[i][0],1):l1&&i===d.length?vn(l1[0],1):'&nbsp;'}</td>`).join(''),r2=[0,1,2].map(i=>`<td>${d[i]?vn(d[i][1],1):'&nbsp;'}</td>`).join(''),r3=[0,1,2].map(i=>`<td>${d[i]?vn(vv[i],0):'&nbsp;'}</td>`).join('');
  say(`<table><tr><th>Lần đo</th><th>1</th><th>2</th><th>3</th></tr><tr><th>ℓ₁ (cm)</th>${r1}</tr><tr><th>ℓ₂ (cm)</th>${r2}</tr><tr><th>v (m/s)</th>${r3}</tr></table><p>${loi?`<span class="no">${loi}</span>`
   :full?`<b>v = ${vn(tb,0)} ± ${vn(Math.max(1,Math.ceil(sai)),0)} m/s.</b> Trong không khí 25 °C, v khoảng 346 m/s. Thử tần số khác: v có đổi không?`
   :l1?'Kéo tiếp pit-tông ra xa loa tới lần âm to nhất kế tiếp.':d.length?'Hai lần to liên tiếp cách nhau λ/2 nên v = 2(ℓ₂ − ℓ₁)f. Đo tiếp cho đủ 3 lần.':'Kéo pit-tông từ từ ra xa loa, tìm vị trí đầu tiên âm to nhất rồi ghi ℓ₁.'}</p>`)
},{noPause:true});lab();
if(Q.has('n'))for(let i=0;i<+Q.get('n');i++){l=nhac()[i%2]+(R()-.5)*.6;ghi()}
