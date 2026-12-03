/*{"title":"Tổng hợp và phân tích lực","height":620,"out":68,"label":"Hai lực đồng quy, hình bình hành và hợp lực của chúng; chế độ thứ hai phân tích lực kéo va li thành hai thành phần vuông góc"}*/
const show=(e,on)=>(e.closest('.f')||e).style.display=on?'':'none',C1=K.red,C2='#be185d',CF='#1e3a8a',rad=a=>a*Math.PI/180;
let m='t',f1=4,f2=3,a=60,f=10,b=35,ch=0;
const hop=(f1,f2,a)=>Math.sqrt(Math.max(0,f1*f1+f2*f2+2*f1*f2*Math.cos(rad(a))));
const CH=[['Giữ F₁ = 3 N, F₂ = 4 N. Chọn góc để hợp lực bằng 5 N.',()=>f1===3&&f2===4&&a===90,'Hai lực vuông góc nên F² = F₁² + F₂².'],
 ['Làm cho F₁ = F₂ = F, cả ba cùng độ lớn.',()=>f1===f2&&a===120,'Ở góc 120°, hình bình hành tách thành hai tam giác đều.'],
 ['Làm cho hợp lực bằng 0.',()=>f1===f2&&a===180,'Hai lực cùng giá, ngược chiều, cùng độ lớn là hai lực cân bằng.']];
const sm=seg('',[['t','Tổng hợp'],['p','Phân tích']],m,v=>{m=v;ui()});
const cs=select('',[[0,'Thử thách 1'],[1,'Thử thách 2'],[2,'Thử thách 3']],0,v=>ch=+v);cs.setAttribute('aria-label','Chọn thử thách');
const r1=range('F₁',1,5,.5,f1,v=>vn(v,1)+' N',v=>f1=v),r2=range('F₂',1,5,.5,f2,v=>vn(v,1)+' N',v=>f2=v),ra=range('Góc giữa hai lực',0,180,5,a,v=>v+'°',v=>a=v);
const rf=range('Lực kéo F',4,20,1,f,v=>v+' N',v=>f=v),rb=range('Góc kéo so với mặt sàn',0,90,5,b,v=>v+'°',v=>b=v);
for(const e of[r1,r2])e.parentElement.style.flex='1 1 130px';
function ui(){for(const e of[cs,r1,r2,ra])show(e,m==='t');for(const e of[rf,rb])show(e,m==='p')}
let hs=[];drags(()=>hs);
start((W,H)=>{
  if(m==='t'){const R=rad(a),s=Math.min((W-50)/15,(H-72)/5),ox=(W-15*s)/2+5*s,oy=H-34;
    for(let x=ox%s;x<W;x+=s)line([[x,0],[x,H]],'#eef1f6',1);for(let y=oy%s;y<H;y+=s)line([[0,y],[W,y]],'#eef1f6',1);T('1 ô = 1 N',W-8,11,{s:12,min:11,a:'right',c:K.mut});
    const A=[ox+f1*s,oy],B=[ox+f2*s*Math.cos(R),oy-f2*s*Math.sin(R)],C=[A[0]+B[0]-ox,B[1]],F=hop(f1,f2,a),flat=a===0||a===180;
    if(!flat){g.beginPath();g.moveTo(ox,oy);g.lineTo(...A);g.lineTo(...C);g.lineTo(...B);g.closePath();g.fillStyle='rgba(30,58,138,.07)';g.fill();line([A,C],'#64748b',1.6,[6,5]);line([B,C],'#64748b',1.6,[6,5]);
      const r=Math.min(26,f1*s*.5,f2*s*.5);g.beginPath();g.arc(ox,oy,r,-R,0);g.strokeStyle=K.ink;g.lineWidth=1.4;g.stroke();}
    const o=flat?9:0; // cùng phương: vẽ tách hợp lực lên trên cho khỏi đè
    const at=(p,q,n,c,k=22)=>{const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy)||1;L(n,q[0]+dx/l*k,q[1]+dy/l*k,{c,v:true,s:17})};
    if(F>.05){const y=flat?oy-2*o-10:oy;arrow(ox,y,C[0],flat?y:C[1],CF,4.5);flat?L('F',(ox+C[0])/2,y-18,{c:CF,v:true,s:17}):at([ox,oy],C,'F',CF,15)}
    arrow(ox,oy,...A,C1,3.5);at([ox,oy],A,'F_1',C1);const y2=a===0?oy-o:oy;arrow(ox,y2,B[0],a===0?y2:B[1],C2,3.5);a===0?L('F_2',ox+f2*s*.5,y2+26,{c:C2,v:true,s:17}):at([ox,oy],B,'F_2',C2);
    if(a>=50&&!flat){const q=R*.25,r=Math.min(26,f1*s*.5,f2*s*.5)+18;T(a+'°',ox+Math.cos(q)*r,oy-Math.sin(q)*r-2,{s:13,halo:true})}
    ball(ox,oy,5.5,K.ink);for(const[p,c]of[[A,C1],[[B[0],y2===oy?B[1]:y2],C2]]){g.beginPath();g.arc(p[0],p[1],9,0,TAU);g.fillStyle='rgba(255,255,255,.35)';g.fill();g.strokeStyle=c;g.lineWidth=1.6;g.stroke()}
    const st=x=>clamp(Math.round(x/s*2)/2,1,5);
    hs=[{x:A[0],y:A[1],on(x){f1=st(x-ox);r1.put(f1)}},{x:B[0],y:B[1],on(x,y){f2=st(Math.hypot(x-ox,y-oy));let q=Math.atan2(oy-y,x-ox)*180/Math.PI;if(q<0)q=x<ox?180:0;a=clamp(Math.round(q/5)*5,0,180);r2.put(f2);ra.put(a)}}];
    const ok=CH[ch][1]();
    say(`<p><b>Hợp lực F = ${vn(F,1)} N</b>${a===0?' = F₁ + F₂ (cùng chiều)':a===180?' = |F₁ − F₂| (ngược chiều)':', đường chéo hình bình hành'}.</p><p>${ok?'<span class="ok">Đạt!</span> '+CH[ch][2]:'<b>Thử thách:</b> '+CH[ch][0]+' Kéo đầu mũi tên để đổi lực.'}</p>`);
  }else{const R=rad(b),gy=H-26,q=clamp(H/330,.85,1.15),hx=W*.36,hy=gy-74*q,s=Math.min((W*.52)/20,(hy-36)/20),fx=f*Math.cos(R),fy=f*Math.sin(R),X=hx+fx*s,Y=hy-fy*s;
    ground(4,W-4,gy);
    // va li kéo, điểm đặt lực ở tay cầm
    g.save();g.translate(hx,gy);g.scale(q,q);line([[-34,-50],[-34,-74],[0,-74]],'#64748b',3.5);line([[-24,-50],[-24,-74]],'#64748b',3);box(-62,-54,48,48,6,'#0ea5a4','#115e59',2);for(const x of[-50,-38,-26])line([[x,-48],[x,-12]],'#5eead4',2);box(-46,-58,16,5,2,'#115e59');for(const x of[-54,-22]){ball(x,-4,4.5,'#334155')}g.restore();
    if(b>0&&b<90){line([[X,hy],[X,Y]],'#64748b',1.5,[6,5]);line([[hx,Y],[X,Y]],'#64748b',1.5,[6,5]);const r=Math.min(30,f*s*.45);g.beginPath();g.arc(hx,hy,r,-R,0);g.strokeStyle=K.ink;g.lineWidth=1.3;g.stroke();T(b+'°',hx+Math.cos(R/2)*(r+16),hy-Math.sin(R/2)*(r+12),{s:13,halo:true});if(fx*s>60)line([[X-8,hy],[X-8,hy-8],[X,hy-8]],'#64748b',1.2)}
    if(b>0&&b<90){vec(hx,hy,fx*s,0,'#0369a1','F_x',{oy:19,ox:-14});vec(hx,hy,0,-fy*s,K.org,'F_y',{ox:-4})}else{arrow(hx,hy,X,Y,K.red,4);b?L('F_y',hx-20,(hy+Y)/2,{c:K.org,v:true}):L('F_x',(hx+X)/2,hy+20,{c:'#0369a1',v:true})}if(b>0&&b<90)vec(hx,hy,fx*s,-fy*s,K.red,'F',{lw:4,gap:22});else if(b===90)L('F',hx+18,(hy+Y)/2,{c:K.red,v:true});else L('F',hx+fx*s/2,hy-16,{c:K.red,v:true});
    ball(hx,hy,5,K.ink);
    g.beginPath();g.arc(X,Y,9,0,TAU);g.fillStyle='rgba(255,255,255,.3)';g.fill();g.strokeStyle=K.red;g.lineWidth=1.6;g.stroke();
    hs=[{x:X,y:Y,on(x,y){f=clamp(Math.round(Math.hypot(x-hx,y-hy)/s),4,20);b=clamp(Math.round(Math.atan2(hy-y,Math.max(0,x-hx))*180/Math.PI/5)*5,0,90);rf.put(f);rb.put(b)}}];
    say(`<p><b>F<sub>x</sub> = F·cos ${b}° = ${vn(fx,1)} N, F<sub>y</sub> = F·sin ${b}° = ${vn(fy,1)} N.</b></p><p>${b===0?'Toàn bộ lực dùng để kéo va li đi tới.':b===90?'Lực chỉ nâng va li lên, không kéo nó đi tới.':'Fₓ kéo va li đi tới, F_y nâng bớt va li. Tìm góc để hai thành phần bằng nhau.'.replace('F_y','F<sub>y</sub>').replace('Fₓ','F<sub>x</sub>')}${b===45?' <span class="ok">Đúng rồi, 45°.</span>':''}</p>`);
  }
},{noPause:true});
if(Q.get('m')==='p'){m='p';sm.set(m)}const num=(k,r,f)=>{if(Q.has(k)){f(+Q.get(k));r.put(+Q.get(k))}};num('f1',r1,v=>f1=v);num('f2',r2,v=>f2=v);num('a',ra,v=>a=v);num('b',rb,v=>b=v);num('f',rf,v=>f=v);if(Q.has('ch')){ch=+Q.get('ch');cs.value=ch}ui();
