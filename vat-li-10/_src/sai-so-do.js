/*{"title":"Đo nhiều lần và sai số","height":620,"out":128,"label":"Đo chiều dài bút bằng thước hoặc bấm giờ xe đồ chơi, các kết quả đo hiện thành chấm trên trục số"}*/
document.head.insertAdjacentHTML('beforeend','<style>#out table{border-collapse:collapse;width:100%;table-layout:fixed;margin:0 0 5px;font-size:14px;text-align:center;font-variant-numeric:tabular-nums}#out td,#out th{border:1px solid var(--line);padding:1px 3px;font-weight:500;white-space:nowrap}#out th{background:var(--soft)}#out th:first-child{width:21%}@media(max-width:480px){#out table{font-size:13px}}</style>');
const R=rng(Date.now()%1e6),TL=14.32,TT=2.5,show=(e,on)=>(e.closest('.f')||e).style.display=on?'':'none';
const M={l:{q:'ℓ',u:'cm',dc:[.1,1],er:[0,.5],dp:[1,0],tru:TL,ax:[13,16,.5],ad:1},t:{q:'t',u:'s',dc:[.01,.1],er:[0,.3],dp:[2,1],tru:TT,ax:[2,3.2,.2],ad:1}};
let m=Q.get('m')==='t'?'t':'l',c={l:0,t:0},er={l:0,t:0},data=[],off=0,offT=0,ph=0,tc=0,tA=0,miss=false;
const rnd=(x,d)=>Math.round(x/d+1e-6)*d;
// Trung bình, sai số từng lần, sai số tuyệt đối (sai số dụng cụ lấy nửa ĐCNN)
function calc(a,dc){const tb=a.reduce((s,x)=>s+x,0)/a.length,d=a.map(x=>Math.abs(tb-x)),dtb=d.reduce((s,x)=>s+x,0)/a.length;return{tb,d,dtb,D:Math.max(dc,rnd(dtb+dc/2,dc))}}
const sm=seg('',[['l','Đo chiều dài bút'],['t','Bấm giờ xe chạy']],m,v=>{m=v;reset();ui()});
sm.box.style.flexBasis='100%';
const sc={l:seg('Độ chia nhỏ nhất',[[0,'1 mm'],[1,'1 cm']],0,v=>{c.l=v;reset()}),t:seg('Độ chia nhỏ nhất',[[0,'0,01 s'],[1,'0,1 s']],0,v=>{c.t=v;reset()})};
const se={l:seg('Đầu bút đặt ở',[[0,'vạch 0'],[1,'vạch 0,5']],0,v=>{er.l=v;reset()}),t:seg('Đồng hồ bắt đầu từ',[[0,'0 s'],[1,'0,3 s']],0,v=>{er.t=v;reset()})};
const go=button('',act,true);button('Xoá số liệu',reset);
function ui(){for(const k of'lt'){show(sc[k],k===m);show(se[k],k===m)}lab()}
function lab(){const n=data.length;go.textContent=m==='l'?(n<5?'Đo lần '+(n+1):'Đủ 5 lần'):ph===1?'Bấm khi xe tới A':ph===2?'Bấm khi xe tới B':n<5?'Cho xe chạy lần '+(n+1):'Đủ 5 lần';go.disabled=n>=5&&!ph}
function reset(){data=[];ph=0;tc=0;miss=false;offT=M[m].er[er[m]];if(m==='l')off=offT;lab()}
const put=x=>{const d=M[m].dc[c[m]];data.push(rnd(x,d))};
function act(){miss=false;
  if(m==='l'){if(data.length>=5)return;offT=M.l.er[er.l]+(R()-.5)*.24;put(TL+offT+(R()-.5)*.1)}
  else if(!ph){if(data.length>=5)return;ph=1;tc=0}
  else if(ph===1){tA=tc;ph=2}
  else{const x=tc-tA;ph=0;if(x>1.5&&x<3.6)put(x+M.t.er[er.t]);else miss=true}
  lab()}
const T0=.8;
start((W,H,dt)=>{const P=M[m],s=Math.min(1,W/560),yy=H*.36;
  off+=(offT-off)*Math.min(1,dt*9);
  if(m==='l'){const x0=16,k=(W-32)/16.4,X=v=>x0+k*.2+v*k,y=yy+6,h=Math.max(44,56*s);
    box(x0,y,W-32,h,4,'#fde9b8','#b98a2f',1.5);
    for(let i=0;i<=160;i++){const cm=i%10===0;if(!cm&&c.l)continue;line([[X(i/10),y],[X(i/10),y+(cm?15:i%5?6:10)]],'#6b4e12',cm?1.3:.7)}
    for(let i=0;i<=16;i++)T(i,X(i),y+24,{s:12,min:11,c:'#5b430f'});T('cm',X(.45),y+h-8,{s:11,min:10,c:'#5b430f'});
    // bút bi
    const a=X(off),b=X(off+TL),pw=Math.max(13,24*s),py=y-pw-3,n=k*1.1;box(a,py,b-a-n,pw,[3,0,0,3],'#2563eb','#1e3a8a',1.3);box(a+k*.5,py-4,k*3,4,2,'#94a3b8','#64748b',1);box(a,py,k*.5,pw,3,'#1e3a8a');
    box(b-n-k*2.2,py,k*2.2,pw,0,'#60a5fa','#1e3a8a',1);g.beginPath();g.moveTo(b-n,py+1);g.lineTo(b-4,py+pw/2-1.5);g.lineTo(b,py+pw/2);g.lineTo(b-4,py+pw/2+1.5);g.lineTo(b-n,py+pw-1);g.closePath();g.fillStyle='#cbd5e1';g.fill();g.strokeStyle='#475569';g.lineWidth=1.2;g.stroke();
    line([[a,py-14],[a,y+14]],K.red,1.3,[4,3]);line([[b,py-14],[b,y+14]],K.red,1.3,[4,3]);
    if(data.length)T('đọc: '+vn(data[data.length-1],P.dp[c.l])+' cm',Math.min(b,W-50),py-24,{c:K.red,w:650,s:15});else T('đọc ở vạch gần đầu bút nhất',Math.min(b,W-95),py-24,{c:K.red,s:13});
  }else{const y=yy+26,xa=W*.3,xb=W*.86,v=(xb-xa)/TT;if(ph){tc+=dt;if(tc>T0+TT+1.3){ph=0;miss=true;lab()}}
    const x=ph?xa-v*T0+v*tc:xa-v*T0,cw=44*Math.max(.8,s);ground(4,W-4,y);
    for(const[p,n]of[[xa,'A'],[xb,'B']]){line([[p,y],[p,y-58]],K.red,2);T(n,p,y-67,{c:K.red,w:700,s:16})}
    g.save();g.beginPath();g.rect(0,0,W,H);g.clip();
    // đầu xe là mốc chạm vạch
    g.translate(Math.max(x,cw+2)-cw,y);const q=cw/44;g.scale(q,q);g.beginPath();g.moveTo(0,-6);g.lineTo(1,-15);g.lineTo(9,-17);g.lineTo(15,-25);g.lineTo(28,-25);g.lineTo(35,-16);g.lineTo(43,-13);g.lineTo(44,-6);g.closePath();g.fillStyle='#f59e0b';g.fill();g.strokeStyle='#92400e';g.lineWidth=1.3;g.stroke();
    g.beginPath();g.moveTo(12,-17);g.lineTo(16.5,-23);g.lineTo(27,-23);g.lineTo(32,-17);g.closePath();g.fillStyle='#dbeafe';g.fill();for(const w of[10,34]){ball(w,-5,5,'#334155');ball(w,-5,2,'#cbd5e1')}g.restore();
    const e=P.er[er.t],val=ph===2?tc-tA+e:ph||!data.length?e:data[data.length-1];
    box(W/2-50,2,100,30,7,'#1f2937','#0f172a');T(vn(rnd(val,P.dc[c.t]),P.dp[c.t])+' s',W/2,17.5,{c:'#86efac',w:700,s:18,min:17});
  }
  // trục kết quả
  const[lo,hi,st]=P.ax,X=v=>26+(clamp(v,lo,hi)-lo)/(hi-lo)*(W-52),ay=H-24,full=data.length===5,C=data.length?calc(data,P.dc[c[m]]):0;
  if(full){const a=X(C.tb-C.D),b=X(C.tb+C.D);box(a,ay-46,b-a,46,3,'rgba(37,99,235,.14)',K.blue,1.2);T('kết quả đo',(a+b)/2,ay-56,{s:13,c:K.blue,halo:true});
    const tx=X(P.tru);line([[tx,ay-40],[tx,ay+3]],K.green,2.5);const r=C.tb<P.tru;T('giá trị thật',tx+(r?7:-7),ay-34,{s:13,c:K.green,a:r?'left':'right',halo:true})}
  line([[14,ay],[W-14,ay]],K.line,1.8);for(let v=lo;v<hi+1e-6;v+=st){line([[X(v),ay],[X(v),ay+5]],K.line,1.4);T(vn(v,P.ad),X(v),ay+15,{s:12,min:11,c:K.mut})}
  data.forEach((v,i)=>{const k=data.slice(0,i).filter(q=>Math.abs(q-v)<1e-6).length;ball(X(v),ay-7-k*9,4.5,'#fbbf24')});
  // bảng
  const d=P.dp[c[m]],cell=a=>[0,1,2,3,4].map(i=>'<td>'+(a[i]===undefined?'&nbsp;':vn(a[i],a===data?d:d+1))+'</td>').join('');
  const tb=`<table><tr><th>Lần đo</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>TB</th></tr><tr><th>${P.q} (${P.u})</th>${cell(data)}<td>${full?vn(C.tb,d+1):''}</td></tr><tr><th>Δ${P.q} (${P.u})</th>${cell(full?C.d:[])}<td>${full?vn(C.dtb,d+1):''}</td></tr></table>`;
  const f=x=>vn(rnd(x,P.dc[c[m]]),d),half=vn(P.dc[c[m]]/2,d+1),inn=full&&Math.abs(C.tb-P.tru)<=C.D;
  say(tb+(full?`<p><b>${P.q} = ${f(C.tb)} ± ${f(C.D)} ${P.u}</b> (sai số dụng cụ: nửa ĐCNN = ${half} ${P.u}). ${er[m]?'Lần nào cũng lệch thêm một lượng như nhau nên lấy trung bình không khử được sai số hệ thống.':c[m]&&C.dtb<1e-6?'Năm lần giống nhau vì vạch chia thô, không phải vì phép đo chính xác.':inn?'Mỗi lần lệch một chút, trung bình lại gần giá trị thật.':m==='l'?'Lần này các sai lệch tình cờ nghiêng về một phía.':'Các lần bấm của em lệch về một phía: đó là thói quen bấm sớm hoặc muộn.'}</p>`
   :miss?'<p>Lần này hỏng vì bấm lỡ vạch, không ghi vào bảng. Cho xe chạy lại.</p>'
   :m==='t'?(ph?`<p>Bấm đúng lúc <b>đầu xe</b> chạm vạch ${ph===1?'A':'B'}.</p>`:data.length?'<p>Thời gian thật không đổi, nhưng mỗi lần tay em bấm sớm muộn một chút. Đo tiếp cho đủ 5 lần.</p>':'<p>Bấm giờ xe đi từ A đến B, đủ 5 lần. Xe chạy giống hệt nhau, số đo của em có giống nhau không?</p>')
   :data.length?'<p>Mỗi lần đặt bút và đặt mắt hơi khác nhau nên số đọc có thể lệch. Đo tiếp cho đủ 5 lần.</p>':'<p>Đo chiều dài bút 5 lần, xem các kết quả có trùng nhau không. Sau đó đặt đầu bút ở vạch 0,5 rồi đo lại.</p>'));
},{noPause:true});
reset();if(Q.has('c'))sc[m].set(c[m]=+Q.get('c'));if(Q.has('e')){se[m].set(er[m]=+Q.get('e'));reset()}ui();
for(let i=0;i<+Q.get('n');i++){if(m==='l')act();else put(TT+M.t.er[er.t]+(R()-.5)*.24);lab()}
if(Q.has('ph')){act();if(+Q.get('ph')>1)setTimeout(act,900)}
