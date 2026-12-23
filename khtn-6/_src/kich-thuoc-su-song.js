/*{"title":"Kích thước của sự sống","height":560,"out":66,"label":"Khung phóng to dần từ quả trứng gà, trứng cá, tế bào người, vi khuẩn tới virus theo đúng tỉ lệ"}*/
// ?i=0..5 vật đang xem ; ?che-do=so-sanh ; ?v=0..2 cặp so sánh ; ?tl=0..2 phương án đã chọn
const {p,e,than}=SVat;
// kích thước tính bằng mét (mỗi vật vẽ trong ô vuông cạnh 1, chiều dài vật = 1)
const VAT=[
 {n:'Quả trứng gà',s:.055,d:0,k:'dài khoảng 5,5 cm',g:'Cầm trên tay được. Khi chưa thụ tinh, lòng đỏ là <b>một tế bào</b> rất lớn.',ve(){than('M0,-50C20,-50 37,-12 37,12C37,34 20,50 0,50C-20,50 -37,34 -37,12C-37,-12 -20,-50 0,-50Z','#f1cfa8','#8a5f35',()=>{e(-10,-14,13,20,.3,'#fbe6cd')},1.2)}},
 {n:'Trứng cá chép',s:.0015,d:0,k:'rộng khoảng 1,5 mm',g:'Mỗi trứng cá là một tế bào. Đây là một trong số ít tế bào <b>mắt thường thấy được</b>.',ve(){e(0,0,49,49,0,'rgba(255,214,130,.75)','#b5781e',1.4);e(0,3,38,38,0,'#f7a93b','#c77a1a',1);e(0,-31,15,7,0,'#fde9bd','#c77a1a',1);e(-16,-8,9,12,.5,'rgba(255,255,255,.55)');for(const[x,y]of[[14,14],[4,24],[-12,20],[18,0]])e(x,y,3.4,3.4,0,'#ffd086')}},
 {n:'Tế bào má người',s:6e-5,d:1,k:'rộng khoảng 0,06 mm',g:'Cần khoảng 17 tế bào xếp hàng mới dài 1 mm, nên phải nhìn qua <b>kính hiển vi quang học</b>.',ve(){than('M-46,-8C-42,-30 -20,-32 -8,-42C10,-48 24,-34 38,-28C52,-14 46,4 44,18C36,34 18,32 6,42C-12,48 -28,36 -38,26C-50,14 -50,4 -46,-8Z','#f6d7dd','#a8566a',()=>{for(let i=0;i<60;i++)e(Math.sin(i*12.9)*42,Math.cos(i*7.7)*38,.8,.8,0,'#d694a4')},1.4);e(3,-2,10,8.6,.2,'#8c5bb5','#543078',1.2);e(0,-4,3,2.4,0,'#b692d6')}},
 {n:'Hồng cầu người',s:7.5e-6,d:1,k:'rộng khoảng 0,0075 mm',g:'Tế bào máu đỏ này nhỏ hơn tế bào má khoảng 8 lần. Cần <b>kính hiển vi quang học</b>.',ve(){e(0,0,49,47,0,'#e2574c','#8f1616',1.6);e(0,0,28,26,0,'#f08a80');e(2,2,20,18,0,'#f4a299');e(-22,-24,10,5,-.8,'rgba(255,255,255,.4)')}},
 {n:'Vi khuẩn',s:2e-6,d:1,k:'dài khoảng 0,002 mm',g:'Cả cơ thể chỉ là một tế bào. Nhìn qua <b>kính hiển vi quang học</b> ở độ phóng to lớn mới thấy.',ve(){g.scale(1.5,1.5);p('M-16,-12L16,-12C37,-12 37,12 16,12L-16,12C-37,12 -37,-12 -16,-12Z','#f0b66e','#8f4a12',1.8);p('M-16,-8.6L16,-8.6C30,-8.6 30,8.6 16,8.6L-16,8.6C-30,8.6 -30,-8.6 -16,-8.6Z','#fde7c4','#c97a30',.9);line(SVat.cong([[-12,1],[-6,-5],[0,4],[6,-5],[12,3],[4,5],[-6,5],[-12,1]]),'#7c3aed',1.5)}},
 {n:'Virus cúm',s:1e-7,d:2,k:'rộng khoảng 0,0001 mm',g:'Phải dùng <b>kính hiển vi điện tử</b>. Virus chưa có cấu tạo tế bào.',ve(){g.scale(1.16,1.16);SVat.H.virus()}}];
const DC=['Mắt thường','Kính hiển vi quang học','Kính hiển vi điện tử'],DM=['#15803d','#1d4ed8','#7c3aed'],DN=['#e9f7ec','#e8effd','#f2eafe'];
const CAP=[{v:4,n:20,o:[2,20,200],t:'một vi khuẩn'},{v:3,n:75,o:[8,75,750],t:'một hồng cầu'},{v:2,n:600,o:[6,60,600],t:'một tế bào má'}];
let SS=Q.get('che-do')==='so-sanh',i0=+(Q.get('i')||0),cap=+(Q.get('v')||0),tl=+(Q.get('tl')||-1),hits=[];
let F=2.6;const muc=i=>Math.log10(VAT[i].s*F);let zMax=muc(0),zMin=muc(5),z=muc(i0),zt=z;
const mm=m=>{const v=m*1000;return v>=10?vn(v/10,v>=100?0:v%10<.05?0:1)+' cm':vn(v,v>=1?(v%1<.05?0:1):Math.min(6,Math.ceil(-Math.log10(v)-1e-6)))+' mm'};
const ms=seg('',[['a','Phóng to dần'],['b','Xếp hàng so sánh']],SS?'b':'a',v=>{SS=v==='b';hien()});
const rz=range('Phóng to',0,1,.001,(zMax-z)/(zMax-zMin),()=>'',v=>{z=zt=lerp(zMax,zMin,v)}),bt=button('To hơn',()=>di(-1)),bn=button('Nhỏ hơn',()=>di(1),true);
nhNua(130,rz);const sc=seg('So virus cúm với',CAP.map((c,i)=>[i,VAT[c.v].n.replace(' người','')]),cap,v=>{cap=v;tl=-1;dap()});let sd=null;
function dap(){if(sd)sd.box.remove();sd=seg('Em đoán cần bao nhiêu virus?',CAP[cap].o.map((v,i)=>[i,vn(v,0)]),tl,v=>tl=v);nhHien(SS,sd)}
const gan=()=>{let b=0,m=9;VAT.forEach((v,i)=>{const d=Math.abs(muc(i)-zt);if(d<m){m=d;b=i}});return b};
function di(d){zt=muc(clamp(gan()+d,0,5))}
function hien(){nhHien(!SS,rz);bt.style.display=bn.style.display=SS?'none':'';nhHien(SS,sc,sd)}
dap();hien();SVat.bam(()=>hits);
function ve(i,x,y,s){g.save();g.translate(x,y);g.scale(s/100,s/100);g.lineJoin=g.lineCap='round';VAT[i].ve();g.restore()}
function icon(d,x,y,s){g.save();g.translate(x,y);g.scale(s/20,s/20);g.lineCap=g.lineJoin='round';const c=DM[d];if(d===0){p('M-10,0C-5,-8 5,-8 10,0C5,8 -5,8 -10,0Z','#fff',c,1.8);e(0,0,3.4,3.4,0,c)}else if(d===1){p('M-7,10L8,10M-1,6L7,6M5,10C10,4 8,-4 1,-5',0,c,2.2);g.rotate(.45);box(-5,-10,5,13,1.5,c);box(-4,4,3,3,.5,c)}else{box(-4,-10,8,14,1.5,c);box(-8,4,16,6,1.5,'#fff',c,1.8);line([[-7,-5],[7,-5]],c,2)}g.restore()}
start((W,H,dt,ui)=>{const w=W>560;hits=[];
 if(SS){const c=CAP[cap],v=VAT[c.v],ok=tl>=0,S=Math.min(W-28,H*(w?.9:.74)/(c.v===4?.46:1),w?560:W-28),top=c.v===4?H*.36:Math.min(H*.46,S*.5+8),x0=(W-S)/2;box(1,1,W-2,H-2,10,c.v===4?DN[1]:DN[1],'#c7d2e5',1.2);
  const s2=Math.min(S,(H-96)*(c.v===4?2.1:1)),xa=W/2-s2/2,hh=s2*(c.v===4?.36:1),yc=20+hh/2+(H-96-hh)/2;ve(c.v,W/2,yc,s2);T(v.n,W/2,yc-hh/2-(c.v===4?18:-hh*.22),{s:16,w:700,halo:true});
  const yr=H-46,d=s2/c.n;line([[xa,yc+(c.v===4?hh*.4:0)],[xa,yr+12]],'#94a3b8',1.2,[4,4]);line([[xa+s2,yc+(c.v===4?hh*.4:0)],[xa+s2,yr+12]],'#94a3b8',1.2,[4,4]);
  if(ok){for(let i=0;i<c.n;i++){const x=xa+d*(i+.5);if(d>6)ve(5,x,yr,d*.98);else e(x,yr,Math.max(.45,d*.42),Math.max(1,d*.42),0,'#c22e26')}T(`${vn(c.n,0)} virus cúm xếp hàng dài bằng ${c.t}`,W/2,H-17,{s:15,w:650,c:'#8f1616'})}
  else{const r=Math.max(d,1.4);e(xa+r/2,yr,r/2,r/2,0,'#c22e26');T(d<5?'Một virus cúm là chấm đỏ bé xíu này':'Một virus cúm',xa+r+8,yr,{s:14,a:'left',w:600,c:'#8f1616',halo:true})}
  say(!ok?`<p>Hàng virus cúm phải dài bao nhiêu con mới bằng <b>${c.t}</b>? Đoán một số rồi xem hình vẽ đúng tỉ lệ.</p>`:c.o[tl]===c.n?`<p><span class="ok">Đúng.</span> Virus nhỏ hơn ${c.t.replace('một ','')} khoảng <b>${vn(c.n,0)} lần</b>. Nhỏ như vậy thì phải dùng kính hiển vi điện tử mới thấy.</p>`:`<p><span class="no">Chưa đúng.</span> Nhìn hàng chấm đỏ: cần tới <b>${vn(c.n,0)}</b> virus mới dài bằng ${c.t}.</p>`);return}
 const ch=w?88:104,sh=H-ch-10,F2=Math.max(2.3,W/(sh*.7));if(Math.abs(F2-F)>.01){const k=gan();F=F2;zMax=muc(0);zMin=muc(5);z=zt=muc(k)}
 z+=(zt-z)*Math.min(1,ui*3.2);if(Math.abs(z-zt)<.002)z=zt;if(document.activeElement!==rz||z!==zt)rz.value=(zMax-z)/(zMax-zMin);
 const V=10**z,px=W/V,k=gan(),D=V>=2e-4?0:V>=5e-7?1:2;rz.closest('.f').lab.textContent='Khung rộng: '+mm(V);
 g.save();g.beginPath();g.roundRect(1,1,W-2,sh,10);g.clip();g.fillStyle=DN[D];g.fillRect(0,0,W,sh);const ym=sh*.52;
 for(let i=0;i<6;i++){const s=VAT[i].s*px,x=VAT[i].s*px*F/2;if(s<.8||x-s/2>W)continue;const s1=s,yy=ym;ve(i,x,yy,s1);const hh=i===4?.36:1,y=yy-s1*hh/2-13;if(s>=26&&x-s*.2<W-40)T(VAT[i].n,clamp(x,62,W-70),Math.max(w?22:40,y),{s:15,w:650,halo:true})}
 const q=10**Math.floor(Math.log10(V*.28)),b=[5,2,1].map(t=>t*q).find(t=>t<=V*.28);line([[14,sh-14],[14+b*px,sh-14]],K.ink,3);line([[14,sh-19],[14,sh-9]],K.ink,2);line([[14+b*px,sh-19],[14+b*px,sh-9]],K.ink,2);T(mm(b),Math.max(38,14+b*px/2),sh-28,{s:13,w:650,halo:true});
 icon(D,22,21,20);T('Nhìn bằng: '+DC[D].toLowerCase(),40,21,{s:14,a:'left',w:700,c:DM[D],halo:true});g.restore();box(1,1,W-2,sh,10,0,DM[D],2);
 const cw=(W-2)/6,y=sh+8;VAT.forEach((v,i)=>{const x=1+cw*(i+.5),on=i===k;box(x-cw/2+2,y,cw-4,ch,8,on?DN[v.d]:'#fff',on?DM[v.d]:'#d5dbe5',on?2.4:1.2);ve(i,x,y+25,i===4?44:36);SVat.chu(v.n,x,y+(w?56:55),cw-8,{s:12,w:on?700:500,min:w?12:11});if(w)T(v.k.replace(/^\S+ khoảng /,''),x,y+76,{s:12,c:K.mut});hits.push({x,y:y+ch/2,w:cw-4,h:ch,on:()=>zt=muc(i)})});
 bt.disabled=k===0;bn.disabled=k===5;const v=VAT[k];
 say(`<p><b>${v.n}</b> ${v.k}. ${v.g}${k===0?' Bấm <b>Nhỏ hơn</b> để phóng to dần.':''}</p>`)
},{noPause:true});
