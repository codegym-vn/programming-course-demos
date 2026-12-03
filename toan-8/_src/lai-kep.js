/*{"title":"Lãi kép: phần lãi sinh ra từ lãi","height":500,"out":72}*/
let n=+Q.get('n')||10,r=+Q.get('r')||8;const P=10,A=k=>P*(1+r/100)**k,S=k=>P*r/100*k,X=k=>A(k)-P-S(k);
range('Số năm gửi',1,30,n,v=>{n=v;upd()},v=>v+' năm');range('Lãi suất',4,10,r,v=>{r=v;upd()},v=>v+'%/năm');
const m=x=>{const s=vn(x,1);return(Math.abs(x-+x.toFixed(1))<1e-9?'':'≈ ')+s};
function upd(){const over=X(n)>S(n);say(`<p>Gửi 10 triệu đồng, mỗi năm nhập lãi một lần. Sau ${n} năm có <b class="q">${m(A(n))} triệu đồng</b>.</p><p>${over?`<b>Lãi sinh ra từ lãi đã vượt lãi của tiền gốc.</b> Đổi lãi suất xem mốc này đến sớm hay muộn hơn.`:`<b>Em đoán sau bao nhiêu năm thì phần “lãi của lãi” lớn hơn phần “lãi của gốc”?</b>`}</p>`);redraw()}
start((W,H)=>{const x0=34,x1=W-6,y0=H-22,top=64,bw=(x1-x0)/30,max=Math.max(22,A(n)*1.04),k=(y0-top)/max,st=[5,10,20,50].find(s=>s*k>=26)||50;
  for(let v=0;v<=max;v+=st){ln(x0,y0-v*k,x1,y0-v*k,'#e8ecf2',1);txt(x0-6,y0-v*k,v,{s:12,c:C.mut,w:500,a:'end'})}txt(2,top-14,'Triệu đồng',{s:12,c:C.mut,w:500,a:'start'});
  const R=(x,y,w,h,f,c)=>svg+=`<rect x="${x}" y="${y}" width="${w}" height="${Math.max(0,h)}" fill="${f}" stroke="${c||'none'}"/>`;
  for(let i=1;i<=n;i++){const x=x0+(i-1)*bw+1,w=bw-2,a=P*k,b=S(i)*k,c=X(i)*k;R(x,y0-a,w,a,'#94a3b8');R(x,y0-a-b,w,b,'#3b82f6');R(x,y0-a-b-c,w,c,'#c2410c');if(i===1||i%5===0)txt(x+w/2,y0+12,i,{s:12,c:C.mut,w:500})}
  const L=[['Gốc',P,'#94a3b8'],['Lãi của gốc',S(n),'#3b82f6'],['Lãi của lãi',X(n),'#c2410c']],cw=W/3;L.forEach(([t,v,c],i)=>{const x=i*cw+(W<480?2:20);R(x,6,13,13,c);txt(x+19,13,t,{a:'start',s:14,w:500});txt(x+19,32,m(v)+(W<480?'':' triệu'),{a:'start',s:15})})});upd();
