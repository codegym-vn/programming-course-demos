/*{"title":"Cùng số liệu, chia nhóm khác nhau","height":500,"out":92}*/
const D=[1,2,2.5,3.5,4,4.5, 5,5,5.5,6,6.5,7,7,7.5,8,8,8,8.5,9,9.5, 10,10,10.5,11,11.5,12,12,12.5,13,13,14,14.5, 15,15.5,16,16,17,18,18.5,19];
let w=+Q.get('w')||1,x=+(Q.get('x')??7);
seg('Độ dài mỗi nhóm (phút)',[1,2,5,10].map(v=>[v,''+v]),w,v=>{w=v;upd()});
range('Người thứ 41 chờ',0,19.5,x,v=>{x=v;upd()},v=>vn(v,1),.5);
const gr=v=>Math.floor(v/w),nm=k=>`[${k*w}; ${k*w+w})`;
function upd(){const k=gr(x);say(`<p>${w===1?'<b>20 nhóm:</b> các cột lên xuống thất thường, khó thấy điều gì nổi bật. Thử nhóm dài hơn.':w===2?'<b>10 nhóm:</b> bây giờ đã thấy các cột cao dần rồi thấp dần.':w===5?'<b>4 nhóm:</b> rất gọn mà vẫn thấy phần lớn hành khách chờ từ 5 đến dưới 15 phút.':'<b>2 nhóm:</b> quá ít, không còn biết khoảng chờ nào là phổ biến.'}</p><p>Người thứ 41 chờ <b>${vn(x)} phút</b>, thuộc nhóm <b class="q">${nm(k)}</b>${x%w===0&&k?`, không thuộc <span class="q">${nm(k-1)}</span>`:''}.</p>`);redraw()}
start((W,H)=>{const G=20/w,c=Array(G).fill(0);D.forEach(v=>c[gr(v)]++);const kx=gr(x);c[kx]++;const mx=Math.max(...c),x0=14,x1=W-14,u=(x1-x0)/20,yb=H-88,top=42,k=(yb-top)/mx;
  txt(x0,9,'Tần số (số hành khách)',{s:14,c:C.mut,a:'start',w:500});
  c.forEach((n,j)=>{const X=x0+j*w*u,h=n*k,e=j===kx?k:0;if(n){svg+=`<rect x="${X}" y="${yb-h}" width="${w*u}" height="${h}" fill="#93b4f8" stroke="#1d4ed8" stroke-width="1.5"/>`;if(e)svg+=`<rect x="${X}" y="${yb-h}" width="${w*u}" height="${k}" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/>`;txt(X+w*u/2,yb-h-10,n,{s:w*u<18?12:15})}});
  ln(x0,yb,x1,yb,C.ink,2);const s=w*u<22?(w===1&&u<22?5:2):w;for(let v=0;v<=20;v+=s)txt(x0+v*u,yb+14,v,{s:13,c:C.mut});
  const q={},dot1=(v,f,o)=>{const n=q[v]=(q[v]||0)+1;circ(x0+v*u+Math.min(4,u*.25),yb+26+n*9,Math.min(4,u*.24),{f,c:o,w:1})};D.forEach(v=>dot1(v,'#2563eb','#fff'));dot1(x,'#f59e0b','#b45309');
  txt(x0,H-11,'Mỗi chấm là một hành khách',{s:13,c:C.mut,a:'start',w:500})});upd();
