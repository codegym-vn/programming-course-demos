/*{"title":"Đo tần số bằng dao động kí","height":580,"out":66,"label":"Âm thoa và micro nối vào dao động kí, màn hình chia ô hiện tín hiệu âm"}*/
document.head.insertAdjacentHTML('beforeend','<style>.f input[type=text]{font:inherit;font-size:15px;height:38px;width:92px;border-radius:8px;border:1px solid #aeb8c7;padding:4px 10px}</style>');
const R=rng(Date.now()%1e6),LA=[288,320,341,384,426,480],TB=[.2,.5,1,2];
let am=Q.get('am')||'440',la=LA[Math.floor(R()*6)],tb=+(Q.get('tb')||1),gn=2.2,go=0,ph=.4,seed=1,kq='';
const F=()=>am==='x'?la:+am,G0=()=>{go=1.2;ph=R();running=true};
const half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 120px');
const sa=select('Âm thoa',[['256','256 Hz'],['440','440 Hz'],['512','512 Hz'],['x','chưa biết']],am,v=>{am=v;go=0;co=false;kq='';if(v==='x')la=LA[Math.floor(R()*6)]});let co=Q.has('co');
button('Gõ âm thoa',()=>{co=true;G0();kq=''},true);
const st=select('Thời gian mỗi ô',TB.map(v=>[v+'',vn(v,v<1?1:0)+' ms']),tb+'',v=>{tb=+v;kq=''}),rg=range('Độ cao tín hiệu',1,5,.2,gn,v=>vn(v,1)+' ô',v=>{gn=v;kq=''});half(rg);
const inp=document.createElement('input');inp.type='text';inp.inputMode='decimal';inp.placeholder='Hz';const fi=field('Tần số đo được',inp);inp.setAttribute('aria-label','Tần số đo được, đơn vị Hz');
const cham=()=>{const x=parseFloat(inp.value.replace(',','.')),f=F(),e=q=>Math.abs(x/f-q)<.06*q,T1=1000/f;if(!co){kq='<p>Gõ âm thoa trước để có tín hiệu trên màn hình.</p>';return}
  kq=!(x>0)?'<p>Nhập tần số đo được, đơn vị Hz.</p>':Math.abs(x/f-1)<.045?`<p><span class="ok">Đúng.</span> T ≈ ${vn(T1,2)} ms nên f = 1/T ≈ ${vn(f,0)} Hz. Lệch vài phần trăm là do mắt đọc ô, đếm nhiều chu kì sẽ lệch ít hơn.</p>`
  :e(2)?'<p><span class="no">Gấp đôi giá trị đúng.</span> Từ đỉnh đến đáy mới là nửa chu kì. Đếm từ đỉnh này đến đỉnh kế tiếp.</p>':e(.5)?'<p><span class="no">Chỉ bằng một nửa.</span> Em đã đếm hai chu kì nhưng tính như một.</p>'
  :e(.001)||e(1000)?'<p><span class="no">Nhầm đơn vị.</span> 1 ms = 0,001 s, đổi T ra giây rồi mới lấy 1/T.</p>':`<p><span class="no">Chưa đúng.</span> Chu kì T = số ô của một chu kì × ${vn(tb,tb<1?1:0)} ms, đổi ra giây, rồi f = 1/T.</p>`};
button('Kiểm tra',cham);inp.onkeydown=e=>{if(e.key==='Enter')cham()};
function fork(x,y,s,r){const d=r?Math.sin(performance.now()/16)*1.6*s:0;g.lineCap='round';box(x-46*s,y,92*s,20*s,3,'#d6a15f','#7c4a12',1.4);box(x-46*s,y+5*s,12*s,10*s,2,'#5b3410');line([[x,y],[x,y-26*s]],'#64748b',6*s);
  for(const q of[-1,1]){const p=[[x,y-26*s],[x+q*8*s,y-30*s],[x+q*12*s,y-38*s],[x+q*(12*s)+q*d,y-100*s]];line(p,'#475569',8*s);line(p,'#cbd5e1',4*s);if(r)for(const k of[8,13])line([[x+q*(12+k)*s,y-94*s],[x+q*(12+k+1.5)*s,y-82*s],[x+q*(12+k)*s,y-70*s]],'#f59e0b',1.5)}}
start((W,H,_,dt)=>{const wide=W>560;if(go>0){go-=dt;ph+=dt*1.3;seed+=go>0?7:0}const r=co&&go>0;
  // màn hình 10 x 8 ô
  const lw=wide?178:0,th=wide?0:64,pad=wide?14:8,kn=wide?30:0,c=Math.min((W-lw-pad*2-4)/10,(H-th-pad*2-kn-4)/8),sw=c*10,sh=c*8,x0=wide?lw+(W-lw-sw)/2:(W-sw)/2,y0=th+pad+(wide?Math.max(0,(H-sh-pad*2-kn)/2-2):0);
  box(x0-pad,y0-pad,sw+pad*2,sh+pad*2+kn,9,'#cbd5e1','#475569',1.8);
  box(x0,y0,sw,sh,3,'#052e2b','#0f172a',2);
  for(let i=0;i<=10;i++)line([[x0+i*c,y0],[x0+i*c,y0+sh]],i===5?'#4b8f86':'#1f5f58',i===5?1.6:1);for(let i=0;i<=8;i++)line([[x0,y0+i*c],[x0+sw,y0+i*c]],i===4?'#4b8f86':'#1f5f58',i===4?1.6:1);
  const f=F(),n=rng(seed),p=[];for(let i=0;i<=360;i++){const s=i/36*tb/1000,no=(n()+n()-1)*.07;p.push([x0+i/36*c,y0+sh/2-c*(co?gn*Math.sin(TAU*(f*s+ph)):0)-no*c])}
  g.save();g.beginPath();g.rect(x0,y0,sw,sh);g.clip();line(p,'#4ade80',2.2);g.restore();
  T(`1 ô = ${vn(tb,tb<1?1:0)} ms`,x0+sw-6,y0+13,{a:'right',s:13,c:'#fde68a',w:650,halo:'#052e2b'});
  if(wide){const ky=y0+sh+pad+9;[.12,.22,.32].forEach((q,i)=>{ball(x0+sw*q,ky,10,'#475569','','','#1f2937');const a=[TB.indexOf(tb)*.9-2.6,gn*.7-3.2,-.8][i];line([[x0+sw*q,ky],[x0+sw*q+8*Math.cos(a),ky+8*Math.sin(a)]],'#fff',2)});T('DAO ĐỘNG KÍ',x0+sw*.68,ky,{s:12,w:700,c:K.ink})}
  // âm thoa, micro, dây
  const s=wide?1.15:.5,fx=wide?62:46,fy=wide?H/2+64:54,mx=wide?132:104,my=wide?fy-96:22;fork(fx,fy,s,r);
  if(wide){box(mx-9,my+10,18,52,5,'#334155','#0f172a',1.3);ball(mx,my,14,'#94a3b8','','','#1f2937');for(const q of[-6,0,6])line([[mx-11,my+q],[mx+11,my+q]],'#475569',1);g.beginPath();g.moveTo(mx,my+62);g.bezierCurveTo(mx,my+130,x0-40,y0+sh+20,x0-pad,y0+sh-8)}
  else{box(mx+8,my-5,36,10,4,'#334155','#0f172a',1.2);ball(mx,my,10,'#94a3b8','','','#1f2937');g.beginPath();g.moveTo(mx+44,my);g.bezierCurveTo(mx+120,my,W*.7,my+4,W*.74,y0-pad)}
  g.strokeStyle='#1f2937';g.lineWidth=2.2;g.stroke();T('micro',wide?mx:mx+26,wide?my-24:my+16,{s:12,c:K.mut});
  const sk=f*tb/100,cat=gn>4;
  say(kq||(!co?`<p>Gõ âm thoa ${am==='x'?'chưa biết tần số':am+' Hz'}, chỉnh thời gian mỗi ô cho dễ đếm, rồi đo một chu kì rộng mấy ô.</p>`:go>0?'<p>Âm thoa rung, micro biến âm thành tín hiệu điện. Dao động kí sẽ giữ lại hình cho em đo.</p>'
   :cat?'<p>Tín hiệu vượt khỏi màn hình nên không thấy đỉnh. Giảm độ cao tín hiệu.</p>':sk>5?'<p>Các đỉnh quá sát nhau nên khó đọc. Giảm thời gian mỗi ô để kéo dãn hình.</p>':sk<1?'<p>Màn hình chưa đủ một chu kì. Tăng thời gian mỗi ô.</p>'
   :`<p>Đếm số ô giữa hai đỉnh liên tiếp, nhân với ${vn(tb,tb<1?1:0)} ms để có chu kì T. Nhập f = 1/T rồi bấm Kiểm tra.</p>`))
},{noPause:true});
