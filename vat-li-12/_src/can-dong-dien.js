/*{"title":"Đo cảm ứng từ bằng cân điện tử","height":590,"out":66,"label":"Nam châm chữ U đặt trên cân điện tử, đoạn dây có dòng điện được giữ cố định giữa hai cực; đồ thị lực từ theo cường độ dòng điện"}*/
// ?che-do=do|tinh ; I (A) ; do=1 ghi sẵn 5 điểm ; F5 (mN) đầu phải của đường kẻ ; B (mT) ; cham=1 ; s hạt giống
// Dây giữ cố định, dài 5 cm trong từ trường. F tác dụng lên dây = I L × B; phản lực lên nam châm làm số chỉ của cân đổi.
const LD=.05,half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 calc(28% + 20px)'),show=(e,on)=>(e.closest('.f')||e).style.display=on?'':'none',seed=+(Q.get('s')||Date.now()%9973),rd=rng(seed);rd();rd();
const B0=.07+Math.round(rd()*8)*.005;// 70 đến 110 mT, mỗi lần mở trang một khác
let che=Q.get('che-do')==='tinh'?'tinh':'do',I=+(Q.get('I')??0),dao=+(Q.get('dao')||0),P0=[],F5=+(Q.get('F5')||12),Be=+(Q.get('B')||50),kq=null,m=0,nh=0,tn=0,ph=0;
const Fday=(I,s)=>V3.mul(V3.cross([-s*I,0,0],[0,0,B0]),LD),can=(I,s)=>Fday(I,s)[1]/9.8*1e3;// gam; dây bị đẩy lên thì nam châm bị ấn xuống
const sm=seg('Bước',[['do','1. Đo'],['tinh','2. Tính B']],che,v=>{che=v;ui()}),bg=button('Ghi số liệu',()=>ghi(),true),bd=button('Đảo dòng điện',()=>dao=1-dao),bx=button('Xoá',()=>{P0=[];kq=null}),rI=range('Dòng điện I',0,5,.5,I,v=>vn(v,1)+' A',v=>I=v);
const rF=range('Đường thẳng tại 5 A',5,32,.1,F5,v=>vn(v,1)+' mN',v=>{F5=v;kq=null}),rB=range('B em tính được',0,150,1,Be,v=>v+' mT',v=>{Be=v;kq=null}),bc=button('Chấm',()=>kq=cham(),true);half(rF,rB);
function ghi(){if(!I||P0.length>=9||P0.some(p=>Math.abs(p.I-I)<.2))return;const g=Math.round((Math.abs(can(I,1))+(rd()-.5)*.06)*100)/100;P0.push({I:Math.round((I+(rd()-.5)*.03)*100)/100,g,F:g*9.8})}
const khop=()=>{let a=0,b=0;for(const p of P0){a+=p.I*p.F;b+=p.I*p.I}return a/b*5};
function cham(){if(P0.length<4)return['no','Chưa đủ điểm. Quay lại bước 1, ghi ít nhất 4 giá trị I khác nhau.'];const f=khop(),b=F5/5/LD;if(Math.abs(F5/f-1)>.035)return['no',`Đường thẳng còn ${F5>f?'cao':'thấp'} hơn các điểm. Chỉnh cho số điểm nằm hai bên đường gần bằng nhau.`];
  if(Math.abs(Be/b-1)<.035)return['ok',`B = F/(IL) ≈ ${Be} mT. Cảm ứng từ thật của nam châm này là ${Math.round(B0*1e3)} mT, sai lệch do đọc cân và ampe kế.`];
  return['no',Math.abs(Be/(b*LD)-1)<.12?'Em mới tính F/I. Còn phải chia cho chiều dài dây L = 0,05 m.':'B chưa khớp với đường vừa kẻ. Lấy F tại 5 A (đổi ra N), chia cho I rồi chia cho L = 0,05 m.']}
function ui(){for(const e of[bg,bd,bx,rI])show(e,che==='do');for(const e of[rF,rB,bc])show(e,che==='tinh')}ui();
if(Q.has('do')){const a=I;for(I of[1,2,3,4,5])ghi();I=a}if(Q.has('cham'))kq=cham();
let hs=[];drags(()=>hs);
start((W,H,dt)=>{const wide=W>560,w=wide?W*.53:W,h=wide?H:H*.54,s=Math.min(w/(wide?6.9:8),h/5.6),Y=[.3,.5],P=V3.cam(...Y,s,w*.5,h*.45,24),sg=dao?-1:1,F=Fday(I,sg),muc=can(I,sg);
  m+=(muc-m)*Math.min(1,dt*7);if(Q.has('I')&&!ph)m=muc;ph+=dt+1e-9;tn+=dt;if(tn>.5){tn=0;nh=(rd()-.5)*.03}
  // cân điện tử
  V3.box(P,[0,-2.1,.15],[2.1,.5,1.75],'#e2e8f0');V3.box(P,[0,-1.5,0],[1.6,.07,1.2],'#94a3b8');
  const q=[[-1.25,-2.42],[1.25,-2.42],[1.25,-1.8],[-1.25,-1.8]].map(([x,y])=>P([x,y,1.91]));V3.poly(q,'#d5e8c8','#475569',1.4);const c=P([0,-2.11,1.91]),a=Math.atan2(q[1][1]-q[0][1],q[1][0]-q[0][0]);g.save();g.translate(c[0],c[1]);g.rotate(a);const so=m+(I?nh:0);T((Math.abs(so)<.005?'0,00':vn(so,2))+' g',0,1,{s:19,min:15,w:750,c:'#14532d'});g.restore();
  // giá đỡ bên trái, phải
  const gia=x=>{V3.box(P,[x,-2.52,-.1],[.45,.08,.7],'#64748b');V3.box(P,[x,-1,-.1],[.09,1.5,.09],'#94a3b8')};gia(-2.75);
  // nam châm chữ U: đế thép, cực sau (N), cực trước (S)
  V3.box(P,[0,-1.32,0],[1.15,.11,.95],'#64748b');const sau=V3.box(P,[0,-.45,-.72],[1.15,.78,.2],'#dc2626');

  // dây đồng cố định và dòng điện
  const A=P([-2.75,.02,0]),C=P([2.75,.02,0]);line([A,C],'#8a4b12',8);line([A,C],'#e19a4f',5.5);
  const tr=V3.box(P,[0,-.45,.72],[1.15,.78,.2],'#2563eb');for(const[f,t]of[[tr.F,'S']])if(f){const x=f.reduce((a,v)=>a+v[0],0)/4,y=f.reduce((a,v)=>a+v[1],0)/4;T(t,x,y+2,{s:22,w:800,c:'#fff'})}if(sau.T){const f=sau.F,x=lerp(f[2][0],f[3][0],.82),y=lerp(f[2][1],f[3][1],.82);T('N',x,y+9,{s:15,w:800,c:'#fff'})}
  V3.arr(P,[.8,.2,-.5],[0,0,1.15],K.green,'B',{r:.07,gap:13});gia(2.75);for(const e of[A,C])box(e[0]-6,e[1]-7,12,14,3,'#1f2937');
  if(I){for(let i=0;i<9;i++){const t=((i-ph*I*.12*sg)/9%1+1)%1;ball(lerp(A[0],C[0],t),lerp(A[1],C[1],t),2.6,'#fff7ed','','','#c2410c')}
    const x=lerp(A[0],C[0],.2),y=lerp(A[1],C[1],.2),u=Math.atan2(C[1]-A[1],C[0]-A[0]);arrow(x+sg*22*Math.cos(u),y-16+sg*22*Math.sin(u),x-sg*22*Math.cos(u),y-16-sg*22*Math.sin(u),'#ea580c',3);L('I',x,y-32,{c:'#c2410c',s:17});
    const l=V3.mul(F,1.75/(5*LD*.11));V3.arr(P,[0,.02,0],l,K.red,F[1]>0?'F':'',{r:.085});if(F[1]<0){const t=P(l);L('F',t[0]-3,t[1]+16,{v:true,c:K.red,s:17})}}
  T('I = '+vn(sg*I,2)+' A',wide?8:6,14,{a:'left',s:17,w:700,c:'#c2410c'});T('L = 5 cm',wide?8:6,wide?38:33,{a:'left',s:14,c:K.mut});
  // đồ thị
  const gx=wide?w+48:36,gy=wide?34:h+26,gw=W-gx-28,gh=H-gy-(wide?28:22),ax=axes(gx,gy,gw,gh,{x:[0,5,1],y:[0,30,wide?5:10],xl:'I (A)',yl:'F (mN)'});
  hs=[];if(che==='tinh'){const Y5=F=>ax.Y(Math.min(F,31));line([[ax.X(0),ax.Y(0)],[ax.X(5),Y5(F5)]],K.vio,2.6);ball(ax.X(5),Y5(F5),9,'#ede9fe','','',K.vio);hs=[{x:ax.X(5),y:Y5(F5),r:34,on:(x,y)=>{F5=clamp(Math.round((gy+gh-y)/gh*300)/10,5,32);rF.put(F5);kq=null}}]}
  for(const p of P0)ball(ax.X(p.I),ax.Y(p.F),4.6,K.blue);
  const l=P0.at(-1);bg.disabled=!I||P0.length>=9||P0.some(p=>Math.abs(p.I-I)<.2);
  if(che==='do')say(`<p>${!I&&!P0.length?'Cân đã chỉnh về 0 khi chưa có dòng điện. Tăng I, đọc cân rồi bấm <b>Ghi số liệu</b> (ít nhất 4 giá trị I).':dao&&I?'Đảo dòng điện thì lực từ đổi chiều: dây bị kéo xuống, nam châm bị kéo lên nên số chỉ của cân âm.':l?`Vừa ghi: I = ${vn(l.I,2)} A, cân chỉ ${vn(l.g,2)} g nên F = mg = ${vn(l.F,1)} mN. ${P0.length<4?`Đã có ${P0.length} điểm, đổi I rồi đo tiếp.`:'Đủ điểm, <b>sang bước 2</b>.'}`:'Dây bị từ trường đẩy lên, nên dây đẩy lại nam châm xuống với lực cùng độ lớn. Số chỉ của cân cho biết lực đó.'}</p>`);
  else say(`<p>${kq?`<span class="${kq[0]}">${kq[0]==='ok'?'Đúng.':'Chưa đạt.'}</span> ${kq[1]}`:P0.length<4?'Chưa đủ điểm đo. Quay lại bước 1, ghi ít nhất 4 giá trị I khác nhau.':'Kéo đầu đường thẳng cho sát các điểm, từ độ dốc F/I và L = 5 cm tính B, đặt vào thanh trượt rồi bấm <b>Chấm</b>.'}</p>`)
},{noPause:true});
