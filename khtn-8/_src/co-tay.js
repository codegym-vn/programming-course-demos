/*{"title":"Cơ tay và đòn bẩy","height":580,"out":66,"label":"Cánh tay nhìn từ bên cạnh, thấy xương, cơ gấp ở phía trước và cơ duỗi ở phía sau"}*/
// Đơn vị cm, gốc ở khớp vai. Góc gập f: 0 là tay duỗi thẳng xuống. Cơ gấp bám cách khuỷu 4,5 cm, tạ cách khuỷu 33 cm, cẳng tay nặng 15 N ở 16 cm.
// Cánh tay đòn của cơ gấp: khoảng 1,9 cm khi duỗi, 4,5 cm khi gập vuông góc, 3 cm khi gập hết (gần với số đo thật).
// ?che-do=co-duoi|don-bay ; goc=5..140 ; ta=1..5 (kg) ; huong=1|-1
const FMAX=140,FMIN=5,tayDon=f=>1.8+2.7*Math.exp(-(((f-95)/50)**2)),lucCo=(f,m)=>(m*10*33+15*16)*Math.sin(f*Math.PI/180)/tayDon(f);
let mode=Q.get('che-do')==='don-bay'?'db':'cd',f=+(Q.get('goc')||(mode==='db'?90:35)),dich=f,ta=+(Q.get('ta')||2),hg=+(Q.get('huong')||0),hs=[],max=0;
seg('',[['cd','Cơ co, dãn'],['db','Nâng tạ']],mode,v=>{mode=v;hien()});
const bg=button('Gấp tay',()=>di(130)),bd=button('Duỗi tay',()=>di(FMIN));
const rf=range('Góc gập khuỷu',FMIN,FMAX,1,f,v=>v+'°',v=>{if(Math.abs(v-f)>.5)hg=v>f?1:-1;f=dich=v}),rt=range('Tạ',1,5,1,ta,v=>v+' kg',v=>ta=v);nhNua(150,rf,rt);
function di(v){if(Math.abs(v-f)>1)hg=v>f?1:-1;dich=v}
function hien(){nhHien(mode==='db',rt);bg.style.display=bd.style.display=mode==='cd'?'':'none'}hien();
drags(()=>hs);
// hình trơn khép kín
function blob(p,c,s,w=1.4){const n=p.length,q=new Path2D();q.moveTo(...p[0]);for(let i=0;i<n;i++){const A=p[(i+n-1)%n],B=p[i],C=p[(i+1)%n],D=p[(i+2)%n];q.bezierCurveTo(B[0]+(C[0]-A[0])/6,B[1]+(C[1]-A[1])/6,C[0]-(D[0]-B[0])/6,C[1]-(D[1]-B[1])/6,C[0],C[1])}q.closePath();if(c){g.fillStyle=c;g.fill(q)}if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke(q)}return q}
start((W,H,dt,rd)=>{if(f!==dich){const b=Math.min(Math.abs(dich-f),rd*85);f+=Math.sign(dich-f)*b;rf.put(Math.round(f))}
  const wide=W>560,k=Math.min(H/83,W/66),X0=wide?W*.4:W*.42,Y0=9*k,p=(x,y)=>[X0+x*k,Y0+y*k],a=f*Math.PI/180,d=[Math.sin(a),Math.cos(a)],n=[Math.cos(a),-Math.sin(a)],q=(l,h=0)=>p(d[0]*l+n[0]*h,30+d[1]*l+n[1]*h);
  // thân và da
  g.fillStyle='#fbe3d1';g.strokeStyle='#d3a88c';g.lineWidth=1.5;
  const dt0=new Path2D(),A=[p(-9,-8),p(1,-7.4),p(6.4,-2),p(6.6,8),p(5.7,20),p(5,27)];
  const tay=()=>{blob([p(-7,-4),p(0,-7),p(6,-3),p(6.9,7),p(6.2,18),p(4.8,28),p(3,34),p(-3,34),p(-5,28),p(-6,18),p(-7.6,7)],'#fbe3d1','#d3a88c',3);
    blob([q(-4.2,0),q(-3,3.6),q(3,4.6),q(10,4.5),q(20,3.2),q(26,2.6),q(30,3.4),q(30,-3),q(26,-2.4),q(20,-3),q(10,-4.2),q(1,-4.5)],'#fbe3d1','#d3a88c',3)};tay();
  blob([p(-6,-3),p(0,-6),p(5.2,-2),p(6.1,7),p(5.4,18),p(4,28),p(2,32),p(-2,32),p(-4.2,28),p(-5.2,18),p(-6.8,7)],'#fbe3d1');
  // bàn tay
  blob([q(26,2.5),q(30,3.6),q(34,3.4),q(36.5,1.5),q(36.5,-2),q(33,-3.4),q(28,-2.8)],'#fbe3d1','#d3a88c',1.5);
  // xương
  const xg=(P,w)=>{line(P,'#a98f5c',w+2.4);line(P,'#f5e6bd',w)};blob([p(-7.5,-2.5),p(-1,-3.6),p(0,1),p(-3,9),p(-5,10)],'#f5e6bd','#a98f5c',1.2);
  xg([q(-.6,-.9),q(13,-1.3),q(25.5,-.8)],1.35*k);xg([q(2,1.2),q(14,1.1),q(25.5,.9)],1.15*k);xg([p(0,0),p(.2,15),p(0,28.6)],1.8*k);ball(...p(0,0),2.3*k,'#f5e6bd','','','#a98f5c');blob([q(-2.7,-1.8),q(-2.6,.2),q(1.5,-.1),q(1.6,-2.2)],'#f5e6bd','#a98f5c',1.2);ball(...p(0,29.3),1.75*k,'#f5e6bd','','','#a98f5c');
  // cơ: thể tích gần như không đổi nên ngắn lại thì phồng lên
  const co=(o,i,bung,L0,w0,c,on)=>{const L=Math.hypot(i[0]-o[0],i[1]-o[1]),u=[(i[0]-o[0])/L,(i[1]-o[1])/L],v=[-u[1]*bung,u[0]*bung],t1=2.4*k,t2=L-3.6*k,w=w0*k*Math.pow(L0*k/L,1.6),z=(l,h)=>[o[0]+u[0]*l+v[0]*h,o[1]+u[1]*l+v[1]*h];line([o,i],'#e9d9c8',1.5*k);line([o,i],'#fffaf2',.8*k);
    const m=(t1+t2)/2,B=blob([z(t1,0),z(lerp(t1,m,.5),w*.82),z(m,w),z(lerp(t2,m,.5),w*.8),z(t2,0),z(lerp(t2,m,.5),-w*.33),z(m,-w*.42),z(lerp(t1,m,.5),-w*.35)],c,on?'#7f1d1d':'#a3524c',on?2.4:1.4);
    g.save();g.clip(B);for(let j=-2;j<6;j++){const h=w*j/5;g.beginPath();g.moveTo(...z(t1,0));g.quadraticCurveTo(...z(m,h*1.9),...z(t2,0));g.strokeStyle='rgba(255,225,215,.45)';g.lineWidth=1.1;g.stroke()}g.restore();return{m:z(m,w*.3),r:z(m,w),L:L/k}};
  const Dg=mode==='db'||hg>0,Dd=mode==='cd'&&hg<0,bi=q(4.5,1.3),tri=q(-2.4,-1.4),oB=p(3,0),oT=p(-2.6,3),
    cd=co(oT,tri,1,27,2.9,Dd?'#c0392b':'#dd8a80',Dd),cg=co(oB,bi,-1,30,3.2,Dg?'#c0392b':'#dd8a80',Dg);
  ball(...p(0,29.6),4.2,'#1f2937','','','#fff');
  // tạ
  const G1=q(32.5,0);if(mode==='db'){const r=(2.3+ta*.42)*k;box(G1[0]-r,G1[1]-r,2*r,2*r,r,'#475569','#1f2937',2);ball(G1[0],G1[1],r*.62,'#64748b','','','#334155');T(ta+' kg',G1[0],G1[1],{s:13,min:12,c:'#fff',w:700})}
  else for(const[i,j]of[[31.2,3.6],[33.3,3.5],[35,2.6]])line([q(i,j),q(i-.3,.2)],'#c08f70',1.6);
  blob([q(27,2.2),q(30,2.6),q(32.5,.6),q(34,-1.2),q(32.6,-2.2),q(30,-1),q(27.5,-.6)],mode==='db'?'':'#f7d6bf',mode==='db'?'':'#c08f70',1.5)
  const F=lucCo(f,ta),P=ta*10,s=.27*k/4.6;
  // nhãn cơ
  const tag=(t,st,x,y,al,c)=>{T(t,x,y-9,{a:al,s:15,min:13,w:700,halo:true,c});T(st,x,y+9,{a:al,s:14,min:12,w:600,halo:true,c:K.mut})};
  const lx=p(-9.5,0)[0],dan=(t,x,y)=>line([[t[0]+4,t[1]],[x,y]],K.line,1.3);
  if(mode==='cd'){const y1=p(0,3)[1],y2=p(0,19)[1];dan([lx,y1],...cg.m);dan([lx,y2],...cd.m);tag('Cơ gấp',hg?(hg>0?'co, ngắn lại':'dãn, dài ra'):'phía trước',lx,y1,'right',Dg?'#b91c1c':K.ink);tag('Cơ duỗi',hg?(hg<0?'co, ngắn lại':'dãn, dài ra'):'phía sau',lx,y2,'right',Dd?'#b91c1c':K.ink);
    if(wide){const bx=W-196,by=H-84,th=(y,t,L,m,M,c)=>{T(t,bx,y,{a:'left',s:13,w:600});box(bx+62,y-6,120,12,6,'#eef2f7');box(bx+62,y-6,120*clamp((L-m)/(M-m)*.6+.4,0,1),12,6,c)};T('Chiều dài của cơ',bx,by-4,{a:'left',s:13,c:K.mut});th(by+20,'Cơ gấp',cg.L,24.8,33.6,Dg?'#c0392b':'#dd8a80');th(by+44,'Cơ duỗi',cd.L,24.6,29.8,Dd?'#c0392b':'#dd8a80')}}
  else{const u=[oB[0]-bi[0],oB[1]-bi[1]],l=Math.hypot(...u);arrow(G1[0],G1[1]+(2.3+ta*.42)*k,G1[0],G1[1]+(2.3+ta*.42)*k+Math.max(5,P*s),K.green,3);L('P',G1[0]+13,G1[1]+(2.3+ta*.42)*k+P*s+4,{c:K.green,v:true,s:16});
    arrow(bi[0],bi[1],bi[0]+u[0]/l*F*s,bi[1]+u[1]/l*F*s,'#1d4ed8',3.6);L('F',bi[0]+u[0]/l*F*s+19,bi[1]+u[1]/l*F*s+6,{c:'#1d4ed8',v:true,s:17});
    const E=p(0,29.6);T('điểm tựa',E[0]-5.6*k,E[1]+(f>120?24:6),{a:'right',s:14,min:12,w:650,halo:true});line([[E[0]-5.3*k,E[1]+(f>120?24:6)],[E[0]-5,E[1]]],K.ink,1.3);
    const bx=W-(wide?14:3),by=wide?30:13;T(`Lực cơ gấp F ≈ ${Math.round(F/5)*5} N`,bx,by,{a:'right',s:16,min:13,w:700,c:'#1d4ed8',halo:true});T(`Trọng lượng tạ P = ${P} N`,bx,by+(wide?24:19),{a:'right',s:16,min:13,w:700,c:K.green,halo:true});T('(số liệu gần đúng)',bx,by+(wide?46:37),{a:'right',s:13,min:12,c:K.mut,halo:true})}
  hs=[{x:G1[0],y:G1[1],r:38,on:(x,y)=>{const v=clamp(Math.round(Math.atan2(x-X0,y-Y0-30*k)*180/Math.PI),-90,180),z=clamp(v<-60?FMAX:v,FMIN,FMAX);if(Math.abs(z-f)>.5)hg=z>f?1:-1;f=dich=z;rf.put(z)}}];
  say('<p>'+(mode==='cd'?(hg>0?'<b>Cơ gấp co</b>, kéo cẳng tay lên; cơ duỗi dãn ra. Cơ chỉ kéo được, không đẩy được.':hg<0?'<b>Cơ duỗi co</b>, kéo đầu xương ở mỏm khuỷu nên tay thẳng ra; cơ gấp dãn ra. Vì vậy cần hai cơ kéo ngược nhau.':'Kéo bàn tay lên rồi xuống. Cơ nào phồng và ngắn lại, cơ nào dài ra?')
   :f<16?'Tạ gần như nằm thẳng dưới khớp khuỷu nên khó làm cẳng tay quay. Cơ gấp được kéo nhẹ hơn nhiều.':`Lực cơ lớn gấp khoảng <b>${Math.round(F/P)} lần</b> trọng lượng tạ, vì cơ bám sát khớp khuỷu còn tạ ở xa khớp. ${f>70&&f<110?'Tìm tư thế cơ gấp đỡ phải kéo nhất.':'Đổi lại, cơ co một đoạn ngắn thì tạ đi được đoạn dài.'}`)+'</p>')},{noPause:true});
