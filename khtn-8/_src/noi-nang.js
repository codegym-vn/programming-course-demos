/*{"title":"Nội năng của một vật","height":560,"out":62,"label":"Vật được làm nóng, kính phóng to cho thấy các hạt bên trong chuyển động nhanh lên"}*/
// ?che-do=lam-nong | hai-coc ; vat=dong|nuoc ; nd=20..90 ; a, b = lượng nước hai cốc (g) ; nong=nhiệt độ chung ; tl=a|b|bang ; buoc=1|2
let cd=Q.get('che-do')||'lam-nong',vt=Q.get('vat')||'dong',nd=+(Q.get('nd')||20),lam='',t=0,nong=+(Q.get('nong')||60),a=+(Q.get('a')||100),b=+(Q.get('b')||300),tl=Q.get('tl')||'',bc=+(Q.get('buoc')||1),lan=0,cx0=0;
// tốc độ trung bình (căn quân phương) của hạt: v = căn(3RT/M), m/s; nhiệt dung của vật, J/K
const VT={dong:{ten:'miếng đồng 100 g',M:.0635,C:38,hat:'nguyên tử đồng'},nuoc:{ten:'cốc nước 100 g',M:.018,C:418,hat:'phân tử nước'}},toc=(M,T)=>Math.sqrt(3*8.314*(T+273)/M);
const sg=seg('Chế độ',[['lam-nong','Làm nóng'],['hai-coc','So hai cốc']],cd,v=>{cd=v;ui()}),sv=seg('Vật',[['dong','Đồng'],['nuoc','Nước']],vt,v=>{vt=v;nd=20;lam='';ui()});
const b1=button('',()=>{lam=lam==='dun'?'':'dun';ui()},true),b2=button('Cọ xát',()=>{lam='co';lan=1.6;ui()}),b3=button('Để nguội',()=>{lam=lam==='nguoi'?'':'nguoi';ui()});
const ra=range('Cốc A',100,400,50,a,v=>v+' g',v=>{a=v;tl='';ui()}),rb=range('Cốc B',100,400,50,b,v=>v+' g',v=>{b=v;tl='';ui()}),rn=range('Cả hai cốc',10,90,5,nong,v=>v+' °C',v=>nong=v);for(const r of[ra,rb,rn])r.closest('.f').style.flex='1 1 max(120px,min(150px,20vw))';
const tb=[['a','Cốc A'],['bang','Bằng nhau'],['b','Cốc B']].map(([k,n])=>button(n,()=>{tl=k;ui()})),bt=button('Câu hỏi tiếp',()=>{bc=bc===1?2:1;tl='';ui()},true);
const dap=()=>bc===1?'bang':a===b?'bang':a>b?'a':'b';
function ui(){const l=cd==='lam-nong',d=tl===dap();nhHien(l,sv,b1,b3);nhHien(l&&vt==='dong',b2);nhHien(!l,ra,rb,rn);nhHien(!l&&!d,...tb);nhHien(!l&&d,bt);b1.textContent=lam==='dun'?'Ngừng đun':'Đun'}ui();
// hạt chất lỏng minh hoạ trong cốc
const K1=nhKhi(48,3),K2=nhKhi(48,8),KL=Array.from({length:40},(_,i)=>({x:nhNg(i),y:nhNg(i+60),a:nhNg(i+9)*TAU}));
// phân tử nước: O đỏ, hai H trắng
const h2o=(x,y,r,g0)=>{for(const d of[-.91,.91])ball(x+Math.cos(g0+d)*r*1.02,y+Math.sin(g0+d)*r*1.02,r*.6,'#fff','','','#64748b');ball(x,y,r,'#ef4444','','','#991b1b')};
const thanh=(x,y,w,ten,k,chu,c)=>{T(ten,x,y,{s:14,min:12,a:'left',w:650});T(chu,x+w,y,{s:14,min:12,a:'right',w:700,c});box(x,y+11,w,11,5,'#eef2f7','#cbd5e1',1);if(k>.005)box(x,y+11,Math.max(8,w*clamp(k,0,1)),11,5,c)};
start((W,H,dt,dr)=>{t+=dt;const w=W>560;
  if(cd==='lam-nong'){const V=VT[vt],n0=nd;if(lam==='dun'){nd=Math.min(90,nd+dr*9);if(nd>=90){lam='';ui()}}if(lam==='co'){nd=Math.min(60,nd+dr*4);lan-=dr;if(lan<=0)lam=''}if(lam==='nguoi'){nd=Math.max(20,nd-dr*(3+(nd-20)*.2));if(nd<=20.05){nd=20;lam='';ui()}}
    const k=(nd-20)/70,cw=w?W*.46:W,ch=w?H:H*.5,mx=w?cw*.42:W*.3,yb=ch-(w?16:8),den=w?66:31,yv=yb-den*1.9,vw=w?150:104;
    // giá và vật
    line([[mx-vw*.72,yb],[mx-vw*.62,yv+4]],'#64748b',3);line([[mx+vw*.72,yb],[mx+vw*.62,yv+4]],'#64748b',3);box(mx-vw*.75,yv,vw*1.5,5,2,'#94a3b8','#475569',1);nhDen(mx,yb,den,t,lam==='dun',den*.82);line([[4,yb+1],[cw-8,yb+1]],'#a8a29e',2);
    let yy;if(vt==='dong'){const h=w?58:36;yy=yv-h/2;box(mx-vw/2,yv-h,vw,h,4,'#d08a52','#7c3f12',1.8);line([[mx-vw*.42,yv-h+7],[mx+vw*.42,yv-h+7]],'rgba(255,255,255,.5)',3);box(mx-vw/2,yv-h,vw,h,4,nhMau(.5+k*.5,k*.5));
      if(lam==='co'){const x=mx+Math.sin(t*16)*vw*.24;box(x-vw*.22,yv-h-(w?20:15),vw*.44,w?20:15,5,'#86c5a4','#166534',1.6);T('vải',x,yv-h-(w?10:7),{s:13,min:11,w:650});for(const d of[-1,1])arrow(x+d*vw*.28,yv-h-9,x+d*vw*.42,yv-h-9,K.org,2)}}
    else{const h=w?110:62;yy=yv-h*.4;nhCoc(mx-vw*.42,yv-h,vw*.84,h,.72,nhMau(k*.9,.4))}
    const nh=w?150:86,nx=mx+vw*.62+(w?30:22),ny=yv-nh+14;nhNhietKe(nx,ny,nh,nd/100,w?5.5:4.5);T(vn(nd,0)+' °C',nx,ny-12,{s:18,min:14,w:700,c:K.org,halo:true});
    // kính phóng to
    const Rk=w?Math.min(H*.3,W*.19):Math.min(ch*.39,W*.18),kx=w?cw+Rk+34:W-Rk-8,ky=w?Rk+26:Rk+20;line([[mx+vw*.3,yy],[kx-Rk*.9,ky+Rk*.4]],'#94a3b8',1.5,[5,4]);T(w?V.hat+' (phóng to)':'phóng to',kx,w?11:9,{s:13,min:11,c:K.mut});
    g.save();g.beginPath();g.arc(kx,ky,Rk,0,TAU);g.fillStyle=nhMau(k,.1);g.fill();g.clip();const bd=Rk*(.014+.056*Math.sqrt(clamp(k,0,1))),f=13*(1+k*.9),c=Rk/2.25;
    if(vt==='dong')for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){const q=i*7+j,x=kx+(i+(j&1?.5:0))*c*1.02,y=ky+j*c*.92;ball(x+Math.sin(t*f+q*2.1)*bd,y+Math.cos(t*f*1.13+q*3.7)*bd,c*.36,'#d08a52','','','#7c3f12')}
    else KL.forEach((p,i)=>{const v=.06+.4*k;p.a+=Math.sin(t*3+i)*dt*4;p.x=(p.x+Math.cos(p.a)*v*dt*1.6+1)%1;p.y=(p.y+Math.sin(p.a)*v*dt*1.6+1)%1;h2o(kx+(p.x*2-1)*Rk*1.1,ky+(p.y*2-1)*Rk*1.1,Rk*.075,t*(1+3*k)+i)});
    g.restore();g.beginPath();g.arc(kx,ky,Rk,0,TAU);g.strokeStyle='#475569';g.lineWidth=3.5;g.stroke();
    const bx=w?cw+8:8,bw=W-bx-8,y0=w?ky+Rk+26:ch+16,dy=(H-y0-18)/2.15;thanh(bx,y0,bw,'Nhiệt độ',nd/100,vn(nd,0)+' °C',K.org);thanh(bx,y0+dy,bw,`Tốc độ trung bình của ${w?V.hat:'hạt'}`,(nd+273)/400,vn(toc(V.M,nd),0)+' m/s','#c2410c');thanh(bx,y0+dy*2,bw,'Nội năng tăng thêm',(nd-20)/70,vn(V.C*(nd-20)/1000,1)+' kJ',K.red);
    say(`<p>${lam==='dun'?`Ngọn lửa truyền năng lượng nhiệt cho vật. Các ${V.hat} chuyển động nhanh lên, nội năng tăng.`:lam==='co'?'Cọ xát cũng làm các nguyên tử chuyển động nhanh lên. Không cần lửa mà nội năng vẫn tăng.':lam==='nguoi'?'Vật truyền bớt năng lượng ra xung quanh. Các hạt chậm lại, nội năng giảm.':nd>25?'Vật nóng hơn lúc đầu. Nội năng gồm động năng và thế năng của mọi hạt trong vật.':vt==='dong'?'Làm miếng đồng nóng lên bằng hai cách: <b>Đun</b> và <b>Cọ xát</b>. Xem các nguyên tử thay đổi thế nào.':'Bấm <b>Đun</b> rồi xem các phân tử nước thay đổi thế nào.'}</p>`)}
  else{const d=tl===dap(),bw=w?170:118,hm=w?H-104:H-100,by=w?30:24,v=toc(.018,nong);
    [[a,'A',K1,W*(w?.27:.27)],[b,'B',K2,W*(w?.73:.74)]].forEach(([m,n,Kh,x],j)=>{const k=m/440,Y=nhCoc(x-bw/2,by+12,bw,hm,k,nhMau((nong-10)/90,.3)),h=by+12+hm-Y-8,N=Math.round(m/9);T(`Cốc ${n}: ${m} g nước`,x,by-12,{s:16,min:13,w:700});
      // mỗi phân tử vẽ cùng tốc độ ở cùng nhiệt độ
      const sv=12+nong*.85;for(const p of Kh.P){const l=Math.hypot(p.u,p.v)||1;p.x+=p.u/l*sv*dt/(bw-24);p.y+=p.v/l*sv*dt/Math.max(20,h-12);if(p.x<0||p.x>1){p.u=p.x<0?Math.abs(p.u):-Math.abs(p.u);p.x=clamp(p.x,0,1)}if(p.y<0||p.y>1){p.v=p.y<0?Math.abs(p.v):-Math.abs(p.v);p.y=clamp(p.y,0,1)}}
      for(let i=0;i<N;i++){const p=Kh.P[i];h2o(x-bw/2+13+p.x*(bw-26),Y+10+p.y*(h-14),w?5:3.8,i+t*.6)}
      const xt=x+(j?1:-1)*(bw/2+(w?32:16));nhNhietKe(xt,by+20,hm-18,nong/100,w?5.5:4.2);T(nong+' °C',clamp(xt,20,W-20),by+hm+14,{s:15,min:12,w:700,c:K.org,halo:true});
      const yy=by+hm+(w?36:30),L0=w?bw+70:bw+26;if(d){const q=bc===1;thanh(x-L0/2,yy,L0,q?'Tốc độ phân tử':'Nội năng',q?(nong+273)/400:m*(nong+273)/(400*365),q?vn(v,0)+' m/s':a===b?'bằng nhau':m===Math.max(a,b)?'lớn hơn':'nhỏ hơn',q?'#c2410c':K.red)}else T('?',x,yy+8,{s:24,w:800,c:'#94a3b8'})});
    say(`<p>${bc===1?(!tl?'Hai cốc nước cùng nhiệt độ. Phân tử nước ở cốc nào chuyển động <b>nhanh hơn</b> (tính trung bình)?':d?'<span class="ok">Đúng.</span> Cùng nhiệt độ thì phân tử nước chuyển động nhanh như nhau, dù nhiều hay ít nước.':'<span class="no">Chưa đúng.</span> Tốc độ trung bình của phân tử phụ thuộc nhiệt độ. Xem hai nhiệt kế.'):(!tl?'Vẫn hai cốc đó. <b>Nội năng</b> của nước ở cốc nào lớn hơn?':d?`<span class="ok">Đúng.</span> ${a===b?'Cùng nhiệt độ, cùng lượng nước nên nội năng bằng nhau.':'Nội năng là tổng động năng và thế năng của <b>mọi</b> phân tử. Nhiều phân tử hơn thì tổng lớn hơn.'}`:'<span class="no">Chưa đúng.</span> Nội năng tính cho tất cả phân tử trong cốc. Đếm xem cốc nào nhiều phân tử hơn.')}</p>`)}
});
