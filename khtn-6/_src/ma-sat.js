/*{"title":"Lực ma sát: đứng yên hay trượt?","height":600,"out":62,"label":"Kéo khối gỗ bằng lực kế trên mặt băng, mặt gỗ, mặt vải; hình phóng to chỗ tiếp xúc; hai ô tô phanh trên đường khô và đường ướt"}*/
// Khối gỗ nặng 5 N. s: ma sát nghỉ lớn nhất (N), k: ma sát trượt (N), a: độ gồ ghề. ?che-do=keo|phanh ; mat=0..2 ; F=N ; truot=1 ; v=km/h ; phanh=1 (đã dừng)
const M=[{t:'Băng',s:.5,k:.3,a:.15,c:'#bfe3f7',d:'#60a5fa'},{t:'Gỗ',s:2,k:1.5,a:.55,c:'#d9a066',d:'#8a5a2b'},{t:'Vải',s:3.2,k:2.6,a:1,c:'#c4b5fd',d:'#6d28d9'}];
let che=Q.get('che-do')||'keo',i=+(Q.get('mat')||1),F=+(Q.get('F')||0),tr=false,x=0,Fv=F,kq=[],v=+(Q.get('v')||40),tp=-1;
if(Q.get('truot')){tr=true;F=Fv=M[i].k;kq=M.map((q,j)=>j<=i||Q.get('truot')==='3'?q:0)}
const st=seg('',[['keo','Kéo khối gỗ'],['phanh','Xe phanh']],che,q=>{che=q;hien()});
const sm=seg('Mặt bàn phủ',M.map((q,j)=>[j,q.t]),i,q=>{i=q;tr=false;F=0;x=0;rF.put(0)});
const rF=range('Lực kéo',0,4,.1,F,q=>vn(q,1)+' N',q=>{const m=M[i];if(tr){if(q<m.k-.01){tr=false;F=q}else rF.put(F)}else if(q>m.s+.01){tr=true;F=m.k;kq[i]=m;rF.put(F)}else F=q});
const rv=range('Tốc độ của hai xe',20,60,10,v,q=>q+' km/h',q=>{v=q;tp=-1}),bp=button('Phanh!',()=>tp=0,true);nhNua(150,rF,rv);if(Q.get('phanh'))tp=99;
function hien(){const a=che==='keo';nhHien(a,sm.box,rF);nhHien(!a,rv,bp)}hien();
const MU=[.7,.4],dung=(km,mu)=>(km/3.6)**2/2/mu/9.8; // quãng đường phanh (m)
function veKeo(W,H,dt){const w=W>560,m=M[i],tb=w?68:63,h=H-tb-8,y=h-(w?34:26);if(tr)x+=dt*(w?70:45);Fv+=(F-Fv)*Math.min(1,(dt||.016)*14);
  const bw=w?150:72,bh=w?88:54,bx=w?118:50,hx=bx+bw+9,len=w?150:74,b=w?17:13;
  // mặt bàn cuộn về sau khi khối gỗ trượt
  g.save();g.beginPath();g.rect(0,y,W,h-y);g.clip();g.fillStyle=m.c;g.fillRect(0,y,W,h-y);for(let k=-1;k<W/36+1;k++){const X=k*36-x%36;if(i===0)line([[X,y+14],[X+16,y+7]],'#fff',2.2);else if(i===1)line([[X,y+10],[X+20,y+9],[X+30,y+13]],m.d,1.3);else{line([[X,y+6],[X+9,y+14],[X+18,y+6],[X+27,y+14],[X+36,y+6]],m.d,1.5)}}g.restore();line([[0,y],[W,y]],m.d,3);
  const X0=bx-x;if(X0>-30){line([[X0,y],[X0,y+16]],K.ink,3);T('vạch xuất phát',Math.max(X0+5,4),y+(w?22:17),{s:13,min:11,a:'left',w:600,halo:true})}
  box(bx,y-bh,bw,bh,3,'#e0a868','#7c4a1e',2);for(const q of[.25,.5,.76])line([[bx+6,y-bh*q],[bx+bw*.4,y-bh*q-3],[bx+bw-6,y-bh*q+1]],'#b97a3c',1.4);T(w?'gỗ, nặng 5 N':'nặng 5 N',bx+bw/2,y-bh*.62,{s:15,min:12,w:700,halo:'#e0a868'});line([[bx+bw,y-bh/2],[hx,y-bh/2]],'#475569',3);
  const e=clamp(Fv/4,0,1.06)*len*.72,rx=hx-3+35+len+e;lcLucKe(rx,y-bh/2,Math.PI,len,Fv,4,{b,n:4,p:5,kc:1});{const u0=14+len*.14;for(let q=0;q<=4;q++)T(q,rx-u0-q/4*len*.72,y-bh/2+(w?26:21),{s:13,min:11,w:650,halo:true})}lcNam(rx+(w?2:1),y-bh/2,0,w?19:13);
  const ly=y-bh-(w?28:22);T('Lực kế: '+vn(Fv,1)+' N',Math.min(rx-len*.55,W-70),ly+(w?14:14),{s:18,min:14.5,w:800,c:K.red,halo:true});
  // lực ma sát: bằng lực kéo khi đứng yên
  if(Fv>.04){const l=(w?20:13)+Fv*(w?17:11);const a0=bx+(w?16:10);arrow(a0,y-5,Math.max(3,a0-l),y-5,K.red,4.5);T('ma sát',bx-(w?10:4),y-(w?44:38),{s:15,min:12.5,a:'right',w:700,c:K.red,halo:true});T(vn(Fv,1)+' N',bx-(w?10:4),y-(w?24:21),{s:16,min:13,a:'right',w:800,c:K.red,halo:true})}
  // kính lúp
  const R=Math.min(w?100:78,(y-bh-(w?24:16))/2),zx=w?W*.3:R+6,zy=R+4,cx=bx+bw-(w?14:8);line([[cx,y],[zx+(cx-zx)*.4,zy+R*.94]],'#94a3b8',1.5,[5,4]);ball(cx,y,5,'rgba(255,255,255,.4)','','','#334155');g.save();g.beginPath();g.arc(zx,zy,R,0,TAU);g.fillStyle='#fff';g.fill();g.clip();
  const A=R*.2,pr=(q,s,a)=>a*(Math.sin(q*.19+s)*.5+Math.sin(q*.47+s*2)*.32+Math.sin(q*.09+s*3)*.3),lo=[],up=[];let gap=-99;for(let q=-R;q<=R;q+=2)gap=Math.max(gap,pr(q+x,1,A*m.a)+pr(q,4,A*.6)*1);for(let q=-R;q<=R;q+=2){lo.push([zx+q,zy+A*.5-pr(q+x,1,A*m.a)]);up.push([zx+q,zy+A*.5-gap+pr(q,4,A*.6)])}
  V3.poly([...lo,[zx+R,zy+R],[zx-R,zy+R]],m.c,m.d,2.4);V3.poly([...up,[zx+R,zy-R],[zx-R,zy-R]],'#e0a868','#7c4a1e',2.4);T('gỗ',zx,zy-R*.55,{s:14,min:12,w:700});T(m.t.toLowerCase(),zx,zy+R*.62,{s:14,min:12,w:700});g.restore();g.beginPath();g.arc(zx,zy,R,0,TAU);g.strokeStyle='#334155';g.lineWidth=4.5;g.stroke();
  const tx=zx+R+(w?18:10),ty=w?zy-14:zy-R*.5;T(w?'Chỗ tiếp xúc phóng to':'Chỗ tiếp xúc',tx,ty,{s:15,min:13,a:'left',w:650});T(w?['băng khá nhẵn','cả hai mặt đều gồ ghề','vải rất gồ ghề, móc vào gỗ'][i]:['băng khá nhẵn','hai mặt gồ ghề','vải rất gồ ghề'][i],tx,ty+22,{s:15,min:13,a:'left',c:K.mut});
  T((tr?'Đang trượt':'Đứng yên'),w?W-90:tx,w?zy-14:ty+46,{s:19,min:15,a:w?'center':'left',w:800,c:tr?K.org:K.green});
  nhBang(1,H-tb,W-2,tb/3,w?250:132,3,[['Mặt bàn phủ',K.ink,M.map(q=>q.t)],[w?'Ma sát nghỉ lớn nhất':'Nghỉ lớn nhất (N)',K.green,M.map((q,j)=>kq[j]?vn(q.s,1)+(w?' N':''):'?')],[w?'Ma sát trượt':'Trượt (N)',K.org,M.map((q,j)=>kq[j]?vn(q.k,1)+(w?' N':''):'?')]]);
  say('<p>'+(tr?kq.filter(Boolean).length===3?'<span class="ok">Đủ ba mặt.</span> Trong ba mặt này, mặt gồ ghề hơn cản khối gỗ mạnh hơn. Bớt lực kéo thì khối gỗ dừng lại.':`Khối gỗ trượt đều, lực <b>ma sát trượt</b> ${vn(m.k,1)} N cản nó. Đổi mặt bàn rồi kéo lại.`:F>0?`Kéo ${vn(F,1)} N mà khối gỗ vẫn đứng yên: lực <b>ma sát nghỉ</b> cũng ${vn(F,1)} N giữ nó lại. Kéo mạnh thêm.`:'Tăng dần lực kéo. Cần bao nhiêu niutơn thì khối gỗ mới bắt đầu trượt?')+'</p>')}
function oto(x,y,s,c,q){// x: mũi xe, s: dài xe
  const k=s/100,P=(a,b)=>[x-s+a*k,y-b*k];g.beginPath();g.moveTo(...P(2,12));g.lineTo(...P(2,30));g.quadraticCurveTo(...P(4,36),...P(16,37));g.lineTo(...P(30,54));g.lineTo(...P(62,54));g.lineTo(...P(76,37));g.quadraticCurveTo(...P(98,35),...P(100,24));g.lineTo(...P(100,12));g.closePath();g.fillStyle=c;g.fill();g.strokeStyle='#1f2937';g.lineWidth=1.4;g.stroke();V3.poly([P(22,38),P(33,50),P(45,50),P(45,38)],'#e0f2fe','#1f2937',1);V3.poly([P(49,38),P(49,50),P(60,50),P(70,38)],'#e0f2fe','#1f2937',1);if(q)ball(...P(3,27),Math.max(2.5,4*k),'#ef4444');for(const a of[22,78]){ball(...P(a,10),10*k,'#1f2937');ball(...P(a,10),5*k,'#cbd5e1')}}
function vePhanh(W,H,dt){const w=W>560,S=W/46,X=d=>5.2*S+d*S,vs=v/3.6;if(tp>=0)tp+=dt;const D=MU.map(q=>dung(v,q)),xong=tp>vs/MU[1]/9.8;
  g.fillStyle='#e0f2fe';g.fillRect(0,0,W,H);MU.forEach((mu,j)=>{const y=H*(j?.86:.41),rh=H*.09,a=mu*9.8,t=Math.max(0,Math.min(tp,vs/a)),d=vs*t-a*t*t/2,wet=j===1;
    if(wet)for(let q=0;q<46;q++){const px=nhNg(q)*W,py=H*.52+nhNg(q+60)*(y-H*.54);line([[px,py],[px-3,py+10]],'#60a5fa',1.3)}
    g.fillStyle=wet?'#475569':'#94a3b8';g.fillRect(0,y,W,rh);line([[0,y],[W,y]],'#334155',2);if(wet)for(const q of[6,15,24,33]){g.beginPath();g.ellipse(X(q),y+rh*.5,S*2.6,rh*.18,0,0,TAU);g.fillStyle='rgba(147,197,253,.75)';g.fill()}
    T(wet?'Đường ướt':'Đường khô',10,y-H*(wet?.29:.34),{s:17,min:15,a:'left',w:750,halo:true});
    for(let q=0;q<=30;q+=10){line([[X(q),y],[X(q),y+6]],'#fff',2);T(q+' m',X(q)+(q===30?(w?28:20):0),y+rh*.62,{s:14,min:12,w:700,c:'#fff'})}
    // vạch dừng và em nhỏ đợi trên vỉa hè
    g.fillStyle='#fff';g.fillRect(X(30)-2,y-1,5,rh+1);line([[X(30),y],[X(30),y-H*.17]],'#64748b',2.5);ball(X(30),y-H*.2,Math.max(11,H*.034),'#dc2626','','','#fff');T('dừng',X(30),y-H*.2,{s:10,min:8.5,w:800,c:'#fff'});
    const kx=X(37),s=Math.max(S*3.2,32);line([[kx-s*.1,y],[kx-s*.04,y-s*.4],[kx+s*.1,y]],'#1e3a8a',s*.1);box(kx-s*.15,y-s*.72,s*.3,s*.36,s*.08,'#f59e0b','#92400e',1.2);line([[kx-s*.13,y-s*.64],[kx-s*.27,y-s*.4]],'#f2c6a0',s*.08);ball(kx,y-s*.86,s*.15,'#f2c6a0','','','#8a5a3b');g.beginPath();g.arc(kx,y-s*.88,s*.16,Math.PI,0);g.fillStyle='#1f2937';g.fill();
    if(tp>=0&&d>.3){line([[X(0),y+3],[X(d)-S,y+3]],'#111827',3.5);const X1=X(d);T(vn(d,0)+' m',clamp((X(0)+X1)/2-S*2,24,W-30),y-S*3.4-(w?10:14),{s:19,min:16,w:800,c:wet&&d>30?K.red:K.ink,halo:true})}oto(X(d),y,S*(w?4.6:5),wet?'#60a5fa':'#fbbf24',tp>=0)});
  bp.disabled=tp>=0&&!xong;say('<p>'+(tp<0?`Hai xe giống nhau cùng chạy ${v} km/h và sắp phanh. Đoán xem xe nào dừng kịp trước <b>vạch dừng</b> ở 30 m?`:!xong?'Ma sát giữa lốp xe và mặt đường đang làm hai xe chậm lại.':`Đường ướt trơn hơn, ma sát nhỏ hơn nên xe trượt xa hơn: ${vn(D[1],0)} m so với ${vn(D[0],0)} m. ${D[1]>30?'<span class="no">Xe đã lấn qua vạch dừng.</span> Trời mưa phải đi chậm lại.':'Thử tốc độ lớn hơn.'}`)+'</p>')}
start((W,H,dt)=>{che==='keo'?veKeo(W,H,dt):vePhanh(W,H,dt)});
