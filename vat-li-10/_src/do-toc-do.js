/*{"title":"Đo tốc độ viên bi bằng cổng quang điện","height":620,"out":122,"label":"Máng nghiêng có nam châm điện N giữ viên bi, hai cổng quang điện E và F nối với đồng hồ đo thời gian hiện số"}*/
document.head.insertAdjacentHTML('beforeend','<style>#out table{border-collapse:collapse;width:100%;table-layout:fixed;margin:0 0 5px;font-size:14px;text-align:center;font-variant-numeric:tabular-nums}#out td,#out th{border:1px solid var(--line);padding:1px 3px;font-weight:500;white-space:nowrap}#out th{background:var(--soft)}#out th:first-child{width:30%}</style>');
// Máng: đoạn dốc dài 13,4 cm (hạ 6 cm), rồi đoạn dài nghiêng 2°. Bi lăn không trượt: a = 5/7 g sin(góc). Đường kính bi 2,0 cm.
const L1=.134,A1=5/7*G*.06/L1,VF=Math.sqrt(2*A1*L1),A2=5/7*G*Math.sin(2*Math.PI/180),TF=VF/A1,DB=.02,XE=.1,XEND=.8,R=rng(Date.now()%1e6);
const tAt=x=>x<0?Math.sqrt(2*(x+L1)/A1):TF+(-VF+Math.sqrt(VF*VF+2*A2*x))/A2,xAt=t=>t<TF?A1*t*t/2-L1:VF*(t-TF)+A2*(t-TF)**2/2;
const blk=x=>[tAt(x-DB/2),tAt(x+DB/2)];
let mode='AB',s=.4,st=0,t=0,k=1,shown=0,rec={},old=false; // st: 0 sẵn sàng, 1 bi lăn, 2 có số đo chờ RESET
const key=()=>mode+(mode==='A'?'':s),list=()=>rec[key()]||[];
const sm=seg('MODE',[['A','A'],['B','B'],['A+B','A+B'],['AB','A↔B'],['T','T']],mode,v=>{mode=v;ready()});
const rs=range('Quãng đường EF',.2,.6,.1,s,v=>vn(v*100,0)+' cm',v=>{s=Math.round(v*10)/10;ready()});
const br=button('RESET',()=>ready()),bg=button('Thả bi',()=>{if(st)return;st=1;t=0;k=1+(R()-.5)*.016;lab()},true);
function ready(){st=0;t=0;lab()}function lab(){bg.disabled=st!==0;br.className=st===2?'b p':'b'}
// số đồng hồ đếm được tới thời điểm t theo từng chế độ (cổng E cắm ổ A, cổng F cắm ổ B)
function count(t){const a=blk(XE),b=blk(XE+s),c=p=>clamp(t-p[0],0,p[1]-p[0]);return mode==='A'?c(a):mode==='B'?c(b):mode==='A+B'?c(a)+c(b):mode==='AB'?clamp(t-a[0],0,b[0]-a[0]):0}
const ms=x=>Math.round(x*1000)/1000;
start((W,H,dt)=>{
  if(st===1){t+=dt;if(xAt(t)>=XEND-.03){t=tAt(XEND-.03);st=2;lab();if(mode!=='T'){const l=list();rec[key()]=[...(l.length>2?[]:l),ms(count(t)*k)]}}}
  const sc=(W-50)/(XEND+.16),x0=24+.14*sc,y0=H*.3,tn=Math.tan(2*Math.PI/180),rb=Math.max(5,DB/2*sc),X=x=>x0+x*sc,
    P=x=>x<0?[X(x*.895),y0+x*.448*sc]:[X(x),y0+x*sc*tn],yb=H*.62,E=P(XE),F=P(XE+s);
  // chân đỡ và máng
  for(const x of[.02,XEND-.04]){const p=P(x);line([[p[0],p[1]+4],[p[0],yb]],'#94a3b8',5);line([[p[0]-16,yb+1],[p[0]+16,yb+1]],'#475569',5)}
  const a0=P(-L1-.035),a1=P(0),a2=P(XEND);line([a0,a1,a2],'#64748b',7);line([[a0[0],a0[1]-1.5],[a1[0],a1[1]-1.5],[a2[0],a2[1]-1.5]],'#cbd5e1',2.5);line([[a2[0],a2[1]],[a2[0],a2[1]-rb*2-6]],'#475569',4);
  // nam châm N
  const n=P(-L1);g.save();g.translate(n[0]-1,n[1]-rb-3);g.rotate(.464);box(-rb-17,-8,17,16,2,'#b45309','#78350f',1.2);for(let i=0;i<4;i++)line([[-rb-14+i*4,-8],[-rb-14+i*4,8]],'#fcd34d',1.2);g.restore();T('N',n[0]+2,n[1]-rb*2-20,{w:700,s:14});
  // đồng hồ
  const bw=Math.min(W-30,330),bh=Math.min(82,H-yb-16),bx=(W-bw)/2,by=H-bh-4,on=st===1;
  const wire=(p,tx,c)=>{g.beginPath();g.moveTo(p[0],p[1]+10);g.bezierCurveTo(p[0],p[1]+60,tx,by-50,tx,by);g.strokeStyle=c;g.lineWidth=2;g.stroke()};
  wire(E,bx+bw*.66,'#2563eb');wire(F,bx+bw*.87,'#b45309');
  // quãng đường EF
  const yq=Math.max(E[1],F[1])+27;for(const q of[E,F])line([[q[0],q[1]+12],[q[0],yq+5]],K.line,1.2,[3,3]);arrow((E[0]+F[0])/2,yq,F[0],yq,K.line,1.6);arrow((E[0]+F[0])/2,yq,E[0],yq,K.line,1.6);T('s = '+vn(s*100,0)+' cm',(E[0]+F[0])/2,yq+13,{s:14,halo:true,w:650});
  const ball0=P(xAt(st?t:0)),bc=[ball0[0],ball0[1]-rb-3];ball(...bc,rb,'#dbe2ea',0,0,'#334155');ball(bc[0]-rb*.3,bc[1]-rb*.3,rb*.25,'#fff',0,0,'#fff');
  for(const[q,nm,x]of[[E,'E',XE],[F,'F',XE+s]]){const w=13,h=rb*2+17,hit=st===1&&Math.abs(xAt(t)-x)<DB/2+.004;g.beginPath();g.moveTo(q[0]-w/2-3,q[1]+8);g.lineTo(q[0]-w/2-3,q[1]-h);g.lineTo(q[0]+w/2+3,q[1]-h);g.lineTo(q[0]+w/2+3,q[1]+8);g.strokeStyle='#1f2937';g.lineWidth=5;g.lineJoin='round';g.stroke();
    ball(q[0],q[1]-rb-3,2.6,hit?'#fff':'#ef4444',0,0,'#b91c1c');T(nm,q[0],q[1]-h-13,{w:700,s:15})}
  box(bx,by,bw,bh,8,'#e7ebf1','#64748b',1.6);const dw=bw*.32,mx=bx+dw+10+bw*.085;box(bx+10,by+10,dw,bh-20,4,'#2b0b0b','#111');
  if(on)shown=count(t);const last=list(),v=st===2?(mode==='T'?0:last[last.length-1]):on?shown*k:0;
  T(v.toFixed(3),bx+10+dw/2,by+bh/2+1,{c:'#ff5a4d',w:700,s:26,min:22});
  T('MODE',mx,by+bh*.3,{s:11,min:10,c:K.mut});T(mode==='AB'?'A↔B':mode,mx,by+bh*.62,{w:700,s:17,min:14});
  for(const[c,u,nm,w]of[['#2563eb',.66,'A','E'],['#b45309',.87,'B','F']]){ball(bx+bw*u,by+bh*.34,8,'#334155',0,0,c);T('ổ '+nm+': cổng '+w,bx+bw*u,by+bh*.74,{s:11,min:10})}
  // bảng
  const l=last,full=l.length>2,av=full?l.reduce((a,b)=>a+b)/3:0,c=i=>`<td>${l[i]===undefined?'&nbsp;':vn(l[i],3)}</td>`;
  const W1={A:'bi chắn cổng E',B:'bi chắn cổng F','A+B':'chắn E cộng chắn F',AB:'bi đi từ E đến F',T:'một chu kì'}[mode];
  const res={A:()=>`Tốc độ tức thời tại E: v = d/t = 0,020/${vn(av,4)} = <b>${vn(DB/av,2)} m/s</b>. Bi đi qua cổng rất nhanh nên coi như một thời điểm.`,B:()=>`Tốc độ tức thời tại F: v = d/t = 0,020/${vn(av,4)} = <b>${vn(DB/av,2)} m/s</b>. So với tốc độ tại E, đo bằng MODE A.`,
   'A+B':()=>'Đây là tổng hai thời gian chắn cổng, không phải thời gian đi từ E đến F. Muốn tính tốc độ trung bình, dùng MODE A↔B.',AB:()=>`Tốc độ trung bình trên EF: v = s/t = ${vn(s,2)}/${vn(av,3)} = <b>${vn(s/av,2)} m/s</b>. Đo tiếp tốc độ tức thời tại E bằng MODE A.`}[mode];
  say(`<table><tr><th>MODE ${mode==='AB'?'A↔B':mode}</th><th>Lần 1</th><th>Lần 2</th><th>Lần 3</th><th>TB</th></tr><tr><th>t (s)</th>${c(0)+c(1)+c(2)}<td>${full?vn(av,4):''}</td></tr></table><p>${mode==='T'?'MODE T đo chu kì của vật qua lại một cổng nhiều lần, như con lắc. Bi chỉ lăn qua một lần nên chọn MODE khác.':full?res()
    :`MODE này đo thời gian <b>${W1}</b>. ${st===2?`Đã ghi lần ${l.length}. Nhấn RESET để đưa bi về N và đồng hồ về 0.000.`:st===1?'':`Đường kính bi d = 2,0 cm. Thả bi, đo đủ 3 lần${mode==='AB'&&!l.length?' rồi xem tốc độ trung bình trên EF':''}.`}`}</p>`);
},{noPause:true});
if(Q.has('m')){mode=Q.get('m').replace(' ','+');sm.set(mode)}if(Q.has('s')){s=+Q.get('s');rs.put(s)}
if(Q.has('n')){for(let i=0;i<+Q.get('n');i++)rec[key()]=[...list(),ms(count(9)*(1+(R()-.5)*.016))];t=tAt(XEND-.03);st=2}lab();if(Q.has('run'))bg.click();
