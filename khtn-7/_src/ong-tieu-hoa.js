/*{"title":"Miếng cơm đi qua ống tiêu hoá","height":620,"out":66,"label":"Người với các cơ quan tiêu hoá: miệng, thực quản, dạ dày, ruột non, ruột già, hậu môn; vòng tròn phóng to thức ăn ở từng đoạn"}*/
// ?che-do=theo|xep ; u=0..1 ; xong=số cơ quan đã xếp đúng
let che=Q.get('che-do')==='xep'?'xep':'theo',u=+(Q.get('u')||0),tu=!Q.has('u'),tg=0,dung=+(Q.get('xong')||0),bao='',sai=0;
const S=[['Miệng','Răng nhai nhỏ cơm, nước bọt bắt đầu biến tinh bột thành đường.',[116,104]],['Thực quản','Thực quản co bóp, đẩy viên thức ăn xuống dạ dày trong vài giây.',[155,210]],['Dạ dày','Dạ dày co bóp vài giờ, trộn thức ăn với dịch vị thành chất lỏng sệt.',[194,306]],['Ruột non','Dịch tuỵ, dịch mật và dịch ruột biến đổi nốt thức ăn. Đường từ cơm <b>đi vào máu</b> ở đây.',[160,385]],['Ruột già','Chất xơ không tiêu hoá được. Ruột già hấp thụ phần nước còn lại.',[214,378]],['Hậu môn','Các chất cặn bã được thải ra ngoài qua hậu môn.',[152,434]]];
const D=['M62 108C76 104 92 102 104 102C122 100 136 102 143 114','M143 114C148 128 157 142 156 172L157 258C158 268 162 276 172 282','M172 282C198 290 208 312 190 325C176 334 162 332 148 324','M148 324C128 322 122 338 132 349C150 358 178 346 189 355C199 365 184 371 166 369C146 367 124 362 113 371C106 381 124 386 142 384C160 382 186 378 191 389C193 401 172 401 158 399C140 397 128 394 116 398C108 400 102 400 94 398','M90 400C84 396 85 388 85 380L85 350C85 336 97 336 106 338C132 345 172 345 198 336C213 332 216 342 215 353L214 396C212 411 196 411 184 409C166 407 154 407 152 418','M152 416L152 440'],DP=D.map(d=>svDi(d,80));
const hien=(e,on)=>(e.closest('.f')||e).style.display=on?'':'none',tram=()=>Math.min(5,Math.floor(u*5.9999));
const sc=seg('Xem',[['theo','Theo miếng cơm'],['xep','Xếp thứ tự']],che,v=>{che=v;ui()}),ru=range('Thức ăn ở',0,1,.005,u,()=>S[tram()][0],v=>{u=v;tu=0}),bl=button('Ăn miếng nữa',()=>{u=0;tu=1;ru.put(0)});ru.closest('.f').style.flex='1 1 130px';
const TX=[3,0,4,1,5,2],ch=TX.map(i=>{const b=button(S[i][0],()=>{if(i===dung){dung++;bao='';}else{sai++;bao=i<dung?'':`<span class="no">Chưa đúng.</span> Sau ${dung?S[dung-1][0].toLowerCase():'khi gắp cơm'}, thức ăn chưa tới ${S[i][0].toLowerCase()}.`}ui()});b.i=i;return b}),bx=button('Xếp lại',()=>{dung=sai=0;bao='';ui()});
function ui(){const t=che==='theo';hien(ru,t);hien(bl,t);ch.forEach(b=>{hien(b,!t&&dung<6);b.disabled=b.i<dung});hien(bx,!t&&dung===6)}ui();
// ---- vẽ cơ quan ----
const ong=(p,c1,w1,c2,w2)=>{line(p,c1,w1);line(p,c2,w2)},LL='M84 292C82 274 112 264 142 266C168 267 186 270 193 277C178 286 164 296 150 303C128 316 98 326 88 318C82 310 84 302 84 292Z',DD='M161 272C164 280 170 280 174 274C182 262 204 268 211 286C218 310 206 332 184 338C168 342 154 338 146 331C142 326 145 319 151 319C162 322 172 318 173 306C174 294 166 288 157 282Z';
function sang(i,k){const a=1.5+Math.sin(tg*5);g.shadowColor='#f59e0b';g.shadowBlur=k?(10+a*3):0}
function coquan(a,so){// a: chỉ số cơ quan đang nổi bật (hoặc hàm)
  const on=i=>typeof a==='function'?a(i):a===i;
  sv('M66 300C90 262 210 262 234 300',0,'rgba(180,83,74,.45)',4);
  sang(1,on(1));ong(DP[1],'#a6524d',10,'#e79a92',7);sang(1,0);
  // ruột già
  sang(4,on(4));const RG=DP[4];line(RG,'#a9653a',18);sang(4,0);for(let i=0;i<=80;i+=3.2)svE(...RG[Math.floor(i)],9.2,9.2,'#e6a673','#b8703f',1.1);line(RG,'#e6a673',12);line(RG,'#f0bd92',3);sv('M84 408C80 418 86 424 92 420',0,'#a9653a',6);sv('M84 408C80 418 86 424 92 420',0,'#e6a673',3.4);
  sang(5,on(5));ong(DP[5].slice(0,72),'#a9653a',16,'#d98c5f',12);sang(5,0);
  // tuỵ, ruột non
  sv('M138 340C152 332 176 334 202 322C208 324 206 332 198 336C180 346 158 350 142 350Z','#f4cf7c','#b98a2f',1.2);
  sang(3,on(3));line(DP[3],'#b14f58',12.5);sang(3,0);line(DP[3],'#f5b1b1',9.5);line(DP[3],'#fbd0cd',2.6);
  sang(2,on(2));sv(DD,'#e58580','#a6423f',1.8);sang(2,0);sv('M180 280C198 288 202 308 186 322M188 274C204 284 208 306 196 324',0,'rgba(166,66,63,.5)',1.4);
  sv(LL,'#a44a35','#6f2c1e',1.6);sv('M146 268C148 282 146 294 140 306',0,'rgba(111,44,30,.6)',1.4);sv('M112 316C104 322 106 334 114 334C122 332 122 320 118 315Z','#79a84a','#4c7426',1.2)}
// ---- vòng phóng to: 30 hạt đường nối thành 5 chuỗi tinh bột, sợi xơ, nước ----
const r0=rng(17),HD=Array.from({length:30},(_,i)=>{const c=Math.floor(i/6),j=i%6,m=c===0&&0;return{c,j,cat:c===4?.1+j*.006:.5+r0()*.07+c*.008,hut:.575+r0()*.075,a:r0()*TAU,r:Math.sqrt(r0())*.74,k:r0()}}),NU=Array.from({length:16},(_,i)=>({a:i*2.4,r:.2+.66*Math.sqrt(((i*.618)%1)),hut:i<9?.6+i*.007:i<14?.7+(i-9)*.022:9})),XO=Array.from({length:4},(_,i)=>({a:i*1.7+.5,r:.42,q:i*2.1}));
const tk=(v,a,b)=>ease(clamp((v-a)/(b-a),0,1));
function phong(x,y,R){const i=tram(),VT=R*.24,yv=y+R*.78;
  g.save();g.beginPath();g.arc(x,y,R,0,TAU);g.clip();g.fillStyle=['#fde7e4','#fbe3df','#fbe9c9','#fdeee6','#f7e4cf','#efd3b4'][i];g.fillRect(x-R,y-R,2*R,2*R);
  const mm=i===3||i===4;if(mm){g.fillStyle='#e98f95';g.fillRect(x-R,yv-VT*.75,2*R,VT*.3);g.fillStyle='#f87171';g.fillRect(x-R,yv-VT*.45,2*R,R)}
  const P=(a,r)=>[x+Math.cos(a+Math.sin(tg*.7+r*9)*.12)*r*R,y-R*.08+Math.sin(a+Math.sin(tg*.6+r*7)*.12)*r*R*(mm?.66:.86)];
  // miếng cơm vỡ nhỏ dần
  const to=lerp(.36,.2,tk(u,0,.15))*lerp(1,.35,tk(u,.34,.5))*(1-tk(u,.5,.56)),n=Math.round(lerp(3,9,tk(u,.02,.16)));if(to>.02)for(let k=0;k<n;k++){const[a,b]=P(k*2.4+.4,.18+.5*Math.sqrt(k/n));svE(a,b,R*to,R*to*.62,'#fffdf5','#d6c9a0',1.6,k*1.3)}
  // sợi xơ
  for(const q of XO){const[a,b]=P(q.a,q.r+(i>3?.05:0)),l=R*.3;g.beginPath();for(let k=0;k<=12;k++){const z=k/12-.5,X=a+Math.cos(q.q)*z*l*2+Math.sin(q.q)*Math.sin(z*14)*4,Y=b+Math.sin(q.q)*z*l*1.2+Math.cos(q.q)*Math.sin(z*14)*4;k?g.lineTo(X,Y):g.moveTo(X,Y)}g.strokeStyle='#4d7c0f';g.lineWidth=R*.05;g.lineCap='round';g.stroke()}
  const mat=(p,h,w)=>{const e=clamp((u-h)/.022,0,1);return e>=1&&u>h+.03?null:[p[0]+(e>.8?(e-.8)*R*2:0),lerp(p[1],yv-VT*.02,ease(clamp(e/.8,0,1)))]};
  for(const q of NU){const p=mat(P(q.a,q.r),q.hut);if(p)svE(p[0],p[1],R*.038,R*.038,'#38bdf8','#0369a1',1)}
  const V=HD.map(h=>{const c=[-.42,.02,.44,-.2,.28][h.c],d=[-.42,-.2,-.44,.26,.14][h.c],z=h.j-2.5,X=x+(c+z*.1)*R,Y=y+(d*.9+Math.sin(z*1.3+h.c)*.07-.02)*R,f=tk(u,h.cat,h.cat+.03),F=P(h.a,h.r);return mat([lerp(X,F[0],f),lerp(Y,F[1],f)],h.hut)});
  HD.forEach((h,k)=>{if(h.j&&V[k]&&V[k-1]&&u<Math.max(h.cat,HD[k-1].cat)+.004&&u<h.cat)line([V[k-1],V[k]],'#b45309',R*.035)});for(const p of V)if(p)svE(p[0],p[1],R*.052,R*.052,'#fbbf24','#b45309',1.4);
  if(mm){g.globalAlpha=.8;for(let k=0;k<5;k++)svE(x-R+((k*.42+tg*.25)%2.1)*R,yv+VT*.35,R*.075,R*.05,'#b91c1c');g.globalAlpha=1;T('mạch máu',x,yv+VT*.36,{s:13,min:11,w:700,c:'#7f1d1d',halo:'#fecaca'})}
  g.restore();g.beginPath();g.arc(x,y,R,0,TAU);g.strokeStyle='#475569';g.lineWidth=3;g.stroke()}
start((W,H,dt)=>{tg+=dt;const w=W>560;if(che==='theo'&&tu&&u<1){u=Math.min(1,u+dt/30);if(dt)ru.put(u)}
  const s=(H-4)/440,x0=w?W*.37-150*s:-42*s,X=x=>x0+x*s,Y=y=>2+y*s,i=tram(),theo=che==='theo';
  svO(x0,2,s,()=>{g.save();if(!w){g.beginPath();g.rect(40,0,218,440);g.clip()}svNguoi();coquan(theo?i:k=>k<dung);
    if(theo){const p=along(DP[i],u*6-i),e=i===0?lerp(8,6,u*6):i<2?6:5;if(u<1){svE(p[0],p[1],e+1.6,e*.8+1.6,'#fff');svE(p[0],p[1],e,e*.8,i<2?'#fffbeb':i<4?'#fde68a':'#a16207','#78350f',1.6)}else svE(152,436,7,4.5,'#a16207','#78350f',1.4)}
    g.restore()});
  if(theo){if(w){const N=[['Miệng',0,98],['Thực quản',1,205],['Gan',6,262],['Dạ dày',2,298],['Tuỵ',7,334],['Ruột non',3,370],['Ruột già',4,402],['Hậu môn',5,432]],G={6:[104,292],7:[176,336],2:[186,312],4:[86,376],3:[114,380]};for(const[n,k,ly]of N){const p=G[k]||S[k][2],on=k===i,lx=X(4),y=Math.min(H-9,Y(ly));line([[lx+4,y],[lx+12,y],[X(p[0]),Y(p[1])]],on?K.blue:'rgba(51,65,85,.7)',on?2:1.1);ball(X(p[0]),Y(p[1]),on?4:2.6,on?K.blue:'#334155','','','#fff');T(n,lx,y,{a:'right',s:15,min:13,w:on?750:500,c:on?K.blue:k>5?K.mut:K.ink,halo:true})}}
    const R=w?Math.min(W*.15,H*.26):Math.min(62,(W-X(258))*.5+18),cx=w?W-R-14:W-R-6,cy=w?H*.36:H*.2,P=along(DP[i],u*6-i);line([[X(P[0]),Y(P[1])],[cx-R*.75,cy+R*.66]],'#475569',1.4,[5,4]);phong(cx,cy,R);T(S[i][0],cx,cy-R-13,{s:16,min:14,w:750,c:K.blue,halo:true});
    const L=[['#fbbf24','#b45309',w?'chuỗi hạt: tinh bột':'chuỗi: tinh bột',1],['#fbbf24','#b45309','hạt rời: đường'],['#38bdf8','#0369a1','nước'],['#4d7c0f',0,'chất xơ']];L.forEach(([f,q,t,c],k)=>{const x=w?cx-R+14:W-102,y=cy+R+(w?26:20)+k*(w?24:20);if(c){line([[x-8,y],[x+8,y]],'#b45309',2.5);for(const d of[-8,0,8])svE(x+d,y,4,4,f,q,1.2)}else if(q)svE(x,y,4.4,4.4,f,q,1.2);else line([[x-8,y+2],[x-3,y-2],[x+3,y+2],[x+8,y-2]],f,3);T(t,x+16,y,{a:'left',s:14,min:12,halo:true})});
    say(u<.02?'<p>Theo miếng cơm đi hết ống tiêu hoá. Chú ý các chuỗi tinh bột trong vòng phóng to: chúng đứt ra ở đâu nhiều nhất?</p>':u>=1?'<p>Ống tiêu hoá chỉ giữ lại chất cơ thể hấp thụ được; cặn bã thải ra ngoài. Giờ sang <b>Xếp thứ tự</b>.</p>':`<p><b>${S[i][0]}.</b> ${S[i][1]}</p>`)}
  else{const x=w?W*.37+150*s+20:W-118;for(let k=0;k<6;k++){const y=H*.16+k*H*.125,on=k<dung,ww=w?180:112;box(x,y-18,ww,36,8,on?'#ecfdf5':k===dung?'#eff6ff':'#f8fafc',on?'#15803d':k===dung?'#2563eb':'#cbd5e1',on||k===dung?2:1.2);T((k+1)+(on?'. '+S[k][0]:k===dung?'. ?':'.'),x+12,y,{a:'left',s:15,min:13,w:on?650:500,c:on?'#15803d':K.mut});if(on){const p=S[k][2];ball(X(p[0]),Y(p[1]),10,'#15803d',''+(k+1),'#fff','#fff')}}
    say(dung===6?`<p><span class="ok">Đúng thứ tự.</span> ${sai?'':'Em không sai lần nào. '}Gan và tuỵ tiết dịch tiêu hoá, nhưng thức ăn không đi qua hai cơ quan này.</p>`:`<p>${bao||(dung?`Đúng. Sau ${S[dung-1][0].toLowerCase()}, thức ăn tới đâu?`:'Bấm tên các cơ quan theo thứ tự thức ăn đi qua, bắt đầu từ nơi nhận thức ăn.')}</p>`)}
})
