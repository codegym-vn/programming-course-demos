/*{"title":"Ba dạng hình học của phức chất","height":500,"out":70,"label":"Mô hình 3D phức chất, kéo để xoay"}*/
const t=1/Math.sqrt(3),G={
 td:{n:'[Zn(OH)₄]²⁻',l:'OH⁻',m:'Zn',v:[[t,t,t],[t,-t,-t],[-t,t,-t],[-t,-t,t]],c:'#86b6f7',s:'<p><b>Tứ diện:</b> 4 phối tử ở bốn đỉnh của hình tứ diện. Dù xoay thế nào, M và bốn phối tử cũng không nằm hết trên một mặt phẳng.</p>'},
 vp:{n:'[PtCl₄]²⁻',l:'Cl⁻',m:'Pt',v:[[1,0,0],[0,0,1],[-1,0,0],[0,0,-1]],c:'#7fd09a',s:'<p><b>Vuông phẳng:</b> 4 phối tử và M nằm trên cùng một mặt phẳng. Hãy xoay cho tới khi thấy cả năm hạt thẳng hàng.</p>'},
 bd:{n:'[Co(NH₃)₆]³⁺',l:'NH₃',m:'Co',v:[[1,0,0],[0,0,1],[-1,0,0],[0,0,-1],[0,1,0],[0,-1,0]],c:'#f3b562',s:'<p><b>Bát diện:</b> 4 phối tử trên một mặt phẳng, 1 ở trên, 1 ở dưới. Khối có 8 mặt nhưng chỉ có 6 đỉnh, nên có 6 phối tử.</p>'}};
let k='td',faces=true;
seg('Dạng hình học',[['td','Tứ diện'],['vp','Vuông phẳng'],['bd','Bát diện']],k,v=>{k=v;say(G[k].s)});
seg('Khối hình',[[1,'Hiện'],[0,'Ẩn']],1,v=>faces=!!v);say(G[k].s);
const F={td:[[0,1,2],[0,1,3],[0,2,3],[1,2,3]],vp:[[0,1,2,3]],bd:[[0,1,4],[1,2,4],[2,3,4],[3,0,4],[0,1,5],[1,2,5],[2,3,5],[3,0,5]]};
start((W,H,dt)=>{if(cam.auto)cam.yaw+=dt*.5;
  const s=Math.min(W*.36,H*.36),cx=W/2,cy=H/2+8,G0=G[k],V=G0.v.map(rot),pr=v=>{const f=4.2/(4.2-v[2]);return[cx+v[0]*s*f,cy-v[1]*s*f,f]};
  const items=V.map(v=>({z:v[2],d(){const q=pr(v);sphere(q[0],q[1],s*.24*q[2],G0.c,G0.l)}})).concat(V.map(v=>({z:v[2]*.5-.01,d(){const a=pr(v.map(x=>x*.27)),b=pr(v);line([a,b],'#64748b',s*.06)}})),{z:0,d(){sphere(cx,cy,s*.3,'#c9a9f5',G0.m)}});
  if(faces)F[k].forEach(f=>items.push({z:f.reduce((a,i)=>a+V[i][2],0)/f.length-(k==='vp'?.05:0),d(){const p=f.map(i=>pr(V[i]));g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fillStyle='rgba(37,99,235,.09)';g.fill();g.strokeStyle='rgba(37,99,235,.55)';g.lineWidth=1.5;g.stroke()}}));
  items.sort((a,b)=>a.z-b.z).forEach(i=>i.d());
  T(G0.n,8,16,{a:'left',w:700,s:19,min:17});T('Kéo để xoay',8,H-14,{a:'left',s:14,c:K.mut});
});dragRotate();
