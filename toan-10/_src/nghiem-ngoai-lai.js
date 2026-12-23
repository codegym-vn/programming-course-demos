/*{"title":"Nhận hay loại? Nghiệm ngoại lai nhìn từ đồ thị","height":540,"out":76}*/
// √(25 − x²) = x + e. Bình phương: 2x² + 2ex + e² − 25 = 0.
const E=[1,7,-1,-7],N={1:[-4,3],7:[-4,-3],[-1]:[-3,4],[-7]:[3,4]};let e=E.includes(+Q.get('e'))?+Q.get('e'):1,j=0,kq={};
const g=x=>x+e,ve=(x='x')=>`${x} ${e<0?M:'+'} ${Math.abs(e)}`,can=t=>`√<span class="s">${t}</span>`,xs=()=>N[e];
select('Phương trình',E.map(v=>[v,`√(25 − x²) = x ${v<0?M:'+'} ${Math.abs(v)}`]),e,v=>{e=+v;kq={};j=0;nut()});
const w=document.createElement('div');w.className='seg';const bx=[0,1].map(k=>{const b=document.createElement('button');b.type='button';b.onclick=()=>{j=k;nut()};w.append(b);return b});field('Xét nghiệm',w);
const bn=button('Nhận',()=>{kq[j]=1;nut()}),bl=button('Loại',()=>{kq[j]=0;nut()});
const that=x=>g(x)>=0;
function nut(){bx.forEach((b,k)=>{b.textContent=`x = ${neg(xs()[k])}`;b.setAttribute('aria-pressed',k===j)});bn.disabled=bl.disabled=kq[j]!=null;upd()}
function upd(){const x=xs()[j],r=Math.sqrt(25-x*x),b=-xs()[0]-xs()[1],c=xs()[0]*xs()[1],k=kq[j];
  if(k==null)say(`<p>Bình phương hai vế được x<sup>2</sup> ${b<0?M:'+'} ${Math.abs(b)===1?'':Math.abs(b)}x ${c<0?M:'+'} ${Math.abs(c)} = 0, có nghiệm ${neg(xs()[0])} và ${neg(xs()[1])}.</p><p><b>Theo em, x = ${neg(x)} có là nghiệm của phương trình ban đầu không?</b></p>`);
  else{const dung=(k===1)===that(x),xong=kq[0]!=null&&kq[1]!=null;
    say(`<p><span class="${dung?'ok':'no'}">${dung?'Đúng':'Chưa đúng'}, ${that(x)?'nhận':'loại'} x = ${neg(x)}.</span> Vế trái ${can(`25 ${M} ${x<0?`(${neg(x)})`:x}<sup>2</sup>`)} = ${r}, vế phải ${ve(neg(x))} = ${neg(g(x))}.</p><p>${that(x)?'Hai đồ thị gặp nhau tại đây.':`Hai vế đối nhau, bình phương lên mới bằng nhau: ${r}<sup>2</sup> = (${neg(g(x))})<sup>2</sup>.`}${xong?'':' <b>Xét nghiệm còn lại.</b>'}</p>`)}
  redraw()}
start((W,H)=>{const p=plane(W,H,{x:[-7,7],y:[-6.2,6.4],eq:true,sx:1,sy:1,num:false});
  for(const v of[-5,5]){txt(p.X(v)+(v<0?-9:9),p.Y(0)+12,neg(v),{s:12.5,c:C.mut})}txt(p.X(0)-8,p.Y(5)-10,'5',{s:12.5,c:C.mut});
  const cu=[];for(let t=0;t<=180;t+=2)cu.push([p.X(5*Math.cos(t*Math.PI/180)),p.Y(5*Math.sin(t*Math.PI/180))]);poly(cu,{open:1,c:C.blue,w:3});
  p.fn(g,C.org,{w:3});
  // nhãn hai đường
  txt(p.X(e===7?4.1:-4.1),p.Y(3.7),'vế trái',{c:C.blue,a:e===7?'start':'end'});
  const lx={1:-2.6,[-1]:.1,7:-1.6,[-7]:1.6}[e];txt(p.X(lx)+(e===7?-12:14),p.Y(g(lx))+(e===7?-2:4),'vế phải',{c:C.org,a:e===7?'end':'start'});
  xs().forEach((x,k)=>{const r=Math.sqrt(25-x*x),X=p.X(x);
    if(kq[k]!=null)ln(X,p.Y(Math.min(0,g(x))),X,p.Y(r),k===j?C.red:C.line,k===j?2:1.5,'5 4');
    txt(X+(kq[k]!=null&&!that(x)?12:0),p.Y(0)+(g(x)<0&&kq[k]!=null?-12:14),neg(x),{s:14,c:k===j?C.red:C.ink,w:700});
    if(kq[k]!=null){if(that(x)){circ(X,p.Y(r),9,{c:C.green,w:3});dot(X,p.Y(r),C.green,4)}else{dot(X,p.Y(r),C.blue,5.5);dot(X,p.Y(g(x)),C.org,5.5);if(k===j){txt(X+11,p.Y(r)-12,r,{c:C.blue});txt(X+(e===1||e===-1?-14:14),p.Y(g(x))+10,neg(g(x)),{c:C.org})}}}
    else dot(X,p.Y(0),k===j?C.red:C.mut,4.5)})});nut();
