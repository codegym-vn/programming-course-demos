/*{"title":"Trả góp được nửa thời gian thì còn nợ bao nhiêu?","height":520,"out":74,"ctl":52}*/
// Vay 1 000 triệu đồng, lãi 9%/năm, trả đều hằng tháng trong Y năm. t: số năm đã trả.
const A0=1000,r=.0075;let Y=20,t=10,gs=600,open=Q.get('mo')==='1';
const pay=()=>r*A0/(1-(1+r)**(-12*Y)),debt=k=>{const R=pay(),q=(1+r)**k;return Math.max(0,A0*q-R*(q-1)/r)};
const f2=v=>v.toFixed(2).replace('.',','),tr=v=>vn(v,0).replace(/\B(?=(\d{3})+$)/,' ');
const rg=range('Em đoán còn nợ',0,1000,gs,v=>{gs=v;upd()},v=>tr(v)+' triệu',10),ok=button('Xem kết quả',()=>{open=true;upd()},true);
const rY=range('Vay trong',5,25,Y,v=>{const f=t/Y;Y=v;t=Math.round(f*Y*2)/2;rt.max=Y;rt.put(t);upd()},v=>v+' năm',5),rt=range('Đã trả',0,Y,t,v=>{t=v;upd()},v=>vn(v,1)+' năm',.5);
function upd(){rg.closest('.f').hidden=ok.hidden=open;rY.closest('.f').hidden=rt.closest('.f').hidden=!open;const R=pay(),b=debt(12*t),k=Math.round(12*t);
  if(!open)say(`<p>Vay 1 000 triệu đồng, lãi 9% một năm, trả đều mỗi tháng trong 20 năm.</p><p><b>Sau đúng 10 năm thì còn nợ bao nhiêu?</b> Kéo điểm đỏ tới số em đoán.</p>`);
  else{const li=debt(Math.min(k,12*Y-1))*r;say(`<p>${t===Y?'Đã trả hết nợ.':t?`Trả được ${vn(t,1)} trên ${Y} năm, còn nợ <b class="q">≈ ${tr(b)} triệu</b> (${vn(b/10,0)}% khoản vay).`:'Chưa trả kì nào, còn nợ 1 000 triệu.'}${t===10&&Y===20?` Em đoán ${tr(gs)} triệu.`:''}</p><p>${t===Y?`Tổng tiền lãi đã trả là <b class="q">≈ ${tr(R*12*Y-A0)} triệu</b>.`:li>R/2?'Nợ còn nhiều nên hơn nửa khoản trả mỗi tháng là tiền lãi, nợ gốc giảm chậm.':'Tiền lãi chỉ còn chưa tới nửa khoản trả mỗi tháng nên nợ gốc giảm nhanh hơn.'}</p>`)}redraw()}
start((W,H)=>{const m=W<480,bw=m?88:170,p=plane(W,H,{x:[0,Y],y:[0,1080],box:[m?34:44,18,W-bw-(m?44:60),H-54],sx:Y>10&&m?10:5,sy:m?500:250,xl:' ',yl:' ',num:false}),y0=p.Y(0);
  for(let v=0;v<=Y;v+=Y>10&&m?10:5)txt(p.X(v),y0+13,v,{s:13,c:C.mut,w:500});for(const v of m?[500,1000]:[250,500,750,1000])txt(p.X(0)-5,p.Y(v),tr(v),{s:12,c:C.mut,w:500,a:'end'});
  txt(p.X(Y/2),H-5,'Số năm đã trả',{s:13,c:C.mut,w:500});txt(p.X(0)+(m?8:10),8,'Còn nợ (triệu đồng)',{s:13,c:C.mut,w:500,a:'start'});
  if(!open){ln(p.X(10),y0,p.X(10),p.Y(1000),'#f1b4b4',2,'4 4');dot(p.X(0),p.Y(1000),C.ink,5);dot(p.X(20),y0,C.ink,5);grip(p.X(10),p.Y(gs),(x,y)=>{gs=clamp(Math.round(p.iy(y)/10)*10,0,1000);rg.put(gs);upd()},C.red)}
  else{const f=x=>debt(12*x);let d=`M${p.X(0)} ${y0}`;for(let i=0;i<=80;i++)d+=`L${p.X(Y*i/80).toFixed(1)} ${p.Y(f(Y*i/80)).toFixed(1)}`;svg+=`<path d="${d}Z" fill="#1d4ed8" fill-opacity=".09"/>`;ln(p.X(0),p.Y(1000),p.X(Y),y0,C.line,1.6,'5 5');p.fn(f,C.blue,{from:0,to:Y,w:3});ln(p.X(t),y0,p.X(t),p.Y(f(t)),C.red,2);grip(p.X(t),p.Y(f(t)),x=>{t=clamp(Math.round(p.ix(x)*2)/2,0,Y);rt.put(t);upd()},C.red);if(Y===20&&t===10)circ(p.X(10),p.Y(gs),6,{c:C.red,f:'#fff',w:2})}
  // cột: khoản trả của tháng kế tiếp
  const R=pay(),k=Math.min(12*t,12*Y-1),li=debt(k)*r,x=W-bw+(m?10:40),w=m?44:60,top=44,h=y0-top,s=h/R,yl=top+li*s;
  txt(x+w/2,8,(m?'':'Khoản trả ')+(!open?(m?'Mỗi tháng':'mỗi tháng'):(m?'Tháng ':'tháng ')+(t===Y?'cuối':'sau')),{s:13,c:C.mut,w:500});txt(x+w/2,26,'≈ '+f2(R)+(m?' tr':' triệu'),{s:14});
  if(open){poly([[x,top],[x+w,top],[x+w,yl],[x,yl]],{f:'#f59e0b',fo:.5,c:C.org});poly([[x,yl],[x+w,yl],[x+w,y0],[x,y0]],{f:'#16a34a',fo:.35,c:C.green});
    const lb=(y,hh,n,v,c)=>{if(m){if(hh>34){txt(x+w/2,y-8,n,{s:13,c});txt(x+w/2,y+9,f2(v),{s:13,c})}else txt(x+w+3,y,n,{s:13,c,a:'start'})}else txt(x+w+6,clamp(y,top+8,y0-8),n+' '+f2(v),{s:14,c,a:'start'})};lb((top+yl)/2,yl-top,'Lãi',li,C.org);lb((yl+y0)/2,y0-yl,'Gốc',R-li,C.green)}
  else{poly([[x,top],[x+w,top],[x+w,y0],[x,y0]],{f:'#e2e8f0',c:C.line});txt(x+w/2,(top+y0)/2,'?',{s:24,c:C.mut})}});upd();
