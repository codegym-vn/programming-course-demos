/*{"title":"Nguyên phân và giảm phân","height":580,"out":66,"label":"Tế bào có 4 nhiễm sắc thể đi qua các kì của nguyên phân hoặc giảm phân"}*/
// ?che-do=nguyen-phan|giam-phan ; ki: số thứ tự kì (0 là tế bào mẹ) ; xep=1|2: cách xếp ở kì giữa I
const GP=()=>che==='giam-phan',BO='#3b82f6',ME='#e2557b';let che=Q.get('che-do')==='giam-phan'?'giam-phan':'nguyen-phan',t=+(Q.get('ki')||0),dich=t,xep=Q.get('xep')==='2'?2:1,chay=false,daXem=new Set();
// mỗi kì: [tên, số nhiễm sắc thể, lời giải thích]
const NP=[['Tế bào mẹ','4 NST đơn (2n = 4)','Tế bào mẹ có 2 cặp nhiễm sắc thể (NST): xanh nhận từ bố, hồng nhận từ mẹ. Bấm <b>Kì tiếp</b> và theo dõi số nhiễm sắc thể.'],['Kì đầu','4 NST kép','Mỗi nhiễm sắc thể đã nhân đôi thành hai chromatid dính nhau ở tâm động, rồi co xoắn lại.'],['Kì giữa','4 NST kép','Các nhiễm sắc thể kép xếp thành <b>một hàng</b> ở giữa tế bào. Đây là lúc nhìn rõ nhất.'],['Kì sau','8 NST đơn','Hai chromatid <b>tách nhau</b> ở tâm động, mỗi chiếc đi về một cực. Vì thế lúc này đếm được 8.'],['Kì cuối','4 NST đơn ở mỗi cực','Mỗi cực có đủ 4 nhiễm sắc thể, tế bào chất bắt đầu thắt lại.'],['Hai tế bào con','mỗi tế bào 2n = 4','<span class="ok">Hai tế bào con có bộ nhiễm sắc thể giống nhau và giống tế bào mẹ.</span> So từng chiếc theo màu và độ dài để kiểm tra.']];
const GI=[NP[0],['Kì đầu I','4 NST kép','Nhiễm sắc thể đã nhân đôi. Hai chiếc của mỗi cặp tương đồng tìm đến <b>nằm cạnh nhau</b>.'],['Kì giữa I','4 NST kép','Các cặp tương đồng xếp thành <b>hai hàng</b>. Đổi <b>Cách xếp</b> rồi xem giao tử tạo ra khác nhau thế nào.'],['Kì sau I','2 NST kép về mỗi cực','Hai chiếc của mỗi cặp tương đồng tách nhau ra, nhưng hai chromatid <b>vẫn dính nhau</b>.'],['Kì cuối I','mỗi tế bào 2 NST kép','Mỗi tế bào chỉ còn <b>một chiếc của mỗi cặp</b>. Số nhiễm sắc thể đã giảm một nửa.'],['Kì đầu II','mỗi tế bào 2 NST kép','Lần phân chia thứ hai bắt đầu. Nhiễm sắc thể <b>không nhân đôi</b> thêm lần nào nữa.'],['Kì giữa II','mỗi tế bào 2 NST kép','Trong mỗi tế bào, nhiễm sắc thể kép xếp thành một hàng.'],['Kì sau II','mỗi tế bào 4 NST đơn','Bây giờ hai chromatid mới tách nhau, mỗi chiếc đi về một cực.'],['Bốn tế bào con','mỗi tế bào n = 2','']];
const KI=()=>GP()?GI:NP,nt=document.createElement('i');
seg('',[['nguyen-phan','Nguyên phân'],['giam-phan','Giảm phân']],che,v=>{che=v;t=dich=0;chay=false;ui()});
const rt=range('Xem',0,8,.02,t,v=>KI()[Math.min(KI().length-1,Math.round(v))][0].toLowerCase().replace(/ i+$/,s=>s.toUpperCase()),v=>{t=dich=v;chay=false}),bl=button('Kì trước',()=>di(-1)),bt=button('Kì tiếp',()=>di(1),true),sx=seg('Cách xếp ở kì giữa I',[[1,'Cách 1'],[2,'Cách 2']],xep,v=>xep=v);rt.closest('.f').style.flex='1 1 130px';
function di(d){const n=KI().length-1,a=chay?dich:t;dich=clamp(d>0?Math.floor(a+1.001):Math.ceil(a-1.001),0,n);chay=true}
function ui(){rt.max=KI().length-1;rt.put(t);sx.box.style.display=GP()?'':'none'}
// Trạng thái ở kì k: cells = [dx, dy, r]; N[i] = [x,y, dài, góc cánh, lệch đầu cánh x,y, độ dày, cực x,y, độ rõ của thoi]
const CO=[-.625,.275,-.175,.725];function kf(k,W,H){const g2=GP(),r1=Math.min(H*.47,W*.36),r2=g2?Math.min(H*.36,W*.235):Math.min(H*.42,W*.235),r4=Math.min(H*.235,W*.235),d4=Math.min(r4*1.5,W*.25),V=Math.PI/2,N=[],b=Math.min(r1,150);
  const ce=g2?[[0,0,r1],[0,0,r1],[0,0,r1],[r1*.3,0,r1*.88],[r2+4,0,r2],[r2+4,0,r2],[r2+4,0,r2],[r2+4,r4*.5,r4*1.12],[Math.max(r4+4,d4),r4+3,r4]][k]:[[0,0,r1],[0,0,r1],[0,0,r1],[r1*.32,0,r1*.9],[r2*.84,0,r2*.98],[r2+5,0,r2]][k],[dx,dy,r]=ce;
  for(let p=0;p<2;p++)for(let o=0;o<2;o++)for(let s=0;s<2;s++){const L=b*(p?.3:.5),w=b*.085,e=s?1:-1,f=o?1:-1;let q;
    const lo=[[-.4,-.35],[.38,-.12],[-.28,.42],[.42,.5]][p*2+o],ax=[.5,2.3,1.2,-.4][p*2+o]+V*.3,n=[Math.cos(ax+V),Math.sin(ax+V)];
    const kep=(x,y,a,l=L)=>{const m=[Math.cos(a+V)*e,Math.sin(a+V)*e];return[x+m[0]*w*.5,y+m[1]*w*.5,l,a,m[0]*w*.75,m[1]*w*.75,w]};
    if(k===0)q=[lo[0]*r,lo[1]*r,L*1.15,ax,n[0]*4,n[1]*4,w*.5,0,0,0];
    else if(!g2){
      if(k===1)q=[...kep(lo[0]*r*.9,lo[1]*r*.9,ax),e*r*.9,0,0];
      if(k===2)q=[...kep(0,CO[p*2+o]*b,V),e*r*.92,0,1];
      const y=CO[p*2+o]*b,z=k===3?.84:Math.min(.85,r/b*.86);
      if(k===3)q=[e*(dx+r*.42),y*z,L*z,V,-e*L*.28,0,w,e*(dx+r*.92),0,1];
      if(k===4)q=[e*(dx+r*.2),y*z,L*z,V,-e*L*.2,0,w,e*(dx+r*.92),0,0];
      if(k===5)q=[e*dx+lo[0]*r*.85,lo[1]*r*.85,L*1.05,ax,n[0]*4,n[1]*4,w*.6,e*dx,0,0]}
    else{// phía của chiếc này ở giảm phân I: cách 1 bố trái, mẹ phải; cách 2 cặp ngắn đảo lại
      const c=f*(p&&xep===2?-1:1),yp=p?.42:-.3;
      if(k===1)q=[...kep((p?.35:-.3)*r+f*w*1.5,(p?.35:-.25)*r,V),c*r*.9,0,0];
      if(k===2)q=[...kep(c*w*1.9,yp*b,V),c*r*.92,0,1];
      if(k===3)q=[...kep(c*(dx+r*.35),yp*b*.8,V),c*(dx+r*.92),0,1];if(k===3){q[4]-=c*L*.25}
      const u=Math.min(r2/b,1)*.95,l=L*u*1.1;
      if(k===4)q=[...kep(c*dx,(p?.42:-.3)*r,V,l),c*dx,-r*.9*e,0];
      if(k===5)q=[...kep(c*dx+(p?.36:-.28)*r,(p?.25:-.1)*r,p?.5:1.9,l),c*dx,-r*.9,0];
      if(k===6){q=[...kep(c*dx+(p?.48:-.22)*r,0,0,l),c*dx,e*r*.92,1]}
      if(k===7)q=[c*dx+(p?.42:-.24)*r,e*(dy+r*.38),l,0,0,-e*l*.28,w*.95,c*dx,e*(dy+r*.92),1];
      if(k===8)q=[c*dx+(p?.4:-.22)*r,e*dy+(p?.2:-.05)*r,l*.95,p?1.9:1.3,0,0,w*.85,c*dx,e*dy,0]}
    N.push(q)}
  return{ce,N}}
const veO=(x,y,ce)=>{const[dx,dy,r]=ce,P=[];for(const a of dx>.5?[-1,1]:[0])for(const b of dy>.5?[-1,1]:[0])P.push([x+a*dx,y+b*dy]);for(const[rr,c]of[[r+1.5,'#c98a4b'],[r-1.5,'#fdf0e0']])for(const p of P){g.beginPath();g.arc(p[0],p[1],rr,0,TAU);g.fillStyle=c;g.fill()}return P};
function draw(W,H,dt,rtm){if(chay){t+=clamp(dich-t,-rtm/1.3,rtm/1.3);if(Math.abs(dich-t)<.001){t=dich;chay=false}rt.put(t)}
  const K=KI(),n=K.length-1,i=Math.min(n-1,Math.floor(t)),f=ease(clamp(t-i,0,1)),top=30,h=H-top,A=kf(i,W,h),B=kf(i+1,W,h),x=W/2,y=top+h/2,ce=A.ce.map((v,j)=>lerp(v,B.ce[j],f)),k=Math.round(t);veO(x,y,ce);
  const S=A.N.map((a,j)=>a.map((v,m)=>lerp(v,B.N[j][m],f)));
  S.forEach(s=>{if(s[9]>.02){g.globalAlpha=s[9]*.8;line([[x+s[7],y+s[8]],[x+s[0],y+s[1]]],'#a8a29e',1.3);ball(x+s[7],y+s[8],4,'#78716c');g.globalAlpha=1}});
  S.forEach((s,j)=>{const c=(j>>1)%2?ME:BO,u=[Math.cos(s[3])*s[2]/2,Math.sin(s[3])*s[2]/2],t2=j<4?.5:.5,X=x+s[0],Y=y+s[1];for(const[lw,cl]of[[s[6]+2.2,V3.sh(c,-.4)],[s[6],c]]){g.beginPath();g.moveTo(X-u[0]+s[4],Y-u[1]+s[5]);g.quadraticCurveTo(X-u[0]*.3,Y-u[1]*.3,X,Y);g.quadraticCurveTo(X+u[0]*.3,Y+u[1]*.3,X+u[0]+s[4],Y+u[1]+s[5]);g.lineCap=g.lineJoin='round';g.lineWidth=lw;g.strokeStyle=cl;g.stroke()}});
  S.forEach((s,j)=>ball(x+s[0],y+s[1],Math.max(2.2,s[6]*.36),V3.sh((j>>1)%2?ME:BO,-.5)));
  T(K[k][0],4,13,{a:'left',s:18,min:15,w:750});T(K[k][1],W-4,13,{a:'right',s:16,min:14,w:650,c:'#6d28d9'});
  let m=K[k][2];if(GP()&&k===n){daXem.add(xep);m=`<span class="ok">Bốn tế bào con, mỗi tế bào n = 2, thuộc 2 loại.</span> ${daXem.size>1?'Hai cách xếp cho tổng cộng 4 loại giao tử, đó là nguồn biến dị tổ hợp.':`Nhớ lại màu của từng loại, rồi bấm <b>Cách ${3-xep}</b> để so sánh.`}`}say('<p>'+m+'</p>');bl.disabled=t<=0;bt.disabled=t>=n}
ui();start(draw,{noPause:true});
