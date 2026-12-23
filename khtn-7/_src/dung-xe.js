/*{"title":"Quãng đường dừng xe","height":620,"out":66,"label":"Xe máy phanh trước cây đổ; hai thanh so sánh quãng đường dừng ở hai tốc độ"}*/
// ?v= km/h ; ng=1|3 ; a=7|4 ; D= m ; chay= giây ; tt=
let v=+(Q.get('v')||60),pu=+(Q.get('ng')||1),a=+(Q.get('a')||7),D=+(Q.get('D')||40),t=Q.has('chay')?+Q.get('chay'):-1,chay=false,f=0;const MX=150;
const huy=()=>{t=-1;chay=false;ui()},r1=range('Tốc độ',20,80,10,v,x=>x+' km/h',x=>{v=x;huy()}),r2=range('Cây đổ cách xe',10,140,5,D,x=>x+' m',x=>{D=x;huy()});nhNua(140,r1,r2);
seg('Người lái',[[1,'Tập trung'],[3,'Nhìn điện thoại']],pu,x=>{pu=x;huy()});seg('Mặt đường',[[7,'Khô'],[4,'Ướt']],a,x=>{a=x;huy()});
const b=button('Chạy thử',()=>{t=0;chay=true;ui()},true);function ui(){b.textContent=t>=0&&!chay?'Chạy lại':'Chạy thử'}ui();
const ms=k=>k/3.6,qp=k=>ms(k)*pu,qh=k=>ms(k)**2/(2*a),tong=k=>qp(k)+qh(k),tr=k=>Math.round(qp(k))+Math.round(qh(k));
// vị trí đầu xe và tốc độ sau t giây kể từ lúc cây đổ hiện ra
const vt=t=>{const u=ms(v),q=clamp(t-pu,0,u/a);return[u*Math.min(t,pu)+u*q-a*q*q/2,t<pu?u:u-a*q]};
start((W,H,_,d)=>{const het=pu+ms(v)/a;let[s,u]=vt(Math.max(0,t)),dung=t>=het,va=false;if(chay){t+=d*1.3;f+=d*u*1.2;[s,u]=vt(t);if(s>=D||t>=het){chay=false;ui()}}
  if(t>=0&&s>=D){va=true;s=D}
  const w=W>560,k=w?1.1:.86,x0=w?66:48,X=m=>x0+m/MX*(W-x0-(w?22:14)),yd=w?H*.36:H*.35;
  // cảnh: trời, hàng cây xa, đường
  box(0,0,W,yd,0,a<7?'#dbe3ec':'#e8f4fd');for(let i=0;i<9;i++){const x=(i+.4)*W/9,h=20+nhNg(i)*16;line([[x,yd-8],[x,yd-h]],'#a3b18a',3);ball(x,yd-h-6,11+nhNg(i+9)*5,'#cfe3c4','','','#b7d0a9')}box(0,yd-10,W,10,0,'#bfd8ae');box(0,yd,W,w?26:22,0,a<7?'#64748b':'#94a3b8');line([[0,yd+(w?14:12)],[W,yd+(w?14:12)]],'#fff',2,[16,14]);
  if(a<7){for(let i=0;i<26;i++){const x=nhNg(i)*W,y=(nhNg(i+40)*yd+(running?performance.now()/4:0))%yd;line([[x,y],[x-3,y+10]],'rgba(59,130,246,.45)',1.5)}for(let i=0;i<5;i++)svE(W*(i+.6)/5,yd+(w?20:17),24,3,'rgba(219,234,254,.7)')}
  // cây đổ chắn ngang đường
  const cx=X(D),cl=w?16:12;for(const[i,e]of[[0,20],[1,15],[2,18],[3,13]])ball(cx+cl+18+i*9*k,yd-6-(i%2)*13*k,e*k*.8,i%2?'#4d9a4a':'#3f8640','','','#2f6a33');line([[cx+cl*.6,yd+2],[cx+cl+26,yd-3]],'#7c5a3a',11*k);ball(cx+cl*.6,yd+2,5.5*k,'#d8b48a','','','#7c5a3a');
  const xe=X(s)-27*k;cdVe('may',xe,yd+6,k,f);if(t>pu&&!va&&!dung)line([[xe-18*k,yd+7],[Math.max(0,xe-18*k-50),yd+7]],'#1f2937',3);
  if(va){g.beginPath();for(let i=0;i<16;i++){const r=(i%2?9:20)*k,q=i/16*TAU;g[i?'lineTo':'moveTo'](cx+r*Math.cos(q),yd-24*k+r*Math.sin(q))}g.closePath();g.fillStyle='#fde047';g.fill();g.strokeStyle=K.red;g.lineWidth=2;g.stroke()}
  if(t<0)T('Số liệu gần đúng, xe vẽ to hơn tỉ lệ',w?12:8,18,{s:13/U,a:'left',c:K.mut});else T(va?'Va vào cây':dung?'Đã dừng':t<pu?'Chưa kịp phanh':'Đang phanh',w?12:8,18,{s:17/U,a:'left',w:750,c:va?K.red:dung?K.green:t<pu?K.org:K.red,halo:true});T((va?'lúc va: ':'')+vn((va?Math.sqrt(Math.max(0,ms(v)**2-2*a*Math.max(0,D-qp(v)))):t<0?ms(v):u)*3.6,0)+' km/h',W-10,18,{s:17/U,a:'right',w:750,halo:true});
  // hai thanh cùng tỉ lệ với mặt đường
  line([[cx,yd+10],[cx,H-20]],'#15803d',2.2,[6,5]);const y0=yd+(w?50:40),con=H-y0-26,bh=Math.min(w?40:30,con*.26),gap=con/2;[[v/2,0],[v,1]].forEach(([q,i])=>{const y=y0+gap*i+(w?18:15),p=qp(q),h=qh(q),m=i===1&&t>=0?Math.min(s,D):1e9;
    const chu=()=>{let z=w?8:4;for(const[c,m]of[[vn(q,0)+' km/h:'],['phản ứng '+vn(p,0)+' m','#b45309'],['+'],['phanh '+vn(h,0)+' m','#b91c1c'],['= '+tr(q)+' m']])z+=T(c,z,y-11,{s:(w?15:13)/U,min:12,a:'left',w:i?700:600,c:m})+(w?5:3.5);return z},cr=chu();box(w?6:2,y-20,cr,18,0,'#fff');chu();
    g.globalAlpha=i?1:.6;box(X(0),y,X(p)-X(0),bh,0,'#f59e0b');box(X(p),y,X(p+h)-X(p),bh,0,'#dc2626');g.globalAlpha=1;g.strokeStyle='#475569';g.lineWidth=1.2;g.strokeRect(X(0),y,X(p+h)-X(0),bh);if(X(p)-X(0)>(w?70:60))T('phản ứng',(X(0)+X(p))/2,y+bh/2,{s:13/U,w:650});if(X(p+h)-X(p)>(w?46:40))T('phanh',X(p)+(X(p+h)-X(p))/2,y+bh/2,{s:13/U,w:650,c:'#fff'});if(m<1e9){const z=X(m);V3.poly([[z,y+bh+1],[z-6,y+bh+9],[z+6,y+bh+9]],'#1f2937')}});
for(let m=0;m<=MX;m+=w?25:50){line([[X(m),H-19],[X(m),H-14]],K.line,1.4);T(m+(m===MX?' m':''),X(m)-(m===MX?6:0),H-6,{s:12/U,min:11,c:K.mut})}
  const S=tong(v),du=D-S,ng=pu>1?' Nhìn điện thoại 3 s, xe đi thêm một đoạn dài trước khi kịp phanh.':a<7?' Đường ướt, bánh xe bám kém nên quãng phanh dài hơn.':'';
  say(`<p>${va?`<span class="no">Không dừng kịp.</span> ${tr(v)>D?`Cần ${tr(v)} m mà cây chỉ cách ${D} m.`:`Cần hơn ${D} m một chút.`}${ng||' Giảm tốc độ hoặc giữ khoảng cách xa hơn.'}`:dung?`<span class="ok">Dừng kịp, ${du<.5?'nhưng sát ngay cây':`còn cách cây ${vn(du,0)} m`}.</span>${du>20?' Thử tăng tốc độ xem còn kịp không.':ng||' Đi nhanh hơn chút nữa là không kịp.'}`:t>=0?(t<pu?'Người lái chưa kịp bóp phanh nên xe vẫn chạy với tốc độ cũ.':'Xe đang phanh, tốc độ giảm dần.'):`So hai thanh: tốc độ gấp đôi thì quãng phản ứng gấp đôi, còn <b>quãng phanh gấp bốn</b>. Xe có dừng kịp trước cây đổ không? Bấm Chạy thử.`}</p>`)
},{noPause:true});
