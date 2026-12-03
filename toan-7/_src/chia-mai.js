/*{"title":"Chia mãi không hết: số dư quay vòng","height":540,"out":72}*/
const L=[[3,7],[5,6],[8,11],[7,12],[3,8],[1,13]];let i=clamp((+Q.get('c')||1)-1,0,5),R,D,st;
select('Phép chia',L.map((p,j)=>[j,`${p[0]} : ${p[1]}`]),i,v=>{i=+v;load()});
const go=button('Chia tiếp',()=>st==='xong'||st==='het'?load():step(),true);
// D[k] là chữ số thứ k sau dấu phẩy, sinh ra từ số dư R[k]
function load(){const[a,b]=L[i];R=[a];D=[];st='chia';go.textContent='Chia tiếp';say(`<p>${a} nhỏ hơn ${b} nên phần nguyên của thương là 0, dư ${a}. Chia tiếp để viết các chữ số sau dấu phẩy.</p><p><b>Em đoán xem phép chia này có dừng không?</b></p>`);go.disabled=false;redraw()}
function step(){const b=L[i][1],r=R[R.length-1],q=Math.floor(r*10/b),n=r*10%b,old=R.indexOf(n);D.push(q);R.push(n);const t=`<span class="q">${r*10} : ${b}</span> được ${q}, dư ${n}.`;
  if(n===0){st='het';say(`<p>${t} <span class="ok">Số dư bằng 0 nên phép chia dừng lại.</span></p><p><span class="q">${L[i][0]} : ${b} = <b>0,${D.join('')}</b></span> là số thập phân hữu hạn.</p>`);go.textContent='Chia lại'}
  else if(old>=0){st='lap';go.disabled=true;say(`<p>${t} <b>Số dư ${n} đã gặp rồi!</b> Từ đây mọi bước sẽ lặp lại như cũ.</p><p>Bấm vào <b>chữ số đầu tiên của chu kì</b> ở dãy trên.</p>`)}
  else say(`<p>${t}</p><p>Số dư ${n} chưa gặp lần nào, em chia tiếp.</p>`);redraw()}
function hit(k){const n=R[R.length-1],s=R.indexOf(n);if(k!==s)return say(`<p><span class="no">Chưa đúng.</span> Chữ số ${D[k]} đó sinh ra từ số dư ${R[k]}, còn số dư vừa lặp lại là ${n}.</p>`);
  st='xong';go.disabled=false;go.textContent='Chia lại';const p=D.slice(s).join('');say(`<p><span class="ok">Đúng.</span> Chu kì là ${p}${s?`, còn ${D.slice(0,s).join('')} không lặp lại nên ở ngoài ngoặc`:''}.</p><p><span class="q">${L[i][0]} : ${L[i][1]} = <b>0,${D.slice(0,s).join('')}(${p})</b></span></p>`);redraw()}
load();start((W,H)=>{const b=L[i][1],x0=W<480?62:110,s=Math.min(44,(W-x0-34)/7),lp=st==='lap'||st==='xong',s0=lp?R.indexOf(R[R.length-1]):99;
  txt(0,23,W<480?'Thương':'Các chữ số',{a:'start',s:14,c:C.mut,w:500});txt(0,53,'Từ số dư',{a:'start',s:14,c:C.mut,w:500});put('0',{x:x0,y:4,w:24,h:36,t:'0,',s:'font-size:24px;font-weight:700'});
  D.forEach((d,k)=>{const c=st==='xong'&&k>=s0;put('d'+k,{x:x0+26+k*s,y:4,w:s-4,h:36,t:d,on:st==='lap'?()=>hit(k):null,l:'chữ số '+d,s:`font-size:24px;font-weight:700;border-radius:7px;${st==='lap'?'background:#eef3fd;box-shadow:inset 0 0 0 1.5px #93b4f8;':c?'background:#dcfce7;box-shadow:inset 0 0 0 2px #15803d;':''}`});txt(x0+26+k*s+s/2-2,53,R[k],{s:14,c:C.org})});
  const cy=70+(H-72)/2,r=Math.min((H-72)/2-20,W/2-24,170),P=n=>{const a=n/b*2*Math.PI-Math.PI/2;return[W/2+r*Math.cos(a),cy+r*Math.sin(a)]},nr=Math.min(17,r*Math.PI/b*.8);
  for(let k=1;k<R.length;k++){const p=P(R[k-1]),q=P(R[k]),c=lp&&k>s0?C.green:C.blue,d=Math.hypot(q[0]-p[0],q[1]-p[1]);if(d<1){const u=[(p[0]-W/2)/r,(p[1]-cy)/r],m=[p[0]-u[0]*(nr+11),p[1]-u[1]*(nr+11)];circ(...m,12,{c,w:3});continue}const e=nr+3,ux=(q[0]-p[0])/d,uy=(q[1]-p[1])/d,o=5;arrow(p[0]+ux*e-uy*o,p[1]+uy*e+ux*o,q[0]-ux*e-uy*o,q[1]-uy*e+ux*o,c,k===R.length-1?3.4:2.2)}
  for(let n=0;n<b;n++){const p=P(n),on=R.includes(n),cur=R[R.length-1]===n;circ(...p,nr,{f:cur?'#b45309':on?'#fde7c3':'#f1f5f9',c:on?C.org:'#cbd5e1'});svg+=`<text x="${p[0]}" y="${p[1]}" font-size="${nr*.95}" font-weight="700" text-anchor="middle" dominant-baseline="central" fill="${cur?'#fff':on?C.ink:C.mut}">${n}</text>`}
  txt(W/2,cy,'Số dư',{c:C.mut,s:14,w:500})});
