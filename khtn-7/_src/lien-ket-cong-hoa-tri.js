/*{"title":"Liên kết cộng hoá trị","height":590,"out":66,"label":"Các nguyên tử góp electron thành cặp dùng chung, bên dưới là số electron lớp ngoài cùng của từng nguyên tử"}*/
// ?m=H2|Cl2|O2|N2|H2O|NH3|CO2 ; n= tổng số cặp dùng chung
const NT={H:[1,2,.68,'#fff','#1f2937'],C:[4,8,1,'#4b5563','#fff'],N:[5,8,1,'#2563eb','#fff'],O:[6,8,1,'#dc2626','#fff'],Cl:[7,8,1,'#15803d','#fff']},TEN={H:'hydrogen',C:'carbon',N:'nitrogen',O:'oxygen',Cl:'chlorine'},KH={H:'helium',C:'neon',N:'neon',O:'neon',Cl:'argon'};
// a: nguyên tử (cái đầu là tâm), g: hướng các nguyên tử kia (độ, chiều dương đi xuống), b: số cặp cần có
const M={H2:{f:'H₂',a:['H','H'],g:[0],b:1},Cl2:{f:'Cl₂',a:['Cl','Cl'],g:[0],b:1},O2:{f:'O₂',a:['O','O'],g:[0],b:2},N2:{f:'N₂',a:['N','N'],g:[0],b:3},H2O:{f:'H₂O',a:['O','H','H'],g:[142,38],b:2},NH3:{f:'NH₃',a:['N','H','H','H'],g:[180,0,90],b:3},CO2:{f:'CO₂',a:['C','O','O'],g:[180,0],b:4}};
let m=Q.get('m')||'H2',n=+(Q.get('n')||0),t=0,kc=[];
// chia n cặp lần lượt cho các liên kết; nguyên tử chỉ góp được số electron nó có
function chia(m,n){const c=M[m],k=c.g.map(()=>0);for(let i=0,j=0;i<n&&j<40;j++){const q=j%k.length;if(k[q]<NT[c.a[q+1]][0]&&k.reduce((a,b)=>a+b,0)<NT[c.a[0]][0]){k[q]++;i++}}return k}
const toiDa=m=>{const c=M[m];return Math.min(c.b+1,NT[c.a[0]][0],c.a.slice(1).reduce((s,x)=>s+NT[x][0],0))};
select('Phân tử',Object.keys(M).map(k=>[k,M[k].f]),m,v=>{m=v;n=0;kc=[];bn.lim(0,toiDa(m));bn.put(0)});
const bn=ntBuoc('Số cặp electron dùng chung',0,toiDa(m),n,v=>n=v);
const E=(x,y,r,c)=>ball(x,y,r,c,'−','#fff','rgba(15,23,42,.6)'),MA=K.blue,MB='#0e7490';
start((W,H,d)=>{if(running)t+=d;const w=W>560,c=M[m],k=chia(m,n),bh=w?84:80,ah=H-bh-(w?26:8),R0=NT[c.a[0]][2],hep=c.a.length===2||c.g.includes(0);
  const cv=c.a.map((x,i)=>i?k[i-1]:k.reduce((a,b)=>a+b,0)),so=c.a.map((x,i)=>NT[x][0]+cv[i]),du=c.a.map((x,i)=>so[i]===NT[x][1]),xong=du.every(x=>x);
  // toạ độ theo đơn vị bán kính
  const P=[[0,0]];c.g.forEach((a,i)=>{const r=NT[c.a[i+1]][2],dd=k[i]?R0+r-.5:R0+r+.3;kc[i]=kc[i]===undefined?dd:kc[i]+(dd-kc[i])*Math.min(1,d*6);P.push([Math.cos(a/57.29578)*kc[i],Math.sin(a/57.29578)*kc[i]])});
  const xa=Math.min(...P.map((p,i)=>p[0]-NT[c.a[i]][2])),xb=Math.max(...P.map((p,i)=>p[0]+NT[c.a[i]][2])),ya=Math.min(...P.map((p,i)=>p[1]-NT[c.a[i]][2])),yb=Math.max(...P.map((p,i)=>p[1]+NT[c.a[i]][2]));
  const mx=c.a.length===2?2*(R0+NT[c.a[1]][2])+.3:2*(R0+2*NT[c.a[1]][2]+.3),my=m==='NH3'?3.7:m==='H2O'?3.1:2,s=Math.min((W-34)/mx,(ah-26)/my,w?100:84),X=x=>W/2+(x-(xa+xb)/2)*s,Y=y=>14+(ah-14)/2+(y-(ya+yb)/2)*s,er=clamp(s*.115,5.5,10);
  c.a.forEach((x,i)=>{g.beginPath();g.arc(X(P[i][0]),Y(P[i][1]),NT[x][2]*s,0,TAU);g.fillStyle=du[i]?'rgba(22,163,74,.07)':'rgba(217,119,6,.06)';g.fill();g.lineWidth=2.4;g.strokeStyle=du[i]?K.green:K.org;g.stroke()});
  // electron riêng: rải đều ở phần vòng còn trống
  c.a.forEach((x,i)=>{const r=NT[x][2]*s,le=NT[x][0]-cv[i],huong=i?(k[i-1]?[c.g[i-1]/57.29578+Math.PI]:[]):c.g.filter((_,j)=>k[j]).map(a=>a/57.29578),hf=i||c.a.length===2?.95:x==='N'?.62:.72;
    let cung=[[0,TAU]];if(huong.length){const h=huong.map(a=>(a%TAU+TAU)%TAU).sort((a,b)=>a-b);cung=h.map((a,j)=>[a+hf,(h[j+1]===undefined?h[0]+TAU:h[j+1])-hf]).filter(q=>q[1]-q[0]>.8)}
    const L0=cung.reduce((a,q)=>a+q[1]-q[0],0);for(let j=0;j<le;j++){let u=(j+.5)/le*L0+(huong.length?0:.4*i),q=0;while(q<cung.length-1&&u>cung[q][1]-cung[q][0]){u-=cung[q][1]-cung[q][0];q++}const a=cung[q][0]+u;E(X(P[i][0])+r*Math.cos(a),Y(P[i][1])+r*Math.sin(a),er,i?MB:MA)}});
  // cặp dùng chung
  c.g.forEach((a,i)=>{if(!k[i])return;const u=a/57.29578,cx=Math.cos(u),sy=Math.sin(u),r=NT[c.a[i+1]][2],md=(kc[i]+R0-r)/2,b=Math.min(er*2.35,s*1.15/Math.max(2,k[i]));for(let j=0;j<k[i];j++){const v=(j-(k[i]-1)/2)*b;for(const q of[-1,1]){const l=md*s+(k[i]>1?q*er*1.02:0),z=k[i]>1?v:q*er*1.05;E(X(P[0][0])+cx*l-sy*z,Y(P[0][1])+sy*l+cx*z,er,q<0?MA:MB)}}});
  c.a.forEach((x,i)=>ball(X(P[i][0]),Y(P[i][1]),s*(x==='H'?.2:.23),NT[x][3],x,NT[x][4],'#475569'));
  if(w)T('Chỉ vẽ lớp electron ngoài cùng. Hai màu xanh để phân biệt electron của hai bên góp.',W/2,H-bh-14,{s:13/U,c:K.mut})
  // thẻ đếm
  const N=c.a.length,cw=Math.min(w?170:160,(W-4)/N),x0=(W-cw*N)/2,y0=H-bh;c.a.forEach((x,i)=>{const th=NT[x][1]-so[i],cx=x0+cw*(i+.5);box(x0+cw*i+3,y0,cw-6,bh-6,8,th?'#fff7ed':'#ecfdf3',th?'#d9a066':'#16a34a',1.5);T(N>3&&!w?x:'Nguyên tử '+x,cx,y0+15,{s:15/U,min:12.5,w:700});T(`${NT[x][0]} + ${cv[i]} = ${so[i]}`,cx,y0+37,{s:16/U,w:650});T(th>0?'thiếu '+th:th?'thừa '+-th:'đủ '+NT[x][1],cx,y0+59,{s:14/U,w:700,c:th?K.org:K.green})});
  const H_=c.a.includes('H'),thua=c.a.some((x,i)=>so[i]>NT[x][1]);
  say(`<p>${!n?`Tăng số cặp electron dùng chung cho tới khi mọi nguyên tử đủ ${H_?(c.a.every(x=>x==='H')?'2 electron':'electron (H đủ 2, '+c.a[0]+' đủ 8)'):'8 electron ngoài cùng'}. Mỗi cặp gồm 1 electron của mỗi bên góp vào.`:xong?`<span class="ok">Mọi nguyên tử đều đủ.</span> ${[...new Set(c.a)].map(x=>`${x} có lớp ngoài giống khí hiếm ${KH[x]}`).join(', ')}. Phân tử ${c.f} có ${n} cặp electron dùng chung.`:thua?'<span class="no">Góp nhiều quá.</span> Lớp ngoài cùng vượt quá 8 electron nên không bền. Bớt một cặp.':'Chưa đủ. Electron dùng chung được tính cho cả hai nguyên tử, nên thêm một cặp thì mỗi bên có thêm 1 electron.'}</p>`)
},{noPause:true});
