/*{"title":"Định luật Ohm và điện trở của dây dẫn","height":600,"out":66,"label":"Mạch điện có nguồn chỉnh được, ampe kế, vôn kế và một đoạn dây; số đo hiện thành bảng và đồ thị I theo U"}*/
// ?che-do=day-dan ; day=1|2 ; U ; do=1 ghi sẵn cả hai dây | do=3 ghi 3 điểm dây đang chọn ; l, S, vl (dây dẫn)
const RD={1:10,2:20},CD={1:'#2563eb',2:'#15803d'},VL={dong:['Đồng',1.7e-8,'#c2703d'],nhom:['Nhôm',2.8e-8,'#a8b3c2'],sat:['Sắt',12e-8,'#6b7280'],constantan:['Constantan',50e-8,'#b89b6a'],nicrom:['Nicrom',110e-8,'#8a8f7a']};
let cd=Q.get('che-do')==='day-dan'?'d':'u',day=+(Q.get('day')||1),Un=+(Q.get('U')||3),l=+(Q.get('l')||2),S=+(Q.get('S')||.5),vl=Q.get('vl')||'constantan',P=[],s=0,cham=Q.has('l')||Q.has('S')||Q.has('vl'),thu=false,dong=false,xong=false;
// điện trở: l (m), S (mm²)
const Rd=(k,l,S)=>VL[k][1]*l/(S*1e-6),I=()=>Un/RD[day],so3=R=>vn(R,R<.1?3:R<10?2:1);
seg('',[['u','Đo U và I'],['d','Dây dẫn']],cd,v=>{cd=v;ui()});const sd=seg('',[[1,'Dây 1'],[2,'Dây 2']],day,v=>{day=v});
const rU=range('Hiệu điện thế U',0,12,1,Un,v=>v+' V',v=>{Un=v;dong=thu});const bg=button('Ghi',ghi,true),bx=button('Xoá',()=>{P=[];thu=dong=false});
const sv=select('Chất làm dây B',Object.keys(VL).map(k=>[k,VL[k][0]]),vl,v=>{vl=v;cham=true}),rl=range('Chiều dài l',.5,5,.5,l,v=>vn(v,1)+' m',v=>{l=v;cham=true}),rS=range('Tiết diện S',.25,1,.25,S,v=>vn(v,2)+' mm²',v=>{S=v;cham=true});nhNua(130,rU,rl,rS);
function ghi(){P=P.filter(p=>p.d!==day||p.U!==Un);P.push({d:day,U:Un,I:I()})}
function ui(){nhHien(cd==='u',sd,rU,bg,bx);nhHien(cd==='d',sv,rl,rS);$('pause').style.display=cd==='u'?'':'none'}ui();
if(Q.has('do')){const a=day,b=Un;for(day of Q.get('do')==='1'?[1,2]:[a])for(Un of Q.get('do')==='1'?[0,3,6,9,12]:[3,6,9])ghi();day=a;Un=b}
// đoạn dây quấn trên ống sứ
function ong(x,y,w,h,c,t){box(x-w/2-5,y-h/2-2,w+10,h+4,4,'#f1ede4','#8d8577',1.4);const n=day===1?9:18;for(let i=0;i<n;i++){const q=x-w/2+w*(i+.5)/n;line([[q-2,y-h/2-1],[q+2,y+h/2+1]],c,day===1?3.4:2.2)}T(t,x,y+h/2+13,{s:14,min:13,w:700,c})}
function mach(x,y,w,h,dt){const a=clamp(w*.21+(h>220?w*.08:0),60,98),xl=x+a*.62,xr=x+w-a*.55,yt=y+9,yb=y+h-31,xm=(xl+xr)/2+6,V=Math.min(a*.94,h*.44),yv=yb-V*.5-(h-V)*.16-8,lw=Math.min(96,w*.28);
  line([[xl,y+h*.4],[xl,yt],[xr,yt],[xr,yb],[xl,yb],[xl,y+h*.4]],K.line,2.6);const d1=xm-lw/2-17,d2=xm+lw/2+17;line([[d1,yb],[d1,yv],[d2,yv],[d2,yb]],K.blue,1.8);ball(d1,yb,3.6,K.line);ball(d2,yb,3.6,K.line);
  s+=dt*I()*62;if(Un)dnHat([[xl,y+h*.4],[xl,yt],[xr,yt],[xr,yb],[xl,yb],[xl,y+h*.5]],s);
  const bw=a*1.14,bh=Math.min(112,h*.5),by=(yt+yb)/2-bh/2;box(xl-bw/2,by,bw,bh,7,'#e2e8f0','#475569',1.6);box(xl-bw*.38,by+7,bw*.76,bh*.27,3,'#0f172a');T(vn(Un,1)+' V',xl,by+8+bh*.135,{s:15,min:12,w:700,c:'#86efac'});const kr=bh*.16,ky=by+bh*.56,q=-2.3+Un/12*4.6;ball(xl,ky,kr,'#475569');line([[xl,ky],[xl+Math.sin(q)*kr*.85,ky-Math.cos(q)*kr*.85]],'#fff',2.2);T('+',xl+13,by-10,{s:18,w:800,c:K.red,halo:true});T('−',xl+13,by+bh+9,{s:18,w:800,c:K.blue,halo:true});T('nguồn',xl,by+bh-9,{s:12,min:11,c:K.mut});
  dnMay(xr,(yt+yb)/2,a,'A',I(),1.5,vn(I(),2)+' A','#b45309');dnMay(xm,yv,V,'V',Un,15,vn(Un,1)+' V','#1d4ed8');ong(xm,yb,lw,17,CD[day],`Dây ${day}`)}
function dothi(x,y,w,h){const ax=axes(x,y,w,h,{x:[0,12,3],y:[0,1.2,.3],yd:1,xl:'U (V)',yl:'I (A)'}),lab=[];
  for(const d of[1,2]){const p=P.filter(p=>p.d===d).sort((a,b)=>a.U-b.U);if(p.length>2)line([[ax.X(0),ax.Y(0)],[ax.X(12),ax.Y(12/RD[d])]],CD[d],2);for(const q of p)ball(ax.X(q.U),ax.Y(q.I),4.8,CD[d],'','','#fff');if(p.length>2)lab.push(d)}
  for(const d of lab)T(`Dây ${d}`,ax.X(9.2)-8,ax.Y(9.2/RD[d])-15,{s:14,min:12,w:700,c:CD[d],halo:true,a:'right'});
  g.beginPath();g.arc(ax.X(Un),ax.Y(I()),8.5,0,TAU);g.strokeStyle=CD[day];g.lineWidth=2;g.setLineDash([3,3]);g.stroke();g.setLineDash([])}
function hang(y,h,W,ten,k,l,S,wide){const[n,,c]=VL[k],R=Rd(k,l,S),m=wide?150:92,x0=wide?96:62,u=(W-x0-m-6)/5,yy=y+h*.53,th=Math.sqrt(S)*(wide?15:12),xe=x0+l*u;
  T(`Dây ${ten}`,4,y+14,{a:'left',s:16,min:14,w:750});T(`${n}, dài ${vn(l,1)} m, tiết diện ${vn(S,2)} mm²`,wide?76:56,y+14.5,{a:'left',s:14,min:12,c:K.mut});
  // mặt cắt
  const xc=wide?36:22;ball(xc,yy,th*1.25,c,'','','#334155');T('mặt cắt',xc,yy+th/2+30,{s:12,min:11,c:K.mut});
  // thước
  line([[x0,yy+th/2+15],[x0+5*u,yy+th/2+15]],'#94a3b8',1.4);for(let i=0;i<=5;i++){line([[x0+i*u,yy+th/2+15],[x0+i*u,yy+th/2+(i%5?20:22)]],'#94a3b8',1.4);T(i+(i===5?' m':''),x0+i*u,yy+th/2+30,{s:12,min:11,c:K.mut})}
  // dây đo
  const mx=W-m/2,mw=m-12,mh=wide?62:50;line([[x0,yy],[x0-9,yy],[x0-9,y+h*.28],[mx-12,y+h*.28],[mx-12,yy]],'#1f2937',1.7);line([[xe,yy],[mx,yy]],'#dc2626',1.7);
  const G=g.createLinearGradient(0,yy-th/2,0,yy+th/2);G.addColorStop(0,V3.sh(c,.45));G.addColorStop(.5,c);G.addColorStop(1,V3.sh(c,-.35));box(x0,yy-th/2,l*u,th,2,G,'#475569',1);g.beginPath();g.ellipse(xe,yy,Math.max(2,th*.22),th/2,0,0,TAU);g.fillStyle=V3.sh(c,.3);g.fill();g.strokeStyle='#475569';g.lineWidth=1;g.stroke();
  for(const[x,q]of[[x0+2,'#1f2937'],[xe-2,'#dc2626']])box(x-4,yy-th/2-4,8,th+8,2,q);
  box(mx-mw/2,yy-mh/2,mw,mh,8,'#facc15','#854d0e',1.5);box(mx-mw/2+7,yy-mh/2+7,mw-14,mh-14,4,'#e7f0dc','#64748b',1);T(so3(R)+' Ω',mx,yy+1,{s:wide?21:17,min:15,w:750})}
start((W,H,dt)=>{const w=W>560;
  if(cd==='u'){const mw=w?W*.47:W,mh=w?H-86:Math.min(H*.43,178),p=P.filter(p=>p.d===day).slice(-5).sort((a,b)=>a.U-b.U),B=(x,y,ww,rh)=>nhBang(x,y,ww,rh,56,5,[['U (V)',K.blue,p.map(q=>q.U+'')],['I (A)',K.org,p.map(q=>vn(q.I,2))],['U/I (Ω)',CD[day],p.map(q=>q.U?vn(q.U/q.I,0):'')]].slice(0,w?3:2));
    mach(0,2,mw,mh,dt);B(2,w?H-74:mh+6,mw-8,w?24:20);const x=w?mw+48:40,y=w?30:mh+74;dothi(x,y,W-x-26,H-y-24);
    const n=p.length,m=P.filter(p=>p.d!==day).length;if(n>2&&m>2)thu=true;xong=dong&&day===2&&Un===9;
    say(`<p>${xong?`<span class="ok">Đúng:</span> dây 2 có U/I = 20 Ω nên muốn có 0,45 A phải đặt U = 0,45 · 20 = <b>9 V</b>.`:thu?'Dây 2 cản trở dòng điện nhiều hơn nên đường thoải hơn. <b>Thử thách:</b> tính rồi chỉnh U để dòng điện qua dây 2 là 0,45 A.':n<3?`Chỉnh U rồi bấm <b>Ghi</b>, lấy ít nhất 3 lần với dây ${day} (đã có ${n}). Các điểm nằm thế nào trên đồ thị?`:`U tăng bao nhiêu lần thì I tăng bấy nhiêu lần, nên U/I luôn bằng ${RD[day]} Ω. Chọn <b>dây ${3-day}</b> rồi đo để so sánh.`}</p>`)}
  else{const h=Math.min(H/2,205),y=(H-2*h)/2,R=Rd(vl,l,S),k=R/Rd('constantan',1,.5),q=clamp(k,0,1e9);hang(y,h-4,W,'A','constantan',1,.5,w);hang(y+h,h-4,W,'B',vl,l,S,w);
    const bon=Math.abs(k-4)<.01&&l===2&&vl==='constantan',ss=Math.abs(k-1)<.005?'bằng':q>1?`gấp ${vn(q,q<10&&Math.abs(q-Math.round(q))>.04?1:0)} lần`:`chỉ bằng ${q<.1?vn(q,2):vn(q,q*10%1>.05&&q*10%1<.95?2:1)} lần`;
    say(`<p>${bon?'<span class="ok">Đạt:</span> dài gấp 2 làm điện trở gấp 2, tiết diện giảm một nửa lại làm gấp 2 nữa, nên gấp 4 lần.':`${cham?`Điện trở dây B ${ss} dây A. `:'Dây B dài gấp đôi dây A nên điện trở gấp đôi. '}${vl==='constantan'?'<b>Thử thách:</b> làm dây B có điện trở gấp 4 lần dây A mà chỉ dài 2 m.':'Cùng chiều dài và tiết diện, chất khác nhau cho điện trở khác nhau.'}`}</p>`)}
});
