/*{"title":"Biết hai cạnh và một góc không xen giữa: mấy tam giác?","height":470,"out":76}*/
// Â = 30°, AC = 10; C cao 5 so với tia Ax. CB = a xoay quanh C, th là góc lệch so với phương thẳng đứng (độ).
const CX=10*Math.cos(Math.PI/6),D=180/Math.PI;let a=clamp(+Q.get('a')||7,4,12),th=0,moved=false,got=new Set();
const ra=range('Độ dài BC',4,12,a,v=>{a=v;moi()});
const rt=range('Xoay BC',-80,80,0,v=>{xoay(v,1.01)},v=>neg(v)+'°');
const goc=()=>a<5?[]:a===5?[0]:a<10?[Math.acos(5/a)*D,-Math.acos(5/a)*D]:[Math.acos(5/a)*D];
function moi(){th=0;moved=false;got.clear();rt.put(0);upd()}
function xoay(v,e){moved=true;const g=goc().find(g=>Math.abs(g-v)<=e);th=g??v;if(g!=null)got.add(goc().indexOf(g));upd()}
const B=t=>[CX+a*Math.sin(t/D),5-a*Math.cos(t/D)],gB=j=>a===5?90:j===0?90-goc()[0]:90+goc()[0];
function upd(){const n=goc().length,s=5/a,at=goc().findIndex(g=>g===th&&moved);let t,h=`<p>Â = 30°, AC = 10, <b>BC = ${a}</b>. `;
  if(!moved)t='Em đoán vẽ được mấy tam giác như vậy?</p><p><b>Xoay cạnh BC cho B chạm tia Ax</b> để kiểm tra.</p>';
  else if(!n)t=`</p><p>C cách tia Ax là AC · sin 30° = 5, còn BC chỉ dài ${a}. <span class="no">B không thể chạm tia Ax.</span></p>`;
  else if(got.size===n)t=n===2?`<span class="ok">Có hai tam giác.</span></p><p>sin B = 10 · sin 30° : ${a} ${a===8?'=':'≈'} ${vn(s,3)} ứng với cả góc nhọn (≈ ${vn(gB(0),1)}°) lẫn góc tù (≈ ${vn(gB(1),1)}°).</p>`
    :`<span class="ok">Chỉ có một tam giác</span>, góc B ${a===5||a===10?'=':'≈'} ${vn(gB(0),1)}°.</p><p>${a===5?'BC vừa đúng khoảng cách từ C tới tia Ax nên chỉ chạm một điểm.':a===10?'Xoay về phía A thì B trùng A, không còn là tam giác.':'BC dài hơn AC nên xoay về phía A thì B rơi ra ngoài tia Ax.'}</p>`;
  else t=at>=0?`Được một tam giác, góc B ≈ ${vn(gB(at),1)}°.</p><p><b>Còn vị trí nào khác của B không?</b> Xoay tiếp về phía kia.</p>`:`</p><p>${th===0&&a===5?'':B(th)[1]>0?'B còn ở trên tia Ax.':'B đã xuống dưới tia Ax.'} Xoay tiếp cho B nằm đúng trên tia.</p>`;
  say(h+t);redraw()}
start((W,H)=>{const rg=Math.max(a,6)+.6,k=Math.min((W-32)/(CX+rg),(H-44)/Math.max(a,6)),x0=(W-k*(CX+rg))/2+6,y0=(H-k*Math.max(a,6))/2+5*k,X=v=>x0+v*k,Y=v=>y0-v*k,A=[X(0),Y(0)],c=[X(CX),Y(5)],g=goc();
  ln(X(0),Y(0),X(CX+rg),Y(0),C.ink,2.2);txt(X(CX+rg)-4,Y(0)+15,'x',{i:1});
  {const p=[];for(let t=-80;t<=80;t+=4){const q=B(t);p.push([X(q[0]),Y(q[1])])}poly(p,{open:1,c:'#b9c4d6',w:1.5,d:'4 6'})}
  got.forEach(j=>{const b=B(g[j]),p=[X(b[0]),Y(0)];poly([A,c,p],{f:j?C.org:C.blue,fo:.14,c:j?C.org:C.blue,w:2});});
  ln(A[0],A[1],c[0],c[1],C.ink,2.8);angle(c,A,[X(5),Y(0)],{r:Math.max(26,k*1.8),t:k>18?'30°':null});
  got.forEach(j=>{const b=B(g[j]),p=[X(b[0]),Y(0)];dot(p[0],p[1],j?C.org:C.blue,5);txt(p[0]+(g.length<2?0:j?-4:4),p[1]+17,g.length<2?'B':j?'B_2':'B_1',{c:j?C.org:C.blue})});
  txt(A[0]-12,A[1]+12,'A');txt(c[0],c[1]-14,'C');txt((A[0]+c[0])/2-10,(A[1]+c[1])/2-14,'10');
  const b=B(th),p=[X(b[0]),Y(b[1])];ln(c[0],c[1],p[0],p[1],C.red,3.2);dot(c[0],c[1]);
  grip(p[0],p[1],(px,py)=>{const v=clamp(Math.atan2(px-c[0],py-c[1])*D,-80,80);rt.put(Math.round(v));xoay(v,3)},C.red);if(!got.size||Math.abs(b[1])>.8)txt(p[0]+16,p[1]-10,'B',{c:C.red})});upd();
