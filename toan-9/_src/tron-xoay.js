/*{"title":"Quay quanh cạnh nào?","height":480,"out":72}*/
// m=tru: hình chữ nhật MNPQ, MN = 6, NP = 4. m=non: tam giác SOA vuông tại O, SO = 4, OA = 3.
const non=Q.get('m')==='non',O=non?[['SO',4,3],['OA',3,4]]:[['MN',6,4],['NP',4,6]];let i=+Q.get('i')||0,g=+Q.get('g')||0,seen9=new Set;
cam.yaw=0;cam.pitch=.36;
seg('Cạnh đứng yên',O.map((o,j)=>[j,o[0]]),i,v=>{i=v;cancelAnimationFrame(rafId);g=0;sl.put(0);upd()});
const sl=range('Đã quay',0,360,g,v=>{cancelAnimationFrame(rafId);g=v;upd()},v=>v+'°',5);button('Quay một vòng',()=>anim(2600,u=>{g=Math.round(u*360);sl.put(g);upd()}),true);
function upd(){const[n,h,r]=O[i],o=O[1-i][0],full=g>=360;if(full)seen9.add(i);
  say(!g?(non?`<p>Tam giác SOA vuông tại O, SO = 4 cm, OA = 3 cm. <b>Em đoán:</b> quay quanh ${n} thì hình nón cao bao nhiêu, đáy rộng bao nhiêu?</p>`:`<p>Hình chữ nhật MNPQ có MN = 6 cm, NP = 4 cm. <b>Em đoán:</b> quay quanh ${n} thì hình trụ cao bao nhiêu, bán kính đáy bao nhiêu?</p>`)
  :!full?`<p>Cạnh <b>${n}</b> đứng yên. Em để ý cạnh <b>${o}</b> đang quét ra phần nào.</p>`
  :`<p>Cạnh đứng yên ${n} là <b>chiều cao</b>: h = ${h} cm. Cạnh ${o} quét thành đáy: ${non?'r':'R'} = ${r} cm.</p><p>${seen9.size<2?`Thử cho ${o} đứng yên xem hình có như cũ không.`:'Cùng một hình phẳng, đổi cạnh đứng yên thì được hình khối khác.'}</p>`);redraw()}
start((W,H)=>{const[n,h,r]=O[i],s=Math.min(...O.map(([,h,r])=>Math.min((W-70)/(2*r),(H-40)/(h*Math.cos(cam.pitch)+2*r*Math.sin(cam.pitch))))),cx=W/2,cy=H/2,z0=-h/2,z1=h/2,P=(a,R,z)=>pr3([R*Math.cos(a),R*Math.sin(a),z],s,cx,cy),a0=-.12,ag=a0-g*Math.PI/180,full=g>=360;
  const arc=(z,from,to,o)=>{const p=[];const m=Math.max(2,Math.ceil(Math.abs(to-from)/.06));for(let j=0;j<=m;j++)p.push(P(from+(to-from)*j/m,r,z));poly(p,{open:1,...o})};
  const shape=a=>non?[P(a,0,z0),P(a,r,z0),P(a,0,z1)]:[P(a,0,z0),P(a,r,z0),P(a,r,z1),P(a,0,z1)];
  // vành đáy: nửa trước nét liền, nửa sau nét đứt
  const rim=(z,solid)=>{const step=.05,end=g*Math.PI/180;let seg0=0,f=null;for(let u=0;u<=end+1e-9;u+=step){const fr=Math.sin(a0-u)<=0||solid;if(f===null)f=fr;if(fr!==f||u+step>end){arc(z,a0-seg0,a0-Math.min(u+(u+step>end?step:0),end),{c:C.blue,w:f?2.4:1.5,d:f?'':'5 5'});seg0=u;f=fr}}};
  if(full){const t=non?Math.asin(clamp(r*Math.sin(cam.pitch)/(h*Math.cos(cam.pitch)),-1,1)):0,L=[Math.PI-t,t];const bot=[];
    // đường viền khối: hai đường sinh ngoài cùng và nửa trước của đáy
    for(let a=L[0];a<=2*Math.PI+L[1]+1e-9;a+=(2*Math.PI+L[1]-L[0])/60)bot.push(P(a,r,z0));
    const body=non?[...bot,P(0,0,z1)]:[...bot,P(0,r,z1),...Array.from({length:61},(_,j)=>P(j*Math.PI/60,r,z1))];poly(body,{f:'#2563eb',fo:.16,c:'none',w:0});
    L.forEach(a=>{const p=P(a,r,z0),q=non?P(0,0,z1):P(a,r,z1);ln(...p.slice(0,2),...q.slice(0,2),C.blue,2.4)});
    const bk=[],fr=[];for(let j=0;j<=60;j++){bk.push(P(L[1]+(L[0]-L[1])*j/60,r,z0));fr.push(P(L[0]+(2*Math.PI+L[1]-L[0])*j/60,r,z0))}poly(bk,{open:1,c:C.blue,w:1.5,d:'5 5'});poly(fr,{open:1,c:C.blue,w:2.4})}
  else{for(let u=0;u<g;u+=6)poly(shape(a0-u*Math.PI/180),{f:'#2563eb',fo:.045,c:'none',w:0});if(g)rim(z0,false)}
  if(!non&&g){if(full)arc(z1,0,2*Math.PI,{c:C.blue,w:2.4});else rim(z1,true)}
  const q=shape(ag);poly(q,{f:'#f59e0b',fo:.3,c:C.org,w:2.6});const A=q[0],B=q[q.length-1];ln(A[0],A[1],B[0],B[1],C.red,4.5);
  // tên đỉnh
  const T=non?(i?['O','S','A']:['O','A','S']):(i?['P','Q','M','N']:['N','P','Q','M']),side=q[1][0]>=cx?1:-1;
  q.forEach((v,j)=>{const ax=j===0||j===q.length-1;txt(v[0]+(ax?-side*13:side*14),v[1]+(non&&j===2?-12:0)+(ax&&!j?8:0),T[j],{s:17,c:ax?C.red:C.org})})});upd();
