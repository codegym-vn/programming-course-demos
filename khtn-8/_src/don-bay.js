/*{"title":"Đòn bẩy","height":530,"out":66,"label":"Đòn bẩy trong đời sống: bẩy đá, bập bênh, xe cút kít, đũa và cánh tay, có điểm tựa và hai lực"}*/
// ?che-do=da|bap-benh|xe|dua|tay ; x=vị trí (cm) ; loai=1|2L|2K ; tinh=1. Bỏ qua trọng lượng của đòn bẩy.
// F1: lực của vật; tinh(x) = [d1, d2] cm; Fm: lực lớn nhất để chọn tỉ lệ mũi tên
const DB={da:{t:'Bẩy hòn đá',l:'1',F1:600,s:['Điểm tựa cách đá',20,100,10,80],d:x=>[x,200-x],dich:150,Fm:600,ai:'Tay ấn'},
 'bap-benh':{t:'Bập bênh',l:'1',F1:400,s:['Em ngồi cách trục',100,200,10,120],d:x=>[100,x],dich:200,Fm:420,ai:'Em ngồi ép'},
 xe:{t:'Xe cút kít',l:'2L',F1:500,s:['Hàng cách trục bánh',30,90,10,80],d:x=>[x,150],dich:150,Fm:500,ai:'Tay nâng'},
 dua:{t:'Đũa',l:'2K',F1:1,s:['Ngón tay cách đuôi đũa',6,12,1,8],d:x=>[20,x],Fm:3.4,ai:'Ngón tay ấn'},
 tay:{t:'Cánh tay',l:'2K',F1:20,s:['Túi treo cách khuỷu',8,32,4,32],d:x=>[x,4],Fm:160,ai:'Cơ kéo'}};
const LO={'1':'Loại 1','2L':'Loại 2, lợi về lực','2K':'Loại 2, không lợi về lực'},VS={'1':'điểm tựa O nằm giữa hai lực','2L':'O ở ngoài hai lực và tay đặt lực xa O hơn vật','2K':'O ở ngoài hai lực, còn lực kéo hoặc ấn đặt gần O hơn vật'};
let hien=true,m=DB[Q.get('che-do')]?Q.get('che-do'):'da',lo=Q.get('loai')||'',tt=0;const X={},rs={};for(const k in DB)X[k]=DB[k].s[4];if(Q.has('x'))X[m]=+Q.get('x');
const lucCan=(k,x)=>{const[a,b]=DB[k].d(x);return DB[k].F1*a/b};
select('Đòn bẩy',Object.entries(DB).map(([k,v])=>[k,v.t]),m,v=>{m=v;lo='';sL.value='';doi()});const sL=select('Em xếp vào loại nào?',[['','Chọn loại'],...Object.entries(LO)],lo,v=>{lo=v;hien=true});
for(const k in DB){const[t,a,b,c]=DB[k].s;rs[k]=range(t,a,b,c,X[k],v=>v+' cm',v=>{X[k]=v;hien=false})}function doi(){for(const k in DB)nhHien(k===m,rs[k])}doi();
let hs=[];drags(()=>hs);const DA='#f2c9a1',VD='#a5673f',CV=K.org,CT=K.red;
const lucS=f=>f<10?vn(f,1)+' N':Math.round(f)+' N';
function nem(x,y,s,len){// nắm tay tại (x,y); len = 1: cánh tay đi lên, −1: đi xuống
  line([[x+2,y-len*12*s],[x+12*s,y-len*52*s]],DA,12*s);line([[x+11*s,y-len*46*s],[x+17*s,y-len*70*s]],'#2563eb',17*s);box(x-15*s,y-9*s,30*s,18*s,7*s,DA,VD,1.3);for(const k of[-7,0,7])line([[x+k*s,y-6*s],[x+k*s,y+5*s]],VD,1)}
function tua(x,y,h){V3.poly([[x,y],[x-h*.6,y+h],[x+h*.6,y+h]],'#94a3b8','#334155',1.5)}
function diem(x,y){ball(x,y,6,'#fff','','',K.ink);T('O',x,y+(m==='tay'?20:19),{s:16,min:14,w:700,halo:true})}
function kich(xo,x1,x2,y,cung){const[d1,d2]=DB[m].d(X[m]),f=(x,d,t,c,yy)=>{for(const a of[xo,x])line([[a,yy-5],[a,yy+5]],c,1.6);line([[xo,yy],[x,yy]],c,2);const tx=(xo+x)/2;Math.abs(x-xo)>70?T(`${t}${d} cm`,tx,yy,{s:13,min:12,w:650,c,halo:true}):T(`${t}${d} cm`,x+(x>xo?8:-8),yy,{a:x>xo?'left':'right',s:13,min:12,w:650,c,halo:true})};f(x1,d1,'',CV,cung?y:y+10);f(x2,d2,'',CT,cung?y+20:y+10)}
// đá: thanh ngang, hòn đá ở đầu trái
const VE={da(W,H,th,k){const w=W>560,L=Math.min(W*.74,560),x0=(W-L)/2-(w?6:-6),yd=H-62,y=yd-(w?82:58),xo=x0+L*X.da/200,s=w?1.3:.9;line([[4,yd],[W-4,yd]],'#8b6b45',4);tua(xo,y+4,yd-y-4);g.save();g.translate(xo,y);g.rotate(-th);g.translate(-xo,-y);
    const R=36*s,hx=x0+10*s,hy=y-5-R*.78;g.beginPath();[[-1,.2],[-.8,-.55],[-.2,-.95],[.55,-.75],[1,-.1],[.85,.78],[-.8,.78]].forEach(([a,b],i)=>i?g.lineTo(hx+a*R,hy+b*R):g.moveTo(hx+a*R,hy+b*R));g.closePath();g.fillStyle='#9ca3af';g.fill();g.strokeStyle='#374151';g.lineWidth=2;g.lineJoin='round';g.stroke();line([[hx-R*.5,hy-R*.4],[hx-R*.05,hy-R*.55],[hx+R*.2,hy-R*.2]],'#6b7280',2);
    box(x0-30*s,y-5,L+30*s+18,10,4,'#c98a4b','#6b3f14',1.5);nem(x0+L,y-13,s,1);const a=k*DB.da.F1,b=k*lucCan('da',X.da);arrow(hx,y,hx,y+a*.9,CV,4);arrow(x0+L-24*s,y-8-b,x0+L-24*s,y-6,CT,4);g.restore();diem(xo,y);return{o:xo,a:hx,b:x0+L,A:[hx+R+8,hy-R*.3,'left'],B:[x0+L-34*s,y-12-Math.max(16,b*.6),'right'],kx:v=>(v-x0)/L*200,tx:[xo,y+25]}},
  'bap-benh'(W,H,th,k){const w=W>560,u=Math.min(W*.2,132)/100,xo=W/2,yd=H-58,y=yd-(w?84:60),x=X['bap-benh'],xa=xo-100*u,xb=xo+x*u,s=w?1.4:.95,F=lucCan('bap-benh',x);line([[4,yd],[W-4,yd]],'#6aa77a',4);tua(xo,y+4,yd-y-4);g.save();g.translate(xo,y);g.rotate(th);g.translate(-xo,-y);box(xo-212*u,y-5,424*u,10,4,'#f59e0b','#92400e',1.5);ngoi(xa,y-5,s*1.1,'#3b82f6',1);ngoi(xb,y-5,s*(.72+F/1300),'#f472b6',-1);arrow(xa,y,xa,y+k*400,CV,4);arrow(xb,y,xb,y+k*F,CT,4);g.restore();diem(xo,y);return{o:xo,a:xa,b:xb,A:[xa,y-88*s,'center'],B:[Math.min(xb,W-24),y-84*s,'center'],kx:v=>(v-xo)/u,tx:[xb,y-25]}},
  xe(W,H,th,k){const w=W>560,u=Math.min(W*.66,480)/150,xo=W*(w?.2:.16),yd=H-64,r=w?42:27,yo=yd-r,x=X.xe,xh=xo+150*u,s=w?1.25:.82,F=lucCan('xe',x);line([[4,yd],[W-4,yd]],'#8b6b45',4);const q=Math.abs(th)*.7;g.save();g.translate(xo,yo);g.rotate(-q);g.translate(-xo,-yo);
    const yh=yo-r*.9,Y=v=>lerp(yo,yh,v/150);line([[xo+118*u,Y(118)],[xo+108*u,yd-3]],'#475569',5);V3.poly([[xo+12*u,Y(12)-34*s],[xo+112*u,Y(112)-30*s],[xo+98*u,Y(98)],[xo+30*u,Y(30)]],'#dc4a3a','#7f1d1d',2);
    const hx=xo+x*u;for(const[a,b]of[[-19,0],[19,0],[0,-25]]){g.beginPath();g.ellipse(hx+a*s,Y(x)-46*s+b*s,20*s,14*s,0,0,TAU);g.fillStyle='#e7d3a8';g.fill();g.strokeStyle='#8a6a35';g.lineWidth=1.5;g.stroke()}line([[xo,yo],[xh+10,Y(156)]],'#92602c',8*s);nem(xh,Y(150)-2,s,1);arrow(hx,Y(x),hx,Y(x)+k*500,CV,4);const ax=xh+30*s;arrow(ax,Y(150)+6,ax,Y(150)+6-k*F,CT,4);g.restore();ball(xo,yo,r,'#1f2937');ball(xo,yo,r*.62,'#cbd5e1');for(let i=0;i<3;i++)line([[xo-Math.cos(i*1.05)*r*.6,yo-Math.sin(i*1.05)*r*.6],[xo+Math.cos(i*1.05)*r*.6,yo+Math.sin(i*1.05)*r*.6]],'#64748b',2);ball(xo,yo,6,'#fff','','',K.ink);T('O',xo,yo-r-12,{s:16,min:14,w:700,halo:true});return{o:xo,a:hx,b:xh,A:[hx,Y(x)-100*s,'center'],B:[xh-(w?2:-30),yh-92*s,w?'center':'right'],kx:v=>(v-xo)/u,tx:[hx,Y(x)-50*s],cung:1}},
  dua(W,H,th,k){const w=W>560,u=Math.min(W*.74,540)/20,xo=W*(w?.12:.13),y=H*.46,x=X.dua,xt=xo+20*u,xb=xo+x*u,s=w?1:.78,F=lucCan('dua',x),q=Math.abs(th)*.9+.0;
    // bàn tay: kẽ ngón cái giữ đuôi đũa, ngón trỏ ấn đũa trên
    g.beginPath();g.moveTo(xo-42*s,y+74*s);g.bezierCurveTo(xo-60*s,y+20*s,xo-50*s,y-20*s,xo-14*s,y-14*s);g.quadraticCurveTo(xo+8*s,y-8*s,xo+12*s,y+14*s);g.quadraticCurveTo(xo+60*s,y+30*s,xo+64*s,y+50*s);g.quadraticCurveTo(xo+40*s,y+66*s,xo+14*s,y+74*s);g.closePath();g.fillStyle=DA;g.fill();g.strokeStyle=VD;g.lineWidth=1.5;g.stroke();
    const c=26*s;box(xt-c*.75,y+2,c*1.5,c,5,'#f3b27a','#9a4a1c',1.5);line([[xt-c*.5,y+c*.5],[xt+c*.5,y+c*.4]],'#c46a33',2.5);V3.poly([[xo-16*s,y+38*s],[xo-16*s,y+46*s],[xt+14,y+c+7],[xt+14,y+c+2]],'#b9803f','#6b3f14',1.2);
    g.save();g.translate(xo,y);g.rotate(-q);g.translate(-xo,-y);V3.poly([[xo-20*s,y-5],[xo-20*s,y+5],[xt+14,y+2],[xt+14,y-3]],'#d9a35f','#6b3f14',1.2);
    const p1=[xo-12*s,y-34*s],p2=[xb-28*s,y-44*s],p3=[xb-4*s,y-13*s],pm=[lerp(p1[0],p2[0],.45),lerp(p1[1],p2[1],.45)];for(const[c,e]of[[VD,3],[DA,0]]){line([[xo-28*s,y+26*s],p1],c,42*s+e);line([p1,pm],c,30*s+e);line([pm,p2,p3],c,21*s+e)}line([[p2[0]-5*s,p2[1]-5*s],[p2[0]+2*s,p2[1]+6*s]],VD,1);
g.beginPath();g.ellipse(xb-2*s,y-19*s,6*s,8*s,-.6,0,TAU);g.fillStyle='#fde4d3';g.fill();
    arrow(xb+20*s,y-8-k*F,xb+20*s,y-6,CT,4);arrow(xt,y+2,xt,y-3-k*1,CV,4);g.restore();diem(xo,y);return{o:xo,a:xt,b:xb,A:[xt-(w?0:10),y-k-22,'center'],B:[xb+20*s,y-20-k*F,'center'],kx:v=>(v-xo)/u,tx:[xb,y-20],cung:1}},
  tay(W,H,th,k){const w=W>560,u=Math.min(W*.66,400)/36,xo=W*(w?.3:.2),y=H*.52,x=X.tay,xt=xo+x*u,xb=xo+4*u,F=lucCan('tay',x),r=w?25:19,top=8;
    const da=(p,l)=>{line(p,VD,l+3);line(p,DA,l)};da([[xo,top+r],[xo,y],[xo+30*u,y]],r*2);line([[xo+30*u,y]],DA,r);box(xo+29*u,y-r*.95,5.5*u,r*1.8,r*.6,DA,VD,1.4);for(const i of[.1,.5])line([[xo+32*u,y-r*.55+i*r],[xo+34.3*u,y-r*.55+i*r]],VD,1.1);g.fillStyle='#2563eb';g.fillRect(xo-r-4,0,2*r+8,Math.max(16,H*.07));
    // xương và cơ
    line([[xo-r*.3,top+14],[xo-r*.1,y-4]],'#c9b78d',11);line([[xo-r*.3,top+14],[xo-r*.1,y-4]],'#f5efdc',8);line([[xo,y+2],[xo+29*u,y+2]],'#c9b78d',10);line([[xo,y+2],[xo+29*u,y+2]],'#f5efdc',7);
    const ym=lerp(top,y,.5),b=r*.42+F/160*r*.22;g.beginPath();g.moveTo(xo+r*.2,H*.07);g.quadraticCurveTo(xo+r*.4+b*1.9,ym,xb,y-1);g.quadraticCurveTo(xo-b*.2+r*.1,ym,xo+r*.2,H*.07);g.fillStyle='#dc5a50';g.fill();g.strokeStyle='#991b1b';g.lineWidth=1.4;g.stroke();T('cơ',xo+r*.55,ym,{s:13,min:11,w:700,c:'#fff'});
    // túi
    const yt=y+r,z=w?1:.78;line([[xt-11*z,yt+32*z],[xt-7*z,yt-r*2-2],[xt+7*z,yt-r*2-2],[xt+11*z,yt+32*z]],'#92400e',3);box(xt-21*z,yt+28*z,42*z,38*z,6,'#f59e0b','#92400e',1.6);
    arrow(xt,y,xt,y+k*20+10,CV,4);const ax=xb;arrow(ax,y-2,ax,y-2-k*F,CT,4);ball(ax,y-2,3,CT);diem(xo,y);return{o:xo,a:xt,b:xb,A:[xt+(x>26?-28:28)*z,yt+48*z,x>26?'right':'left'],B:[ax+12,y-Math.max(r+18,k*F*.6),'left'],kx:v=>(v-xo)/u,tx:[xt,yt+46*z],cung:1}}};
function ngoi(x,y,s,ao,dir){line([[x,y-5*s],[x+dir*17*s,y-6*s],[x+dir*19*s,y+13*s]],'#334155',8*s);line([[x+dir*18*s,y+14*s],[x+dir*25*s,y+14*s]],'#1f2937',4.5*s);box(x-8*s,y-39*s,16*s,38*s,7*s,ao,'rgba(31,41,55,.5)',1);line([[x,y-31*s],[x+dir*11*s,y-20*s],[x+dir*23*s,y-21*s]],DA,5*s);ball(x+dir*s,y-50*s,10.5*s,DA);g.beginPath();g.arc(x,y-52*s,11*s,Math.PI*(dir>0?.85:.95),Math.PI*(dir>0?2.02:2.15));g.fillStyle='#3b2a20';g.fill();ball(x+dir*6*s,y-50*s,1.2*s,K.ink);line([[x+dir*25*s,y+s],[x+dir*25*s,y-21*s]],'#475569',3*s)}
start((W,H,_,dt)=>{const w=W>560,c=DB[m],F=lucCan(m,X[m]);if(running&&!Q.has('tinh'))tt+=dt;const th=.035*Math.sin(tt*1.7),r=VE[m](W,H,th,(w?74:52)/c.Fm);
  kich(r.o,r.a,r.b,H-30,r.cung);T(lucS(c.F1),r.A[0],r.A[1],{a:r.A[2],s:17,min:14,w:700,c:CV,halo:true});T((w&&m!=='bap-benh'?c.ai+' ':'')+lucS(F),r.B[0],r.B[1],{a:r.B[2],s:17,min:14,w:700,c:CT,halo:true});
  const[,a,b,st]=c.s;hs=[{x:r.tx[0],y:r.tx[1],r:32,on:v=>{X[m]=clamp(Math.round(r.kx(v)/st)*st,a,b);rs[m].put(X[m]);hien=false}}];
  const loi=F<c.F1-1e-6,bang=Math.abs(F-c.F1)<1e-6,l1=lo&&hien?(lo===c.l?`<span class="ok">Đúng, ${LO[c.l].toLowerCase()}</span>: ${VS[c.l]}. `:`<span class="no">Chưa đúng.</span> Xem O nằm giữa hay nằm ngoài hai lực${c.l!=='1'?', lực nào gần O hơn':''}. `):'';
  const l2=m==='da'?(F<=c.dich?'<span class="ok">Lợi về lực!</span> Điểm tựa gần đá nên tay chỉ cần ấn nhẹ.':`Tay ấn xuống thì đá được nâng lên. <b>Thử thách:</b> nâng đá bằng lực không quá 150 N.`)
   :m==='bap-benh'?(F<=c.dich?'<span class="ok">Em 200 N giữ được anh 400 N!</span> Em ngồi xa trục gấp đôi anh.':`Ở chỗ này em phải ép ${lucS(F)} mới cân bằng. Nếu em chỉ nặng 200 N thì ngồi ở đâu?`)
   :m==='xe'?(F<=c.dich?'<span class="ok">Nhẹ tay hơn nhiều!</span> Hàng gần trục bánh nên lực nâng nhỏ.':'<b>Thử thách:</b> xếp hàng vào đâu để nâng tay cầm bằng lực không quá 150 N?')
   :m==='dua'?'Ngón tay phải ấn mạnh hơn lực gắp, đổi lại đầu đũa di chuyển nhiều. Dời ngón tay ra xa đuôi đũa xem sao.':X.tay<=12?'Túi gần khuỷu nên cơ đỡ phải kéo mạnh.':`Túi chỉ ${c.F1} N mà cơ phải kéo ${lucS(F)}, vì cơ bám rất gần khuỷu. Treo túi ở đâu cho đỡ mỏi?`;
  say('<p>'+(l1||l2)+'</p>')},{noPause:true});
