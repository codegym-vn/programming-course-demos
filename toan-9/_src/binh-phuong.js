/*{"title":"Ghép thành hình vuông: cần thêm bao nhiêu?","height":500,"out":72}*/
const L=[8,4,14];let i=clamp((+Q.get('c')||1)-1,0,2),cut=+Q.get('cat')||0,n=+Q.get('n')||0;
select('Biểu thức',L.map((p,j)=>[j,`x² + ${p}x`]),i,v=>{i=+v;cut=n=0;upd()});
const bc=button('Cắt đôi rồi ghép',()=>{cut=1;upd()},true),bs=[0,1,2].map(j=>button('',()=>{n=op()[j];upd()}));
const op=()=>{const p=L[i],o=[p/2,p*p/4,p*p];return[...o.slice(i),...o.slice(0,i)]};
const im=x=>`<span class="q">x<sup>2</sup> + ${x}x</span>`;
function upd(){const p=L[i],h=p/2;bc.hidden=!!cut;bs.forEach((b,j)=>{b.hidden=!cut;b.textContent="+ "+op()[j];b.setAttribute('aria-pressed',n===op()[j])});
  say(!cut?`<p>${im(p)} là diện tích của một hình vuông cạnh x và một hình chữ nhật có kích thước x và ${p}.</p><p>Làm sao để ghép chúng thành <b>một hình vuông lớn</b>?</p>`:!n?`<p>Gần được hình vuông cạnh x + ${h} rồi, chỉ thiếu một góc.</p><p><b>Cần thêm diện tích bao nhiêu</b> để lấp kín góc đó?</p>`
  :n===h*h?`<p><span class="ok">Vừa khít.</span> Góc thiếu là hình vuông cạnh ${h}, diện tích ${h}<sup>2</sup> = ${n}.</p><p><b class="q">x<sup>2</sup> + ${p}x + ${n} = (x + ${h})<sup>2</sup></b></p>`
  :n>h*h?`<p><span class="no">Thừa rồi.</span> ${n} = ${p}<sup>2</sup> là hình vuông cạnh ${p}, nhưng hình chữ nhật đã cắt đôi nên góc thiếu chỉ có cạnh ${h}.</p>`:`<p><span class="no">Chưa kín.</span> Góc thiếu có cạnh ${h}, còn ${n} là diện tích, chưa đủ lấp hình vuông cạnh ${h}.</p>`);redraw()}
start((W,H)=>{const p=L[i],h=p/2,X=1.05*p,u=Math.min((W-50)/(X+p),(H-30)/(X+p)),x0=Math.min((W-(X+(cut?h:p))*u)/2+8,W-(X+p)*u-4),y0=24,a=X*u,b=h*u,st=(f,c)=>`background:${f};border:2px solid ${c};font-size:19px;font-weight:700;color:${C.ink}`;
  put('s',{x:x0,y:y0,w:a,h:a,t:'<span>x<sup>2</sup></span>',s:st('#dbe7fd',C.blue)});
  put('r1',{x:x0+a,y:y0,w:b,h:a,t:cut?h+'x':'',s:st('#dcf1e3',C.green)});
  put('r2',cut?{x:x0,y:y0+a,w:a,h:b,t:h+'x',s:st('#dcf1e3',C.green)}:{x:x0+a+b,y:y0,w:b,h:a,t:'',s:st('#dcf1e3',C.green)});
  if(!cut)put('lab',{x:x0+a+b-35,y:y0+a/2-18,w:70,h:36,t:p+'x',s:'font-size:19px;font-weight:700;z-index:3;background:#dcf1e3;border-radius:8px'});
  txt(x0+a/2,y0-12,'x',{i:1});txt(x0-12,y0+a/2,'x',{i:1});txt(x0+a+(cut?b/2:b),y0-12,cut?h:p);
  if(cut){txt(x0-12,y0+a+b/2,h);poly([[x0+a,y0+a],[x0+a+b,y0+a],[x0+a+b,y0+a+b],[x0+a,y0+a+b]],{d:'6 5',c:C.org,w:2.5});if(!n)txt(x0+a+b/2,y0+a+b/2,'?',{s:24,c:C.org});
    else{const q=Math.sqrt(n)*u;put('n'+n,{x:x0+a,y:y0+a,w:q,h:q,t:n,s:`background:rgba(217,119,6,.35);border:2px solid ${C.org};font-size:${Math.min(19,q*.6)}px;font-weight:700;z-index:4`})}}});upd();
