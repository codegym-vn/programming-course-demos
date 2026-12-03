/*{"title":"Tìm số x dương có bình phương bằng 2","height":440,"out":72}*/
// khoảng đang xét: [lo, lo + 1] / 10^k
let lo=1n,k=0,bad=null,H0=[];const K=6,p10=e=>10n**BigInt(e),dec=(n,e)=>{const s=n.toString().padStart(e+1,'0');return e?s.slice(0,-e)+','+s.slice(-e):s},trim=s=>s.includes(',')?s.replace(/0+$/,'').replace(/,$/,''):s,sq=(n,e)=>trim(dec(n*n,2*e));
button('Làm lại',()=>{lo=1n;k=0;bad=null;upd()});
function hit(d){const a=lo*10n+BigInt(d),e=k+1,T=2n*p10(2*e),A=trim(dec(a,e)),B=trim(dec(a+1n,e));if(a*a>T)bad=[d,`<p><span class="no">Quá lớn.</span> <span class="q">${A}<sup>2</sup> = ${sq(a,e)}</span> đã lớn hơn 2, nên x nằm bên trái đoạn này.</p>`];
  else if((a+1n)*(a+1n)<T)bad=[d,`<p><span class="no">Quá nhỏ.</span> <span class="q">${B}<sup>2</sup> = ${sq(a+1n,e)}</span> vẫn nhỏ hơn 2, nên x nằm bên phải đoạn này.</p>`];
  else{lo=a;k=e;bad=null}upd()}
function upd(){const A=trim(dec(lo,k)),B=trim(dec(lo+1n,k));say(bad?bad[1]:k===K?`<p><span class="q">${A}<sup>2</sup> &lt; 2 &lt; ${B}<sup>2</sup></span>, nên <b class="q">x = ${dec(lo,k)}…</b></p><p>Phóng to sáu lần mà x vẫn nằm giữa hai vạch. Làm mãi cũng không dừng.</p>`
  :k?`<p><span class="ok">Đúng:</span> ${A}<sup>2</sup> = ${sq(lo,k)} &lt; 2 &lt; ${sq(lo+1n,k)} = ${B}<sup>2</sup>, nên x nằm giữa ${A} và ${B}.</p><p>Đoạn đó được phóng to ở dưới. <b>Chọn tiếp đoạn nhỏ chứa x.</b></p>`
  :`<p>Vì 1<sup>2</sup> &lt; 2 &lt; 2<sup>2</sup> nên x nằm giữa 1 và 2. Đoạn này được chia thành 10 đoạn nhỏ.</p><p><b>Bấm vào đoạn mà em đoán có chứa x.</b></p>`);redraw()}
start((W,H)=>{const x0=14,w=W-28,s=w/10,y1=H*.24,y2=H*.68,end=k===K;
  const line=(y,n,e)=>{ln(x0,y,x0+w,y,C.ink,2.5);for(let j=0;j<=10;j++)ln(x0+j*s,y-(j%10?6:11),x0+j*s,y+(j%10?6:11),C.ink,2);txt(x0-8,y+26,trim(dec(n,e)),{a:'start',s:15});txt(x0+w+8,y+26,trim(dec(n+1n,e)),{a:'end',s:15})};
  if(k){const d=Number(lo%10n),pr=lo/10n;svg+=`<path d="M${x0+d*s} ${y1}L${x0+(d+1)*s} ${y1}L${x0+w} ${y2}L${x0} ${y2}Z" fill="#2563eb" fill-opacity=".1"/>`;line(y1,pr,k-1);ln(x0+d*s,y1,x0+(d+1)*s,y1,C.blue,7);txt(x0+(d+.5)*s,y1-20,'x',{i:1,c:C.blue,s:18})}
  line(y2,lo,k);if(!end)for(let d=0;d<10;d++)put('s'+d,{x:x0+d*s+2,y:y2-46,w:s-4,h:36,t:d+1,on:()=>hit(d),l:`đoạn thứ ${d+1}`,s:`border-radius:7px;font-weight:650;font-size:15px;${bad&&bad[0]===d?'background:#fef2f2;box-shadow:inset 0 0 0 2px #b91c1c;color:#b91c1c':'background:#eef3fd;box-shadow:inset 0 0 0 1.5px #93b4f8;color:#1d4ed8'}`});
  txt(W/2,y2+26,end?'x vẫn nằm giữa hai vạch':W<480?'đoạn thứ mấy?':'x nằm ở đoạn thứ mấy?',{s:14,c:C.mut,w:500})});upd();
