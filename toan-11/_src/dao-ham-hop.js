/*{"title":"Đạo hàm của sin kx: có cần nhân thêm k không?","height":540,"out":74}*/
// Đo hệ số góc của tiếp tuyến tại nhiều điểm rồi so với công thức em chọn.
const PI=Math.PI;let k=+Q.get('k')||2,n=2,g='',seenX=new Set([2]);
const sk=seg('Hàm số',[['1','sin x'],['2','sin 2x'],['3','sin 3x']],''+k,v=>{k=+v;g='';n=2;rx.put(2);seenX=new Set([2]);sg.set('');names();upd()});
const sg=seg("Em chọn y' =",[['1','cos 2x'],['k','2cos 2x']],'',v=>{g=v;upd()});
const rx=range('Tiếp điểm',0,24,2,v=>{n=v;seenX.add(v);upd()},v=>`x = ${lb(v)}`);
function lb(v){if(!v)return'0';const q=gcd(v,12),a=v/q,b=12/q;return(a>1?a:'')+'π'+(b>1?'/'+b:'')}
function names(){const[a,b]=sg.children,s=k>1?k:'';a.textContent=`cos ${s}x`;b.textContent=`${s}cos ${s}x`;b.hidden=k===1}
function upd(){const f=`sin ${k>1?k:''}x`,s=k*Math.cos(k*n*PI/12),ok=g==='k'||k===1,e=seenX.size;
  if(!g)say(`<p>Kéo tiếp điểm. Hệ số góc của tiếp tuyến, đang là <b class="q">${sl(s)}</b>, được ghi thành chấm ở hình dưới.</p><p><b>Đoán xem đạo hàm của y = ${f} là gì?</b></p>`);
  else if(ok)say(`<p><span class="ok">Khớp.</span> ${k>1?`Các chấm lên tới ${k} chứ không chỉ tới 1.`:'Các chấm nằm đúng trên đường cong.'}</p><p>${k>1?`Đồ thị y = ${f} bị co ngang ${k} lần nên dốc gấp ${k} lần. Đó là thừa số u' = ${k}.`:"Ở đây u = x nên u' = 1, không thấy thừa số nào. Thử sin 2x xem."}</p>`);
  else say(`<p><span class="no">Không khớp.</span> Tại x = 0, tiếp tuyến có hệ số góc ${k} nhưng cos 0 = 1.</p><p>Công thức này quên nhân với đạo hàm của u = ${k}x.</p>`);redraw()}
function sl(s){const r=Math.round(s*100)/100;return(Math.abs(r-s)>1e-6?'≈ ':'')+vn(s)}
start((W,H)=>{const m=W<480,a=H*.4,o={x:[0,2*PI+.15],num:false,grid:false},L=m?30:38,p=plane(W,H,{...o,y:[-1.35,1.35],box:[L,14,W-L-(m?18:22),a-20]}),q=plane(W,H,{...o,y:[-3.5,3.5],box:[L,a+16,W-L-(m?18:22),H-a-22],yl:"y'"});
  for(const[z,ys]of[[p,[-1,1]],[q,[-3,-2,-1,1,2,3]]]){for(const y of ys){ln(z.X(0),z.Y(y),z.X(2*PI),z.Y(y),'#e8ecf2',1);txt(z.X(0)-13,z.Y(y),neg(y),{s:12,c:C.mut,w:500,a:'end'})}}
  txt(p.X(0)-16,p.Y(0),'O',{s:13});txt(q.X(0)-16,q.Y(0),'O',{s:13});for(let i=1;i<5;i++){const x=p.X(i*PI/2);ln(x,p.Y(1),x,p.Y(-1),'#eef1f5',1);ln(x,q.Y(3),x,q.Y(-3),'#eef1f5',1)}
  p.fn(x=>Math.sin(k*x),C.blue,{from:0,to:2*PI});const x=n*PI/12,y=Math.sin(k*x),s=k*Math.cos(k*x),d=.62/Math.hypot(1,s*.6);p.clip(()=>ln(p.X(x-d),p.Y(y-s*d),p.X(x+d),p.Y(y+s*d),C.org,3));
  if(g){const c=g==='k'||k===1?C.green:C.red,f=g==='k'?k:1;q.fn(t=>f*Math.cos(k*t),c,{from:0,to:2*PI,d:c===C.red?'7 5':''})}
  (g?[...Array(25).keys()]:[...seenX]).forEach(v=>dot(q.X(v*PI/12),q.Y(k*Math.cos(k*v*PI/12)),C.org,4.5));
  ln(p.X(x),p.Y(y),p.X(x),q.Y(s),C.org,1.2,'3 4');circ(q.X(x),q.Y(s),8,{c:C.org});for(const[v,t]of[[PI,'π'],[2*PI,'2π']]){txt(p.X(v)+(v>4?11:k===2?10:-10),p.Y(0)+13,t,{s:12,c:C.mut});txt(q.X(v)+(v>4?11:-9),q.Y(0)+13,t,{s:12,c:C.mut})}
  grip(p.X(x),p.Y(y),px=>{n=clamp(Math.round(p.ix(px)/PI*12),0,24);seenX.add(n);rx.put(n);upd()},C.org)});names();if(Q.get('g')){g=Q.get('g');sg.set(g)}upd();
