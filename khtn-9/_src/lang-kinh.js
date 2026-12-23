/*{"title":"Lăng kính và sự tán sắc ánh sáng","height":510,"out":64,"label":"Chùm sáng trắng hoặc đơn sắc đi qua lăng kính quay được, tạo quang phổ trên màn"}*/
// ?den=trang|do|vang|luc|tim ; q: góc tới mặt bên (độ) ; loc = các màu bị chặn, ví dụ loc=0,3
// Lăng kính thuỷ tinh flint, góc chiết quang 60°. Độ lệch là thật theo chiết suất, riêng độ xoè giữa các màu vẽ rộng gấp 3 cho dễ nhìn.
const D2=Math.PI/180,A=60,M=[['đỏ',656,1.615],['da cam',600,1.62],['vàng',589,1.622],['lục',530,1.628],['lam',486,1.634],['chàm',450,1.641],['tím',410,1.65]],MA=['#ef2b2b','#ff8c1a','#ffe11a','#22c043','#1fb6e8','#2f55e0','#8b3fe0'],NV=1.622;
const BT=26;let den=Q.get('den')||'trang',q=+(Q.get('q')||56),chan=new Set((Q.get('loc')||'').split(',').filter(x=>x).map(Number));
const qua=(i,n)=>{const r1=Math.asin(Math.sin(i*D2)/n),r2=A*D2-r1,s=n*Math.sin(r2);return s>=1?null:{r1:r1/D2,i2:r2/D2,r2:Math.asin(s)/D2,D:i+Math.asin(s)/D2-A}};
select('Ánh sáng của đèn',[['trang','trắng'],['do','đỏ'],['vang','vàng'],['luc','lục'],['tim','tím']],den,v=>{den=v;chan.clear();ve()});
const rq=range('Xoay lăng kính, góc tới',48,72,1,q,x=>x+'°',x=>q=x),w0=document.createElement('div');w0.className='seg';
const nb=M.map(([t],k)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>{chan.has(k)?chan.delete(k):chan.add(k);ve()};b.style.cssText+=`border-bottom:5px solid ${MA[k]};padding:3px 7px;min-width:0`;w0.append(b);return b});field('Bấm để chặn màu sau lăng kính',w0);rq.closest('.f').style.flex='1 1 160px';
const CO={trang:[0,1,2,3,4,5,6],do:[0],vang:[2],luc:[3],tim:[6]};function ve(){nb.forEach((b,k)=>{b.setAttribute('aria-pressed',chan.has(k));b.disabled=!CO[den].includes(k);b.style.opacity=b.disabled?.35:1})}ve();
start((W,H)=>{const wd=W>560;box(0,0,W,H,10,'#101828');
  // tia tới chếch lên BT độ, lăng kính quay quanh điểm tới I ; góc trên màn hình tính theo chiều kim đồng hồ
  const L0=Math.min(W*.3,H*.47),I=[W*(wd?.35:.36),H*.35],ro=(q-30-BT)*D2,h=L0*Math.sqrt(3)/2,TI=.5,M0=[-L0/2*TI,h*TI],P=[[0,0],[-L0/2,h],[L0/2,h]].map(([x,y])=>{x-=M0[0];y-=M0[1];return[I[0]+x*Math.cos(ro)-y*Math.sin(ro),I[1]+x*Math.sin(ro)+y*Math.cos(ro)]}),mid=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)],cx=(P[0][0]+P[1][0]+P[2][0])/3,cy=(P[0][1]+P[1][1]+P[2][1])/3;
  const n1=(q-BT)*D2,n2=n1-A*D2,mx=W-(wd?112:72),R=CO[den].map(k=>{const n=NV+(M[k][2]-NV)*3,a=n1-Math.asin(Math.sin(q*D2)/n),d=[Math.cos(a),Math.sin(a)],ex=P[2][0]-P[0][0],ey=P[2][1]-P[0][1],t=((P[0][0]-I[0])*ey-(P[0][1]-I[1])*ex)/(d[0]*ey-d[1]*ex),J=[I[0]+d[0]*t,I[1]+d[1]*t],s=n*Math.sin(a-n2);return s>=1?{k,J,tp:1}:{k,J,o:n2+Math.asin(s)}});
  const thuc=qua(q,den==='trang'?NV:M[CO[den][0]][2]);
  // đèn
  const bc0=Math.cos(BT*D2),bs=Math.sin(BT*D2),ld=wd?W*.2:W*.17,K0=[I[0]-bc0*ld,I[1]+bs*ld],ms=den==='trang'?'#ffffff':MA[CO[den][0]];line([K0,I],ms,wd?5:4);
  g.save();g.translate(...K0);g.rotate(-BT*D2);const dw=wd?78:40;box(-dw-8,-16,dw,32,6,'#475569','#cbd5e1',1.5);box(-9,-9,9,18,2,'#94a3b8','#e2e8f0',1.2);T('đèn',-dw/2-8,0,{s:13,c:'#fff',w:650});g.restore();
  V3.poly(P,'rgba(186,220,255,.22)','#d7ecff',2);const dd=mid(P[1],P[2],.5),u=[dd[0]-cx,dd[1]-cy];T('đáy',dd[0]+u[0]*.32,dd[1]+u[1]*.32+3,{s:13,c:'#cbd5e1'});T('A',P[0][0]-(cx-P[0][0])*.13,P[0][1]-(cy-P[0][1])*.13-2,{s:14,w:700,c:'#e2e8f0'});
  // quang phổ
  g.globalCompositeOperation='lighter';const E=[];let toan=0;R.forEach(r=>{const c=MA[r.k];line([I,r.J],den==='trang'?c+'aa':c,wd?3:2.4);if(r.tp){toan++;return}const ux=Math.cos(r.o),uy=Math.sin(r.o),t=(mx-r.J[0])/ux;if(ux<.1){toan++;return}const e=[mx,r.J[1]+uy*t];E.push([r.k,e[1]]);const ck=chan.has(r.k),s=(lerp(r.J[0],mx,.62)-r.J[0])/ux;line([r.J,ck?[r.J[0]+ux*s,r.J[1]+uy*s]:e],c,wd?4:3)});g.globalCompositeOperation='source-over';
  // tấm chặn và màn
  R.forEach(r=>{if(r.o!==undefined&&chan.has(r.k)){const x=lerp(r.J[0],mx,.62),y=r.J[1]+Math.tan(r.o)*(x-r.J[0]);box(x-2,y-(wd?6:4),6,wd?12:8,1,'#0f172a','#e2e8f0',1.2)}});
  box(mx,8,7,H-16,2,'#f1f5f9','#94a3b8',1);T('màn',mx+3+(wd?26:20),18,{s:13,c:'#e2e8f0'});
  const hg=E.filter(e=>e[1]>6&&e[1]<H-6&&!chan.has(e[0])),de=Math.max(7,E.length>1?Math.abs(E[1][1]-E[0][1]):8);hg.forEach(([k,y])=>box(mx,y-(wd?6:4),7,wd?12:8,0,MA[k]));
  // nhãn màu giãn đều, nối vào vệt sáng
  const n=hg.length,bc=wd?21:17,tb=hg.reduce((a,e)=>a+e[1],0)/(n||1),y0=clamp(tb-(n-1)*bc/2,36,Math.max(36,H-14-(n-1)*bc));[...hg].sort((a,b)=>a[1]-b[1]).forEach(([k,y],j)=>{const Y=y0+j*bc;line([[mx+8,y],[mx+(wd?24:16),Y]],MA[k],1.3);T(M[k][0],mx+(wd?28:18),Y,{a:'left',s:14,min:12,w:650,c:k===5?'#8ea6ff':k===6?'#c79bff':MA[k]})});
  if(thuc&&wd)T(`góc lệch khoảng ${vn(thuc.D,0)}°`,14,H-18,{a:'left',s:14,c:'#e2e8f0'});T(wd?'độ xoè vẽ rộng gấp 3 lần thật':'độ xoè vẽ gấp 3 thật',wd?mx-12:10,H-(wd?18:14),{a:wd?'right':'left',s:12,c:'#94a3b8'});
  const ch=CO[den].filter(k=>chan.has(k)).length;
  say(`<p>${!hg.length&&ch?'Ánh sáng đã bị chặn hết nên màn tối.':ch?`Chặn màu ${CO[den].filter(k=>chan.has(k)).map(k=>M[k][0]).join(', ')} thì chỉ vệt màu đó mất đi, các màu khác vẫn ở chỗ cũ. Chúng là những chùm sáng riêng.`
   :den==='trang'?'Ánh sáng trắng bị tách thành dải màu từ đỏ đến tím. <b>Màu nào lệch ít nhất, màu nào lệch nhiều nhất về phía đáy?</b>':`Ánh sáng ${M[CO[den][0]][0]} chỉ bị lệch, không tách thành màu khác: đó là ánh sáng đơn sắc. Đổi đèn để so góc lệch của đỏ và tím.`}</p>`)
},{noPause:true});
