/*{"title":"Vật nào cho dòng điện chạy qua?","height":560,"out":62,"label":"Mạch điện có nguồn pin và đèn LED, giữa hai kẹp là vật cần thử; kính phóng to cho thấy hạt mang điện bên trong vật"}*/
// ?vat=0..8 ; doan=1|0 (đã đoán) ; het=1 (xem bảng đầy đủ)
// k: độ sáng của đèn LED (0 = cách điện). loai: kl kim loại, than, ion, cd cách điện
const V=[['lá đồng',1,'kl','#d08a52'],['cục tẩy',0,'cd'],['ruột bút chì',.85,'than'],['thước nhựa',0,'cd'],['thìa thép',1,'kl','#b8c0ca'],['que gỗ khô',0,'cd'],['nước muối',.5,'ion'],['thanh thuỷ tinh',0,'cd'],['lá nhôm',1,'kl','#d5dbe3']],n0=V.length;
let i=clamp(+(Q.get('vat')||0)|0,0,n0-1),doan=Q.has('doan')?+Q.get('doan'):-1,kq={},t=0,m=0,dung=0;
const cap=s=>s[0].toUpperCase()+s.slice(1);
const sv=select('Vật kẹp giữa hai đầu dây',V.map((v,j)=>[String(j),cap(v[0])]),String(i),v=>{i=+v;doan=-1;m=0;ui()});
const b1=button('Đèn sáng',()=>tra(1)),b0=button('Đèn không sáng',()=>tra(0)),bn=button('Vật tiếp theo',()=>{i=(i+1)%n0;sv.value=i;doan=-1;m=0;ui()},true);
function tra(d){if(doan>=0)return;doan=d;if(!(i in kq)){kq[i]=1;if(d===(V[i][1]>0?1:0))dung++}ui()}
function ui(){nhHien(doan<0,b1,b0);nhHien(doan>=0,bn)}
if(doan>=0){const d=doan;doan=-1;tra(d);m=1}if(Q.has('het')){V.forEach((_,j)=>kq[j]=1);dung=n0}ui();
// vẽ vật thử giữa hai kẹp, tâm (x,y), dài w
function vat(j,x,y,w){const h=w*.32,r=(a,b,c,d,q,f,s)=>box(x+a*w,y+b*w,c*w,d*w,q,f,s,1.5);
  if(j===0||j===8){r(-.5,-.15,1,.3,2,V[j][3],'#57534e');g.globalAlpha=.45;line([[x-w*.4,y+h*.3],[x-w*.1,y-h*.35]],'#fff',5);line([[x+w*.05,y+h*.3],[x+w*.35,y-h*.35]],'#fff',5);g.globalAlpha=1}
  if(j===1){r(-.5,-.14,1,.28,7,'#f8fafc','#94a3b8');r(-.24,-.14,.74,.28,2,'#3b82f6','#1d4ed8')}
  if(j===2){r(-.5,-.035,1,.07,3,'#374151','#111827');line([[x-w*.46,y-w*.012],[x+w*.46,y-w*.012]],'#9ca3af',1.4)}
  if(j===3){r(-.5,-.1,1,.2,2,'rgba(253,224,71,.8)','#a16207');for(let q=1;q<24;q++)line([[x-w*.5+q*w/24,y-w*.1],[x-w*.5+q*w/24,y-w*(q%5?.065:.03)]],'#713f12',1)}
  if(j===4){line([[x-w*.48,y],[x+w*.2,y]],'#64748b',w*.07+2.5);line([[x-w*.48,y],[x+w*.2,y]],'#cbd5e1',w*.07);g.beginPath();g.ellipse(x+w*.3,y,w*.2,w*.12,0,0,TAU);g.fillStyle='#cbd5e1';g.fill();g.strokeStyle='#64748b';g.lineWidth=1.5;g.stroke();g.beginPath();g.ellipse(x+w*.3,y+1,w*.14,w*.075,0,0,TAU);g.fillStyle='#e8edf3';g.fill()}
  if(j===5){r(-.5,-.05,1,.1,2,'#d9a868','#8a5a2b');for(const q of[-.02,.018])line([[x-w*.47,y+q*w],[x+w*.1,y+q*w+1],[x+w*.47,y+q*w-1]],'#b07c3f',1)}
  if(j===7){r(-.5,-.05,1,.1,w*.05,'rgba(186,230,253,.55)','#64748b');line([[x-w*.44,y-w*.018],[x+w*.44,y-w*.018]],'#fff',2)}
  if(j===6)nhCoc(x-w*.4,y-w*.1,w*.8,w*.5,.82)}
const kep=(x,y,d,c)=>{line([[x-d*17,y-5],[x,y-2],[x+d*8,y]],c,5);line([[x-d*17,y+6],[x,y+2],[x+d*8,y]],c,5);ball(x-d*3,y,2.4,'#fff','','','#334155')};
start((W,H,dt)=>{t+=dt;if(doan>=0)m=Math.min(1,m+dt*2.5);const w=W>560,[ten,k,loai]=V[i],on=doan>=0&&m>.5,cw=w?W*.56:W,ch=w?H-74:H*.53,x0=w?42:26,x1=cw-(w?26:22),yt=w?58:46,yb=ch-(w?52:34),xm=(x0+x1)/2,vw=w?150:112;
  // dây: cực (+) ở bên phải hộp pin, đi qua đèn, vật thử, công tắc về cực (−)
  const pw=w?120:92,px=xm-(w?60:42),s=w?58:44,xd=x1-(w?46:38),ds=s*.42,xk=x0+s*.55,yk=(yt+yb)/2+6,lx=i===6?vw*.2:vw/2,yv=i===6?yb+(w?22:14):yb,ly=i===6?[[xm+lx,yb-(w?46:32)],[xm+lx,yb+4]]:[[xm+lx,yb]],lz=i===6?[[xm-lx,yb+4],[xm-lx,yb-(w?46:32)]]:[[xm-lx,yb]];
  const Pa=[[px+pw/2,yt],[x1,yt],[x1,i===6?ly[0][1]:yb],...ly],Pb=[...lz,[x0,i===6?lz[1][1]:yb],[x0,yt],[px-pw/2,yt]];DN.day(Pa,'#b91c1c');DN.day(Pb);
  if(i===6){for(const q of[-1,1])box(xm+q*lx-5,yb-12,10,w?34:26,1,'#d08a52','#7c3f12',1.2)}vat(i,xm,yv-(i===6?w?16:10:0),vw);if(i!==6){kep(xm-lx-2,yb,1,'#1f2937');kep(xm+lx+2,yb,-1,'#b91c1c')}
  DN.pin(px,yt,pw,4,'6 V');DN.led(xd-(w?8:4),yt,s*1.05,on?k:0,'239,68,68',true);T('đèn LED',xd-(w?8:4),yt+s*.34,{s:13,min:12,halo:true});
  g.save();g.translate(x0,(yt+yb)/2);g.fillStyle='#fff';g.fillRect(-4,-s*.5,8,s);g.rotate(Math.PI/2);DN.ct(0,0,s,on);g.restore();T('công tắc',x0+s*(on?.42:.85),(yt+yb)/2,{s:13,min:12,a:'left',halo:true});
  T(ten,xm,i===6?yv-(w?16:10)+vw*.27:yb+vw*.15+(w?18:14),{s:15,min:13,w:700,halo:i!==6});
  if(on&&k){DN.hat([...Pb].reverse(),w?16:12,t*.05*k*2,(x,y)=>DN.e(x,y,4));DN.hat([...Pa].reverse(),w?18:13,t*.05*k*2,(x,y)=>DN.e(x,y,4))}
  // kính phóng to
  const R=w?Math.min(W*.185,H*.31):Math.min(H*.2,W*.2),cx=w?W-R-18:R+8,cy=w?R+26:H-R-6;g.save();g.beginPath();g.arc(cx,cy,R,0,TAU);g.fillStyle={kl:'#fdf3e7',than:'#eef0f3',ion:'#e6f3fd',cd:'#f8fafc'}[loai];if(!on)g.fillStyle='#f1f5f9';g.fill();g.clip();
  if(on){const c=R/(w?2.6:2.2);if(loai==='ion'){for(let q=0;q<16;q++){const d=q%2?1:-1,u=((q*.618+d*-t*.07)%1+1)%1;DN.ion(cx-R+u*2*R,cy-R*.85+(q+.5)/16*R*1.7,w?10:7,q%2,q%2?'+':'−')}}
    else{for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++){const X=cx+a*c*1.02,Y=cy+b*c*1.02;if(loai==='cd'){ball(X,Y,c*.22,'#fecaca','+','#991b1b','#ef4444');g.beginPath();g.arc(X,Y,c*.38,0,TAU);g.strokeStyle='#cbd5e1';g.lineWidth=1;g.stroke();for(let e=0;e<2;e++){const z=t*2.2+a*2+b+e*Math.PI;DN.e(X+Math.cos(z)*c*.38,Y+Math.sin(z)*c*.38,w?4.4:3.4)}}else ball(X,Y,c*.27,loai==='kl'?'#fde1c4':'#cbd5e1','+','#991b1b','#a8a29e')}
      if(loai!=='cd')for(let q=0;q<(loai==='kl'?24:13);q++){const u=(nhNg(q)+t*.12+Math.sin(t*3+q)*.015)%1;DN.e(cx-R+u*2*R,cy-R+c*.5*(1+2*(q%5))*.98+Math.sin(t*4+q*2)*c*.1,w?5:4)}}}
  else T('?',cx,cy,{s:w?64:46,w:800,c:'#94a3b8'});g.restore();g.beginPath();g.arc(cx,cy,R,0,TAU);g.strokeStyle='#64748b';g.lineWidth=3;g.stroke();
  // bảng kết quả
  const yy=w?R*2+42:cy-R+6,bx=w?W-R*2-30:R*2+20,bw=w?R*2+26:W-bx-2;if(w)T(`Bên trong ${ten} (phóng to)`,cx,11,{s:13,c:K.mut});else{T(`Bên trong ${ten} (phóng to):`,8,cy-R-13,{s:13,a:'left',c:K.mut});T(`Đoán đúng ${dung}/${Object.keys(kq).length}`,W-6,H-9,{s:13,w:700,a:'right'})}
  const A=V.map((v,j)=>[v,j]).filter(([,j])=>kq[j]),co=A.filter(([v])=>v[1]>0),kh=A.filter(([v])=>!v[1]),lh=w?18:15.5,cot=(L0,x,tt,c)=>{T(tt,x,yy+4,{s:14,min:12,w:700,c,a:'left'});L0.forEach(([v],q)=>T(v[0].replace('thanh thuỷ tinh','thuỷ tinh'),x,yy+6+lh*(q+1),{s:13,min:12,a:'left'}))};
  if(w){T('Dẫn điện:',8,H-44,{s:14,w:700,c:K.green,a:'left'});T(co.map(([v])=>v[0]).join(', ')||'chưa thử',84,H-44,{s:14,a:'left',c:co.length?K.ink:K.mut});T('Cách điện:',8,H-18,{s:14,w:700,c:K.red,a:'left'});T(kh.map(([v])=>v[0]).join(', ')||'chưa thử',84,H-18,{s:14,a:'left',c:kh.length?K.ink:K.mut});T(`Đoán đúng ${dung}/${A.length}`,W-8,H-18,{s:14,w:700,a:'right'})}
  else{cot(co,bx,'Dẫn điện',K.green);cot(kh,bx+bw*.52,'Cách điện',K.red)}
  const dg=doan===(k>0?1:0);say(`<p>${doan<0?`Nếu kẹp <b>${ten}</b> vào chỗ hở rồi đóng công tắc, đèn có sáng không? Đoán trước đã.`:`<span class="${dg?'ok':'no'}">${dg?'Đoán đúng.':'Chưa đúng.'}</span> ${{kl:`${cap(ten)} là kim loại, có nhiều electron tự do. Chúng cùng dịch chuyển theo một hướng nên có dòng điện.`,than:'Ruột bút chì chứa than chì, có electron tự do nên dẫn điện dù không phải kim loại.',ion:'Muối tan ra thành các hạt mang điện (+) và (−) trôi ngược chiều nhau. Vì vậy nước muối dẫn điện.',cd:`Trong ${ten}, electron bị giữ chặt quanh nguyên tử, gần như không có hạt mang điện nào đi qua được.`}[loai]}`}</p>`)
},{noPause:true});
