/*{"title":"Điện phân: ion nào phản ứng trước?","height":600,"out":118,"label":"Bình điện phân với anode bên trái và cathode bên phải"}*/
// A, K: các chất có mặt ở anode, cathode; w: chỉ số chất phản ứng; p: sản phẩm thoát ra (khí) hoặc bám điện cực.
const D={
 nc:{n:'NaCl nóng chảy',c:'#fde2bf',A:['Cl⁻'],aw:0,K:['Na⁺'],kw:0,ae:'2Cl⁻ → Cl₂ + 2e',ke:'Na⁺ + 1e → Na',ap:'Cl₂',kp:'Na',dep:'#d6dce5',liq:1,s:'2NaCl → 2Na + Cl₂'},
 cu:{n:'dung dịch CuSO₄',c:'#8fcdf0',A:['SO₄²⁻','H₂O'],aw:1,K:['Cu²⁺','H₂O'],kw:0,ae:'2H₂O → O₂ + 4H⁺ + 4e',ke:'Cu²⁺ + 2e → Cu',ap:'O₂',kp:'Cu',dep:'#c2622d',s:'2CuSO₄ + 2H₂O → 2Cu + O₂ + 2H₂SO₄'},
 na:{n:'dung dịch NaCl bão hoà',c:'#e6f1fa',A:['Cl⁻','H₂O'],aw:0,K:['Na⁺','H₂O'],kw:1,ae:'2Cl⁻ → Cl₂ + 2e',ke:'2H₂O + 2e → H₂ + 2OH⁻',ap:'Cl₂',kp:'H₂',mem:1,s:'2NaCl + 2H₂O → 2NaOH + H₂ + Cl₂'},
 ag:{n:'dung dịch AgNO₃',c:'#e6f1fa',A:['NO₃⁻','H₂O'],aw:1,K:['Ag⁺','H₂O'],kw:0,ae:'2H₂O → O₂ + 4H⁺ + 4e',ke:'Ag⁺ + 1e → Ag',ap:'O₂',kp:'Ag',dep:'#c3cad5',s:'4AgNO₃ + 2H₂O → 4Ag + O₂ + 4HNO₃'},
 cc:{n:'dung dịch CuCl₂',c:'#9bd6d3',A:['Cl⁻','H₂O'],aw:0,K:['Cu²⁺','H₂O'],kw:0,ae:'2Cl⁻ → Cl₂ + 2e',ke:'Cu²⁺ + 2e → Cu',ap:'Cl₂',kp:'Cu',dep:'#c2622d',s:'CuCl₂ → Cu + Cl₂'},
 so:{n:'dung dịch Na₂SO₄',c:'#e6f1fa',A:['SO₄²⁻','H₂O'],aw:1,K:['Na⁺','H₂O'],kw:1,ae:'2H₂O → O₂ + 4H⁺ + 4e',ke:'2H₂O + 2e → H₂ + 2OH⁻',ap:'O₂',kp:'H₂',s:'2H₂O → 2H₂ + O₂'}};
let k=pick(Object.keys(D),'nc'),on=true,t=0,dep=0,ions=[];
const r0=rng(7);
function reset(){dep=0;const d=D[k];ions=[];for(let i=0;i<12;i++){const an=i%2;ions.push({an,l:an?d.A[0]:d.K[0],x:d.mem&&an?.06+.36*r0():.1+.8*r0(),y:r0(),p:r0()*9})}info()}
function info(){const d=D[k],why=(L,w)=>L.length<2?`Chỉ có ${L[0]}`:`Có ${L[0]} và ${L[1]}: <b>${L[w]}</b> phản ứng trước`;
 say(`<div class="cols"><div><span class="an">Anode (+), oxi hoá</span><p>${why(d.A,d.aw)}</p><p class="eq">${d.ae}</p></div><div><span class="ca">Cathode (−), khử</span><p>${why(d.K,d.kw)}</p><p class="eq">${d.ke}</p></div></div><p>Cả bình: <b>${d.s}</b></p>`)}
select('Chất điện li (điện cực than chì)',Object.entries(D).map(([a,b])=>[a,b.n]),k,v=>{k=v;reset()});
seg('Nguồn điện',[[1,'Bật'],[0,'Tắt']],1,v=>on=!!v);reset();
start((W,H,dt)=>{const d=D[k];t+=dt;if(on)dep=Math.min(1,dep+dt/18);
 const bx=W*.08,bw=W*.84,by=H*.3,bh=H*.67,ew=Math.max(22,32*U),ax=W*.24,kx=W*.76,ey=H*.2,eh=H*.6,top=by+bh*.2,bot=by+bh-16;
 beaker(bx,by,bw,bh,.82,d.c);
 const wy=H*.09;line([[ax,ey],[ax,wy],[W/2-9,wy]],K.red,2.5);line([[W/2+9,wy],[kx,wy],[kx,ey]],K.ink,2.5);
 if(on){line([[W/2-9,wy-16],[W/2-9,wy+16]],K.red,3);line([[W/2+9,wy-9],[W/2+9,wy+9]],K.ink,7)}else{T('ngắt',W/2,wy,{s:13,c:K.mut})}
 T('+',W/2-26,wy-12,{w:700,s:18,c:K.red});T('−',W/2+28,wy-12,{w:700,s:18});
 box(ax-ew/2,ey,ew,eh,2,'#364152');
 if(d.dep&&!d.liq){const q=dep*9*U+(dep>0?2:0);box(kx-ew/2-q,top+4,ew+2*q,ey+eh-top-4+q,5,d.dep,'rgba(31,41,55,.5)',1)}
 box(kx-ew/2,ey,ew,eh,2,'#364152');
 T(W<480?'Anode':'Anode (+)',ax+ew/2+8,by-9*U,{a:'left',w:700,s:15,c:'#b91c1c'});T(W<480?'Cathode':'Cathode (−)',kx-ew/2-8,by-9*U,{a:'right',w:700,s:15,c:K.blue});
 if(d.mem){line([[W/2,top-6],[W/2,by+bh-3]],'#b45309',4,[9,7]);T('màng ngăn',W/2,by+bh*.12,{s:13,c:K.org,w:600,halo:true})}
 // ion
 const r=Math.max(14,16*U),X0=bx+r+4,X1=bx+bw-r-4;
 // đẩy các ion ra xa nhau để không chồng lên nhau
 if(dt)for(const a of ions)for(const b of ions)if(a!==b){const dx=(a.x-b.x)*(X1-X0),dy=(a.y-b.y)*(bot-top-2*r),q=Math.hypot(dx,dy)||1;if(q<2.2*r){a.y=clamp(a.y+(dy/q||.5)*dt*.35,0,1);a.x=clamp(a.x+dx/q*dt*.05,0,1);if(d.mem)a.x=a.an?Math.min(a.x,.44):a.x}}
 ions.forEach(n=>{const tx=(n.an?ax:kx),cx=lerp(X0,X1,n.x),dir=Math.sign(tx-cx);n.p+=dt;
  if(on){n.x+=dir*dt*.07;const hit=Math.abs(tx-cx)<ew/2+r+6+(n.an?0:dep*8*U);if(hit){const win=n.an?d.aw===0:d.kw===0;if(win){n.x=d.mem&&n.an?.4:(n.an?.66:.34)+.1*(r0()-.5);n.y=r0();n.b=0}else n.x-=dir*dt*.07}}
  n.b=Math.min(1,(n.b??1)+dt*1.5);g.globalAlpha=n.b;
  let x=lerp(X0,X1,n.x)+Math.sin(n.p*1.3)*3;const lim=ew/2+r+(n.an?2:2+dep*8*U);for(const c of[ax,kx])if(Math.abs(x-c)<lim)x=c+(x<c?-1:1)*lim;const y=lerp(top+r+4,bot-r,n.y)+Math.cos(n.p)*4;ball(x,y,r,n.an?'#e9f7ee':'#f1eaff',n.l,n.an?K.green:K.vio,n.an?K.green:K.vio);g.globalAlpha=1});
 // bọt khí / chất lỏng
 const bub=(x,s,c)=>{for(let i=0;i<9;i++){const q=(t*.35+i/9)%1,sd=i%2?1:-1;ball(x+sd*(ew/2+6+Math.sin(i*7+q*6)*4),lerp(ey+eh,top+3,q),2.5+i%3,c,'','',K.line)}};
 if(on){bub(ax,0,d.ap==='Cl₂'?'#eef6a8':'#fff');if(!d.dep)bub(kx,0,'#fff');if(d.liq)for(let i=0;i<6;i++){const q=(t*.25+i/6)%1;ball(kx+(i%2?1:-1)*(ew/2+7),lerp(ey+eh,top+6,q),4+i%2*2,'#d6dce5','','',K.line)}
  T((d.ap)+' ↑',ax-ew/2-8,top-12*U,{a:'right',w:700,s:15});T(d.kp+(d.dep?'':' ↑'),kx+ew/2+8,top-12*U,{a:'left',w:700,s:15})}
});
