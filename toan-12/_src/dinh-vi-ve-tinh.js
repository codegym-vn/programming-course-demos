/*{"title":"Định vị: giao của các mặt cầu","height":560,"out":98}*/
// 1 đơn vị = bán kính Trái Đất. Thiết bị P thật: (0; 3/4; √7/4).
const Z=Math.sqrt(7)/4,SA=[['A',[2,0,0],Math.sqrt(5),C.blue],['B',[0,2,0],Math.SQRT2,C.red],['C',[0,2.75,Z],2,C.vio]];let a=110,hit=new Set;cam.yaw=-2.2;cam.pitch=.3;orbit();
const pt=d=>[0,Math.cos(d*Math.PI/180),Math.sin(d*Math.PI/180)],dis=(p,q)=>Math.hypot(...p.map((x,j)=>x-q[j])),ok=s=>Math.abs(dis(pt(a),s[1])-s[2])<.007;
range('Vị trí của P trên đường tròn cam',-180,180,a,v=>{a=v;upd()},v=>neg(v)+'°');
function upd(){const r=SA.map(ok);if(r[1])hit.add(a>0?41:-41);say(`<p>${SA.map((s,j)=>`<span class="q" style="color:${s[3]}">P${s[0]} ≈ <b>${vn(dis(pt(a),s[1]))}</b> ${r[j]?'✓':`(cần ${j===2?'2':vn(s[2])})`}</span>`).join(' &nbsp; ')}</p><p>${r[1]&&r[2]?'<span class="ok">Tìm thấy vị trí:</span> khoảng 41° vĩ Bắc, 90° kinh Đông. Vệ tinh C đã loại điểm còn lại.':r[1]?'Khớp A và B nhưng lệch C. <b>Trên đường tròn cam còn một điểm nữa khớp B, ở đâu?</b>':'Mọi điểm trên đường tròn cam đều cách A đúng √5. <b>Kéo P đến chỗ khớp cả B và C.</b>'}</p>`);redraw()}
start((W,H)=>{const s=Math.min(W/3.7,H/2.5),P=v=>pr3(v,s,W/2-s*.5,H/2),O=P([0,0,0]),vis=v=>pr3(v,1,0,0)[2]<=0;
  circ(O[0],O[1],s,{f:'#dbeafe',fo:.75,c:'#7c93c4',w:1.8});
  const cur=(F,c,w,n=72)=>{for(const back of[1,0]){let d='',pen=0;for(let j=0;j<=n;j++){const v=F(j/n*2*Math.PI),q=P(v);if(vis(v)===!back){d+=(pen?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1);pen=1}else pen=0}svg+=`<path d="${d}" fill="none" stroke="${c}" stroke-width="${back?w*.6:w}" stroke-dasharray="${back?'3 4':''}" stroke-opacity="${back?.6:1}"/>`}};
  for(const l of[-60,-30,0,30,60]){const k=l*Math.PI/180;cur(t=>[Math.cos(k)*Math.cos(t),Math.cos(k)*Math.sin(t),Math.sin(k)],'#a9bdea',l?1:1.6)}for(let m=0;m<180;m+=30){const k=m*Math.PI/180;cur(t=>[Math.cos(t)*Math.cos(k),Math.cos(t)*Math.sin(k),Math.sin(t)],'#a9bdea',1)}
  cur(t=>[0,Math.cos(t),Math.sin(t)],'#d97706',4);const p=P(pt(a));
  SA.forEach(v=>{const q=P(v[1]),g=ok(v);ln(p[0],p[1],q[0],q[1],v[3],g?3:1.6,g?'':'6 5')});SA.forEach(v=>{const q=P(v[1]);svg+=`<rect x="${q[0]-8}" y="${q[1]-8}" width="16" height="16" rx="3" fill="${v[3]}" stroke="#fff" stroke-width="2"/>`;txt(q[0],q[1]-19,v[0],{s:16,c:v[3]})});
  hit.forEach(h=>{const q=P(pt(h));circ(q[0],q[1],10,{c:C.red,w:2})});dot(p[0],p[1],C.ink,7);txt(p[0]-15,p[1]-13,'P',{s:17})});upd();
