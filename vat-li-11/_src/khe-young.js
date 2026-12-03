/*{"title":"Giao thoa ánh sáng qua khe Young","height":600,"out":84,"label":"Laze chiếu qua hai khe, hệ vân sáng tối trên màn có thước chia milimét"}*/
// mode=xem: đổi λ, a, D; mode=laze: đo bước sóng laze chưa biết. Đơn vị: nm, mm, m. Độ rộng mỗi khe coi như rất nhỏ nên các vân sáng đều nhau.
document.head.insertAdjacentHTML('beforeend','<style>.f input[type=text]{font:inherit;font-size:15px;height:38px;width:96px;border-radius:8px;border:1px solid #aeb8c7;padding:4px 10px}</style>');
const half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 98px'),show=(b,...r)=>r.forEach(e=>(e.closest('.f')||e).style.display=b?'':'none');
let mode=Q.get('mode')==='laze'?'laze':'xem',l=+(Q.get('l')||600),a=+(Q.get('a')||.5),D=+(Q.get('D')||1.5),cu='',truoc=0,m1=+(Q.get('m1')||-4),m2=+(Q.get('m2')||3),kq='',t=0;
const LZ=[[650,.5,1.5],[532,.4,1.6],[405,.3,1.5],[635,.6,1.8],[450,.4,2]];let iz=Math.min(+(Q.get('z')||0),4);
const P=()=>mode==='xem'?[l,a,D]:LZ[iz],kv=()=>{const[l,a,D]=P();return l*1e-3*D/a}; // khoảng vân, mm
seg('',[['xem','Đổi λ, a, D'],['laze','Đo laze chưa biết']],mode,v=>{mode=v;kq='';cu='';doi()}).box.style.flexBasis='100%';
const doiS=(k,f)=>v=>{const i=kv();f(v);truoc=i;cu=k};
const rl=range('λ',400,700,10,l,v=>v+' nm',doiS('l',v=>l=v)),ra=range('a',.2,1,.1,a,v=>vn(v,1)+' mm',doiS('a',v=>a=v)),rD=range('D',1,2,.1,D,v=>vn(v,1)+' m',doiS('D',v=>D=v)),r1=range('Vạch 1',-14,14,.1,m1,v=>vn(v,1)+' mm',v=>{m1=v;kq=''}),r2=range('Vạch 2',-14,14,.1,m2,v=>vn(v,1)+' mm',v=>{m2=v;kq=''});half(rl,ra,rD);for(const e of[r1,r2])e.closest('.f').style.flex='1 1 130px';
const inp=document.createElement('input');inp.type='text';inp.inputMode='decimal';inp.placeholder='nm';field('Bước sóng',inp);inp.setAttribute('aria-label','Bước sóng đo được, đơn vị nm');
const bk=button('Kiểm tra',()=>{const x=parseFloat(inp.value.replace(',','.')),L0=P()[0],q=x/L0,i=kv(),d=Math.abs(m2-m1),n=Math.round(d/i),e=(k,s=.03)=>Math.abs(q/k-1)<s;
  kq=!(x>0)?'<p>Nhập bước sóng tính được, đơn vị nm.</p>':e(1,.045)?`<p><span class="ok">Đúng.</span> Khoảng vân i ≈ ${vn(i,2)} mm nên λ = ai/D ≈ ${L0} nm. ${n>=5?'Đo qua nhiều khoảng vân nên sai số nhỏ.':'Đo qua nhiều khoảng vân hơn thì kết quả còn sát hơn.'}</p>`
  :n>1&&e(n/(n+1),.02)?`<p><span class="no">Hơi nhỏ.</span> Giữa hai vạch có ${n+1} vân sáng nhưng chỉ có ${n} khoảng vân. Đếm số khoảng, không đếm số vân.</p>`
  :[1e-3,1e-6,1e3,10,.1,1e-2,100].some(k=>e(k,.05))?'<p><span class="no">Nhầm đơn vị.</span> Đổi a, i, D ra mét rồi tính, 1 nm = 10⁻⁹ m.</p>':'<p><span class="no">Chưa đúng.</span> Lấy khoảng cách hai vạch chia cho số khoảng vân ở giữa để có i, rồi λ = ai/D.</p>'},true);
const bz=button('Laze khác',()=>{iz=(iz+1)%LZ.length;kq='';inp.value=''});inp.onkeydown=e=>{if(e.key==='Enter')bk.click()};
function doi(){show(mode==='xem',rl,ra,rD);show(mode==='laze',r1,r2,inp,bk,bz)}
let hs=[];drags(()=>hs);
start((W,H,_,dt)=>{if(running)t+=dt;const[l,a,D]=P(),i=kv(),wide=W>560,xem=mode==='xem',rgb=k=>`rgb(${mauSang(l,k)})`,c=rgb(1),SW=30,sx=8,sw=W-16,X=v=>sx+(v+SW/2)/SW*sw;
  // hình bố trí thí nghiệm (nhìn từ trên xuống, không đúng tỉ lệ)
  const sy0=wide?H*.5:H*.48,cy=(sy0-26)/2+6,hh=(sy0-58)/2,xs=wide?W*.3:W*.31,xm=xs+(W*(wide?.62:.6))*(.45+.55*D/2),ga=7+a*(wide?22:17);
  const lw=wide?74:46;box(8,cy-14,lw,28,4,'#334155','#0f172a',1.5);box(8+lw,cy-5,8,10,1,'#94a3b8','#475569',1);T('laze',8+lw/2,cy,{s:13,c:'#fff',w:650});line([[16+lw,cy],[xs-4,cy]],c,5);
  g.save();g.beginPath();g.rect(xs+3,cy-hh,xm-xs-6,hh*2);g.clip();const gap=lerp(8,14,(l-400)/300);for(const q of[-1,1])for(let r=(t*9)%gap;r<xm-xs+60;r+=gap){g.beginPath();g.arc(xs,cy+q*ga/1,r,-1.2,1.2);g.strokeStyle=c;g.globalAlpha=clamp(.75-r/(xm-xs)*.45,.14,1);g.lineWidth=1.6;g.stroke()}g.globalAlpha=1;g.restore();
  for(const[u,v]of[[cy-hh,cy-ga-3],[cy-ga+3,cy+ga-3],[cy+ga+3,cy+hh]])line([[xs,u],[xs,v]],K.ink,5);
  line([[xs-12,cy-ga],[xs-12,cy+ga]],K.red,1.6);for(const q of[-1,1])line([[xs-16,cy+q*ga],[xs-8,cy+q*ga]],K.red,1.6);T(`a = ${vn(a,1)} mm`,xs-8,cy-hh-9<8?9:cy-hh-9,{s:13,c:K.red,w:650});
  box(xm,cy-hh,7,hh*2,0,'#e2e8f0','#64748b',1.2);const k=hh*2/60;for(let y=-hh+2;y<hh-2;y+=1.5){const I=Math.cos(Math.PI*y/Math.max(4,i*3.4))**2;g.fillStyle=rgb(I);g.fillRect(xm-3,cy+y,4,1.6)}T('màn',xm+3,Math.max(9,cy-hh-9),{s:13,c:K.mut});
  const dy=cy+hh+11;arrow((xs+xm)/2,dy,xs+2,dy,K.line,1.4);arrow((xs+xm)/2,dy,xm,dy,K.line,1.4);box((xs+xm)/2-35,dy-8,70,16,0,'#fff');T(`D = ${vn(D,1)} m`,(xs+xm)/2,dy,{s:13,w:650});
  // hệ vân nhìn thẳng
  const y0=sy0+(wide?16:14)+(xem?0:12),y1=H-40;g.fillStyle='#000';g.fillRect(sx,y0,sw,y1-y0);for(let x=0;x<sw;x+=1){const v=x/sw*SW-SW/2;g.fillStyle=rgb(Math.cos(Math.PI*v/i)**2);g.fillRect(sx+x,y0,1.3,y1-y0)}
  box(sx,y1,sw,24,0,'#fde9b8','#b98a2f',1.2);for(let v=-15;v<=15;v++)line([[X(v),y1],[X(v),y1+(v%5?6:10)]],'#6b4e12',v%5?1:1.5);for(let v=-10;v<=10;v+=5)T(v<0?'−'+-v:v+'',X(v),y1+17,{s:12,min:11,c:'#5b430f'});T('mm',X(14),y1+16,{s:12,min:11,c:'#5b430f'});
  hs=[];
  if(xem){const ym=lerp(y0,y1,.5),n=Math.min(5,Math.floor(13/i));line([[X(0),ym],[X(n*i),ym]],'#fff',2.5);for(const v of[0,n*i])line([[X(v),ym-8],[X(v),ym+8]],'#fff',2.5);T(`${n}i = ${vn(n*i,1)} mm`,clamp(X(n*i/2),0,W-60),ym-15,{c:'#fff',w:700,s:15,halo:'#000'});T('vân trung tâm',X(0),H-7,{s:12,min:11,c:K.mut})}
  else{[[m1,'1',v=>m1=v,r1],[m2,'2',v=>m2=v,r2]].forEach(([v,n,f,r])=>{line([[X(v),y0-5],[X(v),y1+12]],'#000',4.5);line([[X(v),y0-5],[X(v),y1+12]],'#fde047',2.2);ball(X(v),y0-9,10,'#fde047',n,K.ink);hs.push({x:X(v),y:y0-4,r:36,on:x=>{v=clamp(Math.round(((x-sx)/sw*SW-SW/2)*10)/10,-14,14);f(v);r.put(v);kq=''}})});T(`khoảng cách hai vạch: ${vn(Math.abs(m2-m1),1)} mm`,W/2,H-7,{s:13,min:12,w:650})}
  const hon=i>truoc?'rộng ra':'hẹp lại';
  say(kq||(!xem?`<p>Đặt hai vạch vào giữa hai vân sáng ở xa nhau, đếm số khoảng vân giữa chúng để tính i. Rồi tính λ = ai/D, nhập theo nm.</p>`
   :!cu?`<p>Khoảng vân i là khoảng cách giữa hai vân sáng liên tiếp. Đoán trước rồi thử: muốn các vân thưa ra thì tăng hay giảm a?</p>`
   :cu==='l'?`<p>Đổi màu ánh sáng: khoảng vân ${hon}, i = ${vn(i,2)} mm. Bước sóng càng dài thì hiệu đường đi phải càng lớn mới đủ một bước sóng, nên vân sáng kế tiếp càng xa.</p>`
   :cu==='a'?`<p>Khoảng vân ${hon}, i = ${vn(i,2)} mm. Hai khe càng xa nhau thì hiệu đường đi tăng càng nhanh khi ra xa tâm, nên vân càng sít.</p>`
   :`<p>Khoảng vân ${hon}, i = ${vn(i,2)} mm. Màn càng xa thì các hướng có vân sáng càng toả rộng ra.</p>`))
},{noPause:true});doi();
