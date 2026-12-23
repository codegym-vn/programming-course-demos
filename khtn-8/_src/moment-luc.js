/*{"title":"Tác dụng làm quay của lực","height":580,"out":66,"label":"Cánh cửa và cờ lê, lực đặt gần hay xa trục quay, có làm quay hay không"}*/
// ?che-do=cua|co-le ; d=cách trục (cm), F=lực (N), huong=vuong|song|cat ; tinh=1. Chỉ so sánh, không hiện công thức.
// Cửa cần 8 N·m mới thắng được tay co thuỷ lực; ốc cần 12 N·m.
const MD={cua:{can:8,d:[10,80,10],F:[10,60,5],d0:20,F0:20},'co-le':{can:12,d:[5,30,5],F:[20,200,20],d0:10,F0:60}};
let mode=Q.get('che-do')==='co-le'?'co-le':'cua',S={cua:{d:20,F:20,h:'vuong'},'co-le':{d:10,F:60,h:'vuong'}},goc=0,q0=0;
{const s=S[mode];if(Q.has('d'))s.d=+Q.get('d');if(Q.has('F'))s.F=+Q.get('F');if(Q.has('huong'))s.h=Q.get('huong')}
const HU={cua:[['vuong','Đẩy vào cửa'],['song','Song song trục'],['cat','Hướng vào trục']],'co-le':[['vuong','Vuông góc cán'],['cat','Dọc theo cán']]};
const quay=(m,s)=>s.h==='vuong'?s.F*s.d/100:0,du=(m,s)=>quay(m,s)>=MD[m].can-1e-9;
seg('',[['cua','Cánh cửa'],['co-le','Cờ lê']],mode,v=>{mode=v;goc=0;doi()});const ht={};for(const m in HU)ht[m]=seg('Hướng của lực',HU[m],S[m].h,v=>S[m].h=v);
const rd={},rf={};for(const m in MD){const c=MD[m];rd[m]=range(m==='cua'?'Cách bản lề':'Cách ốc',...c.d,S[m].d,v=>v+' cm',v=>S[m].d=v);rf[m]=range('Độ lớn lực',...c.F,S[m].F,v=>v+' N',v=>S[m].F=v);for(const r of[rd[m],rf[m]])r.closest('.f').style.flex='1 1 44vw'}
function doi(){for(const m in HU)nhHien(m===mode,ht[m],rd[m],rf[m])}doi();let hs=[];drags(()=>hs);
function thanh(W,H){// thanh so sánh tác dụng làm quay
  const s=S[mode],M=quay(mode,s),c=MD[mode].can,w=W>560,x=w?W-96:8,y=w?46:H-12,L=w?H-92:W-16,mx=c*4,k=Math.min(1,Math.sqrt(M/mx)),v=Math.sqrt(c/mx),ok=du(mode,s),mau=ok?K.green:K.org;
  if(w){box(x,y,30,L,6,'#f1f5f9','#94a3b8',1.4);box(x+2,y+L-(L-4)*k-2,26,(L-4)*k,4,mau);const Y=y+L-L*v;line([[x-8,Y],[x+38,Y]],K.red,2.4);T('đủ để',x+42,Y-8,{a:'left',s:13,c:K.red});T('quay',x+42,Y+8,{a:'left',s:13,c:K.red});T('Tác dụng',x+15,14,{s:14,w:650});T('làm quay',x+15,31,{s:14,w:650});if(M===0)T('không có',x+15,y+L+16,{s:13,w:650,c:K.red})}
  else{box(x,y-9,L,14,5,'#f1f5f9','#94a3b8',1.2);if(k)box(x+2,y-7,(L-4)*k,10,3,mau);const X=x+L*v;line([[X,y-14],[X,y+9]],K.red,2.4);T(M?'Tác dụng làm quay':'Không có tác dụng làm quay',x,y-19,{a:'left',s:13,w:650});if(M)T('đủ để quay',X+(L*v>L*.48?6:0),y-19,{a:'left',s:12,c:K.red})}}
function cua(W,H,dt){const w=W>560,s=S.cua,ok=du('cua',s),Hh=w?H:H-40;goc+=((ok?clamp(.35+quay('cua',s)/60,0,1.15):0)-goc)*Math.min(1,dt*2.2);if(Q.has('tinh'))goc=ok?clamp(.35+quay('cua',s)/60,0,1.15):0;
  // cửa 0,9 × 2 (vẽ thấp bớt); trục quay thẳng đứng tại x = -0,45; cửa mở vào trong (z âm)
  const u=Math.min(Hh/2.35,w?150:128),P=V3.cam(-.42,.2,u,w?W*.38:W*.5,Hh*.52,9),x0=-.45,hy=.93,c=Math.cos(goc),n=Math.sin(goc),D=(d,y,z=0)=>P([x0+d*c+z*n,y,-d*n+z*c]);
  V3.poly([P([-1.1,-hy,-1]),P([1.15,-hy,-1]),P([1.15,-hy,.75]),P([-1.1,-hy,.75])],'#e7e0d3');// sàn
  const tuong=(a,b,y1,y2)=>V3.poly([P([a,y1,0]),P([b,y1,0]),P([b,y2,0]),P([a,y2,0])],'#dbe5ee','#94a3b8',1);V3.poly([P([x0,-hy,0]),P([.45,-hy,0]),P([.45,hy,0]),P([x0,hy,0])],'#56687a');
  const la=()=>{V3.poly([D(0,-hy),D(.9,-hy),D(.9,hy),D(0,hy)],'#c98a4b','#6b3f14',1.8);for(const[a,b]of[[-.8,-.1],[.1,.8]])V3.poly([D(.14,a),D(.76,a),D(.76,b),D(.14,b)],'#d9a066','#8a5a28',1.2);V3.poly([D(.9,-hy),D(.9,-hy,-.05),D(.9,hy,-.05),D(.9,hy)],'#a36a30','#6b3f14',1);const t=D(.83,0,.03);ball(t[0],t[1],w?6:5,'#e5c04b')};
  la();tuong(-1.1,x0,-hy,hy+.12);tuong(.45,1.15,-hy,hy+.12);tuong(x0,.45,hy,hy+.12);
  line([P([x0,-hy-.06,0]),P([x0,hy+.2,0])],K.red,2,[7,5]);const tr=P([x0,hy+.2,0]);T('trục quay (bản lề)',tr[0]-4,Math.max(10,tr[1]-6),{s:14,min:13,w:650,c:K.red,halo:true});for(const a of[-.6,.6]){const p=P([x0,a,.02]);box(p[0]-3,p[1]-9,6,18,2,'#64748b','#1f2937',1)}
  // lực
  const d=s.d/100,k=.16+s.F/60*.42,A=D(d,0,.02),y0=0,tip=s.h==='vuong'?A:s.h==='song'?D(d,k*1.1,.02):D(d-Math.min(k,1),0,.02),g0=s.h==='vuong'?D(d,0,.02+k*1.5):A;if(s.h!=='vuong')line(s.h==='cat'?[D(-.12,0,.02),A]:[D(d,-.85,.02),D(d,.85,.02)],K.blue,1.6,[6,5]);arrow(g0[0],g0[1],tip[0],tip[1],K.blue,4.5);ball(A[0],A[1],5,'#fff','','',K.blue);
  const lb=s.h==='vuong'?[g0[0]+(w?4:0),g0[1]+17]:s.h==='song'?[tip[0]+16,tip[1]-2]:[A[0]+6,A[1]+20];T(s.F+' N',lb[0],lb[1],{s:16,min:14,w:700,c:K.blue,halo:true});
  // khoảng cách tới trục
  const a1=D(0,-.2,.03),a2=D(d,-.2,.03);if(s.h!=='cat'){line([a1,a2],K.vio,3);line([a2,D(d,-.02,.02)],K.vio,1.3,[3,3]);T(s.d+' cm',a1[0]-8,a1[1]+6,{a:'right',s:14,min:13,w:650,c:K.vio,halo:true})}
  hs=[{x:A[0],y:A[1],r:34,on:x=>{const q=D(0,0,.02)[0],e=D(.9,0,.02)[0];s.d=clamp(Math.round((x-q)/(e-q)*9)*10,10,80);rd.cua.put(s.d)}}];thanh(W,H);
  return s.h==='song'?'Lực song song với trục quay chỉ kéo cửa lên, <b>không làm quay</b> cửa. Tăng lực mấy cũng vậy.':s.h==='cat'?'Lực hướng thẳng vào bản lề, giá của lực cắt trục quay nên cửa <b>không quay</b>, dù lực lớn.'
   :ok?(s.F<=10?'<span class="ok">Lực nhỏ nhất rồi!</span> Đẩy ở xa trục quay nhất nên chỉ cần 10 N. Vì vậy tay nắm được lắp xa bản lề.':`Cửa mở. <b>Thử thách:</b> mở cửa chỉ bằng lực 10 N. Nên đặt tay ở đâu?`):`Cửa chưa mở. Giữ nguyên lực ${s.F} N, hãy đặt lực <b>xa bản lề</b> hơn.`}
function coLe(W,H,dt){const w=W>560,s=S['co-le'],ok=du('co-le',s),Hh=w?H:H-36;q0=ok?Math.min(.25,q0+dt*.9):Math.max(0,q0-dt*2);if(Q.has('tinh'))q0=ok?.25:0;
  const Lp=Math.min(w?W*.56:W*.66,400),ox=w?W*.13+10:58,oy=Hh*.38,k=Lp/34,f=s.F/200*Hh*.22+16;box(ox-46,oy-64,92,128,8,'#ead3b0','#b08a5c',1.4);for(const i of[-40,0,38])line([[ox-38,oy+i],[ox+38,oy+i+4]],'#d3b184',1.4);
  g.save();g.translate(ox,oy);g.rotate(q0);g.beginPath();g.moveTo(20,-10);g.quadraticCurveTo(40,-7,60,-7);g.lineTo(Lp-10,-9);g.quadraticCurveTo(Lp+5,0,Lp-10,9);g.lineTo(60,7);g.quadraticCurveTo(40,7,20,10);g.closePath();g.fillStyle='#cbd5e1';g.fill();g.strokeStyle='#475569';g.lineWidth=1.7;g.stroke();
  g.beginPath();g.arc(0,0,31,0,TAU);g.fill();g.stroke();g.beginPath();for(let i=0;i<6;i++)g.lineTo(17*Math.cos(i*Math.PI/3),17*Math.sin(i*Math.PI/3));g.closePath();g.fillStyle='#64748b';g.fill();g.strokeStyle='#1f2937';g.stroke();ball(0,0,4,K.red);
  const x=s.d*k;if(s.h==='vuong'){line([[0,-38],[x,-38]],K.vio,2.6);for(const a of[0,x])line([[a,-44],[a,-32]],K.vio,2);arrow(x,0,x,f,K.blue,4.5)}else{line([[-34,0],[x+f+20,0]],'#94a3b8',1.4,[6,5]);arrow(x,0,x+f,0,K.blue,4.5)}ball(x,0,5,'#fff','','',K.blue);g.restore();
  const R=(a,b)=>[ox+a*Math.cos(q0)-b*Math.sin(q0),oy+a*Math.sin(q0)+b*Math.cos(q0)],t=s.h==='vuong'?R(x+30,f*.75):R(x+f*.5,24),e=R(x/2,-54);T(s.F+' N',t[0],t[1],{s:16,min:14,w:700,c:K.blue,halo:true});if(s.h==='vuong')T(s.d+' cm',Math.max(e[0],30),e[1],{s:14,min:13,w:650,c:K.vio,halo:true});T('trục quay ở tâm ốc',Math.max(ox,w?0:70),oy+84,{s:14,min:13,w:650,c:K.red,halo:true});
  const A=R(x,0);hs=[{x:A[0],y:A[1],r:34,on:a=>{s.d=clamp(Math.round((a-ox)/k/5)*5,5,30);rd['co-le'].put(s.d)}}];thanh(W,H);
  return s.h==='cat'?'Lực dọc theo cán có giá đi qua trục quay nên ốc <b>không quay</b>, dù kéo rất mạnh.':ok?(s.F<=40?'<span class="ok">Vặn được bằng lực nhỏ nhất!</span> Cầm ở cuối cán, xa trục quay, nên tác dụng làm quay vẫn đủ lớn.':'Ốc quay. <b>Thử thách:</b> vặn ốc chỉ bằng lực 40 N. Cầm vào chỗ nào?'):`Ốc chưa quay. Giữ lực ${s.F} N và cầm <b>xa ốc</b> hơn, hoặc tăng lực.`}
start((W,H,_,dt)=>say('<p>'+(mode==='cua'?cua:coLe)(W,H,dt)+'</p>'),{noPause:true});
