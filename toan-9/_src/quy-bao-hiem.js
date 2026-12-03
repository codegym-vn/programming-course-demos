/*{"title":"Quỹ bảo hiểm: ít người hay nhiều người dễ tính trước hơn?","height":500,"out":92}*/
let N=+Q.get('n')||50,fee=+Q.get('p')||80,Y=[],ran=new Set;
seg('Số người tham gia',[[50,'50'],[500,'500'],[5000,'5 000']],N,v=>{N=v;Y=[];upd()});
range('Mỗi người đóng',40,160,fee,v=>{fee=v;upd()},v=>v+' nghìn',10);
button('Xem 20 năm',()=>{Y=Array.from({length:20},()=>{let m=0;for(let j=0;j<N;j++)m+=Math.random()<.02;return m});ran.add(N);let k=0;show=0;anim(900,u=>{show=Math.ceil(u*20);redraw()},()=>upd())},true);
let show=20;const per=m=>m*3000/N;
function upd(){show=20;const bad=Y.filter(m=>per(m)>fee).length,a=Y.length?Math.min(...Y):0,b=Math.max(0,...Y);
  say(!Y.length?`<p>Mỗi năm mỗi xe có 2% khả năng bị mất, mất thì quỹ đền 3 triệu đồng. Trung bình mỗi người cần góp khoảng 60 nghìn đồng.</p><p><b>Đóng ${fee} nghìn thì có năm nào quỹ thiếu tiền không?</b></p>`
  :`<p>Có <b>${bad}/20 năm</b> quỹ ${N===50?'nhỏ':''} thiếu tiền. Số tiền cần góp mỗi năm dao động từ <b class="q">${vn(per(a),1)}</b> đến <b class="q">${vn(per(b),1)}</b> nghìn đồng.</p><p>${N===50?'Chỉ thêm một xe mất, mỗi người phải góp thêm 60 nghìn. Thử với nhiều người hơn.':N===500?'Vẫn có năm nhiều, năm ít. Thử 5 000 người để so sánh.':'Nhiều người cùng góp thì các cột gần bằng nhau, dễ tính trước mức đóng.'}</p>`);redraw()}
start((W,H)=>{const x0=34,x1=W-8,y0=48,yb=H-28,top=Math.max(240,...Y.map(per)),k=(yb-y0)/top,s=(x1-x0)/20,w=s*.74;
  txt(2,9,'Số tiền mỗi người cần góp để vừa đủ đền (nghìn đồng)',{s:W<480?12:14,a:'start',c:C.mut,w:500});
  for(let v=0;v<=top;v+=60){ln(x0,yb-v*k,x1,yb-v*k,'#e2e7ee',1);txt(x0-5,yb-v*k,v,{s:12,c:C.mut,a:'end',w:500})}
  Y.slice(0,show).forEach((m,j)=>{const h=per(m)*k,X=x0+j*s+(s-w)/2,b=per(m)>fee;svg+=`<rect x="${X}" y="${yb-h}" width="${w}" height="${h}" fill="${b?'#f3b4ae':'#93b4f8'}" stroke="${b?C.red:C.blue}" stroke-width="1.5"/>`;if(b){const cx=X+w/2,cy=yb-h+11,r=Math.min(4,w*.28);ln(cx-r,cy-r,cx+r,cy+r,C.red,2.2);ln(cx-r,cy+r,cx+r,cy-r,C.red,2.2)}});
  ln(x0,yb,x1,yb,C.ink,2);ln(x0,yb-fee*k,x1,yb-fee*k,C.org,3,'8 5');ln(x0,29,x0+30,29,C.org,3,'8 5');txt(x0+38,29,`mức đóng ${fee}; dấu × là năm quỹ thiếu tiền`,{s:W<480?12:14,c:C.org,a:'start'});
  for(const v of[1,5,10,15,20])txt(x0+(v-.5)*s,yb+15,v===1?'năm 1':v,{s:13,c:C.mut,w:500})});upd();
