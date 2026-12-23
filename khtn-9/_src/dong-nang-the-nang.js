/*{"title":"Động năng, thế năng và tác dụng của chúng","height":560,"out":66,"label":"Xe đẩy đâm vào khối gỗ trên ray hoặc quả nặng rơi xuống hố cát, kèm bảng số liệu các lần thử"}*/
// Chế độ: ?che-do=xe (động năng) | cat (thế năng). Tham số chụp: m, v, h, t = số giây đã chạy
// Đơn giản hoá: toàn bộ động năng của xe dùng để đẩy khối gỗ (lực cản 5 N); toàn bộ thế năng dùng để lún cát (lực cản 250 N). P = 10m.
const FG=5,FC=250,XA=.7,g0=10;let cd=Q.get('che-do')==='cat'?'cat':'xe',m=0,v=1,h=.5,t=-1,tg=0;
const MD={xe:{m:1,nl:(m,v)=>m*v*v/2,xa:e=>e/FG*100},cat:{m:.5,nl:(m,h)=>g0*m*h,xa:e=>e/FC*100}};
let B={xe:[[1,1]],cat:[[.5,.5]]},moi=false;
const w0=()=>cd==='xe'?v:h,E=()=>MD[cd].nl(m,w0()),xa=()=>MD[cd].xa(E()),dich=()=>4*MD[cd].xa(MD[cd].nl(...B[cd][0]));
const sg=seg('Thí nghiệm',[['xe','Xe đâm khối gỗ'],['cat','Quả nặng rơi']],cd,k=>{cd=k;doi()});
const nut=button('Phóng xe',()=>{t=0;moi=false},true);
const dat=()=>{t=-1;moi=false},r1=range('Khối lượng',.5,2,.5,1,x=>vn(x,1)+' kg',x=>{m=x;dat()}),r2=range('Khối lượng',.2,1,.1,.5,x=>vn(x,1)+' kg',x=>{m=x;dat()}),
 r3=range('Tốc độ xe',.5,3,.5,v,x=>vn(x,1)+' m/s',x=>{v=x;dat()}),r4=range('Độ cao thả',.2,2,.1,h,x=>vn(x,1)+' m',x=>{h=x;dat()});nhNua(130,r1,r2,r3,r4);
function doi(){const x=cd==='xe';nhHien(x,r1,r3);nhHien(!x,r2,r4);nut.textContent=x?'Phóng xe':'Thả quả nặng';m=+(x?r1:r2).value;dat()}doi();
if(Q.has('m')){m=+Q.get('m');(cd==='xe'?r1:r2).put(m)}if(Q.has('v'))r3.put(v=+Q.get('v'));if(Q.has('h'))r4.put(h=+Q.get('h'));if(Q.has('t')){t=+Q.get('t')}
function xong(){if(moi)return;moi=true;const b=B[cd];b.push([m,w0()]);if(b.length>5)b.splice(1,1)}
function go(x,y,w,hh){box(x,y,w,hh,3,'#d9a066','#7c4a1d',1.8);for(let i=1;i<4;i++){g.beginPath();g.moveTo(x+3,y+hh*i/4);g.bezierCurveTo(x+w*.35,y+hh*(i/4-.1),x+w*.6,y+hh*(i/4+.1),x+w-3,y+hh*i/4);g.strokeStyle='#b57a3f';g.lineWidth=1.2;g.stroke()}}
function xe(x,y,k){const w=78*k;box(x-w,y-25*k,w,14*k,3,'#3b82f6','#1e3a8a',1.6);const n=m/.5;for(let i=0;i<n;i++)box(x-w*.5-19*k,y-(34+i*9)*k,38*k,9*k,2,'#94a3b8','#334155',1.3);
  for(const q of[-.22,-.78]){ball(x+w*q,y-8*k,8*k,'#334155');ball(x+w*q,y-8*k,3*k,'#cbd5e1')}box(x-3*k,y-23*k,5*k,10*k,2,'#f59e0b','#92400e',1)}
start((W,H,dt)=>{const wd=W>560;if(t>=0&&!moi&&!Q.has('t'))t+=dt;
  const rh=wd?25:22,bh=rh*4,X=cd==='xe',e=E(),s=xa();
  if(X){const gy=H-bh-(wd?58:52),kx=(W-(wd?220:130))/2.9,k=wd?1.35:.62,x0=(wd?136:74)+XA*kx,M=u=>x0+u*kx,a=FG/m;let f=-XA,vt=0,ok=false;
    if(t>=0){const t1=XA/v,q=t-t1;if(q<0){f=-XA+v*t;vt=v}else{const T1=v/a;f=q>=T1?s/100:v*q-a*q*q/2;vt=Math.max(0,v-a*q);if(q>=T1){ok=true;xong()}}}
    // bệ phóng lò xo, ray, thước
    const bx=M(-XA)-78*k,ch=bx-(wd?18:8);box(ch-9,gy-34*k,9,34*k,2,'#64748b','#334155',1.4);const lx=t<0?bx-1:ch+ (wd?16:7);spring(ch,gy-18*k,lx,gy-18*k,6*k,5,'#475569',2);
    box(6,gy,W-12,7,2,'#cbd5e1','#64748b',1.4);
    for(let u=0;u<=200;u+=10){const x=M(u/100),l=u%50?5:10;line([[x,gy+8],[x,gy+8+l]],K.line,1.2);if(u%50===0)T(u+(u===200?' cm':''),x,gy+26,{s:13,min:11,c:K.mut})}
    const d=dich()/100,c0=B.xe[0],s0=MD.xe.xa(MD.xe.nl(...c0))/100;
    for(const[u,n,c]of[[s0,'lần 1',K.mut],[d,'đích: gấp 4 lần',K.green]]){const q=(wd?132:80)-(u===d?0:16)+(wd&&u===d?10:0);line([[M(u),gy],[M(u),gy-q]],c,1.8,[5,4]);T(n,M(u)+(u===d||wd?0:0),gy-q-10,{s:13,min:12,w:650,c,halo:true})}
    const b=Math.max(0,f);go(M(b)+2,gy-42*k,40*k,42*k);xe(M(f),gy,k);
    if(vt>0)vec(M(f)-39*k,gy-(38+m*18)*k-6,vt*(wd?24:13),0,K.blue,'v');
    if(b>0)T(vn(b*100,0)+' cm',M(b)+22*k,gy-42*k-12,{s:15,w:700,halo:true});
  }else{// cột thước, quả nặng, hố cát (bề sâu vẽ phóng to)
    const sh=H-bh-12,cs=wd?Math.min(96,sh*.36):Math.min(80,sh*.38),gy=sh-cs,top=24,km=(gy-top-14)/2,cx=W*.46,R=(wd?11:8)*Math.cbrt(m/.5),Y=u=>gy-u*km,kc=(cs-16)/11,td=Math.sqrt(2*h/g0);
    let y=Y(h),lun=0,v1=0;if(t>=0){if(t<td){y=Y(h-g0*t*t/2);v1=g0*t}else{const q=clamp((t-td)/.22,0,1);lun=s*(1-(1-q)*(1-q));y=gy+lun*kc;if(q>=1)xong()}}
    const bw=Math.min(W*.62,320),bx=cx-bw/2;
    box(bx,gy,bw,cs-6,4,'#ecd3a0');const r=rng(5);for(let i=0;i<150;i++){g.fillStyle=i%3?'#cfa865':'#b98f4e';g.fillRect(bx+4+r()*(bw-8),gy+4+r()*(cs-16),2,2)}
    if(lun>0){g.beginPath();g.moveTo(cx-R-5-lun,gy-.5);g.quadraticCurveTo(cx-R,gy+3,cx-R,y-R);g.arc(cx,y-R,R,Math.PI,0,true);g.quadraticCurveTo(cx+R,gy+3,cx+R+5+lun,gy-.5);g.fillStyle='#fff';g.fill();for(const i of[-1,1]){g.beginPath();g.ellipse(cx+i*(R+9+lun),gy,7+lun*.6,3+lun*.3,0,Math.PI,0);g.fillStyle='#ecd3a0';g.fill()}}
    line([[bx,gy-14],[bx,gy+cs-6],[bx+bw,gy+cs-6],[bx+bw,gy-14]],'#7c4a1d',4);
    // thước đo độ lún
    const d=dich(),d0=MD.cat.xa(MD.cat.nl(...B.cat[0]));for(let i=0;i<=10;i++){const yy=gy+i*kc;line([[bx+bw+3,yy],[bx+bw+(i%5?8:13),yy]],K.line,1.2);if(i%5===0)T(i+(i?' cm':''),bx+bw+17,yy,{a:'left',s:13,min:11,c:K.mut})}
    for(const[u,n,c]of[[d0,'lần 1','#57534e'],[d,'đích: gấp 4 lần',K.green]]){const yy=gy+u*kc;line([[bx+4,yy],[bx+bw-2,yy]],c,1.8,[5,4]);T(n,bx+8,yy+(u===d?10:8),{a:'left',s:13,min:12,w:650,c,halo:'#ecd3a0'})}
    // cột đo độ cao và tay kẹp
    const px=cx-(wd?86:62);box(px-5,top-12,10,gy-top+12,2,'#fef3c7','#92400e',1.3);for(let i=0;i<=20;i+=1){const yy=Y(i/10);line([[px+(i%5?1:-2),yy],[px+5,yy]],'#92400e',1);if(i%10===0)T(i/10+' m',px-10,yy-(i?0:7),{a:'right',s:13,min:11,c:K.mut})}
    if(t<0||lun===0){line([[px+5,Y(h)],[cx-R-8,Y(h)]],'#475569',4);line([[cx-R-8,Y(h)-R*2],[cx-R-8,Y(h)]],'#475569',4);if(t<0)line([[cx-R-8,Y(h)],[cx+R,Y(h)]],'#475569',3)}
    const yb=y-R-(t<0?2:0);if(t<0)arrow(cx+R+22,gy,cx+R+22,Y(h),K.blue,1.8),T('h = '+vn(h,1)+' m',cx+R+30,(gy+Y(h))/2,{a:'left',s:14,w:700,c:K.blue,halo:true});
    if(v1>0)vec(cx,yb+R,0,v1*(wd?9:6),K.org,'v',{ox:0});ball(cx,yb,R,'#64748b','','','#1f2937');ball(cx-R*.3,yb-R*.3,R*.25,'rgba(255,255,255,.55)','','','rgba(0,0,0,0)');
    if(lun>0)T('lún '+vn(lun,1)+' cm',cx+R+14,gy+Math.max(12,lun*kc-6),{a:'left',s:14,w:700,halo:'#ecd3a0'})}
  const CT=X?`= ½·m·v² = ½·${vn(m,1)}·${vn(v,1)}² = ${vn(e,2)} J`:`= P·h = ${vn(g0*m,0)}·${vn(h,1)} = ${vn(e,1)} J`;if(X||wd){const x=X?W/2-(wd?125:105):8,c=X?'#c2410c':K.blue,q=L(X?'W_đ':'W_t',x,X&&wd?30:16,{a:'left',c,s:17});T(CT,x+q+6,X&&wd?30:16,{a:'left',c,s:17,min:13,w:650})}
  const b=B[cd],F=(f,d)=>b.map(q=>vn(f(q),d)),hd=wd?150:104;
  nhBang(2,H-bh-2,W-4,rh,hd,5,[['khối lượng (kg)',K.ink,F(q=>q[0],1)],X?['tốc độ (m/s)',K.ink,F(q=>q[1],1)]:['độ cao (m)',K.ink,F(q=>q[1],1)],[X?'động năng (J)':'thế năng (J)',X?'#c2410c':K.blue,F(q=>MD[cd].nl(...q),2)],[X?'đẩy xa (cm)':'vết lún (cm)',K.green,F(q=>MD[cd].xa(MD[cd].nl(...q)),1)]]);
  const tl=s/dich()*4,g4=Math.abs(tl-4)<.01,x4=Math.abs(tl-Math.round(tl*100)/100)<1e-6;
  say(`<p>${t<0&&!moi?(X?`Lần 1 xe 1 kg chạy 1 m/s. <b>Chỉ đổi một thứ</b> rồi phóng xe, làm sao đẩy khối gỗ tới vạch đích?`:`Lần 1 thả quả nặng 0,5 kg từ 0,5 m. Chọn khối lượng và độ cao để vết lún sâu <b>gấp 4 lần</b>.`)
   :!moi?(X?'Xe có động năng vì đang chuyển động. Chạm khối gỗ, coi như toàn bộ động năng dùng để đẩy khối gỗ đi.':'Quả nặng rơi nhanh dần: thế năng chuyển thành động năng, rồi coi như dùng hết để làm lún cát.')
   :g4?`<span class="ok">Đúng gấp 4 lần!</span> ${X?'Tốc độ gấp đôi thì động năng gấp bốn, vì động năng tỉ lệ với v².':'Thế năng bằng trọng lượng nhân độ cao, nên tăng thứ nào cũng làm tích P·h lớn lên. Tìm thêm một cách khác nhé.'}`
   :tl===1?'Giống hệt lần 1. Đổi một thanh trượt rồi thử lại nhé.':`${X?'Khối gỗ bị đẩy xa':'Vết lún sâu'} gấp <b>${vn(tl,2).replace(/,?0+$/,'')}</b> lần so với lần 1, vì ${X?'động năng':'thế năng'} gấp bấy nhiêu lần. ${X&&m!==1?'Đặt lại 1 kg và thử đổi tốc độ xem.':tl<4?'Cần tăng thêm.':'Giảm bớt một chút.'}`}</p>`)
},{noPause:true});
