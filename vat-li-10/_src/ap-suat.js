/*{"title":"Áp suất của vật rắn và chất lỏng","height":610,"out":66,"label":"Vật nặng lún trên cát, hai điểm trong bình chất lỏng hoặc chiếc hộp chìm trong nước"}*/
const CL={dau:['Dầu ăn',900,'#fde68a','#ca8a04'],nuoc:['Nước',1000,'#bfe0fb','#3b82f6'],mat:['Mật ong',1400,'#f6b553','#b45309']},PA=101300,SB=40;
let mode=Q.get('mode')||'ran',F=+(Q.get('F')||300),S=+(Q.get('S')||200),cl=Q.get('cl')||'nuoc',hm=+(Q.get('hm')||10),hn=+(Q.get('hn')||25),lo=Q.get('lo')==='1',hh=+(Q.get('hh')||5),lun=0,tt=0;
const half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 125px'),show=(b,...r)=>r.forEach(e=>(e.closest('.f')||e).style.display=b?'':'none');
seg('',[['ran','Vật rắn'],['long','Chất lỏng'],['hop','Hộp chìm']],mode,v=>{mode=v;doi()});
const r1=range('Áp lực F',100,600,50,F,v=>v+' N',v=>F=v),r2=range('Diện tích S',50,500,50,S,v=>v+' cm²',v=>S=v),sC=select('Chất lỏng',Object.entries(CL).map(([k,c])=>[k,c[0]]),cl,k=>cl=k),
 r3=range('Độ sâu M',2,38,1,hm,v=>v+' cm',v=>hm=v),r4=range('Độ sâu N',2,38,1,hn,v=>v+' cm',v=>hn=v),r5=range('Mặt trên sâu',0,28,1,hh,v=>v+' cm',v=>hh=v),bL=button('Đục lỗ',()=>{lo=!lo});half(r1,r2,r3,r4,r5);
function doi(){show(mode==='ran',r1,r2);show(mode!=='ran',sC);show(mode==='long',r3,r4,bL);show(mode==='hop',r5);}doi();
let hs=[];drags(()=>hs);
const kPa=p=>vn(p/1000,p<1e5?2:1)+' kPa',ro=()=>CL[cl][1],pl=h=>ro()*G*h/100;
function ran(W,H,dt){hs=[];
  const p=F/(S/1e4),wide=W>560,gy=H*.66,cx=wide?W*.36:W/2,u=wide?11:8.5,w=Math.sqrt(S)*u,hb=Math.min(72,H*.17),d=p/120000*Math.min(hb-10,H-gy-14);lun+=(d-lun)*Math.min(1,dt*6);if(Q.has('tinh'))lun=d;const y=gy+lun;
  // cát
  g.beginPath();g.moveTo(4,H-4);g.lineTo(4,gy);g.lineTo(cx-w/2-16,gy);g.quadraticCurveTo(cx-w/2-5,gy-Math.min(9,lun*.25),cx-w/2,gy+1);g.lineTo(cx-w/2,y);g.lineTo(cx+w/2,y);g.lineTo(cx+w/2,gy+1);g.quadraticCurveTo(cx+w/2+5,gy-Math.min(9,lun*.25),cx+w/2+16,gy);g.lineTo(W-4,gy);g.lineTo(W-4,H-4);g.closePath();g.fillStyle='#ecd9a8';g.fill();g.strokeStyle='#b08a4a';g.lineWidth=1.6;g.stroke();
  const q=rng(7);for(let i=0;i<150;i++){const a=8+q()*(W-16),b=gy+6+q()*(H-gy-14);if(Math.abs(a-cx)<w/2+3&&b<y+3)continue;g.fillStyle='#c9a765';g.fillRect(a,b,2,2)}
  // đế gỗ + quả tạ có tay cầm, cỡ theo trọng lượng
  box(cx-w/2,y-hb,w,hb,2,'#d9a35f','#7c4a15',1.5);for(let i=1;i<4;i++)line([[cx-w/2+5,y-hb*i/4],[cx+w/2-5,y-hb*i/4+(i%2?2:-2)]],'#b9803f',1.1);const kt=(wide?1:.85)*(.62+F/1200),bw=78*kt,bh=70*kt,by=y-hb;g.beginPath();g.arc(cx,by-bh-7*kt,17*kt,0,TAU);g.strokeStyle='#334155';g.lineWidth=8*kt;g.stroke();g.beginPath();g.moveTo(cx-bw*.33,by-bh);g.lineTo(cx+bw*.33,by-bh);g.quadraticCurveTo(cx+bw*.56,by-bh*.6,cx+bw/2,by);g.lineTo(cx-bw/2,by);g.quadraticCurveTo(cx-bw*.56,by-bh*.6,cx-bw*.33,by-bh);g.closePath();g.fillStyle='#64748b';g.fill();g.strokeStyle='#1f2937';g.lineWidth=1.7;g.stroke();T(`${F} N`,cx,by-bh*.45,{s:15,w:700,c:'#fff'});
  // thang so áp suất
  const D=[`F = ${F} N`,`S = ${S} cm² = ${vn(S/1e4,3)} m²`,`p = F : S = ${kPa(p)}`];if(wide)D.forEach((t,i)=>T(t,W-16,24+i*27,{a:'right',s:i===2?17:15,w:i===2?700:500,c:i===2?K.vio:K.ink}));else{T(D[2],W/2,16,{s:15,w:700,c:K.vio});T(`S = ${vn(S/1e4,3)} m²`,W/2,35,{s:13,c:K.mut})}
  say(p>=30000?`<p>Áp suất ${kPa(p)} nên đế lún sâu. Giữ nguyên áp lực, tăng diện tích để cát chịu được.</p>`:p<=8000?`<p>Áp suất chỉ ${kPa(p)} nên đế gần như không lún: lực chia đều trên diện tích lớn. Giờ giảm diện tích xem sao.</p>`
   :`<p>Cùng áp lực ${F} N, hãy thử diện tích nhỏ rồi lớn. Đế lún sâu hơn khi lực dồn vào diện tích nhỏ.</p>`)}
function long(W,H,dt){tt+=dt;
  const c=CL[cl],wide=W>560,tong=lo?SB*2+6:SB+6,bx=wide?(lo?56:W*.12):lo?6:16,bw=lo?(wide?W*.26:W*.24):wide?W*.46:W*.5,s=Math.min((H-44)/tong,lo?(W-bx-bw-14)/87:99),y0=H-18-tong*s,by=y0+(SB+1)*s,Y=h=>y0+h*s,gy=H-12;
  ground(4,W-4,gy);if(lo){box(bx-4,by+4,bw+8,9,2,'#b08a5c','#7c5a33',1.3);for(const q of[bx+6,bx+bw-16])box(q,by+13,10,gy-by-13,0,'#b08a5c','#7c5a33',1.2)}else box(bx-6,by+3,bw+12,gy-by-3,3,'#d5b48a','#7c5a33',1.3);
  box(bx,y0,bw,by-y0,0,c[2]);const X=[bx+bw*.3,bx+bw*.68],y=[Y(hm),Y(hn)];
  if(lo)for(const[h,q]of[[hm,K.red],[hn,K.vio]]){const v=Math.sqrt(2*G*h/100),yh=Y(h),p=[],tf=Math.sqrt(2*(gy-yh)/s/100/G);for(let i=0;i<=26;i++){const t=tf*i/26;p.push([bx+bw+2+v*t*100*s,yh+G*t*t/2*100*s])}line(p,c[3],4.5);line(p,'#fff',1.6,[4,12]);ball(bx+bw+1,yh,3.5,q)}
  line([[bx,y0-12],[bx,by],[bx+bw,by],[bx+bw,y0-12]],K.line,3.5);line([[bx,y0],[bx+bw,y0]],c[3],1.8);
  [[hm,'M',K.red],[hn,'N',K.vio]].forEach(([h,n,q],i)=>{const x=X[i];line([[x,y0],[x,Y(h)]],q,1.4,[4,4]);if(h>7&&(wide||!lo))T(`${h} cm`,x+6,Y(h/2),{a:'left',s:12,min:11,c:q,w:600,halo:true});const k=10+pl(h)/5500*15;for(const a of[0,1,2,3]){const u=a*Math.PI/2;arrow(x+Math.cos(u)*(k+9),Y(h)+Math.sin(u)*(k+9),x+Math.cos(u)*9,Y(h)+Math.sin(u)*9,q,1.5)}ball(x,Y(h),8,q,n,'#fff')});
  hs=[0,1].map(i=>({x:X[i],y:y[i],r:28,on:(_,py)=>{const h=clamp(Math.round((py-y0)/s),2,38);if(i){hn=h;r4.put(h)}else{hm=h;r3.put(h)}}}));
  const pm=PA+pl(hm),pn=PA+pl(hn),dp=Math.abs(pn-pm),D=[['p tại M',pm,K.red],['p tại N',pn,K.vio],['Δp',dp,K.ink]],tx=wide?(lo?W-200:bx+bw+40):bx+bw+14;
  if(!lo||wide)D.forEach(([n,p,q],i)=>{const yy=(lo?20:wide?H*.3:H*.2)+i*(wide?lo?24:34:44);if(wide)T(`${n} = ${i<2?vn(p/1000,2)+' kPa':vn(p/1000,2)+' kPa'}`,tx,yy,{a:'left',s:16,w:650,c:q});else{T(n,tx,yy,{a:'left',s:13,c:q});T(vn(p/1000,2)+' kPa',tx,yy+17,{a:'left',s:15,w:650,c:q})}});
  if(wide&&!lo)T('gồm cả áp suất khí quyển 101,30 kPa',tx,H*.3+104,{a:'left',s:13,c:K.mut});else if(!lo){T('p gồm cả áp suất',tx,H*.2+140,{a:'left',s:12,min:11,c:K.mut});T('khí quyển 101,3 kPa',tx,H*.2+155,{a:'left',s:12,min:11,c:K.mut})}
  bL.textContent=lo?'Bịt lỗ':'Đục lỗ';
  say(lo?`<p>Lỗ càng sâu, áp suất chất lỏng càng lớn nên tia phun càng mạnh.${cl==='mat'?' (Bỏ qua độ sánh của mật ong.)':''} Đổi độ sâu M và N để so hai tia.</p>`
   :hm===hn?`<p><b>Cùng độ sâu thì cùng áp suất</b>, dù M và N ở hai chỗ khác nhau. Các mũi tên cho thấy chất lỏng ép theo mọi hướng.</p>`
   :`<p>Δp = ρ·g·Δh = ${ro()} × 9,8 × ${vn(Math.abs(hn-hm)/100,2)} = ${Math.round(dp)} Pa. Đặt M và N ngang nhau xem Δp còn bao nhiêu, rồi đổi chất lỏng.</p>`)}
function hop(W,H){
  const c=CL[cl],wide=W>560,s=(H-40)/44,bw=wide?W*.5:W*.62,bx=wide?30:8,y0=30,by=y0+41*s,a=10*s,cx=bx+bw*.46,yt=y0+hh*s,f1=pl(hh)*.01,f2=pl(hh+10)*.01,fa=f2-f1,k=a*.94/53;
  box(bx,y0,bw,by-y0,0,c[2]);line([[bx,y0-12],[bx,by],[bx+bw,by],[bx+bw,y0-12]],K.line,3.5);line([[bx,y0],[bx+bw,y0]],c[3],1.8);
  box(cx-a/2,yt,a,a,3,'rgba(226,232,240,.95)','#475569',2);box(cx-a/2+4,yt+4,a-8,a-8,2,null,'#94a3b8',1);T('cạnh',cx-a/2-8,yt+a/2-8,{a:'right',s:13,c:K.ink});T('10 cm',cx-a/2-8,yt+a/2+8,{a:'right',s:13,c:K.ink});
  // hai lực cùng tỉ lệ vẽ ngay trên hộp, đặt tại mặt bị ép; các cột bên phải cho số liệu
  const px=bx+bw+(wide?46:26);
  const K1=wide?(H-96)/60:(H-110)/60,yb=H-34;line([[px-16,yb],[px+(wide?150:84),yb]],K.line,1.5);const cot=(x,f,q,n)=>{box(x-9,yb-f*K1,18,f*K1,1,q);L(n,x,yb+15,{v:true,c:q});T(vn(f,1)+' N',x,yb-f*K1-13,{s:13,w:650,c:q,halo:true})};
  const g1=wide?56:33;cot(px,f1,K.blue,'F_1');cot(px+g1,f2,K.red,'F_2');const xa=px+2*g1;if(1){box(xa-9,yb-fa*K1,18,fa*K1,1,K.vio);L('F_A',xa,yb+15,{v:true,c:K.vio});T(vn(fa,1)+' N',xa,yb-fa*K1-13,{s:13,w:650,c:K.vio,halo:true})}
  if(f1>1.5)arrow(cx-a*.2,yt,cx-a*.2,yt+f1*k,K.blue,3);if(hh>2)L('F_1',cx-a*.2,yt-13,{v:true,c:K.blue});arrow(cx+a*.2,yt+a,cx+a*.2,yt+a-f2*k,K.red,3);L('F_2',cx+a*.2,yt+a+14,{v:true,c:K.red});
  hs=[{x:cx,y:yt+a/2,r:a*.7,on:(_,y)=>{hh=clamp(Math.round((y-a/2-y0)/s),0,28);r5.put(hh)}}];
  say(`<p>Lực ép lên ở mặt dưới lớn hơn lực ép xuống ở mặt trên: F<sub>A</sub> = F<sub>2</sub> − F<sub>1</sub> = ${vn(fa,1)} N. Nhấn hộp xuống sâu hơn, F<sub>A</sub> có đổi không? (Chưa kể áp suất khí quyển.)</p>`)}
start((W,H,_,dt)=>(mode==='ran'?ran:mode==='long'?long:hop)(W,H,dt),{noPause:true});
