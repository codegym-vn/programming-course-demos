/*{"title":"Tai thu nhận âm thanh","height":520,"out":64,"label":"Tai cắt dọc: sóng âm vào ống tai, làm rung màng nhĩ, chuỗi xương tai và dịch trong ốc tai, rồi xung thần kinh theo dây thần kinh về não"}*/
// ?to=30..110 (dB) ; ?ts=0..100 (tần số, thang log) ; ?t=giây. Thời gian nghe an toàn mỗi tuần: 40 giờ ở 80 dB, cứ tăng 3 dB thì giảm một nửa (WHO)
let L0=+(Q.get('to')||60),s0=+(Q.get('ts')??50),t=+(Q.get('t')||1.3),che=Q.get('che-do')==='tai-nghe';if(che&&!Q.has('to'))L0=100;
const f=()=>{const v=10*3000**(s0/100);return v<100?Math.round(v):v<1000?Math.round(v/10)*10:Math.round(v/100)*100},hz=v=>v>=1000?String(Math.round(v/1000)).replace(/\B(?=(\d{3})+$)/g,' ')+(v%1000?','+v%1000/100:'')+' kHz':v+' Hz',nghe=()=>f()>=20&&f()<=20000;
const VD=[[35,'thì thầm'],[55,'nói khẽ'],[70,'nói chuyện'],[84,'đường đông xe'],[101,'tai nghe mở hết cỡ'],[111,'đứng sát loa lớn']],vd=v=>VD.find(q=>v<=q[0])[1];
const gio=L=>40*2**((80-L)/3),chuGio=h=>h>=40?'':h>=1?`${vn(h,h<10&&h%1>.1?1:0)} giờ`:`${Math.max(1,Math.round(h*60))} phút`;
const a1=range('Độ to',30,110,5,L0,v=>v+' dB',v=>L0=v),a2=range('Tần số',0,100,1,s0,()=>hz(f()),v=>{s0=v;a2.put(v)});nhNua(110,a1,a2);a2.put(s0);
start((W,H,dt)=>{t+=dt;const w=W>560,k=Math.min(W/690,H/330),Z=w?k:W/592,X=x=>w?W/2+(x-345)*k:(x-50)*Z,cy=w?H*.52:H*.45,Y=y=>cy+(y-178)*Z,on=nghe(),am=on?clamp((L0-20)/90,.1,1):0,hzv=lerp(1.1,3.6,s0/100),ph=t*TAU*hzv,ru=Math.sin(ph)*am;
  g.save();g.translate(X(0),Y(0));g.scale(Z,Z);const P=(d,fi,st,lw)=>{const p=new Path2D(d);if(fi){g.fillStyle=fi;g.fill(p)}if(st){g.strokeStyle=st;g.lineWidth=lw||2;g.lineJoin=g.lineCap='round';g.stroke(p)}};
  // đầu (mô mềm, xương) và vành tai
  P('M168 -300L990 -300L990 700L168 700C176 300 170 260 176 226L176 142C168 110 176 60 168 -300Z','#f9dcc8');P('M250 60C330 40 470 46 560 70C640 92 640 270 560 292C470 312 350 312 262 292C250 270 262 250 262 226L262 142C262 110 244 90 250 60Z','#efe3cf','#d8c3a0',1.5);
  P('M182 128C186 80 168 34 132 36C92 38 80 92 88 140C94 180 106 190 108 220C110 250 126 268 146 256C164 246 162 226 182 218Z','#f3c3a3','#a8694a',2.4);P('M166 120C164 84 148 60 130 62C108 66 106 108 112 140C116 160 128 168 130 190','','#a8694a',2);P('M150 132C146 108 138 96 130 100C122 106 128 130 138 146C146 158 140 178 146 192C152 204 166 206 180 208','#e9ad8a','#a8694a',1.8);
  // ống tai
  P('M150 150C190 146 214 150 250 144C290 138 318 146 342 146L354 206C320 208 296 200 252 204C214 208 190 202 150 200Z','#fdf3ea','#a8694a',2);
  // khoang tai giữa, vòi tai xuống họng
  P('M343 140C372 112 426 112 440 136C448 160 444 190 440 204C452 236 500 262 560 300L546 314C480 280 420 250 400 226C380 222 362 218 354 208Z','#fdf3ea','#a8694a',2);
  g.restore();
  const q=(x,y)=>[X(x),Y(y)],ll=(p,c,d)=>line(p.map(a=>q(...a)),c,d*Z);
  // sóng âm: các lớp không khí nén, chạy từ nguồn tới màng nhĩ
  const x0=w?14:X(0)>0?14:18,bd=(x,y,h,c)=>{g.beginPath();const a=q(x,y);g.moveTo(a[0],a[1]-h*Z);g.quadraticCurveTo(a[0]+9*Z,a[1],a[0],a[1]+h*Z);g.strokeStyle=c;g.lineWidth=(1.5+am*3.6)*Z;g.stroke()},bs=lerp(62,20,s0/100),di=(t*hzv*bs)%bs;
  for(let x=(w?20:52)+di;x<340;x+=bs){const tr=x<150,h=tr?lerp(26,50,clamp((x-20)/110,0,1)):21;if(x>84&&x<150)continue;bd(x,176,h,`rgba(37,99,235,${(on?.3+am*.6:.22)*(x>318?.6:1)})`)}
  // màng nhĩ
  const n=ru*8;g.beginPath();g.moveTo(...q(343,142));g.quadraticCurveTo(...q(362+n*2,176),...q(355,208));g.strokeStyle='#dc2626';g.lineWidth=5*Z;g.lineCap='round';g.stroke();
  // chuỗi xương: búa, đe, bàn đạp
  const b=n*.85,xg=(d,dx,dy,r)=>{g.save();g.translate(X(0),Y(0));g.scale(Z,Z);g.translate(dx,dy);const p=new Path2D(d);g.fillStyle='#fff8e6';g.fill(p);g.strokeStyle='#8a6a2c';g.lineWidth=2;g.lineJoin='round';g.stroke(p);g.restore()};
  xg('M352 178C356 168 366 146 370 134C364 122 378 112 388 120C396 128 390 140 381 144C376 158 368 174 360 182Z',b,0);xg('M388 124C398 114 412 120 410 132C408 142 414 156 418 168L410 172C402 160 398 148 392 142C384 138 384 130 388 124Z',b*.85,0);xg('M413 166L420 166L444 156L444 188L420 176L413 174ZM424 171L438 180L438 163Z',b*.9,0);
  // ốc tai và ống bán khuyên
  g.save();g.translate(X(0),Y(0));g.scale(Z,Z);for(const p of['M470 138C452 96 486 78 496 104C502 120 492 134 484 140','M482 138C484 92 530 90 522 122C516 138 500 142 492 144','M464 142C436 130 440 100 466 112']){P(p,'','#b79ac9',11);P(p,'','#ede1f5',7.5)}g.restore();
  const ox=520,oy=190,tam=u=>{const a=Math.PI*(1.02)+u*TAU*2.55,r=lerp(64,7,u**.82);return[ox+Math.cos(a)*r,oy+Math.sin(a)*r*.92]},O=[];for(let i=0;i<=120;i++)O.push(tam(i/120));
  ll([[446,172],[454,182],O[0]],'#8d6aa6',26);for(let i=0;i<120;i++)ll([O[i],O[i+1]],'#8d6aa6',lerp(27,11,i/120));ll([[446,172],[454,182],O[0]],'#f1e7f8',21);for(let i=0;i<120;i++)ll([O[i],O[i+1]],'#f1e7f8',lerp(21.5,7.5,i/120));
  // dây thần kinh thính giác
  const dz=[[540,214],[585,232],[640,226],[w?700:660,214]];ll(dz,'#b98a2c',17);ll(dz,'#f2cf6b',12.5);
  // chỗ dịch rung mạnh nhất: âm cao gần cửa vào, âm trầm gần đỉnh
  if(on){const fr=clamp(Math.log(f()/20)/Math.log(1000),0,1),u=lerp(.97,.04,fr);for(let i=0;i<120;i++){const e=Math.exp(-(((i/120-u)/.07)**2));if(e>.06){const c=L0>=85?'220,38,38':'234,88,12';ll([O[i],O[i+1]],`rgba(${c},${e*(.45+.55*Math.abs(Math.sin(ph)))*(.35+.65*am)})`,lerp(16,6,i/120))}}
    const c0=Math.round(1+am*4);for(let i=0;i<c0;i++){const s=along(dz,((t*.55+i/c0)%1));ball(...q(...s),5*Z+.6,'#ea580c')}}
  // nhãn theo thứ tự đường truyền
  const N=(i,s,tx,ty,px,py)=>{const a=q(tx,ty),b=q(px,py);line([[a[0],a[1]+(ty<py?9:-9)],b],'#64748b',1.1);T(`${i}. ${s}`,a[0],a[1],{s:13.5,min:11,w:600,halo:true})};
  if(w){N(1,'vành tai',92,14,120,44);N(2,'ống tai',236,94,236,158);N(3,'màng nhĩ',318,262,353,204);N(4,'chuỗi xương tai',376,66,392,118);N(5,'ốc tai',548,96,532,130);N(6,'dây thần kinh thính giác',604,276,612,238);T('tới não',...q(664,192),{s:13,w:600,halo:true});T('vòi tai',...q(440,296),{s:13.5,w:600,halo:true})}
  else{const M=(i,x,y,px,py)=>{const a=q(x,y);line([a,q(px,py)],'#64748b',1.1);ball(a[0],a[1],9,'#1f2937',String(i),'#fff')};M(1,126,18,126,40);M(2,236,104,236,156);M(3,322,252,353,206);M(4,384,76,392,118);M(5,556,96,540,130);M(6,612,282,612,236);['1 vành tai','2 ống tai','3 màng nhĩ','4 chuỗi xương','5 ốc tai','6 dây thần kinh'].forEach((s,i)=>T(s,6+(i%3)*(W-6)/3,H-27+Math.floor(i/3)*17,{a:'left',s:12,min:12,halo:true}))}
  T(`như ${vd(L0)}`,w?10:6,w?H-14:12,{a:'left',s:14,min:12,c:K.blue,w:650,halo:true});
  // thời gian nghe an toàn
  const h=gio(L0),lo=L0>80&&on;if(lo||che){const x=w?W-196:W-178,y=4;box(x,y,w?190:174,w?46:42,8,L0>=90?'#fef2f2':'#fffbeb',L0>=90?'#dc2626':'#d97706',1.6);T('Nghe an toàn mỗi tuần',x+(w?95:87),y+14,{s:13,min:12});T(h<40?`không quá ${chuGio(h)}`:'khoảng 40 giờ',x+(w?95:87),y+(w?33:31),{s:15,min:13,w:700,c:L0>=90?K.red:K.org})}
  say('<p>'+(!on?`${f()<20?'Hạ âm':'Siêu âm'} ${hz(f())}: tế bào thụ cảm trong ốc tai người không nhận được, nên ta không nghe thấy. Tai người nghe từ khoảng 20 Hz đến 20 kHz.`:L0>=90?'Âm quá to làm hỏng tế bào thụ cảm trong ốc tai, và chúng <b>không mọc lại</b>. Giảm độ to xem thời gian nghe an toàn dài thêm bao nhiêu.':L0>80?'Nghe lâu ở mức này vẫn có thể hại tai. Tăng thêm 3 dB thì thời gian nghe an toàn giảm còn một nửa.':s0>74?'Âm cao làm rung phần <b>đầu</b> ốc tai, sát chuỗi xương. Giờ kéo tần số xuống thấp xem chỗ sáng chạy đi đâu.':s0<36?'Âm trầm làm rung mạnh phần <b>đỉnh</b> ốc tai, ở giữa vòng xoắn. Nhờ chỗ rung khác nhau, não phân biệt được âm cao, âm thấp.':L0<45?'Âm nhỏ: màng nhĩ rung nhẹ, ít xung thần kinh về não.':'Theo sóng âm từ 1 đến 6. Tăng độ to và xem màng nhĩ, chuỗi xương rung mạnh hơn ra sao.')+'</p>')
});
