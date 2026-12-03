/*{"title":"Cây hướng sáng, hướng nước, hướng tiếp xúc","height":560,"out":66,"label":"Hai chậu cây A và B cạnh nhau: chậu A để đối chứng, chậu B có tác động từ một phía"}*/
// ?che-do=sang|nuoc|tiep-xuc ; doan=0..2 (câu dự đoán) ; ngay: số ngày đã trôi ; phia=trai|phai ; xoay=1: xoay chậu sau số ngày đó rồi thêm 4 ngày
const M={sang:{n:'Ánh sáng',q:'Chậu B úp hộp kín, chỉ hở một lỗ bên phải. Sau 4 ngày, ngọn cây B sẽ mọc thế nào?',o:['Thẳng lên','Cong về phía lỗ','Cong ra xa lỗ'],d:1,A:'A: hở phía trên',B:'B: hở một bên',p:'Lỗ hộp B',g:'Ngọn cây B cong <b>về phía ánh sáng</b>, cây A vẫn thẳng. Thử xoay chậu B rồi tua tiếp.'},
 nuoc:{n:'Nước',q:'Chậu B có bình gốm rỉ nước vào đất ở bên phải. Sau 4 ngày, rễ cây B sẽ mọc thế nào?',o:['Thẳng xuống','Về phía đất ẩm','Ra xa đất ẩm'],d:1,A:'A: ẩm đều',B:'B: nước ở một bên',p:'Bình nước ở',g:'Rễ cây B mọc <b>về phía đất ẩm</b>, rễ cây A toả đều. Thử đổi bên đặt bình nước rồi tua tiếp.'},
 'tiep-xuc':{n:'Tiếp xúc',q:'Cây mướp B có một cọc tre ở gần. Khi tua cuốn chạm vào cọc thì sao?',o:['Tránh cọc','Không đổi','Quấn quanh cọc'],d:2,A:'A: không có cọc',B:'B: có cọc',p:'Cọc ở',g:'Tua cuốn chạm cọc thì <b>quấn quanh cọc</b>, nhờ đó cây B leo lên cao. Cây A không có chỗ bám nên ngả xuống đất.'}};
let che=M[Q.get('che-do')]?Q.get('che-do'):'sang',ph=Q.get('phia')==='trai'?-1:1,doan=Q.has('doan')?+Q.get('doan'):-1,ngay=0,den=0,tg=0,A,B,rA,rB,xo=0,xoay=0,nx=0,lat=1;const MAX=12;
const hien=(e,on)=>(e.closest('.f')||e).style.display=on?'':'none';
const sc=seg('Cây phản ứng với',Object.keys(M).map(k=>[k,M[k].n]),che,v=>{che=v;doan=-1;ph=1;nap();ui()}),cd=[0,1,2].map(i=>button('',()=>{doan=i;den=4;ui()},true)),
 sp=seg('Phía',[[-1,'Trái'],[1,'Phải']],ph,v=>{ph=v;if(che==='tiep-xuc'){ngay=0;den=4}}),bt=button('Tua 4 ngày',()=>{den=Math.min(MAX,Math.round(den)+4)},true),bx=button('Xoay chậu B',()=>{xo=1}),bl=button('Làm lại',()=>{nap();ui()});
function ui(){const m=M[che],d=doan<0;cd.forEach((b,i)=>{hien(b,d);b.textContent=m.o[i]});for(const e of[sp,bt,bl])hien(e,!d);hien(bx,!d&&che==='sang');sp.box.lab.textContent=m.p;sp.set(ph)}
// Thân hoặc rễ: dãy đốt dài DX, góc tính từ hướng mọc thẳng; chỉ vài đốt gần ngọn còn đổi hướng được
const DX=4;function moc(n,a=0){return{s:Array.from({length:n},()=>a),le:0}}
function xy(c,x,y,dir){const P=[[x,y]];for(const a of c.s){x+=Math.sin(a)*DX;y+=Math.cos(a)*DX*dir;P.push([x,y])}return P}
function lon(c,dd,v,dich,k=1.5,z=8){const n=c.s.length;for(let i=Math.max(0,n-z);i<n;i++)c.s[i]+=(dich-c.s[i])*(1-Math.exp(-dd*k*(i-n+z+1)/z));c.le+=dd*v/DX;while(c.le>=1){c.s.push(c.s.at(-1));c.le--}}
function nap(){ngay=den=0;xoay=xo=0;A=moc(9);B=moc(9);const r=()=>[moc(9),moc(3,.95),moc(3,-.95),moc(2,.55),moc(2,-.55)];rA=r();nx=0;lat=1;rB=r()}
const NR=[0,2,3,5,6]; // rễ con mọc ra từ đốt thứ mấy của rễ chính
const LO=[88,92]; // vị trí lỗ bên so với gốc cây (hệ 200 px)
function troi(dd){ngay+=dd;if(che==='sang'){lon(A,dd,11,0);const p=xy(B,0,0,-1).at(-1),t=Math.atan2(ph*LO[0]-p[0],LO[1]+p[1]);lon(B,dd,11,clamp(t,-1.35,1.35))}
  if(che==='nuoc'){rA.forEach((c,i)=>lon(c,dd,c.s.length>33?0:i?7:13,[0,.8,-.8,.45,-.45][i],.8,5));rB.forEach((c,i)=>{const o=xy(rB[0],0,0,1)[NR[i]],p=xy(c,i?o[0]:0,i?o[1]:0,1).at(-1),dx=ph*62-p[0],dy=62-p[1],gan=Math.hypot(dx,dy)<30;lon(c,dd,gan?0:i?(Math.sign([0,1,-1,1,-1][i])===ph?10:8):13,clamp(Math.atan2(dx,Math.max(dy,18))+[-.28,.35,-.5,.1,-.15][i]*ph*(i%2===0&&i?1:1),-1.35,1.35),[1,1.3,.7,1.2,.8][i],4)})}}
nap();ui();if(Q.has('ngay')){const n=+Q.get('ngay');for(let i=0;i<n*20;i++)troi(.05);den=n;if(Q.get('xoay')){B.s=B.s.map(a=>-a);for(let i=0;i<80;i++)troi(.05);den+=4;xo=2}}
// ---- hình ----
function chau(x,y,w,h){g.beginPath();g.moveTo(x-w/2+1,y+7);g.lineTo(x+w/2-1,y+7);g.lineTo(x+w*.36,y+h);g.lineTo(x-w*.36,y+h);g.closePath();g.fillStyle='#c96f3f';g.fill();g.strokeStyle='#7c3f1d';g.lineWidth=1.3;g.stroke();svE(x,y+2,w*.46,4,'#5b3a24');box(x-w/2-3,y,w+6,9,2.5,'#d98152','#7c3f1d',1.3)}
function cayDau(c,x,y,k=0){const P=xy(c,x,y,-1),n=P.length-1,e=c.s.at(-1);line(P,'#3f7d22',4.6);line(P,'#8ac34a',2.6);const tip=P[n];
  for(let i=8,q=0;i<n-3;i+=7,q++){const a=-Math.PI/2+c.s[i],d=q%2?1:-1,l=q?17:11;if(q<1){for(const z of[1,-1])svLa(P[i][0],P[i][1],a+z*1.5,11,9,'#a3c96a','#5d8a2c')}else{const b=a+d*1.05,X=P[i][0]+Math.cos(b)*7,Y=P[i][1]+Math.sin(b)*7;line([P[i],[X,Y]],'#5d9a2f',1.8);svLa(X,Y,b+d*.2,l+3,l*.95)}}
  for(const z of[1,-1]){const a=-Math.PI/2+e+z*.92;svLa(tip[0],tip[1],a,21,18,'#5cc468')}svLa(tip[0],tip[1],-Math.PI/2+e,10,6,'#b7e07a')}
function hop(x,dh,b){const y0=26,yg=dh-16,wb=86,d=b?ph:0,yl=yg-44-LO[1];
  box(x-wb,y0,wb*2,yg-y0,2,'#7a6f63');
  // chùm sáng
  g.save();g.beginPath();g.rect(x-wb,y0,wb*2,yg-y0);g.clip();const L=g.createLinearGradient(...(b?[x+d*wb,yl,x-d*wb*.7,yl+60]:[x,y0,x,yg]));L.addColorStop(0,'rgba(255,244,170,.95)');L.addColorStop(1,'rgba(255,244,170,.12)');g.beginPath();if(b){g.moveTo(x+d*wb,yl-19);g.lineTo(x-d*wb,yl+12);g.lineTo(x-d*wb,yl+112);g.lineTo(x+d*wb,yl+19)}else{g.moveTo(x-28,y0);g.lineTo(x+28,y0);g.lineTo(x+62,yg);g.lineTo(x-62,yg)}g.fillStyle=L;g.fill();g.restore();
  // thành hộp giấy
  const c='#d2a56d',s='#8a6233',W=(a,e,w,h)=>box(a,e,w,h,1,c,s,1.2);if(b){W(x-wb-5,y0-6,wb*2+10,7);W(x-d*wb-(d>0?5:0),y0,5,yg-y0);const q=x+d*wb-(d>0?0:5);W(q,y0,5,yl-19-y0);W(q,yl+19,5,yg-yl-19);for(const o of[-12,0,12])arrow(x+d*(wb+(d>0?13:13)),yl+o-4,x+d*(wb-9),yl+o+1,'#e0a100',2)}
  else{W(x-wb-5,y0-6,wb-23,7);W(x+28,y0-6,wb-23,7);W(x-wb-5,y0,5,yg-y0);W(x+wb,y0,5,yg-y0);for(const o of[-15,0,15])arrow(x+o,y0-13,x+o,y0+9,'#e0a100',2)}
  line([[x-99,yg],[x+99,yg]],'#64748b',2.4)}
function dat(x,dh,b){const y=dh*.36,yb=dh-12,w=90;g.save();g.beginPath();g.roundRect(x-w,y,w*2,yb-y,[2,2,10,10]);g.clip();g.fillStyle='#b08a62';g.fillRect(x-w,y,w*2,yb-y);const wx=x+ph*62,wy=y+52;
  if(b){const R=g.createRadialGradient(wx,wy,12,wx,wy,112);R.addColorStop(0,'rgba(44,74,104,.9)');R.addColorStop(.45,'rgba(60,78,92,.6)');R.addColorStop(1,'rgba(90,74,60,0)');g.fillStyle=R;g.fillRect(x-w,y,w*2,yb-y)}else{g.fillStyle='rgba(66,74,84,.34)';g.fillRect(x-w,y,w*2,yb-y)}
  for(let i=0;i<120;i++)svE(x-w+nhNg(i)*w*2,y+6+nhNg(i+300)*(yb-y),1+nhNg(i+7)*1.6,1+nhNg(i+9),i%2?'rgba(70,45,25,.4)':'rgba(255,240,215,.3)');g.restore();
  if(b){g.beginPath();g.moveTo(wx-16,y-12);g.lineTo(wx+16,y-12);g.quadraticCurveTo(wx+21,y+40,wx+10,y+72);g.lineTo(wx-10,y+72);g.quadraticCurveTo(wx-21,y+40,wx-16,y-12);g.fillStyle='#d58a5c';g.fill();g.strokeStyle='#7c3f1d';g.lineWidth=1.4;g.stroke();g.beginPath();g.moveTo(wx-13,y);g.lineTo(wx+13,y);g.quadraticCurveTo(wx+16,y+40,wx+7,y+67);g.lineTo(wx-7,y+67);g.quadraticCurveTo(wx-16,y+40,wx-13,y);g.fillStyle='#7cc4f2';g.fill();for(let i=0;i<6;i++){const q=(tg*.35+i*.37)%1,d=i%2?1:-1;svE(wx+d*(17+q*13),y+14+i*9,1.7,2.2,`rgba(56,189,248,${1-q})`)}}
  g.beginPath();g.roundRect(x-w,y-16,w*2,yb-y+16,[2,2,11,11]);g.strokeStyle='#64748b';g.lineWidth=2.4;g.stroke();return y}
function re(R,x,y){const m=xy(R[0],x,y,1);R.forEach((c,i)=>{if(!i)return;const o=m[Math.min(NR[i],m.length-1)],P=xy(c,o[0],o[1],1);line(P,'#8d6b3f',2.6);line(P,'#fff3d6',1.6)});line(m,'#8d6b3f',4.4);line(m,'#fff8e6',2.8);svE(x,y+2,5.5,4,'#c9a25c','#7a5a25',1)}
function laMuop(x,y,a,l){svO(x,y,1,()=>{line([[0,0],[l*.35,0]],'#5d9a2f',1.8);g.beginPath();g.moveTo(l*.32,0);for(const[p,r]of[[-2.3,.42],[-1.5,.3],[-1.05,.62],[-.6,.42],[0,.8],[.6,.42],[1.05,.62],[1.5,.3],[2.3,.42]])g.lineTo(l*.5+Math.cos(p)*l*r,Math.sin(p)*l*r);g.closePath();g.fillStyle='#63b94f';g.strokeStyle='#2f7a2a';g.lineWidth=1.2;g.lineJoin='round';g.fill();g.stroke();for(const p of[-1.05,0,1.05])line([[l*.42,0],[l*.5+Math.cos(p)*l*.5,Math.sin(p)*l*.45]],'#2f7a2a',.8)},a)}
function leo(x,dh,b){const yg=dh-14,y0=yg-38,L=26+Math.min(ngay,MAX)*(dh-92)/MAX*(b?1:.98),d=b?ph:1,px=x+d*20;chau(x,y0,60,38);line([[x-99,yg],[x+99,yg]],'#64748b',2.4);
  let pt;if(b){pt=l=>{const k=clamp(l/44,0,1);return[x-d*4+d*13*ease(k)+Math.sin(l*.09)*2.2,y0+3-l]}}else{const P=[[x,y0+3]];let X=x,Y=y0+3;for(let i=0;i<90;i++){const l=i*3,a=l<40?.05:l<104?.05+(l-40)/64*2.75:Y<yg-9?2.8:Math.PI/2;X+=Math.sin(a)*3;Y=Math.min(yg-5,Y-Math.cos(a)*3);P.push([Math.min(X,x+96),Y])}pt=l=>P[Math.min(89,Math.round(l/3))]}
  if(b){const t=y0-(dh-92)-6;box(px-3.6,t,7.2,y0-t+6,3,'#d9b56a','#8a6a2a',1.2);for(let y=t+24;y<y0-4;y+=32)line([[px-4,y],[px+4,y]],'#8a6a2a',1.8)}
  const S=[];for(let l=0;l<=L;l+=3)S.push(pt(l));line(S,'#3f7d22',4.2);line(S,'#8ac34a',2.2);
  for(let l=24,i=0;l<L-2;l+=27,i++){const p=pt(l),e=clamp((L-l-4)/16,0,1),c=clamp((L-l-20)/26,0,1),q=i%2?1:-1;
    const z=b?-d:l<95?q:.3;laMuop(p[0],p[1],b?(d>0?Math.PI+.35:-.35)+(i%2?.25:-.1):-Math.PI/2+z*1.1,clamp(6+(L-l)*.35,6,20));
    g.strokeStyle='#4f9a2c';g.lineWidth=1.9;g.lineCap='round';g.beginPath();if(b){const ex=px-d*4;g.moveTo(p[0],p[1]);g.quadraticCurveTo((p[0]+ex)/2,p[1]-9*e,lerp(p[0],ex,e),p[1]-7*e);g.stroke();const n=3.5*c;for(let j=0;j<n;j++){const f=Math.min(1,n-j),Y=p[1]-7-j*4.4;g.beginPath();g.moveTo(px-d*4.6,Y);g.quadraticCurveTo(px,Y+2.4,lerp(px-d*4.6,px+d*4.6,f),Y-2*f);g.stroke()}}
    else{const a=-Math.PI/2-q*.9;g.moveTo(p[0],p[1]);let X=p[0],Y=p[1],h=a;for(let j=0;j<14*e;j++){h+=q*.05+(j>8?q*.35:0);X+=Math.cos(h)*2;Y=Math.min(yg-3,Y+Math.sin(h)*2);g.lineTo(X,Y)}g.stroke()}}
  const t=pt(L),u=pt(Math.max(0,L-6)),a=Math.atan2(t[1]-u[1],t[0]-u[0]);for(const z of[.6,-.6])svLa(t[0],t[1],a+z,9,6,'#a9d977')}
start((W,H,dt,dT)=>{tg+=dt;const ui2=dT;if(xo===1){xoay=Math.min(1,xoay+ui2*1.4);if(xoay>=1){B.s=B.s.map(a=>-a);xoay=0;xo=2;nx=ngay;lat=-lat}}else if(ngay<den-1e-6){const dd=Math.min(den-ngay,ui2*1.1);troi(dd)}
  const s=Math.min(W/2/202,H/262),dh=Math.min(335,(H-22)/s),m=M[che],oy=Math.max(22,(H-dh*s)/2+10);
  for(const b of[0,1]){const cx=W*(b?.75:.25)+(b?-1:1)*Math.max(0,(W/4-104*s)*.5);T(b?m.B:m.A,cx,oy-12,{s:15,min:13,w:700});svO(cx,oy,s,()=>{
    if(che==='sang'){hop(0,dh,b);const y=dh-16-44;svO(0,0,[b&&xo===1?Math.cos(xoay*Math.PI):1,1],()=>{cayDau(b?B:A,0,y+3);chau(0,y,54,44);if(b){svE(-12*lat,y+25,5,5,'#fff','#7c3f1d',1.2)}})}
    else if(che==='nuoc'){const y=dat(0,dh,b);const t=moc(Math.round(clamp((y-14)/DX-5,5,8+ngay*.7)));cayDau(t,0,y+1);re(b?rB:rA,0,y+1)}
    else leo(0,dh,b)})}
  box(W/2-35,H-25,70,23,11,'#1e293b');T('Ngày '+Math.floor(ngay+1e-6),W/2,H-13,{s:14,min:13,w:700,c:'#fff'});
  bt.disabled=den>=MAX;bx.disabled=xo===1||ngay<den-.01;
  if(doan<0)say(`<p>${m.q} <b>Em đoán đi:</b></p>`);else if(ngay<den-.01)say('<p>Đang tua nhanh. So sánh cây A và cây B mỗi ngày.</p>');
  else if(xo===2&&ngay>nx+.1)say('<p>Phần thân già giữ nguyên chiều cong, chỉ <b>phần ngọn non</b> tiếp tục lớn và cong lại về phía ánh sáng.</p>');else if(xo===2)say('<p>Ngọn cây B giờ quay vào chỗ tối. Tua 4 ngày xem ngọn cây đổi hướng thế nào.</p>');
  else say(`<p>${ngay>4.5||!ngay?'':doan===m.d?'<span class="ok">Em đoán đúng.</span> ':'<span class="no">Chưa đúng.</span> '}${ngay?m.g:'Bấm Tua 4 ngày để bắt đầu.'}</p>`)
},{noPause:true})
