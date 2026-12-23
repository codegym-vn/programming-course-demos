/*{"title":"Cập bờ ở đâu để về nhà nhanh nhất?","height":560,"out":74}*/
// Đảo cách bờ 3 km, hình chiếu lên bờ là H; nhà cách H 6 km dọc bờ; chèo thuyền 4 km/h.
const G={bo:[5,'Đi bộ 5 km/h',[96,120]],xe:[8.5,'Đạp xe 8,5 km/h',[78,104]],cat:[4.1,'Cát lún 4,1 km/h',[96,136]]};
let m=G[Q.get('m')]?Q.get('m'):'bo',x=1,seen2=[],show=false;
const ap=t=>(Math.abs(t*10-Math.round(t*10))<1e-9?'= ':'≈ ')+vn(t,1),T=(x,v)=>60*(Math.sqrt(9+x*x)/4+(6-x)/v),best=v=>Math.min(6,12/Math.sqrt(v*v-16));
seg('Đoạn đường trên bờ',Object.entries(G).map(([k,g])=>[k,innerWidth<480?g[1].replace(' km/h',''):g[1]]),m,v=>{m=v;seen2=[];show=false;upd()}).box.style.flexBasis='100%';
const rx=range('HM',0,6,x,v=>go(v),v=>vn(v,1)+' km',.1),bt=button('',()=>{show=!show;upd()},true);bt.style.minWidth='118px';
function go(v){x=clamp(Math.round(v*10)/10,0,6);rx.put(x);if(!seen2.includes(x))seen2.push(x);upd()}
function upd(){const v=G[m][0],b=best(v),t=T(x,v),lo=seen2.length?Math.min(...seen2.map(s=>T(s,v))):t,few=seen2.length<4;bt.disabled=few&&!show;bt.textContent=show?'Ẩn đồ thị':'Xem đồ thị';
  say(`<p>Chèo thuyền 4 km/h tới M, rồi đi dọc bờ về nhà: <b class="q">T ${ap(t)} phút</b>.</p><p>${show?(b<6?`T′(x) = 0 tại x = ${vn(b,1)}: nên cập bờ cách H ${vn(b,1)} km, hết ${ap(T(b,v)).replace('= ','')} phút.`:`T′(x) &lt; 0 trên cả khoảng (0; 6) nên T nhỏ nhất ở đầu mút x = 6: <b>chèo thẳng về nhà</b>.`):few?'<b>Kéo M để tìm chỗ cập bờ cho thời gian ngắn nhất.</b>':`Nhanh nhất em tìm được: <b>${vn(lo,1)} phút</b>. Còn chỗ nào tốt hơn không?`}</p>`);redraw()}
start((W,H)=>{const v=G[m][0],l=W<480?40:48,w=W-l-(W<480?30:40),X=s=>l+s*w/6,sh=H*.4,k=Math.min(w/6,(sh-26)/3),top=sh-(sh-26),[ya,yb]=G[m][2],gy=sh+44,gh=H-gy-38,Y=t=>gy+gh-(t-ya)/(yb-ya)*gh;
  svg+=`<rect x="0" y="0" width="${W}" height="${sh}" rx="6" fill="#dbeafe"/><rect x="0" y="${sh}" width="${W}" height="9" fill="#f3e2b8"/>`;ln(0,sh,W,sh,'#b08d3c',2);
  ln(X(0),top,X(0),sh,C.mut,1.5,'5 5');txt(X(0)-5,(top+sh)/2,'3 km',{s:13,c:C.mut,a:'end'});circ(X(0),top,7,{f:C.green,c:'#fff'});txt(X(0)+12,top-11,'Đảo',{s:15,a:'start'});
  ln(X(0),top,X(x),sh,C.blue,3.5);ln(X(x),sh,X(6),sh,C.org,5);txt(X(0),sh+22,'H',{s:15,c:x<.35?'none':C.ink});svg+=`<path d="M${X(6)-8} ${sh}v-11l8 -8l8 8v11z" fill="${C.red}"/>`;txt(X(6),sh-31,'Nhà',{s:15});
  grip(X(x),sh,px=>go((px-l)/w*6),C.blue);txt(X(x),sh+22,x<.35?'M ≡ H':'M',{s:15,c:C.blue});
  for(let t=Math.ceil(ya/10)*10;t<=yb;t+=10){ln(l,Y(t),l+w,Y(t),'#e2e7ee',1);txt(l-6,Y(t),t,{s:12,c:C.mut,w:500,a:'end'})}
  for(let s=0;s<=6;s++){ln(X(s),gy,X(s),gy+gh,'#eef1f5',1);txt(X(s),gy+gh+12,s,{s:12,c:C.mut,w:500})}
  ln(l,gy,l,gy+gh,C.mut,1.5);ln(l,gy+gh,l+w,gy+gh,C.mut,1.5);txt(l+6,gy-8,'T (phút)',{s:13,a:'start',c:C.mut});txt(l+w/2,gy+gh+29,'x = HM (km)',{s:13,c:C.mut,w:500});
  if(show){const d=[];for(let s=0;s<=6.001;s+=.05)d.push([X(s),Y(T(s,v))]);poly(d,{open:1,c:C.blue,w:2.5});const b=best(v);ln(X(b),Y(T(b,v)),X(b),gy+gh,C.green,2,'5 4');dot(X(b),Y(T(b,v)),C.green,7)}
  seen2.forEach(s=>dot(X(s),Y(T(s,v)),'#7b8794',4));ln(X(x),sh+32,X(x),Y(T(x,v)),'#9db4ea',1.5,'3 4');dot(X(x),Y(T(x,v)),C.blue,6)});upd();
