/*{"title":"Rào vườn: cắm cột cách tường bao xa?","height":540,"out":52}*/
let L=+Q.get('l')||28,x=+Q.get('x')||2,xem=false,da={};
const rx=range('Khoảng cách x từ cột tới tường',.5,L/2-.5,x,v=>{x=v;upd()},v=>vn(v)+' m',.5);
const sl=select('Lưới dài',[20,24,28,36].map(v=>[v,v+' m']),L,v=>{L=+v;x=2;xem=false;da={};rx.max=L/2-.5;rx.put(x);upd()});
const bt=button('Hiện đồ thị',()=>{xem=!xem;upd()});bt.style.minWidth='124px';
const S=t=>t*(L-2*t);
function upd(){da[x]=1;bt.textContent=xem?'Ẩn đồ thị':'Hiện đồ thị';const top=x===L/4,nd=Object.keys(da).length;
  say(`<p>Vườn <b class="q">${vn(x)} m × ${vn(L-2*x)} m</b>, diện tích <b class="q">${vn(S(x))} m<sup>2</sup></b>.</p><p>${top&&(nd>4||xem)?'<span class="ok">Lớn nhất rồi:</span> nhích cột về phía nào diện tích cũng giảm.':nd<2?`<b>Với ${L} m lưới, em đoán x bằng bao nhiêu thì vườn rộng nhất?</b> Kéo hàng cột để thử.`:x<L/4?'Cột còn gần tường, kéo ra xa xem diện tích tăng hay giảm.':'Cạnh song song với tường đang ngắn đi nhanh. Diện tích tăng hay giảm?'}</p>`);redraw()}
start((W,H)=>{const doc=W<480,A=doc?[0,0,W,H*.44]:[0,0,W*.47,H],B=doc?[6,H*.44+26,W-20,H*.56-44]:[W*.53,22,W*.45,H-46];
  // hình vườn nhìn từ trên
  const k=Math.min((A[2]-58)/(L-1),(A[3]-54)/(L/2)),cx=A[0]+A[2]/2,y0=(doc?18:Math.max(18,(H-k*L/2)/2)),w=(L-2*x)*k,h=x*k;
  svg+=`<rect x="${A[0]+6}" y="${y0-12}" width="${A[2]-12}" height="12" fill="#b9826a"/>`;txt(A[0]+34,y0-6,'tường',{s:12.5,c:C.ink});
  svg+=`<rect x="${cx-w/2}" y="${y0}" width="${w}" height="${h}" fill="#15803d" fill-opacity=".16"/>`;
  poly([[cx-w/2,y0],[cx-w/2,y0+h],[cx+w/2,y0+h],[cx+w/2,y0]],{open:1,c:C.green,w:4});
  txt(cx-w/2-8,y0+Math.max(h/2,10),vn(x),{a:'end',c:C.green});txt(cx+(doc?34:0),y0+h+17,vn(L-2*x),{c:C.green});
  grip(cx,y0+h,(px,py)=>{x=clamp(Math.round((py-y0)/k*2)/2,.5,L/2-.5);rx.put(x);upd()},C.red);
  const p=plane(W,H,{x:[-L*.05,L*.54],y:[-L*L*.016,L*L/8*1.12],box:B,xl:'x',yl:'S',sx:L>28?3:2,sy:L>28?40:L>24?20:L>20?20:10});
  if(xem)p.fn(S,C.blue,{w:2.5,from:0,to:L/2});for(const t in da)dot(p.X(+t),p.Y(S(+t)),'#7f9be0',4);
  ln(p.X(x),p.Y(0),p.X(x),p.Y(S(x)),C.red,1.5,'4 4');dot(p.X(x),p.Y(S(x)),C.red,6.5)});upd();
