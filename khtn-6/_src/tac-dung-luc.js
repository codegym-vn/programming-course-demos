/*{"title":"Lực làm được những gì?","height":560,"out":62,"label":"Quả bóng trên sân bị chân đẩy, cản; lò xo, bóng cao su, dây cao su bị biến dạng; hai xe gắn nam châm đẩy hút nhau"}*/
// ?che-do=bong|bien-dang|nam-cham ; F=N ; B=cm (vị trí xe B) ; cuc=khac ; xong=1 (đủ 5 tác dụng)
let che=Q.get('che-do')||'bong',F=+(Q.get('F')||0),khac=Q.get('cuc')==='khac',tg=0;
const R=.3,LB=['Bắt đầu chạy','Nhanh lên','Chậm lại','Dừng lại','Đổi hướng'];let co=LB.map(()=>Q.get('xong')==='1'),b,k=null,vet,loi;
const H0='Bóng đang đứng yên. Bấm các nút để chân tác dụng lực lên bóng, tìm đủ <b>5 tác dụng</b>.';
function lai(){b={x:3,y:2.6,u:0,v:0};k=null;vet=[];loi=H0}lai();
// d: vận tốc thay đổi trong 0,35 s chân chạm bóng
function da(kieu){if(k)return;const s=Math.hypot(b.u,b.v),n=s>.02?[b.u/s,b.v/s]:[b.x<CW/2?1:-1,0];let d;
  if(kieu==='can'){if(s<.02){loi='Bóng đang đứng yên nên không có gì để cản. Hãy <b>đẩy</b> trước.';return}const m=s<1.7?s:1.5;d=[-n[0]*m,-n[1]*m]}
  else if(kieu==='day'){const m=s>4?.8:1.6;d=[n[0]*m,n[1]*m]}
  else{const m=Math.max(1.3,s*.9),q=[-n[1],n[0]],t=(q[1]*(CH/2-b.y)+q[0]*(CW/2-b.x))>=0?1:-1;d=[q[0]*t*m,q[1]*t*m]}
  k={t:0,d,s,kieu}}
let CW=12,CH=7;
const st=seg('',[['bong','Đẩy bóng'],['bien-dang','Ép và kéo'],['nam-cham','Nam châm']],che,v=>{che=v;hien()});
const n1=button('Đẩy tới',()=>da('day'),true),n2=button('Cản lại',()=>da('can')),n3=button('Đẩy ngang',()=>da('ngang'));
const rF=range('Lực của tay',0,20,1,F,v=>v+' N',v=>F=v),n4=(nhNua(120,rF),0)||button('Thả tay',()=>{F=0;rF.put(0)});
const sc=seg('Hai đầu nam châm gần nhau',[[false,'Cùng tên'],[true,'Khác tên']],khac,v=>{khac=v;datXe()}),rB=range('Vị trí xe B',0,55,1,+(Q.get('B')||0),v=>v+' cm',v=>{xB=v/100});
let xB=+(Q.get('B')||0)/100,A={x:.5,v:0},daDay=false;function datXe(){A={x:.5,v:0};xB=0;rB.put(0);daDay=false}
function hien(){nhHien(che==='bong',n1,n2,n3);nhHien(che==='bien-dang',rF,n4);nhHien(che==='nam-cham',sc.box,rB)}hien();
let Fv=F,dat=0;
function giay(x,y,a,s){g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(0,-s*.34);g.bezierCurveTo(s*.16,-s*.2,s*.16,s*.25,0,s*.36);g.bezierCurveTo(-s*.5,s*.5,-s*.7,s*.2,-s*1.1,s*.3);g.bezierCurveTo(-s*1.6,s*.36,-s*1.6,-s*.36,-s*1.1,-s*.3);g.bezierCurveTo(-s*.7,-s*.24,-s*.4,-s*.5,0,-s*.34);g.fillStyle='#f97316';g.fill();g.strokeStyle='#7c2d12';g.lineWidth=1.6;g.stroke();g.beginPath();g.ellipse(-s*1.08,0,s*.3,s*.21,0,0,TAU);g.fillStyle='#1e3a8a';g.fill();for(const q of[-.3,-.46,-.62])line([[s*q,-s*.2],[s*q,s*.2]],'#fff',2);g.restore()}
function bong(x,y,r,q){ball(x,y,r,'#fff','','','#1f2937');g.save();g.beginPath();g.arc(x,y,r,0,TAU);g.clip();for(let i=0;i<6;i++){const a=i/5*TAU+q,m=i<5?r*.86:0,X=x+Math.cos(a)*m,Y=y+Math.sin(a)*m;g.beginPath();for(let j=0;j<5;j++){const t=a+j/5*TAU;g.lineTo(X+Math.cos(t)*r*.33,Y+Math.sin(t)*r*.33)}g.closePath();g.fillStyle='#1f2937';g.fill()}g.restore()}
function veBong(W,H,dt){const w=W>560,top=w?34:60,h=H-top,S=w?W/12:W/8.2;CW=W/S;CH=h/S;b.x=clamp(b.x,R,CW-R);b.y=clamp(b.y,R,CH-R);
  if(k){k.t+=dt;const q=dt/.35;b.u+=k.d[0]*q;b.v+=k.d[1]*q;if(k.t>=.35){const s=Math.hypot(b.u,b.v);if(k.kieu==='can'){if(s<.15||k.s<1.7){b.u=b.v=0;co[3]=true;loi='Chân tác dụng lực cản: bóng <b>dừng lại</b>.'}else{co[2]=true;loi='Lực ngược chiều chuyển động làm bóng <b>chậm lại</b>. Cản tiếp cho tới khi bóng dừng.'}}
    else if(k.s<.02){co[0]=true;loi='Bóng đang đứng yên, lực đẩy làm nó <b>bắt đầu chuyển động</b>.'}else if(k.kieu==='day'){co[1]=true;loi='Lực cùng chiều chuyển động làm bóng chạy <b>nhanh lên</b>.'}else{co[4]=true;loi='Lực đẩy ngang làm bóng <b>đổi hướng</b>.'}k=null}}
  else{const s=Math.hypot(b.u,b.v);if(s>0){const m=Math.max(0,s-.22*dt)/s;b.u*=m;b.v*=m;if(s<.03&&dt){b.u=b.v=0;if(s>0&&!co.every(Boolean))loi='Mặt sân cũng cản nhẹ nên bóng chậm dần rồi dừng. Đẩy tiếp nhé.'}}}
  b.x+=b.u*dt;b.y+=b.v*dt;let va=0;if(b.x<R||b.x>CW-R){b.u*=-.85;b.x=clamp(b.x,R,CW-R);va=1}if(b.y<R||b.y>CH-R){b.v*=-.85;b.y=clamp(b.y,R,CH-R);va=1}if(va&&dt&&!k){co[4]=true;loi='Thành sân tác dụng lực lên bóng làm bóng bật lại: bóng <b>đổi hướng</b>.'}
  tg+=dt;if(dt&&Math.floor(tg*6)!==Math.floor((tg-dt)*6)){if(Math.hypot(b.u,b.v)>.05)vet.push([b.x,b.y]);if(vet.length>16)vet.shift()}
  // chip tác dụng
  const cw=w?W/5:W/3;LB.forEach((t,i)=>{const r=w?0:Math.floor(i/3),c=w?i:i%3,x=c*cw+2+(r?cw/2:0),y=r*29;box(x,y,cw-4,25,12,co[i]?'#dcfce7':'#f1f5f9',co[i]?'#15803d':'#cbd5e1',1.3);T((co[i]?'✓ ':'')+t,x+cw/2-2,y+13,{s:14,min:w?13:11.5,w:co[i]?700:500,c:co[i]?K.green:K.mut})});
  g.save();g.beginPath();g.roundRect(1,top,W-2,h-1,8);g.clip();for(let i=0;i*S*1.5<W;i++){g.fillStyle=i%2?'#a7dba0':'#b5e3ad';g.fillRect(i*S*1.5,top,S*1.5+1,h)}line([[W/2,top],[W/2,H]],'rgba(255,255,255,.8)',3);g.beginPath();g.arc(W/2,top+h/2,S*1.3,0,TAU);g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=3;g.stroke();g.restore();box(2,top+1,W-4,h-3,8,null,'#a16207',4);
  vet.forEach((q,i)=>{g.globalAlpha=.15+.6*i/16;ball(q[0]*S,top+q[1]*S,3,'#1f2937','','','transparent')});g.globalAlpha=1;
  const x=b.x*S,y=top+b.y*S,r=Math.max(11,R*S),m=Math.hypot(b.u,b.v);bong(x,y,r,(b.x+b.y)*3);
  if(k){const n=Math.hypot(...k.d),dx=k.d[0]/n,dy=k.d[1]/n;giay(x-dx*(r+1),y-dy*(r+1),Math.atan2(dy,dx),r*1.5);arrow(x,y,x+dx*r*3.6,y+dy*r*3.6,K.red,5);T('lực',clamp(x+dx*r*4.6,20,W-20),clamp(y+dy*r*4.6,top+12,H-14),{s:16,w:700,c:K.red,halo:true})}
  T('Tốc độ: '+vn(m,1)+' m/s',12,H-17,{s:15,min:13,a:'left',w:650,halo:true});
  n2.disabled=!!k;n1.disabled=!!k;n3.disabled=!!k;say('<p>'+(co.every(Boolean)?'<span class="ok">Đủ 5 tác dụng.</span> Lực làm thay đổi tốc độ và hướng chuyển động của vật.':loi)+'</p>')}
function veDang(W,H,ui){Fv+=(F-Fv)*Math.min(1,ui*14);if(Math.abs(F-Fv)<.01)Fv=F;const w=W>560,f=Fv/20,y0=H-34,c=W/3,s=w?19:14,mat=(i,y)=>{},hh=Math.min(H*.47,w?190:150);
  box(4,y0,c*2-12,10,3,'#c08a52','#7c4a1e',1.4);T('Ép lò xo',c*.5,y0+23,{s:15,min:13,w:650});T('Ép bóng cao su',c*1.5-4,y0+23,{s:15,min:13,w:650});T('Kéo dây cao su',c*2.5-2,y0+23,{s:15,min:13,w:650});
  const luc=(x,y,d)=>{if(Fv>.4){const l=(12+f*46)*(w?1:.85);arrow(x,y,x,y+d*l,K.red,4.5);T(Math.round(Fv)+' N',x+(w?10:7),y+d*l*.6,{s:16,min:14,a:'left',w:750,c:K.red,halo:true})}};
  // lò xo
  let L0=hh*(1-.52*f),x=c*.5,y=y0-L0;spring(x,y0-2,x,y+6,w?24:18,7,'#475569',3.4);box(x-(w?32:24),y,w?64:48,7,2,'#94a3b8','#475569',1.2);line([[x-c*.36,y0-hh],[x+c*.36,y0-hh]],'#94a3b8',1.4,[5,4]);lcDay(x-s*.35,y-(F?0:20),-Math.PI/2,s);luc(x+(w?30:19),y-6-(12+f*46)*(w?1:.85),1);
  // bóng
  const r=Math.min(hh*.42,c*.4),ry=r*(1-.36*f),rx=r*r*r/ry/r>r?r*Math.sqrt(r/ry):r;x=c*1.5-4;y=y0-2*ry;g.beginPath();g.ellipse(x,y0-ry,rx,ry,0,0,TAU);g.fillStyle='#fb7185';g.fill();g.strokeStyle='#9f1239';g.lineWidth=2;g.stroke();g.beginPath();g.ellipse(x,y0-ry,rx*.4,ry,0,0,TAU);g.stroke();g.beginPath();g.ellipse(x-rx*.45,y0-ry*1.45,rx*.16,ry*.12,-.6,0,TAU);g.fillStyle='rgba(255,255,255,.75)';g.fill();line([[x-c*.38,y0-2*r],[x+c*.38,y0-2*r]],'#94a3b8',1.4,[5,4]);lcDay(x-s*.35,y-(F?0:20),-Math.PI/2,s);luc(x+(w?30:19),y-6-(12+f*46)*(w?1:.85),1);
  // dây cao su
  x=c*2.5-2;const yt=22,l=hh*.62*(1+1.05*f),th=(w?7:6)/Math.sqrt(1+1.05*f);ground(x-34,x+34,yt-8,true);ball(x,yt,5,'#64748b');g.beginPath();g.ellipse(x,yt+l/2-2,w?13:11,l/2+3,0,0,TAU);g.strokeStyle='#c2410c';g.lineWidth=th;g.stroke();lcNam(x,yt+l+(F?3:24),Math.PI/2,s);luc(x+(w?32:17),yt+l-6,1);line([[x-c*.36,yt+hh*.62],[x+c*.36,yt+hh*.62]],'#94a3b8',1.4,[5,4]);
  say('<p>'+(F?`Lực của tay làm cả ba vật <b>thay đổi hình dạng</b>: lò xo ngắn lại, bóng bẹt ra, dây cao su dài thêm. ${F>=12?'Bấm <b>Thả tay</b> xem sao.':'Tăng lực nữa xem.'}`:dat?'Tay thôi tác dụng lực thì cả ba vật trở về hình dạng ban đầu (vạch đứt).':'Kéo thanh trượt để tay tác dụng lực lên ba vật. Hình dạng của chúng thay đổi thế nào?')+'</p>');if(F>3)dat=1}
// lực giữa hai nam châm (N) khi hai đầu cách nhau d mét
const FM=d=>.0004/(d+.012)**2,LX=.2;
function veNam(W,H,dt){const w=W>560,n=dt?10:0;xB=clamp(xB,0,.55);for(let i=0;i<n;i++){const d=Math.max(0,A.x-xB-LX),f=FM(d)*(khac?-1:1),q=.05,h=dt/n;if(Math.abs(A.v)<1e-4&&Math.abs(f)<q)A.v=0;else{const a=(f-Math.sign(A.v||f)*q)/.25,v=A.v+a*h;A.v=A.v*v<0&&Math.abs(f)<q?0:v}A.x+=A.v*h;if(A.x>.78){A.x=.78;A.v=0}if(A.x<xB+LX){A.x=xB+LX;A.v=0}}
  if(Math.abs(A.x-.5)>.004)daDay=true;const S=(W-16)/.98,X=m=>8+m*S,y=H*.6,d=A.x-xB-LX,xe=(m,t,c,l)=>{const a=X(m),r=LX*S,k=LX*S/112,h=44*k;box(a,y-h,r,h*.62,4,c,'#1f2937',1.5);for(const q of[.22,.78]){ball(a+r*q,y-9*k,9*k,'#334155');ball(a+r*q,y-9*k,3.5*k,'#e2e8f0')}const mh=30*k,my=y-h-mh,tr=l;g.fillStyle=tr[0]==='N'?'#dc2626':'#2563eb';g.fillRect(a,my,r/2,mh);g.fillStyle=tr[1]==='N'?'#dc2626':'#2563eb';g.fillRect(a+r/2,my,r/2,mh);box(a,my,r,mh,1,null,'#1f2937',1.5);T(tr[0],a+r*.25,my+mh/2+1,{s:18,min:13,w:800,c:'#fff'});T(tr[1],a+r*.75,my+mh/2+1,{s:18,min:13,w:800,c:'#fff'});T('Xe '+t,a+r/2,y-h*.68,{s:15,min:12,w:700,c:'#fff'})};
  box(4,y,W-8,9,2,'#cbd5e1','#64748b',1.2);for(let i=0;i<=9;i++){line([[X(i/10),y+9],[X(i/10),y+16]],'#64748b',1.4);if(i%(w?1:2)===0)T(i*10,X(i/10),y+26,{s:13,min:11.5,c:K.mut})}T('cm',W-12,y+26,{s:13,min:11.5,c:K.mut});
  const top=y-LX*S*.66;xe(xB,'B','#0f766e','SN');xe(A.x,'A','#7c3aed',khac?'SN':'NS');lcDay(X(xB)-1,y-LX*S*.26,Math.PI,w?22:14);
  const f=FM(Math.max(0,d));if(f>.03){const x0=X(A.x)+LX*S*.5,l=clamp(f*220,16,W*.16)*(khac?-1:1);arrow(x0,top-12,x0+l,top-12,K.red,4.5);T(khac?'lực hút':'lực đẩy',x0+l/2,top-32,{s:16,min:14,w:700,c:K.red,halo:true})}
  if(d>.004){const a=X(xB+LX),e=X(A.x);line([[a,y+40],[a,y+50]],K.ink,1.4);line([[e,y+40],[e,y+50]],K.ink,1.4);line([[a,y+45],[e,y+45]],K.ink,1.4);T('cách nhau '+vn(d*100,0)+' cm',clamp((a+e)/2,70,W-70),y+64,{s:15,min:13,w:600})}else T('chạm nhau',X(A.x),y+56,{s:15,min:13,w:600});
  say('<p>'+(!daDay?'Kéo thanh trượt để đưa xe B lại gần xe A. Xe A có đợi <b>chạm</b> rồi mới chạy không?':khac?'Hai đầu khác tên <b>hút</b> nhau: xe A tự chạy về phía xe B. Lực này có cả khi hai xe chưa chạm nhau.':'Chưa chạm mà xe A đã bị <b>đẩy</b> đi. Lực của nam châm là <b>lực không tiếp xúc</b>.')+'</p>')}
start((W,H,dt,ui)=>{che==='bong'?veBong(W,H,dt):che==='bien-dang'?veDang(W,H,ui):veNam(W,H,dt)});
