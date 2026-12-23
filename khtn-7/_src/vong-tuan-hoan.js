/*{"title":"Hai vòng tuần hoàn ở người","height":620,"out":66,"label":"Sơ đồ tim bốn ngăn ở giữa, mao mạch phổi phía trên, mao mạch các cơ quan phía dưới, một tế bào máu chạy dọc mạch máu"}*/
// ?vong=hai|nho|lon ; u: vị trí 0..1 trên chặng đang xem
const A0=[84,24,40],A1=[236,48,48],hoa=(k,w=0)=>`rgb(${A0.map((v,i)=>{const c=lerp(v+40*(i?0:1),A1[i],k);return Math.round(lerp(c,255,w))})})`;
// chặng: tên, đường đi, độ giàu O₂ đầu và cuối, thời lượng, câu giải thích
const C=[['Tâm nhĩ phải','M128 206C136 208 148 206 156 214C160 222 162 228 163 236',0,0,1,'Máu từ khắp cơ thể về tới tim, rồi xuống tâm thất phải.'],
['Tâm thất phải','M163 236C164 256 168 276 180 280C190 276 190 256 189 236',0,0,1,'Tâm thất phải co lại, đẩy máu lên phổi.'],
['Động mạch phổi','M189 236L189 172C188 146 166 142 144 142C120 141 112 128 112 106L112 84C112 70 118 62 130 60',0,0,1.6,'Động mạch phổi đưa máu đỏ thẫm, nghèo O₂ từ tim lên phổi.'],
['Mao mạch phổi','M130 60C150 42 172 72 200 56C228 40 250 72 270 60',0,1,1.8,'Máu <b>nhận O₂ và thải CO₂</b> nên chuyển sang đỏ tươi.'],
['Tĩnh mạch phổi','M270 60C284 62 290 72 290 88L290 160C289 188 282 196 268 200',1,1,1.6,'Tĩnh mạch phổi đưa máu đỏ tươi, giàu O₂ về tim.'],
['Tâm nhĩ trái','M268 200C256 202 244 206 240 214C238 222 238 228 238 236',1,1,1,'Máu giàu O₂ vào tâm nhĩ trái, rồi xuống tâm thất trái.'],
['Tâm thất trái','M238 236C240 262 240 290 228 294C214 286 214 258 213 236',1,1,1,'Tâm thất trái có thành dày nhất vì phải đẩy máu đi khắp cơ thể.'],
['Động mạch chủ','M213 236L213 160C213 126 236 118 270 118C318 118 338 138 338 180L338 350C338 392 318 410 280 412',1,1,2.2,'Động mạch chủ đưa máu giàu O₂ và chất dinh dưỡng đi nuôi cơ thể.'],
['Mao mạch cơ quan','M280 412C256 430 230 394 200 412C170 430 144 396 120 412',1,0,1.8,'Máu <b>trao O₂ và chất dinh dưỡng</b> cho tế bào, nhận CO₂ và chất thải nên thành đỏ thẫm.'],
['Tĩnh mạch chủ','M120 412C82 410 62 392 62 350L62 250C62 214 84 204 128 206',0,0,2.2,'Tĩnh mạch chủ đưa máu nghèo O₂ về tim.']];
for(const c of C)c.p=svDi(c[1],50);
const VG={hai:[0,10],nho:[1,6],lon:[6,11]};let vg=VG[Q.get('vong')]?Q.get('vong'):'hai',u=+(Q.get('u')||0),tu=!Q.has('u'),tg=0;
// vị trí thực (chặng, phần) theo thời lượng
function o(u){const[a,b]=VG[vg];let T0=0;for(let i=a;i<b;i++)T0+=C[i%10][4];let d=clamp(u,0,.99999)*T0;for(let i=a;i<b;i++){const l=C[i%10][4];if(d<l)return[i%10,d/l];d-=l}return[(b-1)%10,1]}
const sv0=seg('Vòng tuần hoàn',[['hai','Cả hai'],['nho','Vòng nhỏ'],['lon','Vòng lớn']],vg,v=>{vg=v;u=0;tu=1;ru.put(0)}),ru=range('Tế bào máu ở',0,1,.002,u,()=>C[o(u)[0]][0],v=>{u=v;tu=0}),bl=button('Đi tiếp',()=>{if(u>=1)u=0;tu=1});ru.closest('.f').style.flex='1 1 190px';
const hien=i=>vg==='hai'||(vg==='nho')===(i>=1&&i<=5);
function ong(i){const c=C[i],w=i===7||i===9?19:17;if(c[2]!==c[3])return;g.save();g.globalAlpha=hien(i)?1:.16;g.lineCap='butt';const P=c.p;const L=(k,w)=>{g.beginPath();P.forEach((q,j)=>j?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.strokeStyle=k;g.lineWidth=w;g.stroke()};L('#fff',w+7);L(c[2]?'#9f1d24':'#4a0f1c',w+2.5);L(hoa(c[2],c[2]?.12:.08),w);L(hoa(c[2],.34),w*.28);for(const f of i>6?[.2,.5,.8]:[.3,.72]){const a=along(P,f),b=along(P,f+.02),r=Math.atan2(b[1]-a[1],b[0]-a[0]);svO(a[0],a[1],1,()=>line([[-4,-5],[3,0],[-4,5]],'#fff',2.6),r)}g.restore()}
function luoi(i,y){const c=C[i],x0=i===3?130:280,x1=i===3?270:120;g.save();g.globalAlpha=hien(i)?1:.16;const G=g.createLinearGradient(x0,0,x1,0);G.addColorStop(.1,hoa(c[2]));G.addColorStop(.9,hoa(c[3]));for(let k=-3;k<=3;k++){g.beginPath();for(let j=0;j<=30;j++){const q=j/30,x=lerp(x0,x1,q),e=Math.sin(q*Math.PI),Y=y+e*k*9+Math.sin(q*13+k*2.1)*4.5*e;j?g.lineTo(x,Y):g.moveTo(x,Y)}g.strokeStyle=G;g.lineWidth=4.2;g.lineCap='round';g.stroke()}g.restore()}
// hạt máu nền: rải đều trên toàn chu trình
const TT=C.reduce((a,c)=>a+c[4],0),HM=Array.from({length:64},(_,i)=>i/64);
const vt=q=>{let d=q*TT;for(let i=0;i<10;i++){if(d<=C[i][4])return[i,d/C[i][4]];d-=C[i][4]}return[9,1]},giau=(i,f)=>lerp(C[i][2],C[i][3],ease(clamp(f,0,1)));
const PL='M190 22C160 10 112 24 98 62C90 88 96 106 112 106C138 104 160 92 184 96C192 80 194 48 190 22Z',PR='M210 22C240 10 288 24 302 62C310 88 304 106 288 106C262 104 246 88 216 96C208 80 206 48 210 22Z';
start((W,H,dt)=>{tg+=dt;if(tu&&u<1){u=Math.min(1,u+dt/(vg==='hai'?30:17));if(dt)ru.put(u)}
  const w=W>560,s=Math.min((H-4)/456,W/396),x0=w?W*.33-200*s:W/2-200*s,X=x=>x0+x*s,Y=y=>(H-456*s)/2+y*s,[i0,f0]=o(u),nh=Math.max(0,Math.sin(tg*6.2)),co=1-.035*nh;
  svO(x0,(H-456*s)/2,s,()=>{
    g.globalAlpha=hien(3)?1:.2;sv(PL,'#fbd5d5','#e2a0a4',1.6);sv(PR,'#fbd5d5','#e2a0a4',1.6);g.globalAlpha=hien(8)?1:.2;
    for(let k=0;k<13;k++){const x=104+k%7*32+(k>6?16:0),y=k>6?432:392;svE(x,y,17,15,'#fdebd3','#e3bd8b',1.3);svE(x-3,y+2,4.5,4,'#d9a66b')}g.globalAlpha=1;
    luoi(3,60);luoi(8,412);for(const i of[9,4,2])ong(i);
    // tim
    svO(204,250,co,()=>svO(-204,-250,1,()=>{sv('M201 190C188 166 138 166 124 194C112 222 124 262 148 290C174 318 204 340 230 350C258 330 280 290 286 252C290 214 284 188 264 176C242 164 214 168 201 190Z','#cf6a63','#8f2f31',2.4);
      const D=hoa(0,.1),R=hoa(1,.1);g.globalAlpha=hien(0)?1:.3;sv('M134 206C132 184 160 176 176 186C186 194 182 220 172 230L150 230C138 228 134 218 134 206Z',D,'#4a0f1c',1.4);g.globalAlpha=hien(1)?1:.3;sv('M139 238L180 238L180 172L198 172L198 250C200 274 200 296 194 300C174 298 146 272 139 238Z',D,'#4a0f1c',1.4);g.globalAlpha=hien(5)?1:.3;sv('M276 204C276 184 252 178 234 184C224 190 224 218 230 230L258 230C270 226 276 216 276 204Z',R,'#9f1d24',1.4);g.globalAlpha=hien(6)?1:.3;sv('M222 238L256 238C262 262 250 300 232 316C218 310 206 290 205 262L205 172L221 172Z',R,'#9f1d24',1.4);g.globalAlpha=1;
      // van tim
      const v=nh>.3?3:9;line([[150,232],[160,232+v],[163,235+v*.6]],'#fff4d6',3);line([[174,232],[168,232+v],[165,235+v*.6]],'#fff4d6',3);line([[232,232],[240,232+v],[243,235+v*.6]],'#fff4d6',3);line([[258,232],[250,232+v],[246,235+v*.6]],'#fff4d6',3);}));
    ong(7);{g.save();g.globalAlpha=hien(2)?1:.16;g.beginPath();g.rect(170,100,40,80);g.clip();ong(2);g.restore()}
    for(let k=0;k<HM.length;k++){HM[k]=(HM[k]+dt/46*(.6+.8*nh))%1;const[i,f]=vt(HM[k]);if(!hien(i))continue;const p=along(C[i].p,f);svE(p[0]+Math.sin(k*5)*3,p[1]+Math.cos(k*3)*3,3,2.4,hoa(giau(i,f),.3),'rgba(60,0,10,.55)',.8)}});
  // nhãn
  const N=(a,x,y,i,c)=>{const on=i===i0;g.globalAlpha=hien(i)?1:.35;a.split('|').forEach((t,k)=>T(t,X(x),Y(y)+k*16*Math.max(.9,U),{s:14.5,min:12,w:on?750:600,c:on?K.blue:c||K.ink,halo:c==='#fff'?0:true}));g.globalAlpha=1};
  N('Động mạch|phổi',54,112,2);N('Tĩnh mạch|phổi',348,62,4);N('Động mạch|chủ',285,338,7);N('Tĩnh mạch|chủ',112,336,9);N('Phổi',200,12,3);N('Các cơ quan',200,449,8);
  const T4=(a,b,x,y,i)=>{if(i===i0)return;g.globalAlpha=hien(i)?1:.4;T(a,X(x),Y(y)-7,{s:12.5,min:11,w:700,c:'#fff'});T(b,X(x),Y(y)+7,{s:12.5,min:11,w:700,c:'#fff'});g.globalAlpha=1};T4('Nhĩ','phải',158,203,0);T4('Thất','phải',170,262,1);T4('Nhĩ','trái',251,203,5);T4('Thất','trái',236,268,6);
  // tế bào được theo dõi
  const p=along(C[i0].p,f0),k=giau(i0,f0),px=X(p[0]),py=Y(p[1]),r=Math.max(9,11*s);ball(px,py,r+3.5,'#fff','','','#2563eb');svE(px,py,r,r*.82,hoa(k),'#450a14',1.6);svE(px,py,r*.48,r*.32,'rgba(50,0,10,.28)');
  const q=i0===0||i0===1||i0===5||i0===6,tim=vg==='hai'?i0<5?1:2:0;
  if(w){const bx=W*.69,by=H*.2,bw=W-bx-10;T('Tế bào máu đang theo',bx+bw/2,by-8,{s:14,c:K.mut});svE(bx+bw/2,by+54,50,40,hoa(k),'#450a14',2.4);svE(bx+bw/2,by+54,25,16,'rgba(50,0,10,.25)');T(k>.5?'đỏ tươi':'đỏ thẫm',bx+bw/2,by+114,{s:16,w:700,c:hoa(k)});T(k>.5?'giàu O₂':'nghèo O₂, nhiều CO₂',bx+bw/2,by+136,{s:15,w:600});
    if(tim){T('Số lần đã vào tim',bx+bw/2,by+182,{s:14,c:K.mut});T(''+tim,bx+bw/2,by+210,{s:30,w:750,c:K.blue})}}
  else {svE(W-76,12,9,7.5,hoa(k),'#450a14',1.3);T(k>.5?'giàu O₂':'nghèo O₂',W-63,12,{a:'left',s:14,min:12,w:700,c:k>.5?'#c81e1e':'#6b1426',halo:true})}
  say(u>=1?vg==='hai'?'<p>Hết một lượt, tế bào máu đã qua tim <b>hai lần</b>: một lần để lên phổi, một lần để đi khắp cơ thể.</p>':vg==='nho'?'<p><b>Vòng nhỏ</b>: tim → phổi → tim. Máu lấy O₂ và thải CO₂.</p>':'<p><b>Vòng lớn</b>: tim → các cơ quan → tim. Máu mang O₂ và chất dinh dưỡng tới tế bào, chở CO₂ và chất thải về.</p>':u<.02&&vg==='hai'?'<p>Theo một tế bào máu đi hết một lượt. Nó đổi màu ở đâu và qua tim mấy lần?</p>':`<p><b>${C[i0][0]}.</b> ${C[i0][5]}</p>`)
})
