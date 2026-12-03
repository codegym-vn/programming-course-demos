/*{"title":"Hai đường thẳng trên hình vẽ có cắt nhau thật không?","height":540,"out":74,"ctl":48}*/
// Đáy ABCD là hình bình hành, O là giao điểm hai đường chéo, M, N là trung điểm của SC, SD.
const V={A:[-1.25,-1,0],B:[1.05,-1,0],C:[1.25,1,0],D:[-1.05,1,0],S:[0,0,2.5]};
const mid=(p,q)=>p.map((t,i)=>(t+q[i])/2);V.O=mid(V.A,V.C);V.M=mid(V.S,V.C);V.N=mid(V.S,V.D);
// hai đoạn; mặt chứa đoạn (để vẽ nét liền khi nhìn thấy); cắt thật hay không; góc nhìn lúc đầu (độ, rad) và góc xoay thêm; lí do
const K=[{p:['BM','SO'],f:['BCS',0],v:[111,.3,45],g:'SBD',no:'SO nằm trong (SBD), còn BM chỉ cắt (SBD) tại B, không thuộc SO.'},
{p:['AM','SO'],f:[0,0],v:[153,.3,50],yes:'SAC'},
{p:['AN','SO'],f:['DAS',0],v:[-108,.3,-40],no:'SO nằm trong (SAC), còn AN chỉ cắt (SAC) tại A, không thuộc SO.'},
{p:['BN','SO'],f:[0,0],v:[168,.3,45],yes:'SBD'},
{p:['AM','BD'],f:[0,0],v:[0,.65,95],no:'BD nằm trong mặt đáy, còn AM chỉ cắt mặt đáy tại A, không thuộc BD.'}];
let i=clamp(+Q.get('c')||0,0,K.length-1),ans=null,tw,P0,P1;
const by=button('Cắt nhau',()=>pick(true)),bn=button('Không cắt nhau',()=>pick(false)),ry=range('Xoay hình',-180,180,0,v=>{cam.yaw=v*Math.PI/180;redraw()},v=>neg(v)+'°'),nx=button('Hình khác',()=>{i=(i+1)%K.length;reset()},true);
// hai điểm trên hai đường thẳng đang nằm chồng lên nhau ở góc nhìn đầu
function cross(){const q=K[i].p.map(s=>[...s].map(t=>pr3(V[t],1,0,0))),[[a,b],[c,d]]=q,r=[b[0]-a[0],b[1]-a[1]],s=[d[0]-c[0],d[1]-c[1]],w=r[0]*s[1]-r[1]*s[0],t=((c[0]-a[0])*s[1]-(c[1]-a[1])*s[0])/w,u=((c[0]-a[0])*r[1]-(c[1]-a[1])*r[0])/w,at=(n,k)=>V[n[0]].map((z,j)=>z+(V[n[1]][j]-z)*k);P0=at(K[i].p[0],t);P1=at(K[i].p[1],u);return[t,u]}
function reset(){cancelAnimationFrame(rafId);ans=null;cam.on=false;cam.yaw=K[i].v[0]*Math.PI/180;cam.pitch=K[i].v[1];cross();upd()}
function pick(y){ans=y;cam.on=true;stage.classList.add('drag');const a=cam.yaw;upd();anim(1500,t=>{cam.yaw=a+K[i].v[2]*Math.PI/180*(t*t*(3-2*t));ry.put(((Math.round(cam.yaw*180/Math.PI)+540)%360)-180);redraw()})}
function upd(){const k=K[i],[p,q]=k.p,D=ans!=null;by.hidden=bn.hidden=D;ry.closest('.f').hidden=nx.hidden=!D;
  if(!D)say(`<p>Đáy ABCD là hình bình hành tâm O; M, N là trung điểm của SC, SD.</p><p><b>Trong không gian, hai đường thẳng <span style="color:${C.blue}">${p}</span> và <span style="color:${C.red}">${q}</span> có cắt nhau thật không?</b></p>`);
  else{const ok=ans===!!k.yes;say(`<p><span class="${ok?'ok':'no'}">${ok?'Đúng.':'Chưa đúng.'}</span> ${k.yes?`${p} và ${q} cùng nằm trong mặt phẳng (${k.yes}) nên cắt nhau thật.`:k.no}</p><p>${k.yes?'Xoay hình kiểu nào thì vẫn chỉ có một chấm.':'Chỗ khoanh lúc đầu thật ra là hai điểm khác nhau.'}</p>`)}redraw()}
start((W,H)=>{if(!P0)return;const p=Math.abs(cam.pitch),dn=1.6*Math.sin(p),up=Math.max(2.5*Math.cos(p),dn),s=Math.min((H-46)/(up+dn),(W-50)/3.3),cx=W/2,cy=H/2+s*(up-dn)/2,k=K[i],pj=v=>pr3(v,s,cx,cy),n='ABCDS',P=solid([...n].map(t=>V[t]),[[0,1,2,3],[0,1,4],[1,2,4],[2,3,4],[3,0,4]],s,cx,cy,{f:'#64748b',fo:.07,c:'#64748b'});
  const front=f=>{const[a,b,c]=[...f].map(t=>pj(V[t]));return(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])<0};
  if(ans!=null&&k.yes)poly([...k.yes].map(t=>pj(V[t])),{f:'#15803d',fo:.16,c:C.green,w:1.5});
  k.p.forEach((g,j)=>{const a=pj(V[g[0]]),b=pj(V[g[1]]);ln(a[0],a[1],b[0],b[1],j?C.red:C.blue,3.4,k.f[j]&&front(k.f[j])?'':'9 6')});
  const G=pj([0,0,.9]),lab=t=>{const q=pj(V[t]),dx=q[0]-G[0],dy=q[1]-G[1],l=Math.hypot(dx,dy)||1;dot(q[0],q[1],C.ink,3.5);t==='O'?txt(q[0]+3,q[1]+15,t):txt(q[0]+dx/l*16,q[1]+dy/l*14,t)};
  new Set([...n,...k.p.join('')]).forEach(lab);
  const a=pj(P0),b=pj(P1);if(ans!=null){if(!k.yes){ln(a[0],a[1],b[0],b[1],C.org,1.5,'3 4');dot(a[0],a[1],C.blue,7);dot(b[0],b[1],C.red,7)}else dot(a[0],a[1],C.green,7)}else circ(a[0],a[1],11,{c:C.org,w:2.5})});reset();
