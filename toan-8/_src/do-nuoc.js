/*{"title":"Mấy cốc hình chóp thì đầy hình lăng trụ?","height":520,"out":72}*/
const nd=3;let bet=null,k=0,t=0,h=2.1,run=false;orbit();cam.yaw=-.25;cam.pitch=.3;
const bs=seg('Em đoán cần mấy cốc?',[2,3,4].map(v=>[v,v+' cốc']),null,v=>{bet=v;upd()});
const go=button('Đổ một cốc',()=>{if(run||k>2)return;run=true;upd();anim(1300,p=>{t=p;redraw()},()=>{k++;t=0;run=false;upd()})},true),rs=button('Làm lại',()=>{cancelAnimationFrame(rafId);run=false;k=0;t=0;bet=null;bs.set(null);upd()}),rh=range('Chiều cao chung',12,24,21,v=>{h=v/10;redraw()},v=>v<16?'thấp':v<21?'vừa':'cao');
function upd(){bs.box.hidden=bet!==null;go.hidden=rs.hidden=bet===null;go.disabled=run||k>2;say(bet===null?`<p>Cốc hình chóp và hộp hình lăng trụ đứng có <b>cùng đáy, cùng chiều cao</b>. Múc đầy cốc rồi đổ sang hộp.</p>`
 :k<3?`<p>${k?`Đã đổ ${k} cốc, nước cao tới ${frac(k,3)} hộp.`:'Đổ thử cốc đầu tiên. Mực nước sẽ lên tới đâu?'} ${k&&bet===k?'Hộp chưa đầy, cần nhiều hơn em đoán.':''}</p>`:`<p>${bet===3?'<span class="ok">Em đoán đúng: 3 cốc.</span>':'<span class="no">Cần đúng 3 cốc.</span>'} Thể tích hình chóp bằng ${frac(1,3)} thể tích hình lăng trụ: <b class="q">V = ${frac(1,3)} S · h</b></p><p>Đổi chiều cao chung xem kết luận còn đúng không.</p>`);redraw()}
start((W,H)=>{const R=1,s=Math.min(W/4.6,(H-34)/3.1),cy=(H-22)/2,c1=W*.26,c2=W*.74,base=z=>[...Array(nd)].map((_,i)=>{const a=(i+.25)*2*Math.PI/nd;return[R*Math.cos(a),R*Math.sin(a),z]});
  const pris=(b,c)=>[[...base(b),...base(c)],[[...Array(nd).keys()],[...Array(nd).keys()].map(i=>i+nd),...[...Array(nd).keys()].map(i=>[i,(i+1)%nd,(i+1)%nd+nd,i+nd])]];
  const pyr=f=>{const top=base(-h/2+h*f).map(p=>[p[0]*f,p[1]*f,p[2]]);return[[...top,[0,0,-h/2]],[[...Array(nd).keys()],...[...Array(nd).keys()].map(i=>[i,(i+1)%nd,nd])]]};
  const left=k>2?0:1-t,f=Math.cbrt(left),lv=(k+t)/3,wat={f:'#38bdf8',fo:.75,c:'#0284c7'};
  if(f>.02)solid(...pyr(f),s,c1,cy,wat);solid(...pyr(1),s,c1,cy,{f:'#94a3b8',fo:.07});
  if(lv>.005)solid(...pris(-h/2,-h/2+h*lv),s,c2,cy,wat);const P=solid(...pris(-h/2,h/2),s,c2,cy,{f:'#94a3b8',fo:.07});
  txt(c1,H-9,'Cốc hình chóp',{s:15});txt(c2,H-9,'Hộp hình lăng trụ',{s:15})});upd();
