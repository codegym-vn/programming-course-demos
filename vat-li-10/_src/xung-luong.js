/*{"title":"Xung lượng của lực khi quả trứng rơi","height":600,"out":68,"label":"Quả trứng rơi xuống các mặt khác nhau và đồ thị lực tác dụng theo thời gian va chạm"}*/
// Trứng 60 g, coi như dừng hẳn sau va chạm. [tên, thời gian va chạm (s), bề dày vẽ (m), màu]
const MAT={san:['Sàn gỗ',.005,.02,'#d6a56b'],tham:['Thảm xốp',.02,.09,'#86c5da'],dem:['Đệm mút',.06,.24,'#f4b6c8']},M=.06,FV=40,CHAM=40;
let mat=Q.get('mat')||'san',h=+(Q.get('h')||80)/100,t=0,run=false,xong=false,old=[],dau=false;
const v0=()=>Math.sqrt(2*G*h),Tr=()=>MAT[mat][1],p=()=>M*v0(),Fm=()=>p()*Math.PI/2/Tr(),tf=()=>v0()/G,vo=()=>Fm()>FV;
seg('Trứng rơi xuống',Object.entries(MAT).map(([k,m])=>[k,m[0]]),mat,k=>{luu();mat=k;moi()});
range('Độ cao thả',10,120,10,h*100,v=>v+' cm',v=>{old=[];h=v/100;moi()});
const bT=button('Thả',()=>{moi();run=true;if(!running)$('pause').click()},true);
function luu(){if(xong)old=[...old.filter(o=>o[0]!==mat),[mat,h]]}
function moi(){t=0;run=xong=false}
// độ sâu lún sau thời gian q kể từ lúc chạm
const lun=q=>v0()*(q/2+Tr()/TAU*Math.sin(Math.PI*q/Tr())),luc=(m,hh,q)=>{const T=MAT[m][1],P=M*Math.sqrt(2*G*hh);return q<0||q>T?0:P*Math.PI/2/T*Math.sin(Math.PI*q/T)};
function trung(x,y,r,v){g.beginPath();g.ellipse(x,y,r*.8,r,0,0,TAU);g.fillStyle='#f3d2ac';g.fill();g.strokeStyle='#8a5a33';g.lineWidth=1.5;g.stroke();g.beginPath();g.ellipse(x-r*.28,y-r*.35,r*.14,r*.26,.4,0,TAU);g.fillStyle='rgba(255,255,255,.7)';g.fill();
  if(v){g.beginPath();g.moveTo(x-r*1.7,y+r);g.quadraticCurveTo(x-r*1.5,y+r*.45,x-r*.5,y+r*.6);g.quadraticCurveTo(x,y+r*.3,x+r*.6,y+r*.6);g.quadraticCurveTo(x+r*1.6,y+r*.5,x+r*1.8,y+r);g.closePath();g.fillStyle='rgba(253,224,71,.95)';g.fill();g.strokeStyle='#ca8a04';g.lineWidth=1.2;g.stroke();line([[x-r*.75,y-r*.1],[x-r*.4,y+r*.15],[x-r*.15,y-r*.2],[x+r*.15,y+r*.15],[x+r*.42,y-r*.15],[x+r*.75,y+r*.1]],'#6b3f1c',1.8)}}
start((W,H,dt)=>{
  const q0=t-tf();if(run){t+=dt/(q0>=0?CHAM:t+dt>tf()?3:1);if(t>=tf()+Tr()){t=tf()+Tr();run=false;xong=true}}
  const q=t-tf(),ch=q>=0,wide=W>560,sw=wide?W*.36:W*.36,m=MAT[mat],gy=H-12,s=(gy-46)/1.46,top=gy-.25*s,r=Math.max(13,Math.min(20,.065*s)),cx=sw*.55;
  // mặt đỡ: mặt trên luôn ở cùng độ cao
  const d=ch?lun(q)*s:0;box(4,top+m[2]*s,sw-10,gy-top-m[2]*s,3,'#cbd5e1','#64748b',1.4);
  g.beginPath();g.moveTo(4,top+m[2]*s);g.lineTo(4,top);if(d>1){g.lineTo(cx-r*2.6,top);g.bezierCurveTo(cx-r*1.2,top,cx-r*1.3,top+d,cx,top+d);g.bezierCurveTo(cx+r*1.3,top+d,cx+r*1.2,top,Math.min(sw-6,cx+r*2.6),top)}g.lineTo(sw-6,top);g.lineTo(sw-6,top+m[2]*s);g.closePath();g.fillStyle=m[3];g.fill();g.strokeStyle='rgba(31,41,55,.5)';g.lineWidth=1.4;g.stroke();
  const yh=h-Math.min(G*t*t/2,h),ey=top-r-yh*s+(mat==='san'?0:d);
  if(!run&&!xong){line([[14,top],[14,top-h*s]],K.mut,1.4);line([[9,top-h*s],[19,top-h*s]],K.mut,1.4);T(`${Math.round(h*100)} cm`,21,top-h*s/2,{a:'left',s:13,halo:true})}
  trung(cx,ey,r,ch&&vo()&&q>Tr()*.3);const F=luc(mat,h,q);
  if(F>.5&&run)vec(cx,ey,0,-Math.min(F/110*s*.75,ey-26),K.red,'F');else if(t>.04&&!ch)vec(cx+r+9,ey,0,G*t/5*s*.3,K.blue,'v',{oy:-6,ox:11});
  if(run&&ch)T(`quay chậm ${CHAM} lần`,sw/2,12,{s:12,min:11,c:K.mut});
  // đồ thị
  const x0=sw+40,A=axes(x0,34,W-x0-20,H-60,{x:[0,60,wide?10:20],y:[0,120,20],xl:'t (ms)',yl:'hợp lực F (N)'}),ve=(k,hh,den,c,lw,f)=>{const T=MAT[k][1],pt=[];for(let i=0;i<=40;i++){const u=Math.min(den,T*i/40);pt.push([A.X(u*1000),A.Y(luc(k,hh,u))])}if(f){g.beginPath();g.moveTo(A.X(0),A.Y(0));pt.forEach(a=>g.lineTo(a[0],a[1]));g.lineTo(pt[40][0],A.Y(0));g.fillStyle=f;g.fill()}line(pt,c,lw)};
  for(const[k,hh]of old)if(k!==mat){ve(k,hh,1,'#94a3b8',1.8,'rgba(148,163,184,.25)');const Tm=MAT[k][1];T(MAT[k][0],A.X(Tm*1000*(k==='dem'?.7:.62))+6,A.Y(luc(k,hh,Tm*.5))-(k==='dem'?12:8),{a:'left',s:12,c:K.mut,halo:true})}
  line([[A.X(0),A.Y(FV)],[A.X(60),A.Y(FV)]],K.org,1.8,[6,4]);T('vỏ trứng vỡ',A.X(60),A.Y(FV)-9,{a:'right',s:12,c:K.org,w:650,halo:true});
  if(ch){ve(mat,h,q,K.red,3,'rgba(220,38,38,.2)');if(xong){const X=A.X(wide?26:18);T(`Diện tích = ${vn(p(),2)} N·s`,X,A.Y(106),{a:'left',s:14,w:700,c:K.red,halo:true});T(`F lớn nhất ${vn(Fm(),0)} N`,X,A.Y(95),{a:'left',s:13,halo:true});T(`trong ${Math.round(Tr()*1000)} ms`,X,A.Y(84.5),{a:'left',s:13,halo:true})}}
  say(xong?(vo()?`<p><span class="no">Trứng vỡ!</span> Trứng dừng trong ${Math.round(Tr()*1000)} ms nên lực rất lớn. ${mat==='san'?'Thả từ cùng độ cao xuống mặt mềm hơn và so diện tích dưới đồ thị.':'Thử mặt mềm hơn nữa.'}</p>`
     :`<p><span class="ok">Trứng còn nguyên.</span> ${old.some(o=>o[0]!==mat)?'Diện tích vẫn như lần trước vì độ biến thiên động lượng như nhau; va chạm lâu hơn thì lực nhỏ hơn.':`Động lượng thay đổi ${vn(p(),2)} N·s. Đổi mặt đỡ, giữ nguyên độ cao để so sánh.`}</p>`)
   :ch?`<p>Mặt đỡ đang hãm quả trứng lại. Diện tích tô màu là xung lượng của lực.</p>`
   :`<p>Thả trứng từ cùng một độ cao xuống từng mặt rồi so sánh đồ thị. Mặt nào giữ được quả trứng nguyên vẹn?</p>`);
});
if(Q.has('q')){t=tf()+Tr()*+Q.get('q');running=false;if(+Q.get('q')>=1)xong=true;if(Q.has('so'))old=[['san',h],['tham',h],['dem',h]]}
