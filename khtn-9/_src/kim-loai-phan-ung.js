/*{"title":"Kim loại nào phản ứng mạnh hơn?","height":590,"out":112,"label":"Giá ống nghiệm chứa các mẩu kim loại trong cùng một chất thử, có bọt khí hoặc kim loại bám"}*/
// ?che-do=xep-hang: kim loại ẩn danh X, Y, Z. ?chat=nuoc|hcl|cu|ag, ?kl=Mg,Fe,..., ?t=giây đã trôi qua.
const MAU={Na:'natri',Ca:'calcium',Mg:'magnesium',Al:'nhôm',Zn:'kẽm',Fe:'sắt',Cu:'đồng',Ag:'bạc'},TT=Object.keys(MAU);
const CH={nuoc:['Nước','#dcecf9'],hcl:['HCl','#e6f1ee'],cu:['CuSO₄','#7cc0f0'],ag:['AgNO₃','#e8eef4']};
const PT={nuoc:{Na:'2Na + 2H₂O → 2NaOH + H₂',Ca:'Ca + 2H₂O → Ca(OH)₂ + H₂'},
 hcl:{Ca:'Ca + 2HCl → CaCl₂ + H₂',Mg:'Mg + 2HCl → MgCl₂ + H₂',Al:'2Al + 6HCl → 2AlCl₃ + 3H₂',Zn:'Zn + 2HCl → ZnCl₂ + H₂',Fe:'Fe + 2HCl → FeCl₂ + H₂'},
 cu:{Na:'2Na + 2H₂O → 2NaOH + H₂',Ca:'Ca + 2H₂O → Ca(OH)₂ + H₂',Mg:'Mg + CuSO₄ → MgSO₄ + Cu',Al:'2Al + 3CuSO₄ → Al₂(SO₄)₃ + 3Cu',Zn:'Zn + CuSO₄ → ZnSO₄ + Cu',Fe:'Fe + CuSO₄ → FeSO₄ + Cu'},
 ag:{Na:'2Na + 2H₂O → 2NaOH + H₂',Ca:'Ca + 2H₂O → Ca(OH)₂ + H₂',Mg:'Mg + 2AgNO₃ → Mg(NO₃)₂ + 2Ag',Al:'Al + 3AgNO₃ → Al(NO₃)₃ + 3Ag',Zn:'Zn + 2AgNO₃ → Zn(NO₃)₂ + 2Ag',Fe:'Fe + 2AgNO₃ → Fe(NO₃)₂ + 2Ag',Cu:'Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag'}};
// b: mức bọt khí 0..1; d: màu kim loại bám; s: màu dung dịch về sau; kt: màu kết tủa; v: nhanh chậm; x: hiện tượng; y: nguyên nhân; g: ghi vào bảng ẩn danh
function kq(m,c){const i=TT.indexOf(m),p=PT[c][m];
 if(c==='hcl'&&m==='Na')return{cam:1,x:'Không thả natri vào acid: phản ứng quá mãnh liệt, gây nổ.',y:'Natri đã phản ứng mạnh ngay cả với nước.'};
 if(i<2&&c!=='hcl'){const k={nuoc:'',cu:'#2f7fd1',ag:'#6b4a35'}[c];return{p,b:m==='Na'?1:.75,kt:k||(m==='Ca'?'#f8fafc':''),s:c==='cu'?'#c3e2f7':m==='Ca'?'#eef2f5':'',v:.12,g:k?'kết tủa':'bọt nhanh',x:(m==='Na'?'Natri chạy trên mặt nước, tan dần, có bọt khí.':'Có nhiều bọt khí, '+(k?'':'nước vẩn đục.'))+(k?(m==='Na'?' Xuất hiện ':'xuất hiện ')+(c==='cu'?'kết tủa xanh.':'kết tủa nâu đen.'):''),y:k?`${hoa(m)} phản ứng với nước trước, nên không đẩy được ${c==='cu'?'đồng':'bạc'} ra khỏi muối.`:'Kim loại hoạt động hoá học mạnh, phản ứng được với nước ở nhiệt độ thường.'}}
 if(!p)return{b:0,v:0,g:'không',x:'Không có hiện tượng gì.',y:c==='nuoc'?`${hoa(m)} không phản ứng với nước ở nhiệt độ thường.`:c==='hcl'?`${hoa(m)} đứng sau H nên không đẩy được hydrogen ra khỏi acid.`:m==='Cu'||c==='ag'?`${hoa(m)} không đẩy được chính nó ra khỏi muối.`:'Bạc hoạt động yếu hơn đồng nên không đẩy được đồng ra khỏi muối.'};
 if(c==='hcl'){const b={Ca:1,Mg:.8,Al:.55,Zn:.38,Fe:.15}[m];return{p,b,v:.03*b+.005,tre:m==='Al'?1:0,g:b>.9?'bọt mạnh':b>.6?'bọt nhanh':'bọt chậm',x:m==='Al'?'Lúc đầu ít bọt, sau đó bọt khí thoát ra nhanh dần.':`Bọt khí thoát ra ${b>.9?'rất mạnh':b>.6?'nhanh':b>.3?'vừa phải':'chậm'}.`,y:m==='Al'?'Acid phải hoà tan lớp oxide bảo vệ trước rồi mới gặp nhôm.':'Kim loại đứng trước H đẩy được hydrogen ra khỏi acid.'}}
 const d=c==='cu'?'#b8562a':'#77818e',k=c==='cu'?'Đồng':'Bạc';return{p,b:0,d,v:{Mg:.2,Al:.05,Zn:.15,Fe:.1,Cu:.1}[m],g:'có bám',s:c==='cu'?(m==='Fe'?'#cfe6dc':'#dcecf6'):(m==='Cu'?'#a5d5f2':''),x:(c==='cu'?'Lớp đồng màu đỏ bám vào, màu xanh nhạt dần.':'Lớp bạc màu xám bám vào'+(m==='Cu'?', dung dịch chuyển xanh.':'.'))+(m==='Al'?' Phản ứng chậm vì có lớp oxide cản.':''),y:`${hoa(m)} hoạt động mạnh hơn ${k.toLowerCase()} nên đẩy ${k.toLowerCase()} ra khỏi muối.`}}
const hoa=m=>MAU[m][0].toUpperCase()+MAU[m].slice(1);
const coil=Array.from({length:49},(_,i)=>[.26*Math.sin(i/48*TAU*5),.08+.95*i/48]);
const SH={Na:{p:[[-.04,.1],[.04,.1]],w:.34,c:'#cfd5dd'},Ca:{p:[[-.12,.2],[.14,.2]],w:.36,c:'#c4beb0'},Mg:{p:[[-.25,.95],[.12,.68],[-.15,.4],[.12,.14]],w:.12,c:'#c3cad3'},Al:{p:[[-.22,1],[.12,.14]],w:.22,c:'#dde2e8'},Zn:{p:[[-.12,.2],[.14,.2],[.0,.42]],w:.3,c:'#929eac'},Fe:{p:[[-.28,1.15],[.12,.1]],w:.1,c:'#717b88',mu:1},Cu:{p:coil,w:.075,c:'#c8662f'},Ag:{p:[[-.25,1.05],[-.1,.6],[.12,.12]],w:.1,c:'#e8ebef'},'?':{p:[[-.12,.55],[.1,.2]],w:.32,c:'#8d96a3'}};
let mode=Q.get('che-do')==='xep-hang'?'xep-hang':'thu',ch=CH[Q.get('chat')]?Q.get('chat'):'hcl',ong=[],sel=0,nxt=0,ghi={},an=[],tl='',kqs='';
const s0=+Q.get('t')||0,them=m=>({m,a:s0,r:kq(m,ch)});
function boMoi(){const G=[['Ca'],['Mg'],['Zn','Fe'],['Cu'],['Ag']];while(G.length>3)G.splice(Math.floor(Math.random()*G.length),1);an=G.map(x=>x[Math.floor(Math.random()*x.length)]);for(let i=2;i>0;i--){const j=Math.floor(Math.random()*(i+1));[an[i],an[j]]=[an[j],an[i]]}ghi={};kqs=''}
function vao(){nhHien(mode==='thu',kl.box);nhHien(mode!=='thu',tls);bkt.style.display=bm.style.display=mode==='thu'?'none':'';
 if(mode==='thu'){ong=(Q.get('kl')||'Mg,Fe,Cu').split(',').filter(m=>MAU[m]).slice(0,4).map(them);sel=-1;nxt=ong.length%4}else{thuHet()}info()}
function thuHet(){ong=an.map(them);ghi[ch]=ong.map(o=>o.r.g)}
function info(){if(mode==='thu'){if(sel<0){kl.set('');say('<p><b>Ống nào có nhiều bọt khí nhất, ống nào không có?</b> Từ đó đoán kim loại nào phản ứng mạnh hơn.</p><p>Sau đó thả thêm kim loại khác hoặc đổi chất thử.</p>');return}const o=ong[sel],r=o.r;kl.set(o.m);say(`<p><b>${hoa(o.m)} + ${ch==='nuoc'?'nước':'dung dịch '+CH[ch][0]}:</b> ${r.x} ${r.y}</p><p class="eq">${r.p||(r.cam?'Không làm thí nghiệm này':'Không có phản ứng')}</p>`)}
 else say(`<table class="gh"><tr><th></th>${Object.values(CH).map(c=>`<th>${c[0]}</th>`).join('')}</tr>${'XYZ'.split('').map((n,i)=>`<tr><th>${n}</th>${Object.keys(CH).map(c=>`<td>${ghi[c]?ghi[c][i]:'?'}</td>`).join('')}</tr>`).join('')}</table><p>${kqs||'Đổi chất thử để điền bảng, rồi xếp X, Y, Z từ mạnh đến yếu.'}</p>`)}
const st=document.createElement('style');st.textContent='.gh{border-collapse:collapse;width:100%;font-size:13px;line-height:1.25;margin-bottom:3px}.gh td,.gh th{border:1px solid #d5dbe5;padding:1px 3px;text-align:center}@media(max-width:480px){#pause{order:-1}}';document.head.append(st);
const md=seg('',[['thu','Thử kim loại'],['xep-hang','Xếp hạng X, Y, Z']],mode,v=>{mode=v;vao()});md.box.style.order=-2;
seg('Chất thử',Object.entries(CH).map(([k,v])=>[k,v[0]]),ch,v=>{ch=v;sel=Math.max(0,sel);if(mode==='thu')ong=ong.map(o=>them(o.m));else thuHet();info()});
const kl=seg('Thả kim loại',TT.map(m=>[m,m]),'Cu',m=>{let i=ong.findIndex(o=>o.m===m);if(i<0){i=ong.length<4?ong.length:nxt;nxt=(i+1)%4}ong[i]={...them(m),a:0};sel=i;info()});
const tls=select('Mạnh → yếu',[['','Chọn thứ tự'],...['XYZ','XZY','YXZ','YZX','ZXY','ZYX'].map(s=>[s,s.split('').join(' > ')])],'',v=>tl=v);
const bkt=button('Kiểm tra',()=>{if(!tl)kqs='Chọn một thứ tự trước đã.';else{const d='XYZ'.split('').sort((a,b)=>TT.indexOf(an['XYZ'.indexOf(a)])-TT.indexOf(an['XYZ'.indexOf(b)])).join('');kqs=tl===d?`<span class="ok">Đúng.</span> X là ${MAU[an[0]]}, Y là ${MAU[an[1]]}, Z là ${MAU[an[2]]}.`:'<span class="no">Chưa đúng.</span> '+(Object.keys(ghi).length<4?'Thử thêm chất khác.':'So tốc độ bọt khí trong HCl và kim loại bám trong AgNO₃.')}info()},true);
const bm=button('Bộ mới',()=>{boMoi();tls.value=tl='';thuHet();info()});
boMoi();if(Q.get('an'))an=Q.get('an').split(',');vao();
const mix=(a,b,t)=>{const f=(c,i)=>parseInt(c.slice(1+2*i,3+2*i),16);return`rgb(${[0,1,2].map(i=>Math.round(lerp(f(a,i),f(b,i),t)))})`};
let HIT=[];
start((W,H,dt)=>{const n=mode==='thu'?4:3,sw=Math.min(W/n,170),x0=W/2-sw*n/2,w=Math.min(sw*.54,H*.17),top=H*.1,h=H*.72,base=top+h;HIT=[];
 // giá gỗ
 const gx=x0+sw*.08,gw=sw*n-sw*.16,yk=top+h*.2;box(gx,base+4,gw,H*.04,4,'#c99a62','#7c5a30',1.4);for(const x of[gx+4,gx+gw-14])box(x,yk,10,base-yk+6,2,'#b98850','#7c5a30',1.2);box(gx,yk,gw,H*.035,4,'#d9ad78','#7c5a30',1.4);
 for(let i=0;i<n;i++){const x=x0+sw*(i+.5),o=ong[i];HIT.push(x);if(!o){hhOng(x,top,w,h,0,'#fff');T('trống',x,base+H*.04+18,{s:13,c:K.mut});continue}
  o.a+=dt;const r=o.r,a=Math.max(0,o.a-.5),e=1-Math.exp(-a*(r.v||0)*1.4),C0=CH[ch][1],c=r.s?mix(C0,r.s,e):C0,S=SH[mode==='thu'?o.m:'?'],na=o.m==='Na',cw=sw*.68,ct=top+h*.45,ch2=base-ct;
  const fall=ease(clamp(o.a/.5,0,1)),left=na?1-.97*clamp(a*.1,0,1):r.b?1-.35*clamp(a*r.b*.04,0,1):1;
  const ve=(Y,Yb)=>{const u=w,k=h*.36,pos=S.p.map(([p,q])=>[x+p*u*left+(r.cam?0:0),Yb-q*k*left-(1-fall)*h*.5]);
   if(na){const yy=r.cam?ct-H*.11:lerp(ct-H*.12,Y-2,fall),xx=x+(r.cam||fall<1?0:Math.sin(o.a*2.3)*cw*.3);if(!r.cam&&fall===1&&left>.05)hhBot([[xx-6,Y+9],[xx+6,Y+9]],Y,o.a,12,1.6,2.6);
     if(r.kt&&e>.02){g.globalAlpha=Math.min(.85,e*1.4);for(let j=0;j<26;j++)ball(x+(nhNg(j)-.5)*cw*.82,Yb-5-nhNg(j+40)*9*e,3+2*nhNg(j+7),r.kt,'','',r.kt);g.globalAlpha=1}
     if(left>.04){ball(xx,yy,u*.17*Math.cbrt(left)+1,S.c,'','','#64748b')}return}
   if(r.kt&&e>.02){g.globalAlpha=.8;for(let j=0;j<34;j++){const q=(o.a*.12+nhNg(j))%1;ball(x+(nhNg(j*3)-.5)*w*.8,lerp(Y+6,Yb-4,q),2.2,r.kt,'','','rgba(100,116,139,.35)')}g.globalAlpha=1}
   line(pos,'#3f4a59',S.w*u*left+2.4);line(pos,S.c,S.w*u*left);if(S.mu){const[p,q]=pos;line([[p[0]-u*.13,p[1]+1],[p[0]+u*.12,p[1]-u*.05]],'#3f4a59',4.5)}
   if(r.d&&e>.01){for(let j=0;j<120;j++){if(j/120>e*1.3)break;const q=along(pos,((j*37)%120)/120),z=nhNg(j+3)*TAU,R=S.w*u*.5+1;ball(q[0]+Math.cos(z)*R,q[1]+Math.sin(z)*R*.8,1.4+2.4*e*nhNg(j+8),r.d,'','','rgba(60,30,15,.3)')}}
   const b=r.b*(r.tre?clamp((a-3)/5,.06,1):1);if(b&&fall===1&&left>.05)hhBot(pos,Y,o.a,Math.round(6+b*58),.35+b*.75,1.6+w*.026)};
  if(na){const Y=nhCoc(x-cw/2,ct,cw,ch2,.62,c);ve(Y,base);if(r.cam){const R=Math.min(15,cw*.2),yy=ct-H*.2;ball(x,yy,R,'#fff','','','#dc2626');g.lineWidth=3.5;g.strokeStyle='#dc2626';g.stroke();line([[x-R*.7,yy-R*.7],[x+R*.7,yy+R*.7]],'#dc2626',3.5)}}else hhOng(x,top,w,h,.66,c,ve);
  const t=mode==='thu'?o.m:'XYZ'[i],ac=mode==='thu'&&i===sel,ty=base+H*.04+17;if(ac)box(x-sw*.42,ty-11,sw*.84,22,11,'#dbe7fd');T(mode==='thu'?(W<420?t:t+' ('+MAU[o.m]+')'):'Kim loại '+t,x,ty,{w:700,s:15,c:ac?'#1d4ed8':K.ink})}
 T(ch==='nuoc'?'Nước, nhiệt độ thường':'Dung dịch '+CH[ch][0]+(ch==='hcl'?' loãng':''),8,11,{a:'left',s:14,w:600,c:K.mut});
});
$('stage').firstElementChild.addEventListener('click',e=>{if(mode!=='thu')return;const x=e.offsetX;let b=-1,d=70;HIT.forEach((q,i)=>{if(Math.abs(q-x)<d&&ong[i]){d=Math.abs(q-x);b=i}});if(b>=0){sel=b;info()}});
