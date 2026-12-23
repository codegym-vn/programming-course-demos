/*{"title":"Nguồn điện và mạch điện kín","height":580,"out":66,"label":"Pin nối với điện trở ngoài, vôn kế đo hiệu điện thế hai cực và đồ thị điện thế quanh mạch; chế độ hai có nhiều điện trở ngoài"}*/
// ?che=pin|nhieu ; pin=moi|cu, R (Ω), k=1|0 ; kieu=nt|ss|hh, r1, r2, r3 (Ω)
const PIN={moi:[1.58,.25],cu:[1.32,2]},E6=6,r6=1,show=(e,on)=>(e.closest('.f')||e).style.display=on?'':'none',half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 130px');
let che=Q.get('che')||'pin',pin=Q.get('pin')||'moi',R=+(Q.get('R')||10),k=+(Q.get('k')||0),kieu=Q.get('kieu')||'nt',Rs=[+(Q.get('r1')||4),+(Q.get('r2')||6),+(Q.get('r3')||6)],ph=0;
seg('',[['pin','Pin mới, pin cũ'],['nhieu','Nhiều điện trở']],che,v=>{che=v;ui()});
const sp=seg('Pin',[['moi','mới'],['cu','cũ']],pin,v=>pin=v),sk=seg('Khoá K',[[1,'đóng'],[0,'mở']],k,v=>k=v),rR=range('Điện trở ngoài R',0,20,.5,R,v=>v?vn(v,1)+' Ω':'0 (chập mạch)',v=>R=v);
const sg=seg('Mạch ngoài',[['nt','R₁ nt R₂'],['ss','R₁ // R₂'],['hh','R₁ nt (R₂ // R₃)']],kieu,v=>{kieu=v;ui()}),rr=[0,1,2].map(i=>range('R'+'₁₂₃'[i],1,12,1,Rs[i],v=>v+' Ω',v=>Rs[i]=v));half(...rr);rr.forEach(e=>e.closest('.f').style.flex='1 1 90px');
function ui(){for(const e of[sp,sk,rR])show(e,che==='pin');for(const e of[sg,...rr])show(e,che==='nhieu');if(che==='nhieu')show(rr[2],kieu==='hh')}ui();
const kin=(E,r,R)=>{const I=E/(R+r);return{I,U:E-I*r}};
function mach(kieu,[a,b,c]){const p=(x,y)=>x*y/(x+y),Rn=kieu==='nt'?a+b:kieu==='ss'?p(a,b):a+p(b,c),{I,U}=kin(E6,r6,Rn);
  if(kieu==='nt')return{Rn,I,U,i:[I,I],u:[I*a,I*b]};if(kieu==='ss')return{Rn,I,U,i:[U/a,U/b],u:[U,U]};const v=I*p(b,c);return{Rn,I,U,i:[I,v/b,v/c],u:[I*a,v,v]}}
const dau=(x,y,r,c,s)=>{line([[x-r,y],[x+r,y]],c,2.2);if(s)line([[x,y-r],[x,y+r]],c,2.2)};
function pinv(x,y,h,w,cu,nong){if(nong){const gr=g.createRadialGradient(x,y,6,x,y,h*.85);gr.addColorStop(0,'rgba(239,68,68,.65)');gr.addColorStop(1,'rgba(239,68,68,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,h*.85,0,TAU);g.fill()}box(x-6,y-h/2-7,12,9,2,'#94a3b8','#475569',1.2);box(x-w/2,y-h/2,w,h,5,cu?'#57534e':'#1f2937','#0f172a',1.2);box(x-w/2,y-h/2,w,h*.3,5,cu?'#a8927a':'#d97706');dau(x,y-h*.35,5,'#fff',1);dau(x,y+h*.38,5,'#fff',0)}
const may=(x,y,r,t,c)=>{ball(x,y,r,'#fff','','',c);g.beginPath();g.arc(x,y+r*.25,r*.72,Math.PI*1.2,Math.PI*1.8);g.strokeStyle='#94a3b8';g.lineWidth=1.6;g.stroke();T(t,x,y+r*.12,{s:16,w:700,c})};
function tro(x,y,doc,t){const a=doc?[20,46]:[46,20];box(x-a[0]/2,y-a[1]/2,a[0],a[1],4,'#f3e3c3','#8a6a35',1.8);if(t)T(t,x,y,{s:14,w:700})}
function hat(P,I,n){if(I)for(let i=0;i<n;i++){const[x,y]=along(P,((i+ph*clamp(I,0,2.5)*.9)/n)%1);ball(x,y,3.2,'#ea580c','','','#fff')}}
start((W,H,dt)=>{const w=W>560;ph+=running?dt:0;
  if(che==='pin'){const[E,r]=PIN[pin],o=k?kin(E,r,R):{I:0,U:E},ngan=k&&R===0,cw=w?W*.46:W,ch=w?H:H*.5,xa=w?54:46,xv=cw*.5,xr=cw-(w?70:64),y1=28,y2=ch-(w?24:12),ym=(y1+y2)/2,hp=Math.min(92,(y2-y1)*.58);
    line([[xa,ym],[xa,y1],[xr,y1],[xr,y2],[xa,y2],[xa,ym]],K.line,2.4);line([[xv,y1],[xv,y2]],K.line,2);ball(xv,y1,3.6,K.line);ball(xv,y2,3.6,K.line);
    const kx=(xv+xr)/2;g.clearRect(kx-16,y1-5,32,10);line([[kx-16,y1],k?[kx+16,y1]:[kx+12,y1-17]],'#1f2937',4);ball(kx-16,y1,3.6,'#fff','','','#1f2937');ball(kx+16,y1,3.6,'#fff','','','#1f2937');T('K',kx-2,y1+15,{s:14,w:700});
    hat([[xa,ym-hp/2-8],[xa,y1],[xr,y1],[xr,y2],[xa,y2],[xa,ym+hp/2]],o.I,12);pinv(xa,ym,hp,w?40:34,pin==='cu',ngan);may(xv,ym,20,'V',K.blue);T('U = '+vn(o.U,2)+' V',xv,ym+34,{s:15,w:700,c:K.blue,halo:true});
    if(R)tro(xr,ym,true,'R');else T('dây nối',xr-8,ym,{s:13,a:'right',c:K.red,w:650,halo:true});T('I = '+vn(o.I,2)+' A',xr+(w?8:8),y2-22,{s:14,w:700,c:K.org,halo:true,a:R||1?'center':'left'});
    // điện thế quanh mạch, xuất phát từ cực âm
    const gx=w?cw+44:38,gy=w?38:ch+26,gw=W-gx-18,gh=H-gy-(w?40:36),X=v=>gx+v*gw,Y=v=>gy+gh-v/1.7*gh,xs=[0,.1,.2,.3,.42,.56,.8,1];box(X(0),gy-4,X(.42)-X(0),gh+4,0,'#fff7ed');
    for(let v=0;v<=1.5;v+=.5){line([[X(0),Y(v)],[X(1),Y(v)]],'#e5e9f0',1);T(vn(v,1),gx-6,Y(v),{s:12,min:11,a:'right',c:K.mut})}arrow(gx,Y(0),gx,gy-16,K.line,1.6);line([[X(0),Y(0)],[X(1),Y(0)]],K.line,1.6);T('Điện thế (V)',gx+9,gy-13,{s:13,a:'left',halo:true});
    const e1=E-o.U,p=[[X(0),Y(0)],[X(.1),Y(0)],[X(.1),Y(E)],[X(.2),Y(E)],[X(.36),Y(o.U)],[X(.56),Y(o.U)],[X(R||!k?.86:.86),Y(k?0:o.U)],...(k?[[X(1),Y(0)]]:[])];
    if(k){line(p,K.blue,3)}else{line([[X(0),Y(0)],[X(.1),Y(0)],[X(.1),Y(E)],[X(.56),Y(E)]],K.blue,3);line([[X(.56),Y(0)],[X(1),Y(0)]],K.blue,3);T('mạch hở',X(.78),Y(E/2),{s:13,c:K.mut})}
    T('trong nguồn',X(.21),Y(0)+15,{s:13,min:12,c:K.org,w:650});T('mạch ngoài',X(.71),Y(0)+15,{s:13,min:12,c:K.mut,w:650});T('ℰ = '+vn(E,2)+' V',X(.1)+5,Y(E)-11,{s:14,w:700,a:'left',halo:true});
    if(o.U>.12)T('U = '+vn(o.U,2),X(w?.57:.67),Y(o.U)-11,{s:14,w:700,c:K.blue,a:'left',halo:true});if(e1>.05){line([[X(.4),Y(E)],[X(.4),Y(o.U)]],K.red,2);line([[X(.22),Y(E)],[X(.41),Y(E)]],K.red,1.2,[4,4]);T('Ir = '+vn(e1,2),X(.4)+6,Y((E+o.U)/2)+(o.U>.12&&e1<.35?-9:0),{s:14,w:700,c:K.red,a:'left',halo:true})}
    const nua=k&&Math.abs(R-r)<.01;
    say(`<p>${!k?'K mở: không có dòng điện nên vôn kế chỉ đúng suất điện động ℰ. <b>Đóng K</b> và xem số chỉ của vôn kế.':ngan?`<b>Đoản mạch!</b> Dòng điện chỉ còn bị r cản nên I = ${vn(o.I,1)} A, ${pin==='moi'?'pin nóng rất nhanh':'cả suất điện động tụt hết trong pin'}. Không làm thế này với pin thật.`
      :nua?`<span class="ok">Đúng rồi!</span> Khi R = r = ${vn(r,0)} Ω, một nửa suất điện động bị tụt ngay bên trong pin.`:`Dòng điện đi qua điện trở trong r = ${vn(r,2).replace(/,00$/,'')} Ω nên điện thế tụt mất ${vn(e1,2)} V, vôn kế chỉ ${vn(o.U,2)} V. ${pin==='cu'?'<b>Thử thách:</b> chỉnh R để U chỉ còn một nửa ℰ.':R>4?'Giảm R xem U đổi thế nào.':'Đổi sang pin cũ, U tụt nhiều hay ít hơn?'}`}</p>`)}
  else{const o=mach(kieu,Rs),hh=kieu==='hh',xa=w?84:50,y1=w?52:44,y2=H-22,ym=(y1+y2)/2,hp=Math.min(96,(y2-y1)*.42),xb=kieu==='nt'?[W*.62]:hh?(w?[W*.52,W*.76]:[W*.41,W*.745]):(w?[W*.42,W*.7]:[W*.41,W*.745]),xR=(xa+xb[0])/2,x2=xb.at(-1),f=v=>vn(v,2);
    line([[xa,ym],[xa,y1],[x2,y1],[x2,y2],[xa,y2],[xa,ym]],K.line,2.4);if(xb[1]){line([[xb[0],y1],[xb[0],y2]],K.line,2.4);ball(xb[0],y1,4,K.line);ball(xb[0],y2,4,K.line)}
    const a0=[xa,ym-hp/2-8],z=[[xa,y2],[xa,ym+hp/2]];if(kieu==='nt')hat([a0,[xa,y1],[x2,y1],[x2,y2],...z],o.I,14);else{const i=hh?1:0;hat([a0,[xa,y1],[xb[0],y1]],o.I,5);hat([[xb[0],y1],[xb[0],y2]],o.i[i],5);hat([[xb[0],y1],[x2,y1],[x2,y2],[xb[0],y2]],o.i[i+1],9);hat([[xb[0],y2],...z],o.I,7)}
    pinv(xa,ym,hp,w?42:34,false,false);T('ℰ = 6 V',xa+(w?30:24),ym-9,{s:14,w:700,a:'left',halo:true});T('r = 1 Ω',xa+(w?30:24),ym+10,{s:14,a:'left',halo:true});
    const nh=(x,y,i,doc)=>{tro(x,y,doc,'R'+'₁₂₃'[i]);const u='U'+'₁₂₃'[i]+' = '+f(o.u[i])+' V',c='I'+'₁₂₃'[i]+' = '+f(o.i[i])+' A';if(doc){T(u,x+16,y-9,{s:14,a:'left',c:K.blue,w:650,halo:true});T(c,x+16,y+10,{s:14,a:'left',c:K.org,w:650,halo:true})}else{T(u,x,y-22,{s:14,c:K.blue,w:650,halo:true});T(c,x,y+22,{s:14,c:K.org,w:650,halo:true})}};
    if(kieu==='ss'){nh(xb[0],ym,0,true);nh(xb[1],ym,1,true)}else{nh(xR,y1,0,false);nh(xb[0],ym,1,true);if(hh)nh(xb[1],ym,2,true)}
    const ok=Math.abs(o.I-1)<.005;
    say(`<p>R ngoài = ${vn(o.Rn,Number.isInteger(o.Rn)?0:2)} Ω nên <b>I = 6 : (${vn(o.Rn,Number.isInteger(o.Rn)?0:2)} + 1) = ${f(o.I)} A</b>. ${kieu==='nt'?'Cùng dòng điện, điện trở lớn hơn có U lớn hơn.':kieu==='ss'?'Cùng U, điện trở nhỏ hơn có I lớn hơn.':'Dòng qua R₁ chia ra hai nhánh R₂ và R₃.'}</p><p>${ok?'<span class="ok">Đúng rồi, I = 1 A.</span>':'<b>Thử thách:</b> tạo dòng qua nguồn bằng 1 A.'}</p>`)}
},{noPause:true});
