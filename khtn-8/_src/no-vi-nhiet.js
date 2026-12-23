/*{"title":"Sự nở vì nhiệt","height":580,"out":62,"label":"Thí nghiệm về sự nở vì nhiệt của chất rắn, chất lỏng, chất khí, băng kép và khe hở đường ray"}*/
// ?che-do=ran | long-khi | bang-kep | duong-ray ; nd=nhiệt độ ; khe=0..18 (mm) ; cam=1 ; nguong=110..200 ; chay=số giây bàn là đã cắm
// Hệ số nở dài (1/°C): nhôm 23·10⁻⁶, đồng 17·10⁻⁶, sắt 12·10⁻⁶. 1000 cm³ từ 0 °C lên 50 °C: rượu thêm 58, không khí thêm 183 cm³.
let cd=Q.get('che-do')||'ran',T1=Q.has('nd')?+Q.get('nd'):null,khe=+(Q.get('khe')||4),cam=Q.has('cam'),ng=+(Q.get('nguong')||150),t=0,tb=25,ho=false,cat=0,A0=0;
const KL=[['nhôm',23e-6,'#d5dbe3','#64748b'],['đồng',17e-6,'#d08a52','#7c3f12'],['sắt',12e-6,'#8d8f94','#3f3f46']];
// khối lượng riêng của nước theo nhiệt độ (Kell), kg/m³ -> độ tăng thể tích của 1000 cm³ so với 0 °C
const rho=T=>(999.83952+16.945176*T-7.9870401e-3*T*T-46.170461e-6*T**3+105.56302e-9*T**4-280.54253e-12*T**5)/(1+16.87985e-3*T),CL=[['rượu',T=>58*T/50,'#f87171'],['nước',T=>1000*(rho(0)/rho(T)-1),'#60a5fa'],['không khí',T=>1000*T/273.15,'#f1f5f9']];
seg('Thí nghiệm',[['ran','Rắn'],['long-khi','Lỏng, khí'],['bang-kep','Băng kép'],['duong-ray','Đường ray']],cd,v=>{cd=v;cam=false;tb=25;ho=false;cat=0;ui()});
const r1=range('Nhiệt độ ba thanh',20,200,5,T1??20,v=>v+' °C',()=>{}),r2=range('Nhiệt độ ba bình',0,50,1,T1??0,v=>v+' °C',()=>{}),r3=range('Nhiệt độ ray',10,60,1,T1??20,v=>v+' °C',()=>{}),r4=range('Khe lúc lắp',0,18,1,khe,v=>v+' mm',v=>khe=v),bc=button('',()=>{cam=!cam;ui()},true),r5=range('Núm chỉnh: ngắt ở',110,200,10,ng,v=>v+' °C',v=>{ng=v;ho=tb>ng-12&&ho});nhNua(140,r3,r4,r5);
function ui(){nhHien(cd==='ran',r1);nhHien(cd==='long-khi',r2);nhHien(cd==='duong-ray',r3,r4);nhHien(cd==='bang-kep',bc,r5);bc.textContent=cam?'Rút điện':'Cắm điện'}ui();
// bàn là: nóng lên khi mạch kín; ngắt ở ng, đóng lại khi nguội đi 12 °C
function buocLa(dt){if(tb>=ng&&!ho){ho=true;if(cam)cat++}if(ho&&tb<=ng-12)ho=false;tb+=cam&&!ho?dt*16:-dt*(tb-25)*.05}
for(let i=0;i<(+(Q.get('chay')||0))*50;i++)buocLa(.02);
start((W,H,dt)=>{t+=dt;const w=W>560;
  if(cd==='ran'){const T0=+r1.value,d=T0-20,x0=w?70:40,L0=w?W*.56:W*.56,xa=x0+L0,K1=w?112:62,y0=w?56:48,gap=(H-y0-(w?86:70))/2.35,yk=H-(w?38:34);// 1 mm vẽ dài K1 px
    const max=1.4;for(let i=0;i<=14;i++){const x=xa+i*.1*K1;if(i%5&&!w)continue;line([[x,y0-14],[x,yk-20]],i%5?'#eef2f7':'#cbd5e1',1);if(i%5===0)T(i?vn(i*.1,1):'0',x,y0-24,{s:13,min:11.5,c:K.mut})}T('dài thêm (mm)',xa+K1*.7,y0-(w?42:39),{s:13,min:11.5,c:K.mut});
    box(x0-20,y0-8,20,yk-y0-14,3,'#475569','#1f2937',1.5);
    KL.forEach(([n,a,f,s],k)=>{const y=y0+gap*(k+.36),dl=300*a*d,h=w?26:20,e=dl*K1;T(n,x0+8,y-h/2-11,{s:16,min:13,w:700,a:'left'});T('+'+vn(dl,2)+' mm',xa-8,y-h/2-11,{s:15,min:12.5,w:700,a:'right',c:K.red});box(x0,y-h/2,L0+e,h,2,f,s,1.6);box(x0,y-h/2,L0+e,h,2,nhMau(.5+d/360,d/180*.72));line([[x0+6,y-h/2+5],[xa+e-6,y-h/2+5]],'rgba(255,255,255,.5)',2);line([[xa,y-h/2-5],[xa,y+h/2+5]],K.ink,1.6,[4,3])});
    // khay cồn dưới ba thanh
    box(x0,yk,L0,w?22:18,4,'#94a3b8','#475569',1.5);if(d>0)for(let i=0;i<(w?9:6);i++)nhLua(x0+L0*(i+.5)/(w?9:6),yk+1,(w?14:10)+d/180*(w?16:12),t+i);
    T('thanh dài 300 mm; phần nở vẽ phóng đại',x0,H-6,{s:12,min:11,a:'left',c:K.mut});
    say(`<p>${d<5?'Ba thanh dài bằng nhau. Đun nóng thì thanh nào dài thêm nhiều nhất? Đoán rồi kéo nhiệt độ lên.':d<120?'Các thanh đều dài ra khi nóng lên. Kéo tới 200 °C để so rõ hơn.':'Cùng nóng thêm như nhau nhưng nhôm nở nhiều nhất, sắt nở ít nhất. Kéo về 20 °C thì các thanh co lại.'}</p>`)}
  if(cd==='long-khi'){const T0=+r2.value,k=T0/50,r=w?50:34,yb=H-(w?40:34),yc=yb-r-6,yt=w?26:24,Ht=yc-r*1.5-yt,px=Ht/200,by=yc-r*.5;
    for(let v=0;v<=200;v+=50){const y=yt+Ht-v*px;line([[w?44:30,y],[W-8,y]],'#e5e9f0',1);T(v,w?38:26,y,{s:13,min:11,a:'right',c:K.mut})}T('thêm (cm³)',4,yt-14,{s:13,min:11,a:'left',c:K.mut});
    CL.forEach(([n,f,c],j)=>{const x=lerp(w?110:68,W-(w?110:52),j/2),v=f(T0),y=yt+Ht-Math.max(0,v)*px,tw=w?11:9,khi=j===2;
      ball(x,yc,r,c,'','','#64748b');g.fillStyle=c;g.fillRect(x-tw,yc-r-6,tw*2,12);line([[x-tw,yc-r+2],[x-tw,yc-r*1.28]],'#64748b',1.6);line([[x+tw,yc-r+2],[x+tw,yc-r*1.28]],'#64748b',1.6);if(!khi){g.fillStyle=c;g.fillRect(x-tw+1,yc-r*1.3,tw*2-2,r*.34)}box(x-tw-3,yc-r*1.46,tw*2+6,r*.24,2,'#0d9488','#115e59',1.2);
      const q=w?4.5:3.8;box(x-q,yt-6,q*2,Ht+r*.26,q,'#fff','#64748b',1.5);g.fillStyle=khi?'#f1f5f9':c;g.fillRect(x-q+1,y,q*2-2,yt+Ht-y+r*.1);if(khi){g.fillStyle='#db2777';g.fillRect(x-q+1,y-12,q*2-2,12);T('giọt nước màu',x-q-6,clamp(y-6,yt+4,H),{s:13,min:11,a:'right',c:'#be185d',halo:true})}
      T('+'+vn(Math.abs(v)<.5?0:v,0)+' cm³',x+q+6,clamp(y-(khi?24:10),yt-14,H),{s:16,min:12.5,w:700,a:khi&&!w?'center':'left',c:K.red,halo:true});T(n,x,yc+r*.1,{s:16,min:12.5,w:700})});
    // chậu nước ấm
    const x0=w?30:8,x1=W-(w?30:4),yn=yc-r*.35;g.fillStyle=nhMau(k,.22);g.fillRect(x0,yn,x1-x0,H-8-yn);line([[x0,yn-12],[x0,H-8],[x1,H-8],[x1,yn-12]],'#64748b',2.6);T(`chậu nước ${T0} °C`,W/2,H-17,{s:14,min:12,w:650,halo:'rgba(255,255,255,.7)'});
    say(`<p>${T0<8?'Ba bình chứa cùng 1000 cm³ rượu, nước, không khí. Làm nóng chậu nước, chất nào nở nhiều nhất?':T0<40?'Mực chất lỏng và giọt nước màu dâng lên vì chất trong bình nở ra. Kéo tới 50 °C.':'Không khí nở nhiều hơn chất lỏng rất nhiều. Hai chất lỏng khác nhau cũng nở khác nhau.'}</p>`)}
  if(cd==='bang-kep'){buocLa(dt);const on=cam&&!ho,lech=T=>(T-25)/175*(w?64:46),xa=w?84:40,xb=w?W*.56:W*.6,ym=w?H*.2:H*.17,L0=xb-xa,th=w?11:8.5,dl=lech(tb),cong=x=>ym+dl*Math.pow((x-xa)/L0,2),n=40;
    // chốt giữ, băng kép: đồng trên, sắt dưới (đồng nở nhiều hơn nên cong xuống phía sắt)
    const ve=(o,c,s)=>{const a=[],b=[];for(let i=0;i<=n;i++){const x=xa+L0*i/n;a.push([x,cong(x)+o]);b.unshift([x,cong(x)+o+th])}V3.poly([...a,...b],c,s,1.4)};
    const ix=w?W*.2:W*.14,iw=w?W*.42:W*.68,yt=cong(xb),nhay=ho?(w?17:13):0,yk=yt-7-nhay,xr=w?W*.8:W*.86;
    line([[xa-26,ym+th],[xa-26,H*.6],[ix+iw*.3,H*.6],[ix+iw*.3,H-40]],on?'#f97316':DN.dayC,3);line([[xr,ym-30],[xr+(w?34:18),ym-30],[xr+(w?34:18),H*.6],[ix+iw*.97,H*.6],[ix+iw*.97,H-40]],on?'#f97316':DN.dayC,3);
    ve(0,'#d08a52','#7c3f12');ve(th,'#8d8f94','#3f3f46');box(xa-38,ym-9,40,th*2+18,4,'#475569','#1f2937',1.5);
    // lá tiếp điểm đàn hồi tì lên đầu băng kép
    const p=[];for(let i=0;i<=20;i++){const u=i/20;p.push([lerp(xr,xb-6,u),lerp(ym-30,yk,u*u*(3-2*u)*.35+u*.65)])}line(p,'#b45309',4);ball(xb-6,yk,5.5,'#facc15','','','#854d0e');ball(xb-6,yt,4,'#facc15','','','#854d0e');box(xr-8,ym-42,16,24,3,'#475569','#1f2937',1.4);
    T('đồng',xa+L0*.2,ym-13,{s:15,min:12.5,w:700,c:'#9a4f17'});T('sắt',xa+L0*.2,cong(xa+L0*.2)+th*2+14,{s:15,min:12.5,w:700});T('tiếp điểm '+(ho?'hở':'chạm'),Math.min(xb,W-60),yt+th*2+(w?20:16),{s:14,min:12,w:650,c:ho?K.red:K.green,halo:true});T('băng kép (phóng to)',4,10,{s:13,min:11.5,c:K.mut,a:'left'});
    // bàn là
    const bx=w?W*.2:W*.14,bw=w?W*.42:W*.68,y1=H-12,bh=w?H*.34:H*.28,k=clamp((tb-25)/175,0,1);line([[4,y1+3],[W-4,y1+3]],'#a8a29e',3);
    g.beginPath();g.moveTo(bx,y1-13);g.quadraticCurveTo(bx+bw*.1,y1-bh*.5,bx+bw*.46,y1-bh*.62);g.lineTo(bx+bw*.94,y1-bh*.62);g.quadraticCurveTo(bx+bw,y1-bh*.55,bx+bw,y1-13);g.closePath();g.fillStyle='#3b82f6';g.fill();g.strokeStyle='#1e3a8a';g.lineWidth=2;g.stroke();
    g.beginPath();g.moveTo(bx+bw*.42,y1-bh*.6);g.bezierCurveTo(bx+bw*.36,y1-bh*1.02,bx+bw*.5,y1-bh*.98,bx+bw*.66,y1-bh*.97);g.lineTo(bx+bw*.9,y1-bh*.95);g.lineTo(bx+bw*.9,y1-bh*.62);g.strokeStyle='#1e3a8a';g.lineWidth=w?13:10;g.lineJoin='round';g.stroke();
    V3.poly([[bx-8,y1],[bx+bw*.05,y1-13],[bx+bw+3,y1-13],[bx+bw+3,y1]],'#cbd5e1','#475569',1.6);V3.poly([[bx-8,y1],[bx+bw*.05,y1-13],[bx+bw+3,y1-13],[bx+bw+3,y1]],nhMau(.5+k*.5,k*.8));
    const dx=bx+bw*.82,dy=y1-bh*.38;if(on)DN.sang(dx,dy,20,.9,'248,113,113');ball(dx,dy,w?7:5.5,on?'#ef4444':'#7f1d1d','','','#fff');T(vn(tb,0)+' °C',bx+bw*.5,y1-bh*.34,{s:22,min:17,w:800,c:'#fff'});
    T(on?'đang nóng lên':cam?'đã tự ngắt':'chưa cắm điện',w?bx+bw+26:4,w?y1-bh*.36:y1-bh*.72,{s:15,min:12.5,w:650,a:'left',c:on?K.red:K.mut});
    say(`<p>${!cam&&!cat?'Cắm điện cho bàn là nóng lên. Theo dõi băng kép và tiếp điểm.':!cam?'Đã rút điện, bàn là nguội dần và băng kép duỗi thẳng lại.':ho?'Đồng nở nhiều hơn sắt nên băng kép <b>cong về phía sắt</b>, tiếp điểm hở ra và ngắt điện.':cat?'Bàn là nguội bớt, băng kép duỗi ra nên tiếp điểm chạm lại, dòng điện lại chạy.':'Dòng điện chạy qua băng kép và dây nung. Băng kép nóng lên và cong dần.'}</p>`)}
  if(cd==='duong-ray'){// nhìn từ trên xuống; thanh ray thép dài 25 m
    const T0=+r3.value,no=25e3*12e-6*(T0-20),con=khe-no,ep=Math.max(0,-con),muc=ep?Math.sqrt(ep)*(w?9:7):0;A0+=(muc-A0)*Math.min(1,(dt||.05)*6);const K1=w?5:3.4,g0=Math.max(0,con)*K1,ya=H*.3,yb=H*.66,xm=W/2,rh=w?15:12;
    box(0,H*.12,W,H*.74,6,'#d6cfc4');for(let i=0;i<150;i++)ball(nhNg(i)*W,H*(.14+.7*nhNg(i+300)),2+nhNg(i+7)*3,['#b8afa2','#a49b8e','#c9c1b5'][i%3],'','','#8f8678');const nt=w?13:8;for(let i=0;i<nt;i++){const x=W*(i+.5)/nt;box(x-(w?11:8),H*.17,w?22:16,H*.64,3,'#8b6b4a','#5b432b',1.4)}
    for(const y of[ya,yb])for(const d of[-1,1]){const x1=d<0?-5:xm+g0/2,x2=d<0?xm-g0/2:W+5,a=[],b=[];for(let i=0;i<=44;i++){const x=lerp(x1,x2,i/44),u=(x-xm)/(W*.42),f=A0*Math.cos(u*Math.PI*1.5)*Math.exp(-u*u*1.6);a.push([x,y+f-rh/2]);b.unshift([x,y+f+rh/2])}V3.poly([...a,...b],'#94a3b8','#334155',1.6);line(a.map(([x,z])=>[x,z+rh/2]),'#e2e8f0',w?4:3);}
    if(con>=0){const h=w?24:19;arrow(xm-g0/2-(w?38:28),ya-h,xm-g0/2,ya-h,K.red,2.4);arrow(xm+g0/2+(w?38:28),ya-h,xm+g0/2,ya-h,K.red,2.4)}T(con>=0?`khe còn ${vn(con,0)} mm`:'ray bị cong!',xm,H*.06,{s:18,min:14.5,w:750,c:con<0?K.red:K.ink});
    T('ray dài 25 m, lắp lúc 20 °C, khe hở vẽ phóng đại',W/2,H*.93,{s:13,min:11.5,c:K.mut});
    const nong=T0>=58;say(`<p>${con<0?`<span class="no">Nguy hiểm.</span> Mỗi thanh cần dài thêm ${vn(no,0)} mm mà khe chỉ có ${khe} mm. Hai đầu ray ép vào nhau nên ray cong.`:nong&&khe>15?'<span class="no">Khe rộng quá mức cần.</span> Bánh tàu qua khe rộng sẽ xóc mạnh. Giảm khe bớt một chút.':nong?'<span class="ok">Đạt.</span> Giữa trưa hè 60 °C, ray nở ra vừa lấp gần hết khe mà không bị cong.':T0<30?'Ray phơi nắng hè có thể nóng tới 60 °C. Chọn khe hở lúc lắp sao cho ray không bị cong, rồi kéo nhiệt độ lên để thử.':'Ray nóng lên, dài ra, khe hẹp dần. Kéo tiếp tới 60 °C.'}</p>`)}
},{noPause:true});
