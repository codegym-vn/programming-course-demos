/*{"title":"Tỉ số lượng giác: cạnh nào chia cạnh nào?","height":480,"out":92}*/
// tam giác: tên (đỉnh đầu là góc vuông), hai cạnh góc vuông, góc xoay (độ)
const T=[['DEF',3,2.1,0],['GHK',2.2,3.2,205],['RST',3,2,125],['UVX',2.4,3,60]],QS=[[0,'sin',1],[0,'sin',2],[1,'tan',1],[1,'cos',1],[2,'cot',2],[2,'tan',2],[3,'cos',2],[3,'tan',1]];
const R={sin:['đối','huyền'],cos:['kề','huyền'],tan:['đối','kề'],cot:['kề','đối']};
let i=clamp((+Q.get('c')||1)-1,0,7),got=[],miss=false,clean=0;
const nx=button('Câu tiếp theo',()=>{if(i===7){i=0;clean=0}else i++;got=[];miss=false;ask();redraw()},true);
const V=()=>T[QS[i][0]][0],nm=s=>[...s].sort().join('');
const role=s=>{const n=V(),v=n[QS[i][2]];return!s.includes(n[0])?'huyền':s.includes(v)?'kề':'đối'};
const eq=()=>`<b class="q">${QS[i][1]} ${V()[QS[i][2]]} = ${frac(got[0]||'?',got[1]||'?')}</b>`;
function ask(){nx.hidden=true;say(`<p><b>Câu ${i+1}/8.</b> ${eq()} &nbsp;Bấm vào cạnh ở <b>tử số</b>.</p>`)}
function hit(s){if(got.length>1)return;const need=R[QS[i][1]][got.length],r=role(s),v=V()[QS[i][2]],why={huyền:`${s} đối diện với góc vuông nên là cạnh huyền`,kề:`${s} là cạnh góc vuông có một đầu là ${v}, tức là cạnh kề của góc ${v}`,đối:`${s} nằm đối diện với đỉnh ${v} nên là cạnh đối`}[r];
  if(r!==need){miss=true;say(`<p>${eq()} &nbsp;<span class="no">Chưa đúng.</span> ${why}. Em cần cạnh ${need}.</p>`);return}
  got.push(s);if(got.length===1)say(`<p>${eq()} &nbsp;<span class="ok">Đúng.</span> ${why}. Giờ bấm vào cạnh ở <b>mẫu số</b>.</p>`);
  else{if(!miss)clean++;nx.hidden=false;nx.textContent=i===7?'Làm lại từ đầu':'Câu tiếp theo';say(`<p>${eq()} &nbsp;<span class="ok">Đúng:</span> cạnh ${need===R[QS[i][1]][1]?R[QS[i][1]].join(' chia cạnh '):''}. ${i===0?'Câu sau vẫn tam giác này nhưng xét góc khác.':i===7?`Đúng ngay từ đầu: ${clean}/8 câu.`:''}</p>`)}redraw()}
start((W,H)=>{const[n,a,b,d]=T[QS[i][0]],t=d*Math.PI/180,rot=([x,y])=>[x*Math.cos(t)-y*Math.sin(t),x*Math.sin(t)+y*Math.cos(t)],P=[[0,0],[a,0],[0,-b]].map(rot),xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),mx=Math.min(...xs),my=Math.min(...ys),w=Math.max(...xs)-mx,h=Math.max(...ys)-my,k=Math.min((W-110)/w,(H-72)/h),
  p=P.map(([x,y])=>[(W-w*k)/2+(x-mx)*k,(H-h*k)/2+(y-my)*k]),g=[0,1].map(j=>(p[0][j]+p[1][j]+p[2][j])/3),off=(q,e)=>{const x=q[0]-g[0],y=q[1]-g[1],l=Math.hypot(x,y);return[q[0]+x/l*e,q[1]+y/l*e]};
  poly(p,{c:C.ink,w:3,f:'#f3f6fb'});angle(p[1],p[0],p[2],{c:C.mut,r:22});const v=QS[i][2];angle(p[0],p[v],p[3-v],{r:34,c:C.org});angle(p[0],p[v],p[3-v],{r:29,c:C.org});
  p.forEach((q,j)=>{const[x,y]=off(q,18);txt(x,y,n[j],{s:19,c:j===v?C.org:C.ink})});
  [[0,1],[1,2],[0,2]].forEach(([x,y])=>{const s=n[x]+n[y],A=p[x],Z=p[y],m=[(A[0]+Z[0])/2,(A[1]+Z[1])/2],dx=Z[0]-A[0],dy=Z[1]-A[1],l=Math.hypot(dx,dy),o=p[3-x-y],q=Math.sign((o[0]-m[0])*-dy+(o[1]-m[1])*dx)||1,X=m[0]+dy/l*q*0,Y=m[1],at=got.indexOf(s);
    put(s,{x:X-25,y:Y-18,w:50,h:36,t:s,on:()=>hit(s),l:'cạnh '+s,s:`border-radius:18px;font-size:17px;font-weight:700;background:${at<0?'#fff':'#e5f4ea'};border:2px solid ${at<0?'#1d4ed8':'#15803d'}`})})});ask();
(Q.get('s')||'').split(',').filter(Boolean).forEach(hit);
