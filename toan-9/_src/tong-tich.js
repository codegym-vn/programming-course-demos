/*{"title":"Tổng bằng 10, tích được bao nhiêu?","height":480,"out":92}*/
const S=10;let P=+Q.get('P')||21,x=+(Q.get('x')??1),qua=new Array(101).fill(false);const mark=(a,b)=>{for(let j=Math.round(Math.min(a,b)*10);j<=Math.round(Math.max(a,b)*10);j++)qua[j]=true};
seg('Tích cần đạt',[21,25,30].map(v=>[v,''+v]),P,v=>{P=v;upd()});
const r=range('Số thứ nhất',0,10,x,v=>go(v),v=>vn(v,1),.1);
function go(v){v=clamp(Math.round(v*10)/10,0,10);mark(x,v);x=v;r.put(v);upd()}
function upd(){const y=S-x,t=Math.round(x*y*100)/100,all=qua[50],e=`<b class="q">${vn(x)} + ${vn(y)} = 10</b>, tích là <b class="q">${vn(t)}</b>.`;
  say(`<p>Hai số luôn có tổng 10: ${e}</p><p>${t===P?`<span class="ok">Đạt rồi.</span> ${P===25?'Chỉ có một cách: hai số bằng nhau.':`Hai số là ${vn(Math.min(x,y))} và ${vn(Math.max(x,y))}.`}`:P===30&&all?`<span class="no">Không với tới 30.</span> Tích lớn nhất là 25, khi hai số bằng nhau. Khớp với S<sup>2</sup> ${M} 4P = 100 ${M} 120 &lt; 0.`:`Kéo để tích bằng <b>${P}</b>. ${P===30?'Có được không?':''}`}</p>`);redraw()}
start((W,H)=>{const n=W<480,rw=n?W*.42:W*.4,u=Math.min((rw-34)/10,(H-50)/10),y=S-x,bx=26,by=(H-10*u)/2,w=x*u,h=y*u;
  // hình chữ nhật có hai cạnh x và 10 - x
  ln(bx,by+10*u,bx+10*u,by,'#cbd5e1',1.5,'4 5');
  poly([[bx,by+10*u],[bx+w,by+10*u],[bx+w,by+10*u-h],[bx,by+10*u-h]],{f:'#2563eb',fo:.18,c:C.blue,w:2.5});
  if(w>26&&h>20)txt(bx+w/2,by+10*u-h/2,vn(x*y),{s:n?15:20,c:C.blue});txt(bx+w/2,by+10*u+15,vn(x),{s:15});txt(bx-14,by+10*u-h/2,vn(y),{s:15});
  const gx=rw+16,p=plane(W,H,{x:[n?-3:-.9,10.6],y:[-3,33],box:[gx,14,W-gx-14,H-32],sx:n?5:1,sy:5,xl:' ',yl:'tích'});
  txt(p.X(5),H-7,'số thứ nhất',{s:13,c:C.mut,w:500});
  ln(p.X(0),p.Y(P),p.X(10.4),p.Y(P),C.org,2.5,'7 5');txt(p.X(10.4),n?8:p.Y(P)-11,n?'- - cần '+P:'cần '+P,{s:14,c:C.org,a:'end'});
  let d='',pen=0;qua.forEach((s,j)=>{if(s){const a=j/10;d+=(pen?'L':'M')+p.X(a)+' '+p.Y(a*(10-a))}pen=s});svg+=`<path d="${d}" fill="none" stroke="${C.blue}" stroke-width="3"/>`;
  grip(p.X(x),p.Y(x*y),px=>go(p.ix(px)),C.red)});mark(x,x);upd();
if(Q.has('toi'))go(+Q.get('toi'));
