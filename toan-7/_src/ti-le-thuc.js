/*{"title":"Đổi chỗ các số: khi nào vẫn là tỉ lệ thức?","height":480,"out":72}*/
const L=[[2,3,6,9],[4,6,10,15],[3,5,12,20]];let i=clamp((+Q.get('c')||1)-1,0,2),P,s0,sel,F,last;
select('Bốn số',L.map((p,j)=>[j,p.join('; ')]),i,v=>{i=+v;load()});button('Làm lại',()=>load());
// P = [tử trái, mẫu trái, tử phải, mẫu phải]; hai cách viết đổi hai vế coi là một
const ok=()=>P[0]*P[3]===P[1]*P[2],key=()=>[P[0]+'/'+P[1],P[2]+'/'+P[3]].sort().join('='),fq=p=>`${frac(p[0],p[1])} = ${frac(p[2],p[3])}`;
function load(){const p=L[i];P=[...p];sel=-1;F=new Map([[key(),[...P]]]);last='';upd()}
function hit(k){if(sel<0||sel===k){sel=sel===k?-1:k}else{const a=P[sel],b=P[k];[P[sel],P[k]]=[b,a];sel=-1;const n=F.has(key());last=ok()?(n?'cu':'moi'):'sai';if(ok()&&!n)F.set(key(),[...P]);s0=[a,b]}upd()}
function upd(){const x=P[0]*P[3],y=P[1]*P[2],[a,b,c,d]=L[i],ch=`${P[0]} · ${P[3]} = ${x}, còn ${P[1]} · ${P[2]} = ${y}`;
  say(sel>=0?`<p>Đang chọn số ${P[sel]}. Bấm vào một số khác để đổi chỗ.</p><p>Em đoán xem đổi xong hai tỉ số có còn bằng nhau không?</p>`
  :!last?`<p>${fq(P)} là một tỉ lệ thức, vì ${P[0]} · ${P[3]} = ${P[1]} · ${P[2]}.</p><p><b>Bấm hai số để đổi chỗ cho nhau. Em hãy tìm đủ 4 tỉ lệ thức từ bốn số này.</b></p>`
  :last==='sai'?`<p><span class="no">Không còn là tỉ lệ thức:</span> ${ch}.</p><p>Trong tỉ lệ thức, ${a} phải nằm chéo với ${d}, và ${b} nằm chéo với ${c}.</p>`
  :F.size===4&&last==='moi'?`<p><span class="ok">Đủ 4 tỉ lệ thức!</span> Cả bốn đều giữ ${a} chéo với ${d}, ${b} chéo với ${c}.</p><p>Vì thế chúng cùng cho đẳng thức <b class="q">${a} · ${d} = ${b} · ${c}</b>.</p>`
  :last==='moi'?`<p><span class="ok">Thêm một tỉ lệ thức mới.</span> Hai tích chéo vẫn bằng nhau: <span class="q">${P[0]} · ${P[3]} = ${P[1]} · ${P[2]} = ${x}</span>.</p>`
  :`<p>Vẫn là tỉ lệ thức, nhưng cách này đã có trong danh sách (đổi hai vế cho nhau vẫn tính là một).</p>`);redraw()}
load();start((W,H)=>{const bw=Math.min(72,W*.19),bh=50,cx=W/2,g=Math.min(120,W*.27),y1=8,y2=H*.6-bh-4,ym=(y1+y2+bh)/2,g1=ok(),X=[cx-g,cx-g,cx+g,cx+g],Y=[y1,y2,y1,y2];
  ln(X[0],y1+bh/2,X[3],y2+bh/2,C.blue,2.5,g1?'':'6 5');ln(X[1],y2+bh/2,X[2],y1+bh/2,C.org,2.5,g1?'':'6 5');
  for(const s of[-1,1])ln(cx+s*g-bw*.62,ym,cx+s*g+bw*.62,ym,C.ink,3);txt(cx,ym,g1?'=':'≠',{s:40,c:g1?C.green:C.red});
  const k=[0,1,2,3];k.forEach(j=>put('n'+P[j],{x:X[j]-bw/2,y:Y[j],w:bw,h:bh,t:P[j],on:()=>hit(j),l:'số '+P[j],s:`border-radius:10px;font-size:26px;font-weight:700;background:${sel===j?'#fde68a':'#fff'};box-shadow:inset 0 0 0 2px ${j%3?C.org:C.blue}`}));
  const pd=(x,a,t,c)=>txt(x,H*.6+14,t,{a,c,s:15});pd(cx-g-bw*.4,'start',`${P[0]} · ${P[3]} = ${P[0]*P[3]}`,C.blue);pd(cx+g+bw*.4,'end',`${P[1]} · ${P[2]} = ${P[1]*P[2]}`,C.org);
  const w=Math.min(150,W/4),l=[...F.values()],yy=H*.6+38;for(let j=0;j<4;j++)put('f'+j,{x:cx+(j-2)*w+3,y:yy,w:w-6,h:H-yy-2,t:l[j]?`<span>${fq(l[j])}</span>`:'?',s:`font-size:${W<480?16:19}px;border-radius:8px;${l[j]?'background:#f0fdf4;box-shadow:inset 0 0 0 1.5px #15803d':'color:#64748b;box-shadow:inset 0 0 0 1.5px #cbd5e1'}`})});
