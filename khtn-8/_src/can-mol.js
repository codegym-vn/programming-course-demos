/*{"title":"Cân một mol chất","height":560,"out":66,"label":"Bốn chất có cùng số mol đặt trên bốn cân điện tử, hoặc bốn quả bóng chứa cùng số mol khí"}*/
// ?che-do=can | khi ; n = số mol ; tha=1 (đã thả bóng) ; tt=0..4 (thử thách)
const CH=[['Sắt','Fe',56,7.87,'#8b7d74'],['Đồng','Cu',64,8.96,'#c8743c'],['Nước','H₂O',18,1,'#7dc1f0'],['Muối ăn','NaCl',58.5,2.17,'#eef2f7']],
 KH=[['Hydrogen','H₂',2,'#f8fafc'],['Helium','He',4,'#fcd9a8'],['Oxygen','O₂',32,'#f3a4a0'],['Carbon dioxide','CO₂',44,'#a9b1bd']],
 TT=[[0,28,.5],[2,36,2],[1,96,1.5],[3,11.7,.2],[2,5.4,.3]];
let cd=Q.get('che-do')==='khi'?'khi':'can',n=+(Q.get('n')||1),tha=Q.get('tha')==='1',t=tha?9:0,tt=Q.has('tt')?+Q.get('tt'):-1,lo=tt<0,cu=tt<0?-1:tt,tg=0;
seg('',[['can','Cân khối lượng'],['khi','Bóng chứa khí']],cd,v=>{cd=v;tha=false;t=0;tt=-1;lo=true;nut()});
const bt=button('',()=>{if(cd==='khi'){tha=!tha;t=0}else if(tt<0||lo){cu=(cu+1)%TT.length;tt=cu;lo=false;if(Math.abs(n-TT[tt][2])<.05){n=1;rn.put(n)}}else lo=true;nut()},true),bo=button('Thôi',()=>{tt=-1;lo=true;nut()});
const rn=range('Số mol mỗi chất',.1,3,.1,n,v=>vn(v,1)+' mol',v=>{n=v;if(tt>=0)lo=false;nut()});
function nut(){bt.textContent=cd==='khi'?(tha?'Giữ bóng lại':'Thả bóng'):tt<0?'Thử thách':lo?'Câu khác':'Cân thử';nhHien(cd==='can'&&tt>=0,bo)}nut();
const so=m=>vn(m*n,1)+' g',dung=()=>Math.abs(n-TT[tt][2])<.01;
function khoi(x,y,a,c){const d=a*.28;V3.poly([[x-a/2,y-a],[x-a/2+d,y-a-d],[x+a/2+d,y-a-d],[x+a/2,y-a]],V3.sh(c,.35),'#475569',1.2);V3.poly([[x+a/2,y-a],[x+a/2+d,y-a-d],[x+a/2+d,y-d],[x+a/2,y]],V3.sh(c,-.22),'#475569',1.2);V3.poly([[x-a/2,y],[x-a/2,y-a],[x+a/2,y-a],[x+a/2,y]],c,'#475569',1.2)}
function can(x,y,w,s){const h=w*.3;box(x-w*.46,y,w*.92,5,2,'#cbd5e1','#64748b',1.2);box(x-w*.07,y+5,w*.14,6,0,'#94a3b8');g.beginPath();g.moveTo(x-w*.42,y+11);g.lineTo(x+w*.42,y+11);g.lineTo(x+w*.5,y+11+h);g.lineTo(x-w*.5,y+11+h);g.closePath();g.fillStyle='#475569';g.fill();g.strokeStyle='#1f2937';g.lineWidth=1.4;g.stroke();box(x-w*.34,y+11+h*.2,w*.68,h*.6,3,'#d9f2e0','#1f2937',1);T(s,x,y+12+h*.5,{s:17,min:15,w:700,c:'#14532d'})}
start((W,H,dt,dr)=>{tg+=dt;const w=W>560;
 if(cd==='can'){const c=w?4:2,cw=W/c,ch=(H-(w?50:40))/(w?1:2),k=w?Math.min(21,cw/8):Math.min(15,(ch-Math.min(150,cw*.84)*.3-38)/5.6);
  T(`Mỗi cân: ${vn(n,1)} mol = ${vn(n*6.022,2)}·10²³ hạt${w?' (mỗi chấm là 0,1 mol hạt)':''}`,W/2,w?18:13,{s:17,min:14,w:700,c:K.vio});
  CH.forEach(([ten,ct,M,D,m],i)=>{const x=(i%c+.5)*cw,wc=Math.min(150,cw*.84),y=(w?50:40)+ch*(Math.floor(i/c)+1)-wc*.3-(w?60:36),V=n*M/D;
   can(x,y,wc,tt>=0&&!lo?'? g':so(M));
   if(ct==='H₂O'){const bw=4.6*k,bh=4.3*k;nhCoc(x-bw/2,y-bh,bw,bh,V/(Math.PI*2.3*2.3)/4.3,'rgba(96,180,240,.6)')}else khoi(x-(w?6:4),y,Math.cbrt(V)*k,m);
   if(w){const e=Math.min(15,wc/11);for(let j=0;j<Math.round(n*10);j++)ball(x+(j%10-4.5)*e,58+Math.floor(j/10)*e,e*.42,m,'','','#475569');T(`${ten}, ${ct}`,x,y+wc*.3+28,{s:16,w:700});T(`M = ${vn(M,M%1?1:0)} g/mol`,x,y+wc*.3+47,{s:14,c:K.mut})}else T(`${ten} ${ct}, M = ${vn(M,M%1?1:0)}`,x,y+wc*.3+20,{s:13,w:600,min:12})});
  const q=tt>=0&&TT[tt],cc=q&&CH[q[0]];
  say('<p>'+(tt<0?(n===1?'Cùng 1 mol, cùng số hạt mà bốn cân chỉ số khác nhau, vì mỗi loại hạt nặng nhẹ khác nhau. Kéo số mol xem khối lượng đổi thế nào.':`Số hạt gấp ${vn(n,1)} lần thì khối lượng cũng gấp ${vn(n,1)} lần so với 1 mol: <b>m = n · M</b>.`)
   :!lo?`Cần lấy <b>${vn(q[1],q[1]%1?1:0)} g ${cc[0].toLowerCase()}</b> (${cc[1]}). Tính số mol, kéo thanh trượt rồi bấm <b>Cân thử</b>.`
   :dung()?`<span class="ok">Đúng.</span> n = m : M = ${vn(q[1],q[1]%1?1:0)} : ${vn(cc[2],cc[2]%1?1:0)} = ${vn(q[2],1)} mol.`:`<span class="no">Chưa đúng.</span> ${vn(n,1)} mol ${cc[1]} nặng ${so(cc[2])}, ${n*cc[2]>q[1]?'nhiều':'ít'} hơn ${vn(q[1],q[1]%1?1:0)} g. Lấy khối lượng chia cho M rồi thử lại.`)+'</p>')}
 else{if(tha)t+=dr;const cw=W/4,r1=Math.min(cw*.42,H*.17),r=r1*Math.cbrt(n/3),g0=H-(w?72:62),tr=w?30:24,y0=(g0+tr)/2;
  T(`Mỗi bóng: ${vn(n,1)} mol, V = ${vn(n,1)} · 24,79 = ${vn(n*24.79,1)} L`,W/2,w?13:11,{s:17,min:13,w:700,c:K.vio});line([[4,tr],[W-4,tr]],'#cbd5e1',3);ground(4,W-4,g0);
  KH.forEach(([ten,ct,M,m],i)=>{const x=(i+.5)*cw,dy=Math.sign(M-29)*Math.sqrt(Math.abs(M-29))*t*(w?20:16),y=clamp(y0+dy+(t>0&&M<29?Math.sin(tg*2+i)*1:0),tr+r+4,g0-r-8);
   const day=Math.min(g0-3,y+r+(w?44:30));line([[x,y+r+5],[x+3,(y+r+day)/2],[x,day]],'#64748b',1.3);if(!tha){ball(x,Math.min(g0-4,day),4,'#475569')}
   g.beginPath();g.ellipse(x,y,r*.97,r*1.04,0,0,TAU);const gr=g.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r*1.05);gr.addColorStop(0,'#fff');gr.addColorStop(1,m);g.fillStyle=gr;g.fill();g.strokeStyle='#475569';g.lineWidth=1.6;g.stroke();V3.poly([[x,y+r],[x-4,y+r+7],[x+4,y+r+7]],m,'#475569',1.2);T(ct,x,y,{s:17,min:r<18?11:14,w:700});
   T(w?ten:ct,x,g0+(w?20:17),{s:15,min:13,w:700});T(`M = ${M}`,x,g0+(w?39:34),{s:14,min:12,c:K.mut});T('m = '+so(M),x,g0+(w?58:50),{s:14,min:12,w:650})});
  say('<p>'+(!tha?'Cùng số mol thì bốn bóng to bằng nhau (25 °C, 1 bar), dù khối lượng khác nhau. Đoán bóng nào bay lên, rồi bấm <b>Thả bóng</b>.':t<2.2?'Không khí có M ≈ 29 g/mol. So M của từng khí với 29.':'H₂ và He nhẹ hơn không khí (M &lt; 29) nên bay lên. O₂ và CO₂ nặng hơn nên rơi xuống. Đã bỏ qua khối lượng vỏ bóng.')+'</p>')}
},{noPause:true});
