/*{"title":"Tính trước, đo sau: kẽm và acid","height":600,"out":66,"label":"Kẽm phản ứng với hydrochloric acid, khí hydrogen được thu vào ống đong; hoặc lò nung đá vôi và cột so sánh lượng vôi sống"}*/
// ?che-do=kem | hieu-suat ; m = g Zn ; v = mL em tính ; t = 0..1 tiến độ ; da = g CaCO₃ ; ph = phút nung ; h = % em tính ; xong=1
const VM=24790,MZN=65;let cd=Q.get('che-do')==='hieu-suat'?'hieu-suat':'kem',m=+(Q.get('m')||.65),v=+(Q.get('v')||0),t=+(Q.get('t')||0),chay=t>0,tg=0,da=+(Q.get('da')||50),ph=+(Q.get('ph')||30),h=+(Q.get('h')||0),xong=Q.get('xong')==='1';
seg('',[['kem','Thể tích khí'],['hieu-suat','Hiệu suất']],cd,x=>{cd=x;hien()});
const b1=button('',()=>{chay=!chay;t=0;if(!running)$('pause').click();hien()},true),b2=button('Kiểm tra',()=>{xong=true},true);
const r1=range('Kẽm',.13,1.17,.13,m,x=>vn(x,2)+' g',x=>{m=x;chay=false;t=0;hien()}),r2=range('Em tính thể tích H₂',0,500,1,v,x=>x+' mL',x=>{v=x;if(chay&&t>=1){chay=false;t=0;hien()}}),
 r3=range('Đá vôi',20,100,10,da,x=>x+' g',x=>{da=x;xong=false}),r4=range('Thời gian nung',10,60,5,ph,x=>x+' phút',x=>{ph=x;xong=false}),r5=range('Em tính hiệu suất',0,100,1,h,x=>x+'%',x=>{h=x;xong=false});nhNua(140,r1,r3,r4);nhNua(250,r2,r5);
function hien(){const k=cd==='kem';nhHien(k,b1,r1,r2);nhHien(!k,b2,r3,r4,r5);b1.textContent=chay?'Làm lại':'Thả kẽm vào acid'}hien();
const Vt=m=>m/MZN*VM,HS=p=>1-Math.exp(-p/25);
function kem(W,H,dt){const w=W>560;if(chay)t=Math.min(1,t+dt/9);const V=Vt(m),q=1-(1-t)**1.7,Vd=V*q,g0=H-10,xong=t>=1;
 T('Zn + 2HCl → ZnCl₂ + H₂',w?W*.28:W/2,w?20:14,{s:21,min:16,w:700});if(w)T('Zn = 65 g/mol; 24,79 L/mol ở 25 °C, 1 bar',W*.28,46,{s:15,c:K.mut});else T('Zn = 65 g/mol; 24,79 L/mol',W/2,34,{min:13,c:K.mut});line([[4,g0],[W-4,g0]],'#94a3b8',3);
 // bình tam giác
 const fx=w?W*.2:W*.2,fw=w?150:108,fh=w?170:128,ft=g0-fh,n=fw*.13,path=()=>{g.beginPath();g.moveTo(fx-n,ft);g.lineTo(fx-n,ft+fh*.28);g.lineTo(fx-fw/2,g0-10);g.quadraticCurveTo(fx-fw/2,g0-2,fx-fw/2+9,g0-2);g.lineTo(fx+fw/2-9,g0-2);g.quadraticCurveTo(fx+fw/2,g0-2,fx+fw/2,g0-10);g.lineTo(fx+n,ft+fh*.28);g.lineTo(fx+n,ft)},sy=g0-fh*.4;
 g.save();path();g.closePath();g.clip();g.fillStyle='rgba(190,225,248,.5)';g.fillRect(0,sy,W,H);g.restore();path();g.strokeStyle='#64748b';g.lineWidth=2.3;g.stroke();line([[fx-fw*.34,sy],[fx+fw*.34,sy]],'#7ba7cc',1.2);
 const nz=Math.round(m/.13),con=1-q;for(let i=0;i<nz;i++){const r=(w?9:7)*Math.sqrt(con),x=fx+(i%5-(Math.min(nz-Math.floor(i/5)*5,5)-1)/2)*(w?20:15),y=chay?g0-5-r*.6-Math.floor(i/5)*(w?13:10):g0-fh-(w?46:34)-Math.floor(i/5)*(w?13:10);if(r>1){g.beginPath();g.ellipse(x,y,r,r*.68,i,0,TAU);g.fillStyle='#9aa7b5';g.fill();g.strokeStyle='#475569';g.lineWidth=1.2;g.stroke()}}
 if(!chay)T(`${vn(m,2)} g kẽm`,fx,g0-fh-(w?72:58)-(nz>5?10:0),{s:16,min:13,w:700});
 if(chay&&t<1)for(let i=0;i<Math.ceil(26*con)+3;i++){const s=(tg*(.7+nhNg(i)*.5)+nhNg(i+30))%1;ball(fx+(nhNg(i+60)-.5)*fw*.55,lerp(g0-12,sy+4,s),1.6+s*2.4,'#fff','','','#7ba7cc')}
 T('HCl dư',fx,g0-fh*.31,{s:15,min:12,c:'#1e4d78',w:700,halo:'rgba(224,241,252,.95)'});
 // chậu nước, ống đong úp ngược, ống dẫn khí
 const cx=w?W*.66:W*.72,cw=w?230:W*.42,ch=w?72:60,ct=g0-ch,ow=w?58:42,oh=w?H-74:H-96,ot=g0-18-oh,ob=g0-18,nuoc=ct+14,Y=x=>ot+8+(ob-ot-32)*x/500;
 box(cx-cw/2,nuoc,cw,g0-nuoc-2,[0,0,6,6],'rgba(120,190,240,.4)');line([[cx-cw/2,ct],[cx-cw/2,g0-2],[cx+cw/2,g0-2],[cx+cw/2,ct]],'#64748b',2.4);
 const my=Y(Vd);box(cx-ow/2,my,ow,ob-my,0,'rgba(96,175,238,.55)');line([[cx-ow/2,my],[cx+ow/2,my]],'#2563eb',1.6);line([[cx-ow/2,ob],[cx-ow/2,ot+6],[cx-ow/2+6,ot],[cx+ow/2-6,ot],[cx+ow/2,ot+6],[cx+ow/2,ob]],'#64748b',2.3);
 for(let i=0;i<=500;i+=25){const to=i%100===0;line([[cx+ow/2-(to?ow*.4:i%50?ow*.16:ow*.26),Y(i)],[cx+ow/2-1,Y(i)]],'#475569',to?1.7:1.1);if(to)T(i+(i===500&&w?' mL':''),cx+ow/2+6,Y(i),{s:14,min:12,a:'left',c:K.ink})}
 const ony=w?ft-14:ft-12,P=[[fx,ft+12],[fx,ony],[(fx+cx-cw/2)/2+(w?10:6),ony],[(fx+cx-cw/2)/2+10,ct-10],[cx-cw/2+10,ct-10],[cx-cw/2+12,g0-9],[cx,g0-9],[cx,ob-6]];if(!w){P.splice(2,3,[cx-cw/2+10,ony])}line(P,'#64748b',6);line(P,'#eef6fb',3);box(fx-n-1,ft-5,2*n+2,14,3,'#b45342','#7f1d1d',1.2);
 if(chay&&t<1)for(let i=0;i<7;i++){const s=(tg*1.1+i/7)%1;ball(cx+Math.sin(i*3+s*9)*ow*.16,lerp(ob-10,my+4,s),3+s*1.5,'#fff','','','#3b82f6')}
 if(v>0){line([[cx-ow/2-(w?14:8),Y(v)],[cx+ow/2,Y(v)]],K.vio,2,[5,4]);T(w?'em tính':'em',cx-ow/2-(w?18:11),Y(v),{s:15,min:13,a:'right',w:700,c:K.vio,halo:true})}
 if(chay&&!w)T('đo: '+vn(Vd,0)+' mL',fx,ft-36,{min:16,w:700,c:K.blue});if(chay&&w)T(vn(Vd,0)+' mL',cx-ow/2-8,my+(Math.abs(my-Y(v))<18?(my>Y(v)?20:-20):0),{s:18,min:15,a:'right',w:700,c:K.blue,halo:true});
 const dung=Math.abs(v-V)<=5,gan=(x,k=.03)=>Math.abs(v-x)<=Math.max(4,x*k),loi=gan(m/MZN*22400,.02)?'Em dùng 22,4 L/mol. Ở 25 °C và 1 bar, 1 mol khí chiếm 24,79 L.':gan(V*2)||gan(V/2)?'Theo phương trình, 1 mol Zn tạo ra đúng 1 mol H₂.':gan(m*24.79)&&v>0?'Em chưa đổi khối lượng kẽm ra số mol.':`Số mol Zn = ${vn(m,2)} : 65 = ${vn(m/65,3)} mol, bằng số mol H₂. Nhân với 24,79 rồi đổi ra mL.`;
 say('<p>'+(!chay?v?`Em tính ${v} mL. Thả kẽm vào acid để đo.`:`Cho ${vn(m,2)} g kẽm vào acid dư thì thu được bao nhiêu mL khí H₂? Tính và kéo <b>Em tính</b> trước, rồi thả kẽm.`:!xong?'Khí H₂ đẩy nước ra khỏi ống đong. Kẽm tan dần nên khí thoát chậm lại.':dung?`<span class="ok">Tính đúng.</span> ${vn(m,2)} : 65 = ${vn(m/65,3)} mol Zn cho ${vn(m/65,3)} mol H₂, tức ${vn(V,0)} mL.`:v?`<span class="no">Đo được ${vn(V,0)} mL.</span> ${loi}`:`Đo được ${vn(V,0)} mL. Bấm <b>Làm lại</b> và thử tính trước khi đo.`)+'</p>')}
function hieuSuat(W,H){const w=W>560,H0=HS(ph),lt=da*56/100,tt=Math.round(lt*H0*10)/10,Hp=tt/lt*100,g0=H-10,lx=w?W*.25:W*.26,lw=w?260:W*.48,lh=w?H-92:H*.6,ly=w?g0-lh:g0-lh;
 T('CaCO₃ → CaO + CO₂',w?lx:W/2,w?20:14,{s:21,min:16,w:700});if(w)T('1000 °C; CaCO₃ = 100, CaO = 56 (g/mol)',lx,44,{s:14,c:K.mut});else T('CaCO₃ = 100; CaO = 56 (g/mol)',W/2,34,{min:13,c:K.mut});
 // lò nung bằng gạch
 g.save();g.beginPath();g.moveTo(lx-lw/2,g0);g.lineTo(lx-lw*.42,ly);g.lineTo(lx+lw*.42,ly);g.lineTo(lx+lw/2,g0);g.closePath();g.fillStyle='#c8664a';g.fill();g.clip();for(let r=0,y=g0;y>ly;y-=13,r++){line([[0,y],[W,y]],'#e9b8a4',1.3);for(let x=lx-lw/2+(r%2)*15;x<lx+lw/2;x+=30)line([[x,y],[x,y-13]],'#e9b8a4',1.3)}g.restore();
 const iw=lw*.66,it=ly+lh*.1;g.beginPath();g.moveTo(lx-iw/2,g0-4);g.lineTo(lx-iw/2,it+iw*.3);g.quadraticCurveTo(lx-iw/2,it,lx,it);g.quadraticCurveTo(lx+iw/2,it,lx+iw/2,it+iw*.3);g.lineTo(lx+iw/2,g0-4);g.closePath();g.fillStyle='#4a1d12';g.fill();g.strokeStyle='#7c2d12';g.lineWidth=2;g.stroke();
 for(let i=0;i<5;i++)nhLua(lx+(i-2)*iw*.19,g0-5,lh*(.3+.06*(i%2)),tg+i*1.7);
 // viên đá cắt đôi: vỏ CaO trắng, lõi CaCO₃ còn lại
 const gy=g0-lh*.36;line([[lx-iw/2+3,gy],[lx+iw/2-3,gy]],'#94a3b8',4);const R=Math.min(iw*.38,(gy-it)*.42)*Math.cbrt(da/100),cy=gy-R-3,da_=(r,c,s)=>{g.beginPath();for(let i=0;i<=14;i++){const a=i/14*TAU,q=r*(.94+.06*Math.sin(a*5+1));i?g.lineTo(lx+Math.cos(a)*q,cy+Math.sin(a)*q):g.moveTo(lx+Math.cos(a)*q,cy+Math.sin(a)*q)}g.closePath();g.fillStyle=c;g.fill();g.strokeStyle=s;g.lineWidth=1.4;g.stroke()};
 da_(R,'#fff7ed','#b8a48f');const rl=R*Math.cbrt(1-H0);da_(rl,'#8d939c','#4b5563');
 for(let i=0;i<4;i++){const s=(tg*.35+i/4)%1,x=lx+(i-1.5)*iw*.2,y=lerp(cy-R*.6,it+10,s);g.globalAlpha=Math.sin(Math.PI*s);const r=w?4.6:3.4;ball(x-r*1.5,y,r,'#ef4444');ball(x+r*1.5,y,r,'#ef4444');ball(x,y,r,'#4b5563');g.globalAlpha=1}
 const nx=w?lx+lw/2+4:lx+lw/2+2;line([[lx+R*.86,cy-R*.36],[nx,cy-R*.75]],K.ink,1.2);T('CaO',nx+3,cy-R*.75,{s:14,min:12,a:'left',w:700,halo:true});line([[lx+rl*.5,cy+rl*.2],[nx,cy+R*.6]],K.ink,1.2);T('CaCO₃',nx+3,cy+R*.6,{s:14,min:12,a:'left',w:700,halo:true});if(w)T('còn lại',nx+3,cy+R*.6+17,{s:13,a:'left',c:K.mut,halo:true});
 // hai cột so sánh
 const bx=w?W*.6:W*.69,bw=w?76:44,gap=w?140:58,b0=g0-(w?42:34),hm=b0-(w?70:72),mx=58,Yb=q=>b0-q/mx*hm;line([[bx-(w?30:4),b0],[bx+gap+bw+(w?30:2),b0]],K.line,2);T(w?'Khối lượng vôi sống CaO':'CaO',bx+(gap+bw)/2,w?26:Yb(lt)-34,{s:17,min:13,w:700});
 box(bx,Yb(lt),bw,b0-Yb(lt),[4,4,0,0],'#f1f5f9','#64748b',2);T(xong?vn(lt,1)+' g':'? g',bx+bw/2,Yb(lt)-13,{s:17,min:13,w:700});box(bx+gap,Yb(tt),bw,b0-Yb(tt),[4,4,0,0],'#fdba74',K.org,2);T(vn(tt,1)+' g',bx+gap+bw/2,Yb(tt)-13,{s:17,min:13,w:700,c:K.org});
 T('lí thuyết',bx+bw/2,b0+16,{s:15,min:12});T('thực tế',bx+gap+bw/2,b0+16,{s:15,min:12});
 const ok=Math.abs(h-Hp)<=1.2,s5=Math.abs(h-tt/da*100)<=1.2;say('<p>'+(!xong?`Nung ${da} g CaCO₃ trong ${ph} phút chỉ thu được ${vn(tt,1)} g CaO. Tính khối lượng CaO theo lí thuyết, rồi tính hiệu suất.`:ok?`<span class="ok">Đúng.</span> H = ${vn(tt,1)} : ${vn(lt,1)} · 100% ≈ ${vn(Hp,0)}%. ${H0<.9?'Lõi đá chưa kịp phân huỷ. Thử nung lâu hơn.':'Gần hết đá vôi đã phân huỷ.'}`
  :`<span class="no">Chưa đúng.</span> ${s5?`Em chia cho khối lượng đá vôi. Phải chia cho khối lượng CaO theo lí thuyết.`:`${da} g CaCO₃ là ${vn(da/100,1)} mol, theo lí thuyết cho ${vn(da/100,1)} · 56 = ${vn(lt,1)} g CaO. Lấy thực tế chia lí thuyết.`}`)+'</p>')}
start((W,H,dt)=>{tg+=dt;(cd==='kem'?kem:hieuSuat)(W,H,dt)});
