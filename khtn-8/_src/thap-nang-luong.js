/*{"title":"Dòng năng lượng và vòng tuần hoàn các chất","height":590,"out":64,"label":"Đồng cỏ với cỏ, châu chấu, ếch, rắn và sinh vật phân giải; năng lượng mất dần thành nhiệt, chất dinh dưỡng quay vòng"}*/
// ?che-do=nang-luong | chat ; ?pt=5..20 (% truyền lên bậc trên) ; ?vs=0 (không có sinh vật phân giải) ; ?t=giây chạy trước
let che=Q.get('che-do')==='chat'?'chat':'nl',pt=+(Q.get('pt')||10),vs=Q.get('vs')!=='0',tg=0,NL=[],CH=[],du=0;
const TEN=['cỏ','châu chấu','ếch','rắn'],SV=['co','chauchau','ech','ran'],MAU=['#4d9a3a','#86b63c','#2f7d4a','#a8782f'],rr=()=>Math.random(),sk=k=>k>=1e4?'10 000':k>=100?String(Math.round(k)):vn(k,k%1>.04&&k<100?1:0);
const M0=()=>{NL=[];CH=Array.from({length:36},(_,i)=>({o:'dat',u:nhNg(i+5),v:nhNg(i+60),cho:nhNg(i+9)*6}))};M0();
const sg=seg('',[['nl','Năng lượng'],['chat','Chất dinh dưỡng']],che,v=>{che=v;M0();doi()}),rp=range('Phần truyền lên bậc trên',5,20,1,pt,v=>v+'%',v=>pt=v),bv=button('',()=>{vs=!vs;doi()}),bl=button('Làm lại',()=>{vs=true;M0();doi()});
function doi(){nhHien(che==='nl',rp);nhHien(che==='chat',bv,bl);bv.textContent=vs?'Bỏ sinh vật phân giải':'Thêm sinh vật phân giải'}doi();
// vị trí: 4 bậc xếp từ trái sang phải, mặt đất ở G
let X=[],G0=0,W0=0,H0=0,w=true;const vt=o=>o==='dat'?[W0*.2,(G0+H0)/2]:o==='xac'?[W0*.66,G0+14]:o==='vs'?[W0*.5,(G0+H0)/2+4]:[X[o],G0-(w?30:24)];
function buoc(dt){du+=dt;
  // năng lượng: hạt vàng từ Mặt Trời vào cỏ; lên mỗi bậc chỉ giữ lại một phần nhỏ, còn lại thành nhiệt bay đi (số hạt chỉ minh hoạ, số liệu ghi trên tháp)
  if(che==='nl'){while(du>.07){du-=.07;if(NL.length<260)NL.push({b:-1,s:0,c:rr(),e:rr()})}for(const p of NL){p.s+=dt*(p.nh?.7:.85);if(p.s>=1&&!p.nh){p.s=0;p.b++;const g1=[.62,.5,.42,0][p.b];if(p.b>=0&&(p.b>=3||rr()>g1)){p.nh=1;p.c=rr()}}}NL=NL.filter(p=>!(p.nh&&p.s>1))}
  // chất: 36 hạt, không sinh thêm, không mất đi
  else for(const p of CH){if(p.den!==undefined){p.s+=dt*.75;if(p.s>=1){p.o=p.den;p.den=undefined;p.cho=1.2+rr()*3.2;p.u=rr();p.v=rr()}}else{p.cho-=dt;if(p.cho<0){let d;if(p.o==='dat')d=0;else if(p.o==='xac')d=vs?'vs':undefined;else if(p.o==='vs')d='dat';else d=p.o<3&&rr()<.45?p.o+1:'xac';if(d!==undefined){p.den=d;p.s=0}else p.cho=.5}}}}
for(let i=0,n=+(Q.get('t')||5)*30;i<n;i++)buoc(1/30);
function net(x,y,a){line(Array.from({length:7},(_,i)=>[x+Math.sin(i*1.4)*2.4,y-i*3]),`rgba(220,38,38,${a})`,2)}
start((W,H,dt)=>{tg+=dt;if(dt)buoc(dt);w=W>560;W0=W;const thap=che==='nl'?(w?150:128):0,hs=H-thap;H0=hs;G0=che==='nl'?hs-18:hs*.42;X=[.16,.4,.64,.88].map(c=>c*W);
  // cảnh
  g.fillStyle='#e8f4fc';g.fillRect(0,0,W,G0);g.fillStyle='#8b6a45';g.fillRect(0,G0,W,hs-G0);g.fillStyle='#a5c977';g.fillRect(0,G0-5,W,9);
  const mx=w?46:26,my=w?42:26;for(let i=0;i<12;i++){const a=i*TAU/12+tg*.15;line([[mx+Math.cos(a)*(w?30:20),my+Math.sin(a)*(w?30:20)],[mx+Math.cos(a)*(w?38:26),my+Math.sin(a)*(w?38:26)]],'#f59e0b',3)}ball(mx,my,w?25:16,'#fcd34d','','','#f59e0b');
  const cs=w?74:50;for(let i=-1;i<2;i++)svVe('co',X[0]+i*cs*.42,G0-cs*.36+(i?3:0),cs*(i?.7:.86));for(let i=1;i<4;i++){svVe(SV[i],X[i],G0-cs*.33,cs);arrow(X[i-1]+cs*.64,G0-cs*.4,X[i]-cs*.62,G0-cs*.4,'#475569',2.4)}
  TEN.forEach((t,i)=>T(t,X[i],G0-cs*.98,{s:14,min:12,w:650,halo:true}));
  if(che==='nl'){for(const p of NL){if(p.nh){const[x,y]=vt(p.b);const a=.85*(1-p.s);net(x+(p.c-.5)*cs*.9,y-cs*.62-p.s*(G0-cs*1.5),a)}else{const a=p.b<0?[mx+14,my+14]:vt(p.b),b=vt(p.b+1),s=p.s,x=lerp(a[0],b[0],s)+(p.e-.5)*16,y=lerp(a[1],b[1],s)+(p.c-.5)*14-(p.b<0?0:Math.sin(s*Math.PI)*8);g.beginPath();g.arc(x,y,w?3.6:3,0,TAU);g.fillStyle='#f59e0b';g.fill();g.strokeStyle='#92400e';g.lineWidth=.8;g.stroke()}}
    T('nhiệt toả ra môi trường',W*(w?.62:.6),w?16:12,{s:14,min:12,w:650,c:K.red,halo:true});
    // tháp năng lượng vẽ đúng tỉ lệ bề rộng
    const E=[1e4,0,0,0];for(let i=1;i<4;i++)E[i]=E[i-1]*pt/100;const y0=hs+(w?26:24),bh=(thap-(w?32:30))/4,cw=w?W*.52:W*.46,cx=w?W*.44:W*.5;T(w?'Tháp năng lượng (bề rộng vẽ đúng tỉ lệ)':'Tháp năng lượng, đúng tỉ lệ',W/2,hs+12,{s:13,min:12,c:K.mut});
    for(let i=0;i<4;i++){const y=y0+(3-i)*bh,b=Math.max(1.2,E[i]/1e4*cw);box(cx-b/2,y+1.5,b,bh-3,1,MAU[i]);T(TEN[i],cx-cw/2-10,y+bh/2,{a:'right',s:14,min:12,w:600});T(sk(E[i])+' kJ',cx+cw/2+10,y+bh/2,{a:'left',s:14,min:12,w:700})}
    say(`<p>${pt===10?'Cỏ giữ được 10 000 kJ, tới rắn chỉ còn 10 kJ. Phần lớn năng lượng được dùng để sống rồi <b>toả thành nhiệt</b>, không quay lại.':pt<10?`Chỉ ${pt}% lên được bậc trên: rắn còn ${sk(E[3])} kJ. Vì vậy chuỗi thức ăn thường ngắn, ít khi quá 5 mắt xích.`:`Dù ${pt}% lên được bậc trên, rắn cũng chỉ còn ${sk(E[3])} kJ. Năng lượng luôn giảm qua từng bậc.`}</p>`)}
  else{// sinh vật phân giải trong đất và xác, chất thải
    const[vx,vy]=vt('vs'),[xx,xy]=vt('xac'),[dx,dy]=vt('dat');if(vs){arrow(xx+4,xy+16,vx+(w?74:52),vy-10,'rgba(255,255,255,.75)',2.4);arrow(vx-(w?66:44),vy,dx+(w?58:40),vy,'rgba(255,255,255,.75)',2.4);arrow(X[0],dy-22,X[0],G0+8,'rgba(255,255,255,.75)',2.4);const z=w?1:.72,nx=W*.52;for(const[a,k]of[[-11,24],[9,30]])svVe('nam',nx+a*z,G0-k*z*.36,k*z);for(let i=0;i<9;i++){const a=-1+i/4;line([[nx,G0+4],[nx+a*12*z,lerp(G0,vy,.4)],[vx+a*44*z,vy-6+Math.abs(a)*4],[vx+a*58*z,vy+14]],'rgba(255,247,237,.6)',1.3)}for(let i=0;i<11;i++){const a=vx+(i-5)*11*z,b=vy+8+Math.sin(tg*2+i*2)*3+(i%3)*8;line([[a,b],[a+6,b-2+(i%2)*4]],'#fde68a',4)}}
    T('chất dinh dưỡng',dx,dy+(w?36:34),{s:13.5,min:11.5,w:650,c:'#fff',halo:'#5b4227'});T('trong đất',dx,dy+(w?52:49),{s:13.5,min:11.5,w:650,c:'#fff',halo:'#5b4227'});T(vs?'nấm, vi khuẩn phân giải':'không còn phân giải',vx+(w?0:24),vy+(w?42:46),{s:13.5,min:11.5,w:650,c:vs?'#fff':'#fecaca',halo:'#5b4227'});T('xác, chất thải',W*.8,G0+(w?22:34),{s:13.5,min:11.5,w:650,c:'#fff',halo:'#5b4227'});
    const D={dat:0,xac:0};for(const p of CH){const A=o=>{const[a,b]=vt(o);const s=o==='dat'?[W*.3,34]:o==='xac'?[W*.36,8]:o==='vs'?[60,16]:[cs*.6,cs*.42];return[a+(p.u-.5)*s[0],b+(p.v-.5)*s[1]]};let q=A(p.o);if(p.den!==undefined){const b=A(p.den),s=ease(p.s);q=[lerp(q[0],b[0],s),lerp(q[1],b[1],s)-(typeof p.den==='number'&&p.den>0?Math.sin(s*Math.PI)*16:0)]}else if(p.o in D)D[p.o]++;ball(q[0],q[1],w?5:4,'#7c3aed','','','#fff')}
    T(`Luôn có ${CH.length} hạt`,W-8,w?18:14,{a:'right',s:15,min:13,w:700,c:K.vio});
    say('<p>'+(vs?'Theo một hạt màu tím: đất → cỏ → động vật → xác, chất thải → sinh vật phân giải → đất. Các chất <b>quay vòng</b>, còn năng lượng thì không.':D.xac>CH.length*.8?`<span class="no">Vòng tuần hoàn đã đứt.</span> Chất dinh dưỡng kẹt trong xác và chất thải, đất cạn dần nên cỏ không còn gì để hút.`:'Không còn nấm và vi khuẩn phân giải. Chờ một lúc xem các hạt dồn về đâu.')+'</p>')}
});
