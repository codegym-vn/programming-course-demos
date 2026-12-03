/*{"title":"Tung hai đồng xu thay cho phép lai","height":500,"out":92}*/
// ô đếm: [bố B mẹ B, bố B mẹ b, bố b mẹ B, bố b mẹ b]
let c=[0,0,0,0],last=-1,g=null;
const sg=seg('Em đoán kiểu gene nào gặp nhiều nhất?',[['BB','BB'],['Bb','Bb'],['bb','bb'],['=','Như nhau']],g,v=>{g=v;upd()});
const bt=[1,10,500].map(n=>button(`Tung ${n}`,()=>{for(let j=0;j<n;j++){last=(Math.random()<.5?0:2)+(Math.random()<.5?0:1);c[last]++}upd()},n===10));const cl=button('Xoá',()=>{c=[0,0,0,0];last=-1;upd()});
function upd(){const N=c.reduce((a,b)=>a+b),v=[c[0],c[1]+c[2],c[3]],pc=n=>vn(n/N*100,1)+'%',ap=n=>(Number.isInteger(n/N*1000)?'':'≈ ')+pc(n);bt.forEach(b=>b.disabled=!g);cl.disabled=!N;const K=['BB','Bb','bb'],m=Math.max(...v),top=K.filter((_,j)=>v[j]===m);
  say(!g?'<p>Bố và mẹ đều có kiểu gene Bb. Đồng xu sấp (S) là gene B, ngửa (N) là gene b.</p><p><b>Em đoán trước</b> rồi hãy tung.</p>'
  :!N?'<p>Mỗi lần tung hai đồng xu cho một hạt con. <b>Tung vài lần</b> xem em đoán có đúng không.</p>'
  :N<200?`<p>Mới có <b>${N}</b> hạt con, hạt vàng chiếm ${ap(v[0]+v[1])}. Số lần tung còn ít nên tỉ lệ thay đổi nhiều.</p><p>Em tung thêm nhé.</p>`
  :`<p>${(top.length===1&&top[0]===g)||(g==='='&&top.length===3)?'<span class="ok">Em đoán đúng.</span> ':'<span class="no">Khác với em đoán.</span> '}Sau ${N} lần, <b>${top.join(' và ')}</b> gặp nhiều nhất. Bb có <b>hai cách</b> xuất hiện: gene B đến từ bố hoặc từ mẹ.</p><p>Hạt vàng (BB và Bb) chiếm <b class="q">${ap(v[0]+v[1])}</b>.</p>`);redraw()}
start((W,H)=>{const N=c.reduce((a,b)=>a+b),n=W<480,y0=64,yb=H-50,mx=Math.max(c[0],c[1]+c[2],c[3],8),k=(yb-y0-22)/mx,w=Math.min(130,W*.24),X=[.2,.5,.8].map(f=>W*f-w/2);
  const coin=(x,l,s)=>{circ(x,26,21,{f:s==null?'#f1f4f8':s?'#e5e9f0':'#fde9b8',c:s==null?C.line:s?'#64748b':C.org,w:2.5});txt(x,26,s==null?'?':s?'N':'S',{s:18});txt(x-28,26,l,{s:15,a:'end',c:C.mut})};
  const s0=last<0?null:last>>1,s1=last<0?null:last&1,cx=W/2-(n?30:20);coin(cx-40,'Bố',s0);coin(cx+60,'Mẹ',s1);if(last>=0)txt(cx+92,26,'→ '+['BB','Bb','Bb','bb'][last],{s:18,a:'start',c:last===3?C.green:C.org});
  ln(6,yb,W-6,yb,C.ink,2);
  [[[0,'#f6c944']],[[1,'#f6c944'],[2,'#f9dc84']],[[3,'#58b46c']]].forEach((ps,j)=>{let y=yb,tot=0;for(const[q,f]of ps){const h=c[q]*k;tot+=c[q];if(h)svg+=`<rect x="${X[j]}" y="${y-h}" width="${w}" height="${h}" fill="${f}" stroke="#475569" stroke-width="1.5"/>`;y-=h;if(h>18&&j===1)txt(X[j]+w/2,y+h/2,q===1?'B từ bố':'B từ mẹ',{s:n?12:14,w:500})}
    txt(X[j]+w/2,y-12,tot+(N&&!n?` (${Number.isInteger(tot/N*1000)?'':'≈ '}${vn(tot/N*100,1)}%)`:''),{s:15});txt(X[j]+w/2,yb+16,['BB','Bb','bb'][j],{s:18});txt(X[j]+w/2,yb+37,j<2?'hạt vàng':'hạt xanh',{s:14,c:C.mut,w:500})})});upd();
if(Q.has('g')){g=Q.get('g');sg.set(g);upd()}
