/*{"title":"Cộng hai phân số khác mẫu: tìm cỡ ô chung","height":480,"out":84}*/
const L=[[1,2,1,3],[1,4,2,3],[2,5,1,2]];let i=clamp((+Q.get('c')||1)-1,0,2),n=+Q.get('n')||4;
select('Phép cộng',L.map((p,j)=>[j,`${p[0]}/${p[1]} + ${p[2]}/${p[3]}`]),i,v=>{i=+v;n=4;rn.put(n);upd()});
const rn=range('Chia thành',2,24,n,v=>{n=v;upd()},v=>v+' phần bằng nhau');
function upd(){const[a,b,c,d]=L[i],p=n%b===0,q=n%d===0,S=`${frac(a,b)} + ${frac(c,d)}`,x=a*n/b,y=c*n/d;let h;
  if(p&&q){const g=gcd(x+y,n);h=`<p><span class="ok">Cả hai mảnh khớp vạch,</span> vì ${n} chia hết cho cả ${b} và ${d}. Các ô bằng nhau nên đếm chung được.</p><p>${S} = ${frac(`${x} + ${y}`,n)} = <b>${frac(x+y,n)}</b>${g>1?` = <b>${frac((x+y)/g,n/g)}</b>`:''}</p>`}
  else if(n===b+d)h=`<p><span class="no">Cộng hai mẫu được ${n} phần,</span> nhưng cả hai mảnh đều lệch vạch.</p><p>Nhìn thanh dưới cùng: tổng không dừng ở vạch ${frac(a+c,n)}. Em thử số phần khác.</p>`;
  else if(p||q){const[u,v,w,z,t]=p?[a,b,x,c,d]:[c,d,y,a,b];h=`<p>Mảnh ${frac(u,v)} khớp vạch: bằng ${frac(w,n)}. Mảnh ${frac(z,t)} thì còn lệch.</p><p><b>Kéo thanh trượt để cả hai mảnh cùng khớp vạch.</b></p>`}
  else h=`<p>Cả hai mảnh đều lệch vạch, nên chưa đếm được tổng bằng mấy phần.</p><p><b>Kéo thanh trượt để tìm số phần làm cả hai mảnh khớp vạch.</b></p>`;say(h);redraw()}
start((W,H)=>{const[a,b,c,d]=L[i],x0=6,w=W-12,rh=H/3,bh=Math.min(50,rh-34),y=j=>j*rh+26;
  const row=(j,t,ps)=>{const ok=ps.every(p=>n%p[4]===0);txt(x0,y(j)-13,t,{a:'start',s:15});txt(x0+w,y(j)-13,ok?'khớp vạch':'lệch vạch',{a:'end',s:14,c:ok?C.green:C.red});
    svg+=`<rect x="${x0}" y="${y(j)}" width="${w}" height="${bh}" fill="#f8fafc" stroke="#94a3b8"/>`;for(const p of ps)svg+=`<rect x="${x0+p[0]*w}" y="${y(j)}" width="${p[1]*w}" height="${bh}" fill="${p[2]}" stroke="${p[3]}" stroke-width="2.5"/>`;
    for(let k=1;k<n;k++)ln(x0+k*w/n,y(j)+1,x0+k*w/n,y(j)+bh-1,'#475569',1.3,ok?'':'4 4')};
  const A=[a/b,'#bcd0fb',C.blue,b],B=[c/d,'#fcd9a5',C.org,d];row(0,`${a}/${b}`,[[0,...A]]);row(1,`${c}/${d}`,[[0,...B]]);row(2,`Tổng ${a}/${b} + ${c}/${d}`,[[0,...A],[a/b,...B]])});upd();
