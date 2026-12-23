/*{"title":"Giao thoa sóng trên mặt nước","height":620,"out":66,"label":"Mặt nước nhìn từ trên xuống có hai nguồn sóng, điểm M và đồ thị dao động tại M"}*/
// Hai nguồn đồng pha, đơn vị cm, biên độ mỗi sóng coi như không đổi. Gốc toạ độ ở trung điểm S1S2.
const half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 150px');
let D=+(Q.get('D')||8),l=+(Q.get('l')||2),mx=+(Q.get('x')||3.4),my=+(Q.get('y')||4),t=0,iv=+(Q.get('nv')||0),cham=Q.has('x');
const r1=range('Khoảng cách S₁S₂',4,12,1,D,v=>v+' cm',v=>{D=v}),r2=range('Bước sóng λ',1,3,.5,l,v=>vn(v,1)+' cm',v=>{l=v}),rx=range('M ngang',-8,8,.1,mx,v=>vn(v,1)+' cm',v=>{mx=v;cham=true}),ry=range('M dọc',-5,5,.1,my,v=>vn(v,1)+' cm',v=>{my=v;cham=true});half(r1,r2,rx,ry);
const NV=[[q=>Math.abs(q%1-.5)<.04,'điểm đứng yên','Hiệu đường đi bằng số bán nguyên lần bước sóng: đỉnh của sóng này gặp đáy của sóng kia nên triệt tiêu.'],[q=>q>.5&&Math.abs(q-Math.round(q))<.04,'điểm dao động mạnh nằm ngoài đường trung trực','Hiệu đường đi bằng số nguyên lần bước sóng: hai đỉnh tới cùng lúc nên tăng cường nhau.'],[q=>Math.abs(q-.5)<.04,'đường đứng yên gần đường trung trực nhất','Hiệu đường đi ở đó đúng bằng nửa bước sóng.'],[q=>Math.abs(q-2)<.04,'điểm có hiệu đường đi bằng 2λ','Cả đường nét đứt đều có d₂ − d₁ như nhau, nên mọi điểm trên đó dao động mạnh.']];
button('Nhiệm vụ khác',()=>{iv=(iv+1)%NV.length;cham=false});
const oc=document.createElement('canvas'),og=oc.getContext('2d');let key='',am,pa,im;
function chuan(w,h,s){const k=[w,h,s,D,l].join();if(k===key)return;key=k;oc.width=w;oc.height=h;im=og.createImageData(w,h);am=new Float32Array(w*h);pa=new Float32Array(w*h);const kk=TAU/l;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const x=(i+.5-w/2)/s,y=(j+.5-h/2)/s,a=Math.hypot(x+D/2,y),b=Math.hypot(x-D/2,y),n=j*w+i;am[n]=Math.cos(kk*(a-b)/2);pa[n]=kk*(a+b)/2}}
let hs=[];drags(()=>hs);
start((W,H,dt)=>{t+=dt*.8;const wide=W>560,fw=wide?Math.round(W*.66):W,fh=wide?H-4:Math.round(H-106),s=Math.min(fw/17.6,fh/11),w=TAU*t,px=2.5,ww=Math.ceil(fw/px),hh=Math.ceil(fh/px);chuan(ww,hh,s/px);
  const d=im.data;for(let n=0,q=0;n<am.length;n++,q+=4){const u=am[n]*Math.cos(pa[n]-w);d[q]=118+u*(u>0?112:88);d[q+1]=178+u*(u>0?66:80);d[q+2]=226+u*(u>0?26:62);d[q+3]=255}og.putImageData(im,0,0);
  g.save();g.beginPath();g.roundRect(0,2,fw,fh,8);g.clip();g.imageSmoothingEnabled=true;g.drawImage(oc,0,2,ww*px,hh*px);
  const cx=fw/2,cy=2+fh/2,X=x=>cx+x*s,Y=y=>cy-y*s,d1=Math.hypot(mx+D/2,my),d2=Math.hypot(mx-D/2,my),de=d2-d1,q=Math.abs(de)/l,[f,nv,gt]=NV[iv],ok=f(q)&&cham,A=2*Math.abs(Math.cos(Math.PI*q));
  if(ok){const a=Math.abs(de)/2,c=D/2,b=Math.sqrt(Math.max(0,c*c-a*a)),p=[],sg=de>0?-1:1;for(let i=-60;i<=60;i++){const e=i/60*3.2;p.push([X(sg*a*Math.cosh(e)),Y(b*Math.sinh(e))])}line(p,'#fff',5);line(p,iv%2?K.green:K.red,2.6,[8,6])}
  for(const[sx,c]of[[-D/2,K.blue],[D/2,K.org]]){line([[X(sx),Y(0)],[X(mx),Y(my)]],'#fff',4.5);line([[X(sx),Y(0)],[X(mx),Y(my)]],c,2.2)}
  for(const[sx,n]of[[-D/2,'S₁'],[D/2,'S₂']]){ball(X(sx),Y(0),5.5,K.ink);T(n,X(sx),Y(0)+17,{w:700,s:14,halo:true})}
  ball(X(mx),Y(my),8,K.red,'','','#fff');T('M',X(mx)+(mx>6?-16:15),Y(my)-9,{w:700,c:K.red,s:15,halo:true});g.restore();
  hs=[{x:X(mx),y:Y(my),r:34,on:(a,b)=>{mx=clamp(Math.round((a-cx)/s*10)/10,-8,8);my=clamp(Math.round((cy-b)/s*10)/10,-5,5);rx.put(mx);ry.put(my);cham=true}}];
  // dao động tại M
  const gx=wide?fw+20:10,gw=wide?W-gx-12:W-24-128,gy=wide?H*.66:H-46,gh=wide?Math.min(58,H*.15):22,k=TAU/l,U=(r,z)=>Math.cos(k*r-w+z),pl=(F,c,lw,ds)=>{const p=[];for(let i=0;i<=90;i++)p.push([gx+gw*i/90,gy-F((1-i/90)*TAU*2.5)*gh/1.1]);line(p,c,lw,ds)};
  line([[gx,gy],[gx+gw,gy]],'#94a3b8',1.2);pl(z=>U(d1,z),K.blue,1.4,[4,3]);pl(z=>U(d2,z),K.org,1.4,[4,3]);pl(z=>U(d1,z)+U(d2,z),K.red,3);ball(gx+gw,gy-(U(d1,0)+U(d2,0))*gh/1.1,4.5,K.red);
  const tx=wide?gx:W-124,ty=wide?30:H-82,tl=wide?27:19;T(`d₁ = ${vn(d1,1)} cm`,tx,ty,{a:'left',c:K.blue,w:650,s:15,min:13});T(`d₂ = ${vn(d2,1)} cm`,tx,ty+tl,{a:'left',c:K.org,w:650,s:15,min:13});T(`|d₂ − d₁| = ${vn(Math.abs(de),1)} cm`,tx,ty+tl*2,{a:'left',w:650,s:15,min:12});T(`= ${vn(q,2)} λ`,tx+(wide?0:0),ty+tl*3,{a:'left',w:700,s:17,min:14,c:K.red});T('dao động tại M',gx,wide?gy-gh*2-8:H-92,{a:'left',s:13,c:K.mut});
  say(ok?`<p><span class="ok">Đạt.</span> ${gt}</p>`:`<p>Kéo M tới <b>${nv}</b>. ${!cham?'Hai nguồn đồng pha, bỏ qua sự yếu dần của sóng.':A<.25?'M gần như đứng yên vì hai sóng tới M ngược pha.':A>1.9?'M dao động mạnh vì hai sóng tới M cùng pha.':'Hai sóng tới M lệch pha nên chỉ bù trừ một phần.'}</p>`)
});
