/*{"title":"Đo suất điện động và điện trở trong của pin","height":610,"out":66,"label":"Mạch đo gồm pin, khoá K, biến trở, điện trở bảo vệ và hai đồng hồ; các điểm đo hiện trên đồ thị U theo I"}*/
// ?pin=moi|cu ; che=do|ke ; R (Ω) ; k=1 đóng khoá ; do=1 ghi sẵn 6 điểm ; nong=0..1 ; a,b (V) hai đầu đường kẻ
const PIN={moi:[1.55,.35,'#2563eb','Pin mới'],cu:[1.32,1.5,'#b45309','Pin cũ']},R0=5,IM=.3,show=(e,on)=>(e.closest('.f')||e).style.display=on?'':'none',half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 130px');
let pin=Q.get('pin')||'moi',che=Q.get('che')||'do',R=+(Q.get('R')||100),k=+(Q.get('k')||0),nong=+(Q.get('nong')||0),P={moi:[],cu:[]},ke={moi:[1.2,1.2],cu:[1.2,1.2]},ph=0,nh=[0,0],tn=0;const rd=rng(9);
if(Q.has('a'))ke[pin]=[+Q.get('a'),+Q.get('b')];
// pin nóng lên thì suất điện động tụt và điện trở trong đổi, số liệu trôi
const do1=(p,R,n)=>{const E=PIN[p][0]-.05*n,r=PIN[p][1]*(1+.25*n),I=E/(R+R0+r);return{I,U:E-I*r}};
const ln=seg('Bước',[['do','1. Đo'],['ke','2. Kẻ đường']],che,v=>{che=v;if(v==='ke')khoa(0);ui()}),sp=seg('Pin',[['moi','mới'],['cu','cũ']],pin,v=>{pin=v;khoa(0);nong=0;ui()});
const sk=seg('Khoá K',[[1,'đóng'],[0,'mở']],k,v=>k=v),rR=range('Biến trở R',0,100,5,R,v=>v+' Ω',v=>R=v),bg=button('Ghi số liệu',()=>ghi(),true),bx=button('Xoá',()=>P[pin]=[]);
const ra=range('Đầu trái của đường',.8,1.7,.01,1.2,v=>vn(v,2)+' V',v=>ke[pin][0]=v),rb=range('Đầu phải',.8,1.7,.01,1.2,v=>vn(v,2)+' V',v=>ke[pin][1]=v);half(ra,rb);
function khoa(v){k=v;sk.set(v)}function ghi(){if(!k||P[pin].length>=8)return;const o=do1(pin,R,nong);P[pin].push({R,n:nong,I:Math.round((o.I+(rd()-.5)*.0008)*1e4)/1e4,U:Math.round((o.U+(rd()-.5)*.006)*1e3)/1e3})}
function ui(){for(const e of[sk,rR,bg,bx])show(e,che==='do');for(const e of[ra,rb])show(e,che==='ke');ra.put(ke[pin][0]);rb.put(ke[pin][1])}ui();
function hoi(s){const n=s.length,x=s.reduce((a,p)=>a+p.I,0)/n,y=s.reduce((a,p)=>a+p.U,0)/n,m=s.reduce((a,p)=>a+(p.I-x)**2,0);const b=s.reduce((a,p)=>a+(p.I-x)*(p.U-y),0)/m;return[y-b*x,y-b*x+b*IM]}
const dau=(x,y,r,s)=>{line([[x-r,y],[x+r,y]],'#fff',2);if(s)line([[x,y-r],[x,y+r]],'#fff',2)};
function dh(x,y,w,h,so,t){box(x-w/2,y-h/2,w,h,7,'#facc15','#854d0e',1.6);box(x-w/2+5,y-h/2+5,w-10,h*.42,3,'#dfe9d8','#64748b',1.2);T(so,x,y-h/2+5+h*.21,{s:14,min:12,w:700});ball(x-w*.16,y+h*.24,h*.14,'#334155');line([[x-w*.16,y+h*.24],[x-w*.08,y+h*.14]],'#fff',1.8);T(t,x+w*.26,y+h*.24,{s:15,w:800})}
let hs=[];drags(()=>hs);
start((W,H,dt)=>{const w=W>560,o=k?do1(pin,R,nong):{I:0,U:0},c=PIN[pin][2];if(running)ph+=dt*o.I*9;nong=clamp(nong+(k?dt*(.03+o.I*.2):-dt*.12),0,1);tn+=dt;if(tn>.35){tn=0;nh=[rd()-.5,rd()-.5]}
  const cw=w?W*.45:W,ch=w?H:H*.48,xa=w?42:32,xv=cw*.46,xr=cw-(w?50:40),y1=w?36:26,y2=ch-(w?50:24),kh=clamp((y2-y1)*.22,20,44),yb=(y1+kh+y2)/2+6,hp=Math.min(84,(y2-y1)*.46),bw=w?84:72,bh=w?50:40;
  line([[xa,yb],[xa,y1],[xr,y1],[xr,y2],[xa,y2],[xa,yb]],K.line,2.3);line([[xv,y1],[xv,y2]],K.line,2);ball(xv,y1,3.6,K.line);ball(xv,y2,3.6,K.line);
  if(o.I)for(let i=0;i<12;i++){const[x,y]=along([[xa,y1+kh],[xa,y1],[xr,y1],[xr,y2],[xa,y2],[xa,yb+hp/2]],((i+ph*12)/12)%1);ball(x,y,3,'#ea580c','','','#fff')}
  const ky=y1+kh*.5+3;g.clearRect(xa-4,ky-9,8,20);line([[xa,ky+10],k?[xa,ky-9]:[xa-13,ky-6]],'#1f2937',4);ball(xa,ky+10,3.3,'#fff','','','#1f2937');ball(xa,ky-9,3.3,'#fff','','','#1f2937');T('K',xa+14,ky+1,{s:14,w:700});
  if(nong>.12){const gr=g.createRadialGradient(xa,yb,6,xa,yb,hp*.8);gr.addColorStop(0,`rgba(239,68,68,${nong*.75})`);gr.addColorStop(1,'rgba(239,68,68,0)');g.fillStyle=gr;g.beginPath();g.arc(xa,yb,hp*.8,0,TAU);g.fill()}
  box(xa-5,yb-hp/2-6,10,8,2,'#94a3b8','#475569',1.2);box(xa-16,yb-hp/2,32,hp,4,pin==='moi'?'#1f2937':'#57534e','#0f172a',1.2);box(xa-16,yb-hp/2,32,hp*.3,4,pin==='moi'?'#d97706':'#a8927a');dau(xa,yb-hp*.35,4.5,1);dau(xa,yb+hp*.37,4.5,0);
  dh((xv+xr)/2+(w?2:8),y1+(w?4:6),bw,bh,k?vn((o.I+nh[0]*.0004)*1e3,1)+' mA':'0,0 mA','A');dh(xv,(y1+y2)/2+(w?4:12),bw,bh,k?vn(o.U+nh[1]*.003,3)+' V':'0,000 V','V');
  // biến trở con chạy và điện trở bảo vệ
  const rh=w?110:Math.max(40,(y2-y1)*.46),ry=(y1+y2)/2+(w?16:16);box(xr-9,ry-rh/2,18,rh,4,'#f3e3c3','#8a6a35',1.6);for(let y=ry-rh/2+5;y<ry+rh/2-3;y+=5)line([[xr-8,y+2],[xr+8,y-1]],'#b98b4e',1.4);const sy=ry+rh/2-4-(rh-8)*R/100;arrow(xr-26,sy,xr-9,sy,'#1f2937',2);T('R',xr+(w?22:19),ry,{s:15,w:700});box((xv+xr)/2-20,y2-8,40,16,4,'#f3e3c3','#8a6a35',1.6);T('R₀ = 5 Ω',(xv+xr)/2,y2+(w?20:15),{s:13,w:600});
  // đồ thị U theo I
  const gx=w?cw+44:40,gy=w?32:ch+26,gw=W-gx-30,gh=H-gy-22,ax=axes(gx,gy,gw,gh,{x:[0,300,w?50:100],y:[.8,1.7,w?.1:.3],yd:1,xl:'I (mA)',yl:'U (V)'});
  line([[gx-5,gy+gh-9],[gx+5,gy+gh-13]],K.line,1.6);line([[gx-5,gy+gh-5],[gx+5,gy+gh-9]],K.line,1.6);
  hs=[];if(che==='ke'){const[a,b]=ke[pin];line([[ax.X(0),ax.Y(a)],[ax.X(300),ax.Y(b)]],K.vio,2.4);[[0,a,ra],[300,b,rb]].forEach(([x,u,s],i)=>{const X=ax.X(x),Y=ax.Y(u);ball(X,Y,9,'#ede9fe','','',K.vio);hs.push({x:X,y:Y,on:(m,n)=>{ke[pin][i]=Math.round(clamp(.8+(gy+gh-n)/gh*.9,.8,1.7)*100)/100;s.put(ke[pin][i])}})})}
  for(const q of['moi','cu'])for(const p of P[q]){const x=ax.X(p.I*1e3),y=ax.Y(p.U);if(q==='moi')ball(x,y,4.5,PIN[q][2]);else{box(x-4,y-4,8,8,1,PIN[q][2],'#1f2937',1)}}
  if(P.moi.length)T('pin mới',ax.X(Math.max(...P.moi.map(p=>p.I))*1e3),ax.Y(P.moi.at(-1).U)-15,{s:13,w:650,a:'right',c:PIN.moi[2],halo:true});if(P.cu.length)T('pin cũ',ax.X(Math.max(...P.cu.map(p=>p.I))*1e3),ax.Y(Math.min(...P.cu.map(p=>p.U)))+16,{s:13,w:650,c:PIN.cu[2],halo:true});
  const s=P[pin],du=s.length>=4&&Math.max(...s.map(p=>p.I))-Math.min(...s.map(p=>p.I))>.06,hu=s.some(p=>p.n>.4);bg.disabled=!k||s.length>=8;
  if(che==='do')say(`<p>${k&&nong>.4?'<span class="no">Pin đang nóng lên</span> vì K đóng quá lâu, số chỉ trôi dần (ở đây diễn ra nhanh hơn thật). Mở K cho pin nguội rồi đo tiếp.':k?`Đọc hai đồng hồ, bấm Ghi số liệu rồi mở K ngay (đã ghi ${s.length} điểm).`:!s.length?'Đóng K, ghi số liệu rồi mở K. Sau đó giảm R và lặp lại, lấy ít nhất 5 điểm.':s.length<5?`Đã có ${s.length} điểm. Giảm R để dòng điện lớn hơn rồi đo tiếp.`:hu?'Đủ điểm, nhưng có điểm ghi lúc pin nóng nên có thể lệch. Xoá và đo lại, hoặc sang bước 2.':'Đủ điểm rồi. <b>Sang bước 2</b> để kẻ đường thẳng qua các điểm.'}</p>`);
  else{const[a,b]=ke[pin],r=(a-b)/IM,f=du?hoi(s):null,ok=f&&Math.abs(a-f[0])<=.013&&Math.abs(b-f[1])<=.02;say(`<p>${!du?`Chưa đủ điểm đo của ${PIN[pin][3].toLowerCase()}. Quay lại bước 1, ghi ít nhất 4 điểm với các giá trị R khác nhau nhiều.`:ok?`<span class="ok">Đường kẻ sát các điểm.</span> Nó cắt trục U tại <b>ℰ = ${vn(a,2)} V</b>; độ dốc cho <b>r = ${vn(r,2)} Ω</b>. ${P[pin==='moi'?'cu':'moi'].length?'So sánh với pin kia.':`Đo tiếp ${pin==='moi'?'pin cũ':'pin mới'} để so sánh.`}`:`Kéo hai tay nắm để đường thẳng đi sát các điểm của ${PIN[pin][3].toLowerCase()}. Đường này đang cho ℰ = ${vn(a,2)} V, r = ${vn(r,2)} Ω.`}</p>`)}
},{noPause:true});
if(Q.has('do')){const a=pin,b=R,c=k,n=nong;k=1;nong=0;for(pin of Q.get('do')==='2'?['moi','cu']:[a])for(R of[100,50,25,15,5,0])ghi();pin=a;R=b;k=c;nong=n}
