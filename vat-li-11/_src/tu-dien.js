/*{"title":"Tụ điện","height":580,"out":66,"label":"Mạch nạp và phóng điện của tụ điện qua bóng đèn, kèm đồ thị hiệu điện thế theo điện tích; chế độ hai ghép hai tụ nối tiếp hoặc song song"}*/
// ?che=nap|ghep ; k=1 nạp, 0 ngắt, 2 phóng ; U (V), C (µF), u = U trên tụ ; kieu=nt|ss, c1, c2 (µF)
const RD=200,show=(e,on)=>(e.closest('.f')||e).style.display=on?'':'none',half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 130px');
let che=Q.get('che')||'nap',k=+(Q.get('k')||0),Us=+(Q.get('U')||12),C=+(Q.get('C')||4700),q=C*1e-6*+(Q.get('u')||0),ph=0,da=q>0,kieu=Q.get('kieu')||'nt',c1=+(Q.get('c1')||3),c2=+(Q.get('c2')||3);
seg('',[['nap','Nạp và phóng'],['ghep','Ghép tụ']],che,v=>{che=v;ui()});
const sk=seg('Khoá K',[[1,'Nạp'],[0,'Ngắt'],[2,'Phóng']],k,v=>k=v),sc=select('Điện dung C',[[2200,'2 200 µF'],[4700,'4 700 µF'],[10000,'10 000 µF']],C,v=>{C=+v;q=0;k=0;sk.set(0)});sc.value=C;
const gk=seg('Cách ghép',[['nt','nối tiếp'],['ss','song song']],kieu,v=>kieu=v);
const rU=range('Nguồn U',3,12,1,Us,v=>v+' V',v=>Us=v),r1=range('C₁',1,6,1,c1,v=>v+' µF',v=>c1=v),r2=range('C₂',1,6,1,c2,v=>v+' µF',v=>c2=v);half(rU,r1,r2);
function ui(){for(const e of[sk,sc])show(e,che==='nap');for(const e of[gk,r1,r2])show(e,che==='ghep');$('pause').style.display=che==='nap'?'':'none'}ui();
const ghep=(kieu,U,a,b)=>{if(kieu==='ss')return{Cb:a+b,U1:U,U2:U,Q1:a*U,Q2:b*U};const Cb=a*b/(a+b),Q=Cb*U;return{Cb,U1:Q/a,U2:Q/b,Q1:Q,Q2:Q}};
const dau=(x,y,r,c,s)=>{line([[x-r,y],[x+r,y]],c,1.9);if(s)line([[x,y-r],[x,y+r]],c,1.9)};
// tụ có hai bản nằm ngang, n cặp dấu điện tích
function tu(x,y,w,n){for(const i of[-1,1])box(x-w/2,y+i*9-3,w,6,2,'#475569');for(let j=0;j<n;j++){const a=x+(j-(n-1)/2)*Math.min(15,w/Math.max(n,1));dau(a,y-19,3.6,'#dc2626',1);dau(a,y+19,3.6,'#2563eb',0)}}
function pin(x,y,h,t){const w=30;box(x-5,y-h/2-6,10,8,2,'#94a3b8','#475569',1.2);box(x-w/2,y-h/2,w,h,4,'#1f2937','#0f172a',1.2);box(x-w/2,y-h/2,w,h*.32,4,'#d97706');dau(x,y-h*.34,5,'#fff',1);dau(x,y+h*.36,5,'#fff',0);T(t,x-w/2-5,y,{a:'right',s:14,w:700,halo:true})}
function den(x,y,r,b){if(b>.01){const gr=g.createRadialGradient(x,y,r*.4,x,y,r*3.2);gr.addColorStop(0,`rgba(251,191,36,${.75*b})`);gr.addColorStop(1,'rgba(251,191,36,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r*3.2,0,TAU);g.fill()}ball(x,y,r,`rgb(${lerp(241,254,b)},${lerp(245,224,b)},${lerp(249,71,b)})`,'','','#475569');const p=[];for(let i=0;i<=6;i++)p.push([x+(i-3)*r*.2,y+(i%2?-1:1)*r*.2*(i&&i<6?1:0)]);line([[x-r,y],p[0]],'#78716c',1.5);line([[x+r,y],p[6]],'#78716c',1.5);line(p,b>.05?'#ea580c':'#78716c',2)}
start((W,H,dt)=>{const w=W>560;
  if(che==='nap'){const Ct=C*1e-6;let I=0;for(let i=0;i<10;i++){I=k===1?(Us-q/Ct)/RD:k===2?-q/Ct/RD:0;q+=I*dt/10}if(q<Ct*.004&&k===2)q=0;if(q)da=true;const U=q/Ct,day=k===1&&Math.abs(Us-U)<.02*Us;ph+=I*dt*1800;
    const cw=w?W*.56:W,ch=w?H:H*.55,xa=w?66:58,xk=cw*.36,xp=xk+38,xc=cw-(w?70:54),y1=30,yp=y1+13,y2=ch-16,yc=(yp+y2)/2+4,xd=(xp+xc)/2,r=clamp(ch*.07,11,17),wc=clamp(cw*.2,64,92);
    line([[xa,yc],[xa,y1],[xk,y1]],K.line,2.2);line([[xk,y1+26],[xk,y2]],K.line,2.2);line([[xa,yc],[xa,y2],[xc,y2],[xc,yc+9]],K.line,2.2);line([[xp,yp],[xc,yp],[xc,yc-9]],K.line,2.2);
    const kx=k===1?[xk+3,y1]:k===2?[xk+3,y1+26]:[xk+9,yp];line([[xp,yp],kx],'#1f2937',4);for(const p of[[xk,y1],[xk,y1+26],[xp,yp]])ball(p[0],p[1],3.6,'#fff','','','#1f2937');T('K',xp-4,yp-15,{s:14,w:700});T('nạp',xk-6,y1-12,{s:12,min:11,c:K.mut});T('phóng',xk-8,y1+29,{s:12,min:11,a:'right',c:K.mut,halo:true});
    pin(xa,yc,Math.min(70,(y2-y1)*.5),Us+' V');den(xd,yp,r,clamp((Math.abs(I)*RD/12)**1.5,0,1));
    // electron chạy dọc dây: nạp thì từ bản trên vòng qua nguồn về bản dưới
    if(Math.abs(I)>.0004){const top=[[xc,yc-28],[xc,yp],[xp,yp]],P=k===1?[...top,[xk,y1],[xa,y1],[xa,y2],[xc,y2],[xc,yc+28]]:[...top,[xk,y1+26],[xk,y2],[xc,y2],[xc,yc+28]],n=k===1?16:12;for(let i=0;i<n;i++){const s=(((i+ph*.11)/n)%1+1)%1,[x,y]=along(P,s);if(k===1&&Math.abs(x-xa)<2&&Math.abs(y-yc)<44||Math.abs(y-yp)<2&&Math.abs(x-xd)<r+3)continue;ball(x,y,4.6,'#2563eb','','','#fff');line([[x-2.2,y],[x+2.2,y]],'#fff',1.3)}}
    g.clearRect(xc-wc/2-2,yc-27,wc+4,17);g.clearRect(xc-wc/2-2,yc+13,wc+4,17);line([[xc,yc-28],[xc,yc-9]],K.line,2.2);line([[xc,yc+9],[xc,yc+30]],K.line,2.2);tu(xc,yc,wc,q>0?Math.max(1,Math.round(q/.12*9)):0);T('U = '+vn(U,1)+' V',xc-wc/2-8,yc,{a:'right',s:14,w:700,c:K.blue,halo:true});
    const gx=w?cw+46:46,gy=w?34:ch+24,gw=W-gx-26,gh=H-gy-22,ax=axes(gx,gy,gw,gh,{x:[0,120,w?20:20],y:[0,12,w?3:6],xl:'Q (mC)',yl:'U (V)'}),Q1=q*1e3;
    g.beginPath();g.moveTo(ax.X(0),ax.Y(0));g.lineTo(ax.X(Q1),ax.Y(U));g.lineTo(ax.X(Q1),ax.Y(0));g.fillStyle='rgba(245,158,11,.35)';g.fill();line([[ax.X(0),ax.Y(0)],[ax.X(Ct*12e3),ax.Y(12)]],'#94a3b8',1.5,[5,4]);line([[ax.X(0),ax.Y(0)],[ax.X(Q1),ax.Y(U)]],K.blue,2.6);ball(ax.X(Q1),ax.Y(U),5,K.blue);
    if(q)T('W = '+vn(q*U/2*1e3,0)+' mJ',ax.X(Q1)+9,ax.Y(U/2)+(w?0:-2),{a:'left',s:14,w:700,c:K.org,halo:true});
    say(`<p>${k===1?day?'Tụ đã đầy: U của tụ bằng U nguồn nên dòng điện ngừng, đèn tắt. <b>Chuyển K sang Phóng.</b>':'Nguồn kéo electron khỏi bản trên, đưa về bản dưới. U của tụ tăng dần nên dòng điện yếu dần.'
      :k===2?q?'Electron chạy từ bản âm qua đèn về bản dương. Năng lượng của tụ làm đèn sáng rồi yếu dần.':'Tụ đã hết điện. Chọn C lớn hơn rồi làm lại: đèn sáng lâu hơn hay ngắn hơn?'
      :q?`Tụ giữ điện tích ${vn(Q1,0)} mC dù đã ngắt khỏi nguồn. Phần tô màu dưới đồ thị là năng lượng của tụ.`:'Chuyển K sang Nạp, chờ đèn tắt hẳn rồi chuyển sang Phóng. Đèn lấy năng lượng từ đâu khi không còn nối với nguồn?'}</p>`)}
  else{const o=ghep(kieu,Us,c1,c2),cw=w?W*.55:W,ch=w?H:H*.56,xa=w?70:60,y1=w?26:16,y2=ch-(w?18:8),ym=(y1+y2)/2,wc=clamp(cw*.17,52,72),n=v=>Math.max(1,Math.round(v/72*6)),f=v=>vn(v,Math.abs(v-Math.round(v))<.005?0:1);
    if(kieu==='nt'){const xc=cw*.6,a=lerp(y1,y2,.27),b=lerp(y1,y2,.73);line([[xa,ym],[xa,y1],[xc,y1],[xc,a-9]],K.line,2.2);line([[xc,a+9],[xc,b-9]],K.line,2.2);line([[xc,b+9],[xc,y2],[xa,y2],[xa,ym]],K.line,2.2);tu(xc,a,wc,0);tu(xc,b,wc,0);for(const[y,c,U,j]of[[a,c1,o.U1,1],[b,c2,o.U2,2]]){g.save();const m=n(o.Q1);for(let i=0;i<m;i++){const z=xc+(i-(m-1)/2)*Math.min(13,wc/m)+((m%2)?6.5:0);dau(z,y-19,3,'#dc2626',1);dau(z,y+19,3,'#2563eb',0)}g.restore();T('C'+'₁₂'[j-1]+' = '+c+' µF',xc+wc/2+10,y-9,{a:'left',s:14,w:650});T('U'+'₁₂'[j-1]+' = '+f(U)+' V',xc+wc/2+10,y+10,{a:'left',s:14,c:K.blue})}}
    else{const xs=[cw*.45,cw*.79];line([[xa,ym],[xa,y1],[xs[1],y1],[xs[1],ym-9]],K.line,2.2);line([[xs[0],y1],[xs[0],ym-9]],K.line,2.2);line([[xs[0],ym+9],[xs[0],y2]],K.line,2.2);line([[xs[1],ym+9],[xs[1],y2],[xa,y2],[xa,ym]],K.line,2.2);ball(xs[0],y1,4,K.line);ball(xs[0],y2,4,K.line);xs.forEach((x,j)=>{const m=n([o.Q1,o.Q2][j]);tu(x,ym,wc,0);for(let i=0;i<m;i++){const z=x+(i-(m-1)/2)*Math.min(13,wc/m)+((m%2)?5:0);dau(z,ym-19,3,'#dc2626',1);dau(z,ym+19,3,'#2563eb',0)}T('C'+'₁₂'[j]+' = '+[c1,c2][j]+' µF',x+8,ym+(w?40:36),{a:'left',s:14,w:650,halo:true})})}
    pin(xa,ym,Math.min(74,(y2-y1)*.5),Us+' V');
    // thanh so sánh
    const bx=w?cw+44:38,by=w?26:ch+6,bw=W-bx-66,rh=Math.min(w?44:26,(H-by-14)/4.6),rows=[['U₁',o.U1,12,K.blue,' V'],['U₂',o.U2,12,K.blue,' V'],['Q₁',o.Q1,72,K.org,' µC'],['Q₂',o.Q2,72,K.org,' µC']],top=w?(H-rh*4.5)/2:by;
    rows.forEach(([t,v,m,c,u],i)=>{const y=top+rh*(i+(i>1?.5:0)+.5);T(t,bx-8,y,{a:'right',s:15,w:650});box(bx,y-rh*.32,bw,rh*.64,3,'#eef2f7');box(bx,y-rh*.32,Math.max(1,bw*v/m),rh*.64,3,c);T(f(v)+u,bx+bw+6,y,{a:'left',s:13,w:650})});
    const ok=kieu==='nt'?Math.abs(o.U1-2*o.U2)<1e-6:Math.abs(o.Q1-2*o.Q2)<1e-6;
    say(`<p>${kieu==='nt'?`Nối tiếp: hai tụ có cùng điện tích, tụ điện dung nhỏ hơn chịu hiệu điện thế lớn hơn.`:'Song song: hai tụ có cùng hiệu điện thế, tụ có C lớn hơn tích nhiều điện tích hơn.'} <b>C bộ = ${vn(o.Cb,Number.isInteger(o.Cb)?0:2)} µF.</b></p><p>${ok?'<span class="ok">Đúng rồi!</span>':'<b>Thử thách:</b>'} ${kieu==='nt'?'U₁ gấp đôi U₂.':'Q₁ gấp đôi Q₂.'}</p>`)}
});
