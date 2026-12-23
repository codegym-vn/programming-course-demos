/*{"title":"Công suất, lực kéo và hộp số","height":600,"out":68,"label":"Ô tô leo dốc với các số khác nhau, đồ thị lực kéo theo tốc độ khi công suất không đổi"}*/
// Công suất tối đa ở bánh xe 48 kW; mỗi số ứng với một tốc độ khi động cơ chạy hết công suất.
const PW=48000,VS=[0,6,10,16,24,32],M=1200,FC=400;
let so=+(Q.get('so')||4),dg=+(Q.get('dg')||0),v=VS[so],x=0,chet=false;
const FK=i=>PW/VS[i],can=()=>M*G*Math.sin(dg*Math.PI/180)+FC,maxSo=()=>{let b=1;for(let i=1;i<6;i++)if(FK(i)>=can())b=i;return b};
const sS=seg('Số',[1,2,3,4,5].map(i=>[i,''+i]),so,i=>{so=i;chet=false});
range('Độ dốc của đường',0,20,1,dg,v=>v+'°',v=>{dg=v;chet=false});
function buoc(dt){const du=FK(so)>=can();if(chet){v=Math.max(0,v-dt*9);return}
  if(du)v+=(VS[so]-v)*Math.min(1,dt*1.6);else{v+=(FK(so)-can())/M*dt*(v>VS[so]*1.05?3:2);if(v>VS[so]*1.05)v+=(VS[so]-v)*Math.min(1,dt*1.6);if(v<VS[so]*.4)chet=true}x+=v*dt}
function xe(k){// gốc ở mặt đường, giữa hai bánh, đầu xe bên phải
  g.beginPath();g.moveTo(-52*k,-13*k);g.lineTo(-52*k,-29*k);g.quadraticCurveTo(-50*k,-34*k,-42*k,-35*k);g.lineTo(-30*k,-51*k);g.quadraticCurveTo(-27*k,-54*k,-22*k,-54*k);g.lineTo(6*k,-54*k);g.quadraticCurveTo(11*k,-54*k,15*k,-50*k);g.lineTo(28*k,-36*k);g.lineTo(46*k,-32*k);g.quadraticCurveTo(54*k,-30*k,54*k,-22*k);g.lineTo(54*k,-13*k);g.closePath();g.fillStyle='#ef4444';g.fill();g.strokeStyle='#7f1d1d';g.lineWidth=1.6;g.stroke();
  g.fillStyle='#dbeafe';g.beginPath();g.moveTo(-33*k,-36*k);g.lineTo(-25*k,-48*k);g.lineTo(-10*k,-48*k);g.lineTo(-10*k,-36*k);g.closePath();g.fill();g.beginPath();g.moveTo(-5*k,-36*k);g.lineTo(-5*k,-48*k);g.lineTo(7*k,-48*k);g.lineTo(19*k,-36*k);g.closePath();g.fill();box(48*k,-27*k,6*k,6*k,2,'#fef08a');line([[-8*k,-34*k],[-8*k,-16*k]],'#b91c1c',1.2);
  for(const q of[-31,31]){ball(q*k,-11*k,11*k,'#1f2937');ball(q*k,-11*k,5.5*k,'#cbd5e1');const a=x/.32*.35;for(let i=0;i<3;i++)line([[q*k,-11*k],[(q+5*Math.cos(a+i*2.1))*k,(-11+5*Math.sin(a+i*2.1))*k]],'#64748b',1.3)}}
start((W,H,dt)=>{
  buoc(dt);const wide=W>560,sw=wide?W*.5:W,sh=wide?H:H*.5,k=wide?1.1:.82,r=dg*Math.PI/180,du=FK(so)>=can(),thuc=chet?0:du?can():FK(so);
  g.save();g.beginPath();g.roundRect(0,0,sw-6,sh-4,8);g.clip();const gr=g.createLinearGradient(0,0,0,sh);gr.addColorStop(0,'#dbeafe');gr.addColorStop(1,'#f8fafc');g.fillStyle=gr;g.fillRect(0,0,sw,sh);
  const cx=sw*.42,cy=sh*(wide?.64:.7);g.translate(cx,cy);g.rotate(-r);g.fillStyle='#86b06c';g.fillRect(-sw*1.5,0,sw*3,sh*2);g.fillStyle='#64748b';g.fillRect(-sw*1.5,0,sw*3,13*k);
  for(let i=-5;i<7;i++){const q=i*90*k-(x*9*k)%(90*k);line([[q,6.5*k],[q+34*k,6.5*k]],'#f8fafc',2.4)}
  for(let i=-3;i<5;i++){const q=i*180*k-(x*9*k+900*k)%(180*k);g.save();g.translate(q,0);g.rotate(r);line([[0,0],[0,-32*k]],'#7c5a3a',5*k);for(const[a,b,c]of[[0,-50,17],[-11,-38,12],[11,-38,12]]){g.beginPath();g.arc(a*k,b*k,c*k,0,TAU);g.fillStyle='#4d9a55';g.fill()}g.restore()}
  xe(k);const s=(wide?105:75)/8000;vec(54*k,-20*k,Math.max(thuc*s,0),0,K.red,'F',{oy:-2});g.restore();
  T(`${Math.round(v*3.6)} km/h`,10,17,{a:'left',s:18,w:700,c:K.blue});T(`số ${so}`,10,38,{a:'left',s:14,w:650});
  if(dg)T(`dốc ${dg}°`,sw-16,sh-18,{a:'right',s:13,c:'#fff',w:650});
  const gx=wide?sw+40:40,gy=wide?32:sh+26,A=axes(gx,gy,W-gx-22,H-gy-24,{x:[0,35,5],y:[0,9,3],xl:'v (m/s)',yl:'F tối đa (kN)'}),p=[];for(let q=6;q<=35;q+=.5)p.push([A.X(q),A.Y(PW/q/1000)]);line(p,'#f0a3a3',2.2);
  line([[A.X(0),A.Y(can()/1000)],[A.X(35),A.Y(can()/1000)]],K.org,2,[6,4]);T('lực cần để leo',A.X(can()<1800?0:35)+(can()<1800?5:0),A.Y(can()/1000)-9,{a:can()<1800?'left':'right',s:12,c:K.org,w:650,halo:true});
  for(let i=1;i<6;i++){const ok=FK(i)>=can(),X=A.X(VS[i]),Y=A.Y(FK(i)/1000);ball(X,Y,i===so?10:8,i===so?K.red:'#fff',''+i,i===so?'#fff':K.ink,ok?K.red:'#94a3b8')}
  T('F = 48 kW : v',A.X(13),A.Y(6.6),{a:'left',s:14,c:K.red,w:650,halo:true});
  const t=VS[so],kn=vn(FK(so)/1000,1);
  say(chet?`<p><span class="no">Xe chết máy.</span> Số ${so} chỉ kéo được tối đa ${kn} kN, dốc này cần ${vn(can()/1000,1)} kN. Về số thấp hơn để lực kéo lớn hơn.</p>`
   :!du?`<p>Lực kéo ${kn} kN nhỏ hơn ${vn(can()/1000,1)} kN cần có nên xe chậm dần. Đổi số ngay!</p>`
   :so===maxSo()?dg?`<p><span class="ok">Đúng số!</span> Đây là số chạy nhanh nhất mà vẫn leo được dốc ${dg}°. Tăng thêm độ dốc rồi chọn lại số.</p>`:`<p>Đường bằng cần ít lực nên đi được số cao, chạy nhanh. Tăng độ dốc và tìm số nhanh nhất vẫn leo được.</p>`
   :`<p>Số ${so} kéo được tới ${kn} kN, thừa so với mức cần nên bác tài bớt ga, xe chỉ đi ${Math.round(t*3.6)} km/h. ${dg?'Thử số cao hơn':'Thử số cao hơn, rồi tăng độ dốc'}.</p>`);
});
