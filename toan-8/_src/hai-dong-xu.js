/*{"title":"Tung hai đồng xu: ba kết quả có đồng khả năng không?","height":490,"out":72}*/
let N=[0,0,0,0],bet=null,last=null,sp=false; // NN, NS, SN, SS
const K=['2 ngửa','1 ngửa, 1 sấp','2 sấp'],sum=()=>N.reduce((a,b)=>a+b,0);
const bs=seg('Em đoán kết quả nào xuất hiện nhiều nhất?',[[0,'2 ngửa'],[1,'1 ngửa, 1 sấp'],[2,'2 sấp'],[3,'Đều nhau']],null,v=>{bet=v;upd()});
const T=[1,10,500].map(n=>button(`Tung ${n} lần`,()=>toss(n),n===500)),bp=button('Tách theo từng đồng xu',()=>{sp=!sp;upd()}),rs=button('Làm lại',()=>{N=[0,0,0,0];last=null;sp=false;bet=null;bs.set(null);upd()});bs.querySelectorAll('button').forEach(b=>b.style.paddingInline='9px');
function toss(n){for(let j=0;j<n;j++){last=[Math.random()<.5?0:1,Math.random()<.5?0:1];N[last[0]*2+last[1]]++}upd()}
function upd(){const n=sum(),o=[N[0],N[1]+N[2],N[3]];bs.box.hidden=bet!==null;T.forEach(b=>b.hidden=bet===null);rs.hidden=bet===null;bp.hidden=bet===null||n<500;bp.textContent=sp?'Gộp lại':'Tách theo từng đồng xu';
  say(bet===null?'<p>Tung cùng lúc hai đồng xu cân đối. Ba kết quả dưới đây có khả năng xảy ra như nhau không?</p>':sp?`<p>Đồng thứ nhất ngửa, đồng thứ hai sấp <b>khác</b> đồng thứ nhất sấp, đồng thứ hai ngửa.</p><p><b>Có 4 kết quả đồng khả năng</b>, trong đó “1 ngửa, 1 sấp” gồm 2 kết quả.</p>`
  :n<500?`<p>${n?`Đã tung ${n} lần.`:'Tung thử để kiểm tra dự đoán của em.'} ${n?'Số lần còn ít nên chưa kết luận được, hãy tung thêm.':''}</p>`:`<p>${bet===1?'<span class="ok">Em đoán đúng.</span>':'<span class="no">Khác với dự đoán của em.</span>'} “1 ngửa, 1 sấp” xuất hiện nhiều khoảng gấp đôi mỗi kết quả kia.</p><p>Vì sao? Hãy bấm “Tách theo từng đồng xu”.</p>`);redraw()}
function coin(x,y,r,s){circ(x,y,r,{f:s?'#e2e8f0':'#fde68a',c:s?'#64748b':'#b45309',w:2.5});svg+=`<text x="${x}" y="${y+.5}" font-size="${r*1.05}" font-weight="700" fill="${s?'#334155':'#92400e'}" text-anchor="middle" dominant-baseline="central">${s?'S':'N'}</text>`}
start((W,H)=>{const n=sum(),sm=W<480,top=n?58:14;if(last){coin(W/2-24,24,19,last[0]);coin(W/2+24,24,19,last[1])}
  const y0=H-64,h=y0-top-22,cw=W/3,mx=Math.max(8,...[N[0],N[1]+N[2],N[3]]),bw=sp?(sm?44:58):Math.min(120,cw*.62);ln(6,y0,W-6,y0,'#94a3b8',1.5);
  const bar=(cx,w,v,c,t)=>{const z=v/mx*h;svg+=`<rect x="${cx-w/2}" y="${y0-z}" width="${w}" height="${z}" fill="${c}" rx="2"/>`;if(n)txt(cx,y0-z-11,t||v,{s:15})};const P=(cx,a,b,r=12)=>{coin(cx-r-1,y0+18,r,a);coin(cx+r+1,y0+18,r,b)};
  [0,1,2].forEach(i=>{const cx=cw*(i+.5);if(i===1&&sp){const g=sm?28:36,w=bw;bar(cx-g,w,N[1],C.org);bar(cx+g,w,N[2],C.vio);const r=sm?11:12;P(cx-g,0,1,r);P(cx+g,1,0,r)}else{bar(cx,bw,[N[0],N[1]+N[2],N[3]][i],i===1?C.org:C.blue);P(cx,i===2?1:0,i===0?0:1)}txt(cx,y0+46,K[i],{s:sm?13:15,w:500})})});upd();
