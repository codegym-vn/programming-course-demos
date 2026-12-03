/*{"title":"Đo gia tốc rơi tự do","height":620,"out":122,"label":"Máng đứng có nam châm điện giữ trụ thép ở trên, cổng quang điện E ở dưới nối với đồng hồ hiện số; bên cạnh là đồ thị s theo t bình phương"}*/
document.head.insertAdjacentHTML('beforeend','<style>#out table{border-collapse:collapse;width:100%;table-layout:fixed;margin:0 0 5px;font-size:14px;text-align:center;font-variant-numeric:tabular-nums}#out td,#out th{border:1px solid var(--line);padding:1px 2px;font-weight:500;white-space:nowrap}#out th{background:var(--soft)}#out th:first-child{width:21%}@media(max-width:480px){#out table{font-size:13px}}</style>');
const R=rng(Date.now()%1e6);let s=.3,t=0,st=0,d=[]; // st 0 trụ ở nam châm, 1 rơi, 2 đã rơi xong
const meas=s=>Math.round((Math.sqrt(2*s/G)+(R()+R()-1)*.003)*1000)/1000,gi=([s,t])=>2*s/t/t;
const rs=range('Quãng đường rơi s',.2,.8,.05,s,v=>vn(v,2)+' m',v=>{s=Math.round(v*100)/100;st=0;t=0});
const go=button('Thả trụ thép',()=>{if(st===1||d.length>=5)return;st=1;t=0;lab()},true);button('Xoá số liệu',()=>{d=[];st=t=0;lab()});
function lab(){go.disabled=d.length>=5;go.textContent=d.length>=5?'Đủ 5 lần':'Thả lần '+(d.length+1)}
start((W,H,dt)=>{const tf=Math.sqrt(2*s/G);if(st===1){t+=dt*.5;if(t>=tf+.04){st=2;d.push([s,meas(s)]);lab()}}
  const top=44,bot=H-14,k=(bot-top-26)/.86,LW=clamp(W*.36,148,250),cx=W<480?46:LW*.36,Y=m=>top+12+m*k,fs=clamp(W/600,.8,1);
  // máng đứng, đế, thước
  box(cx-9,top-26,18,bot-top+20,2,'#dfe5ec','#8593a5',1.3);line([[cx-34,bot],[cx+34,bot]],'#334155',8);line([[cx-34,bot],[cx-30,bot+5]],'#334155',4);
  for(let i=0;i<=8;i++){line([[cx-9,Y(i/10)],[cx-(i%2?14:17),Y(i/10)]],K.line,1.2);if(i%2===0)T(vn(i/10,1),cx-20,Y(i/10),{s:11,min:11,a:'right',c:K.mut})}T('s (m)',cx-13,top-12,{s:11,min:11,a:'right',c:K.mut});
  // nam châm điện
  box(cx-13,top-36,26,20,3,'#b45309','#78350f',1.3);for(let i=0;i<5;i++)line([[cx-10+i*5,top-34],[cx-10+i*5,top-18]],'#fcd34d',1.3);T('N',cx+22,top-26,{w:700,s:14});
  // trụ thép: s tính từ đáy trụ
  const y=st===1?Math.min(G*t*t/2,.83):st===2?.83:0,yy=Y(y);box(cx-6,yy-26,12,26,2,'#64748b','#1f2937',1.3);line([[cx-3,yy-23],[cx-3,yy-3]],'#cbd5e1',2);
  const ye=Y(s),up=ye>bot-84,hit=st===1&&Math.abs(y-s)<.05;for(const q of[-1,1])box(cx+(q<0?-20:10),ye-7,10,14,2,'#1f2937');line([[cx-10,ye],[cx+10,ye]],hit?'#fca5a5':'#ef4444',2);T('E',cx+30,up?ye+11:ye-10,{w:700,s:14});
  const bx=cx+42,bw=LW-bx-2,bh=32,by=up?ye-66:ye+24,ny=up?by+bh+12:by;g.beginPath();g.moveTo(cx+20,ye);g.bezierCurveTo(cx+40,ye,bx+bw/2,up?ye-4:by-22,bx+bw/2,ny+(up?6:0));g.strokeStyle='#2563eb';g.lineWidth=1.8;g.stroke();
  box(bx,by,bw,bh,5,'#2b0b0b','#64748b',2.5);T((st===1?Math.min(t,tf):st===2&&d.length?d[d.length-1][1]:0).toFixed(3),bx+bw/2,by+bh/2+1,{c:'#ff5a4d',w:700,s:18,min:14});T('A↔B',bx+bw/2,by+bh+10,{s:11,min:10,c:K.mut});
  // đồ thị s theo t²
  const gx=LW+40,A=axes(gx,30,W-gx-24,H-56,{x:[0,.18,W<480?.06:.03],y:[0,.8,.2],xl:'t² (s²)',yl:'s (m)',xd:2,yd:1});
  const n=d.length,full=n===5,gs=d.map(gi),gm=n?gs.reduce((a,b)=>a+b)/n:0,dg=n?gs.reduce((a,b)=>a+Math.abs(b-gm),0)/n:0,kinds=new Set(d.map(q=>q[0])).size;
  if(full&&kinds>1){const x=Math.min(.175,1.6/gm);line([[A.X(0),A.Y(0)],[A.X(x),A.Y(gm/2*x)]],K.blue,2)}
  d.forEach(([a,b],i)=>ball(A.X(b*b),A.Y(a),5,i===n-1?'#f59e0b':'#fbbf24'));
  const c=f=>[0,1,2,3,4].map(i=>`<td>${d[i]?f(d[i]):'&nbsp;'}</td>`).join('');
  say(`<table><tr><th>s (m)</th>${c(q=>vn(q[0],2))}</tr><tr><th>t (s)</th>${c(q=>vn(q[1],3))}</tr><tr><th>g (m/s²)</th>${c(q=>vn(gi(q),2))}</tr></table><p>${full?`<b>g = ${vn(gm,2)} ± ${vn(Math.max(.01,dg),2)} m/s²</b> (trung bình và sai số ngẫu nhiên). ${kinds>1?'Các điểm nằm gần một đường thẳng qua gốc nên s tỉ lệ với t².':'Muốn thấy s phụ thuộc t² thế nào, đo lại với nhiều giá trị s.'}`
   :n?`g tính theo 2s/t². ${kinds===1&&n>1?'Dịch cổng E sang vị trí khác để có thêm điểm trên đồ thị.':'Dịch cổng E rồi thả tiếp cho đủ 5 lần.'}`:'Đồng hồ chạy từ lúc ngắt nam châm N đến khi trụ thép tới cổng E. Thả 5 lần, mỗi lần một giá trị s khác nhau.'}</p>`);
},{noPause:true});
if(Q.has('n')){d=[.2,.35,.5,.65,.8].slice(0,+Q.get('n')).map(s=>[s,meas(s)]);s=.8;rs.put(s);st=2}lab();if(Q.has('run'))go.click();
