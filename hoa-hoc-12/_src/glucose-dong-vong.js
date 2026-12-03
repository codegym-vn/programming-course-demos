/*{"title":"Glucose mở vòng và đóng vòng","height":520,"out":70,"label":"Phân tử glucose mạch hở cuộn lại, nhóm OH ở carbon số 5 cộng vào nhóm CHO tạo vòng alpha hoặc beta"}*/
// Toạ độ các nguyên tử ở từng trạng thái; đơn vị là độ dài liên kết.
const ring={C1:[1.2,0],C2:[.62,.78],C3:[-.62,.78],C4:[-1.2,0],C5:[-.62,-.78],O5:[.62,-.78],C6:[-.62,-1.55],O2:[.62,1.5],O3:[-.62,.1],O4:[-1.2,.75]};
const ext={C1:[2.5,0],C2:[1.5,0],C3:[.5,0],C4:[-.5,0],C5:[-1.5,0],C6:[-2.5,0],O2:[1.5,.8],O3:[.5,-.8],O4:[-.5,.8],O5:[-1.5,.8],H5:[-1.26,.8],O1:[3.1,-.62],H1:[3.1,.62]};
const S={open:ext,
 ca:{...ring,C1:[1.55,.12],O5:[.15,-1.02],H5:[.4,-1.06],O1:[2.1,.72],H1:[2.2,-.35]},a:{...ring,O1:[1.2,.78],H5:[1.45,.78],H1:[1.2,-.6]},
 cb:{...ring,C1:[1.55,-.12],O5:[.15,-1.02],H5:[.4,-1.06],O1:[2.1,-.72],H1:[2.2,.35]},b:{...ring,O1:[1.2,-.78],H5:[1.45,-.78],H1:[1.2,.6]}};
const say2={open:'<p><b>Mạch hở.</b> Carbon số 1 nằm trong nhóm CHO, có liên kết đôi C=O. Năm carbon còn lại đều mang nhóm OH.</p>',
 ca:'<p><b>Mạch cuộn lại.</b> Nhóm OH ở carbon số 5 đến gần nhóm CHO ở carbon số 1.</p>',
 a:'<p><b>α-glucose.</b> Vòng đã khép, nhóm C=O không còn. Nhóm OH hemiacetal ở carbon số 1 hướng <b>xuống</b>, khác phía với CH₂OH.</p>',
 b:'<p><b>β-glucose.</b> Vòng đã khép, nhóm C=O không còn. Nhóm OH hemiacetal ở carbon số 1 hướng <b>lên</b>, cùng phía với CH₂OH.</p>'};say2.cb=say2.ca;
let cur='open',from='open',q=[],p=1,hold=0;
const close=s=>s==='a'||s==='b'?1:0,curl=s=>s==='open'?0:1;
function go(v){const last=q.length?q[q.length-1]:cur;if(last===v)return;const path=[];if(last!=='open')path.push('c'+last.slice(-1));if(v!=='open'&&path[0]!=='c'+v)path.push('c'+v);path.push(v);q.push(...path.filter(x=>x!==last))}
seg('Chuyển sang dạng',[['open','Mạch hở'],['a','Vòng α'],['b','Vòng β']],'open',go);
start((W,H,_,dt)=>{
  if(p<1)p=Math.min(1,p+dt/1.1);else if(hold>0)hold-=dt;else if(q.length){from=cur;cur=q.shift();p=0;hold=q.length?.9:0}
  say(say2[cur]);
  const k=ease(p),A=S[from],B=S[cur],wide=lerp(curl(from),curl(cur),k),s=lerp(Math.min(W/7.1,H/2.9),Math.min(W/4.5,H/3.7),wide),ox=W/2-lerp(.25,.15,wide)*s,oy=H/2+lerp(0,.02,wide)*s,P={};
  for(const n in B)P[n]=[ox+lerp(A[n][0],B[n][0],k)*s,oy+lerp(A[n][1],B[n][1],k)*s];
  const c=lerp(close(from),close(cur),k),bd=(a,b,w=3,col=K.ink)=>line([P[a],P[b]],col,w);
  const front=3+5*c;
  bd('C1','C2',front);bd('C2','C3',front);bd('C3','C4',front);bd('C4','C5');bd('C5','C6');
  bd('C5','O5',3,K.red);['O2','O3','O4'].forEach((o,i)=>bd(o,'C'+(i+2),2));
  if(c>.02){g.globalAlpha=c;bd('O5','C1',3,K.red);g.globalAlpha=1}
  g.globalAlpha=1-c;bd('C1','H1',2);g.globalAlpha=1;
  // C=O: liên kết thứ hai mờ dần khi đóng vòng
  bd('C1','O1',2.5,K.blue);if(c<1){const[a,b]=[P.C1,P.O1],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/d*5,ny=(b[0]-a[0])/d*5;g.globalAlpha=1-c;line([[a[0]+nx,a[1]+ny],[b[0]+nx,b[1]+ny]],K.blue,2.5);g.globalAlpha=1}
  const r=clamp(s*.17,11,17),lab=(n,t,col)=>{const f=clamp(s*.24,13,20);g.font=`700 ${f}px system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif`;const w=g.measureText(t[0]==='C'?'C':'O').width;g.textAlign='left';g.textBaseline='middle';g.lineWidth=7;g.strokeStyle='#fff';g.lineJoin='round';g.strokeText(t,P[n][0]-w/2,P[n][1]);g.fillStyle=col||K.ink;g.fillText(t,P[n][0]-w/2,P[n][1])};
  for(let i=1;i<6;i++)ball(P['C'+i][0],P['C'+i][1],r,i===1?'#dbe7ff':'#eef1f5',''+i,i===1?K.blue:K.ink,i===1?K.blue:K.line);
  if(wide<.5){g.globalAlpha=1-2*wide;ball(P.C6[0],P.C6[1],r,'#eef1f5','6',K.ink,K.line);T('CH₂OH',P.C6[0],P.C6[1]+r+12,{s:15,w:700});g.globalAlpha=1}else{g.globalAlpha=2*wide-1;lab('C6','CH₂OH');g.globalAlpha=1}
  lab('O2','OH');lab('O3','OH');lab('O4','OH');lab('O5','O',K.red);lab('O1','O',K.blue);
  const f=clamp(s*.24,13,20);const ow=P.H5[0]+Math.max(0,f*.78-s*.25);T('H',ow,P.H5[1],{s:f/U,w:700,c:K.red,halo:p<1});
  if(c<.98){g.globalAlpha=1-c;T('H',P.H1[0],P.H1[1],{s:f/U,w:700,halo:true});g.globalAlpha=1}
},{noPause:true});
