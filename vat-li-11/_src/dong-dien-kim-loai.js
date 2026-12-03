/*{"title":"Dòng điện trong kim loại","height":560,"out":66,"label":"Đoạn dây kim loại phóng to: các ion dương dao động, các electron tự do chuyển động hỗn loạn và trôi chậm ngược chiều điện trường"}*/
// ?U (mV trên đoạn dây dài 1 m), S (mm²), vl=dong|nhom|sat ; t = số giây đã đếm
const VL={dong:['đồng',8.5e28,1.7e-8],nhom:['nhôm',18.1e28,2.7e-8],sat:['sắt',17e28,9.7e-8]},e0=1.6e-19,half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 130px');
let U1=+(Q.get('U')||20),S=+(Q.get('S')||1),vl=Q.get('vl')||'dong',t=+(Q.get('t')||0),cuoi='',tr=null;
const tinh=(U,S,k)=>{const[,n,r]=VL[k],I=U*1e-3*S*1e-6/r;return{I,v:I/(n*S*1e-6*e0)*1e3,n}}; // I (A), v (mm/s), dây dài 1 m
const doi=(n,f)=>{tr=tinh(U1,S,vl);f();cuoi=n;t=0};
const a=range('U trên 1 m dây',0,50,2,U1,v=>v+' mV',v=>doi('U',()=>U1=v)),b=range('Tiết diện S',.5,2.5,.5,S,v=>vn(v,1)+' mm²',v=>doi('S',()=>S=v));half(a,b);
const sv=select('Vật liệu',Object.keys(VL).map(k=>[k,VL[k][0]]),vl,v=>doi('vl',()=>vl=v));button('Đếm lại',()=>t=0);
const R=rng(11),N=110,E=Array.from({length:N},()=>({x:R(),y:R()*2-1,a:R()*TAU,c:R()*.5}));let vet=[];
function nhip(dt,W,hh,tr){for(let i=0;i<N;i++){const o=E[i],sp=105;o.c-=dt;if(o.c<0){o.a=Math.random()*TAU;o.c=.12-Math.log(1-Math.random())*.28}
    o.x+=(Math.cos(o.a)*sp-tr)*dt/W;o.y+=Math.sin(o.a)*sp*dt/hh;if(o.y>.93){o.y=.93;o.a=-o.a}if(o.y<-.93){o.y=-.93;o.a=-o.a}
    if(o.x<0){o.x+=1;if(!i)vet=[]}if(o.x>1){o.x-=1;if(!i)vet=[]}}}
start((W,H,dt)=>{const k=tinh(U1,S,vl),w=W>560,hm=(H-(w?150:140))/2,hh=hm*Math.sqrt(S/2.5),cy=44+hm,ww=W-16,ex=clamp(hh*.22,8,26),x0=8+ex,x1=W-8-ex,L0=x1-x0,tr0=300*k.v;t+=dt;if(dt)nhip(dt,L0,hh,tr0);
  // dây: trụ tròn cắt ngang
  const mau={dong:['#f6d9c3','#c2703d'],nhom:['#e8ecf1','#8793a3'],sat:['#dfe1e4','#5b6470']}[vl];g.beginPath();g.moveTo(x0,cy-hh);g.lineTo(x1,cy-hh);g.ellipse(x1,cy,ex,hh,0,-Math.PI/2,Math.PI/2);g.lineTo(x0,cy+hh);g.ellipse(x0,cy,ex,hh,0,Math.PI/2,Math.PI*1.5);g.closePath();g.fillStyle=mau[0];g.fill();g.strokeStyle=mau[1];g.lineWidth=2;g.stroke();
  const sp=clamp(hm*.42,30,52),nx=Math.max(3,Math.round(L0/sp)),ny=Math.max(1,Math.round(hh*2/sp)),now=performance.now()/1000;
  for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const q=i*7+j*13,x=x0+L0*(i+.5)/nx+(running?Math.sin(now*17+q)*1.5:0),y=cy-hh+2*hh*(j+.5)/ny+(running?Math.cos(now*15+q*2)*1.5:0);ball(x,y,9,'#fca5a5','','','#dc2626');line([[x-4,y],[x+4,y]],'#991b1b',1.8);line([[x,y-4],[x,y+4]],'#991b1b',1.8)}
  const xs=(x0+x1)/2;g.beginPath();g.ellipse(xs,cy,ex,hh,0,0,TAU);g.fillStyle='rgba(180,83,9,.13)';g.fill();g.setLineDash([5,4]);g.strokeStyle='#92400e';g.lineWidth=2;g.stroke();g.setLineDash([]);T('S',xs,cy+hh+12,{s:15,w:700,c:'#92400e'});
  const M=Math.round(N*Math.min(1,hh*L0/(hm*L0))*(w?1:.6)),X=o=>x0+o.x*L0,Y=o=>cy+o.y*hh;if(dt){vet.push([X(E[0]),Y(E[0])]);if(vet.length>170)vet.shift()}if(vet.length>1)line(vet.map(p=>[p[0],clamp(p[1],cy-hh,cy+hh)]),'#1d4ed8',1.6);
  for(let i=M-1;i>=0;i--){const o=E[i],r=i?4:6.5;ball(X(o),Y(o),r,i?'#60a5fa':'#1d4ed8','','',i?'#1d4ed8':'#fff');line([[X(o)-r*.5,Y(o)],[X(o)+r*.5,Y(o)]],'#fff',1.3)}
  // đầu nối, E, I, chiều trôi
  if(U1){const y=20;arrow(x0+20,y,x0+(w?110:80),y,'#ea580c',3);L('E',x0+8,y,{v:true,c:'#c2410c'});arrow(x1-(w?110:80),y,x1-20,y,K.org,3);L('I',x1-8,y,{c:K.org});arrow(xs+(w?56:36),y,xs-(w?56:36),y,K.green,3);T('electron trôi',xs,y+15,{s:12,min:12,c:K.green,w:650,halo:true})}else T('Không có điện trường',xs,20,{s:14,c:K.mut});
  // bảng đo
  const by=H-56,bw=(W-16-16)/3,qq=k.I*t,ne=qq/e0/1e18,it=[['Trôi có hướng',vn(k.v,3)+' mm/s'],['Qua S sau '+vn(t,0)+' s',vn(qq,1)+' C'],['Cường độ I',vn(k.I,2)+' A']];it.forEach((c,i)=>{const x=8+i*(bw+8);box(x,by,bw,52,7,'#f8fafc','#e2e8f0',1.4);T(c[0],x+bw/2,by+15,{s:13,min:12,c:K.mut});T(c[1],x+bw/2,by+36,{s:17,min:14,w:700})});
  const ok=Math.abs(k.I-2)<=.06,d=tr?k.I/(tr.I||1e-9):1,up=d>1;
  say(`<p>${!U1?'Electron vẫn chạy hỗn loạn nhưng không trôi về phía nào, nên không có dòng điện.':cuoi==='U'?`U ${up?'lớn':'nhỏ'} hơn nên lực điện ${up?'mạnh':'yếu'} hơn, electron trôi ${up?'nhanh':'chậm'} hơn và I ${up?'tăng':'giảm'}.`:cuoi==='S'?`Electron vẫn trôi nhanh như cũ, nhưng ${up?'nhiều':'ít'} electron cùng đi qua S hơn nên I ${up?'tăng':'giảm'}.`:cuoi==='vl'?`Dây ${VL[vl][0]} có điện trở suất và mật độ electron khác nên tốc độ trôi và I đều đổi.`:'Electron chạy hỗn loạn rất nhanh, nhưng chỉ trôi chưa tới 1 mm mỗi giây. Hình vẽ phóng đại tốc độ trôi.'}</p><p>${ok?'<span class="ok">Đúng rồi, I = '+vn(k.I,2)+' A.</span> Tìm thêm một cách khác.':'<b>Thử thách:</b> tạo dòng điện 2 A.'}</p>`)
});
