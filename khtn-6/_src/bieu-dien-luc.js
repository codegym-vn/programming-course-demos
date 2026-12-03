/*{"title":"Biểu diễn lực bằng mũi tên","height":600,"out":62,"label":"Hình vẽ trên lưới ô vuông và một mũi tên biểu diễn lực, kéo được gốc và ngọn mũi tên; chế độ khác đọc lực kế lò xo"}*/
// ?che-do=mui-ten|luc-ke ; de=0..4 ; giai=1 đặt sẵn đáp án ; kt=1 bấm kiểm tra
let che=Q.get('che-do')||'mui-ten',de=+(Q.get('de')||0),goc,h,l,kt=0;
const HG=['sang phải','lên phải','lên trên','lên trái','sang trái','xuống trái','xuống dưới','xuống phải'];
// o: [điểm đặt đúng, hướng 0..7 (mỗi bước 45 độ), số ô]; D: ba điểm ứng viên (tính theo ô, y xuống), n: newton mỗi ô
const DE=[
 {t:'Mẹ đẩy xe nôi bằng lực <b>30 N</b>, theo phương ngang, sang phải.',n:10,f:30,D:[[-3.2,-1],[-1.5,-1],[1.5,2.6]],o:[1,0,3],vi:'tay cầm của xe nôi'},
 {t:'Tay xách xô nước bằng lực <b>40 N</b>, thẳng đứng, lên trên.',n:10,f:40,D:[[0,2.6],[-1.15,-1.85],[0,.1]],o:[2,2,4],vi:'quai xô'},
 {t:'Trái Đất hút quả táo bằng lực <b>2 N</b>, thẳng đứng, xuống dưới.',n:.5,f:2,D:[[0,-1.5],[0,-2.7],[-2,3]],o:[0,6,4],vi:'quả táo'},
 {t:'Nam châm hút chiếc kẹp giấy bằng lực <b>0,4 N</b>, lên trên.',n:.1,f:.4,D:[[-.95,-2.9],[0,1.8],[1.2,4.17]],o:[1,2,4],vi:'chiếc kẹp giấy'},
 {t:'Bé kéo xe đồ chơi bằng lực <b>20 N</b>, theo hướng chếch lên phải 45°.',n:5,f:20,D:[[-2.6,2.3],[3,-1.2],[.2,1.6]],o:[2,1,4],vi:'chỗ buộc dây vào xe'}];
const LK=[{m:5,n:5,p:5,d:0,v:3.4,v2:2.2,t:'hộp bút'},{m:10,n:5,p:4,d:0,v:6.5,v2:3.5,t:'túi cam'},{m:2,n:4,p:5,d:1,v:1.3,v2:.7,t:'quả xoài'}];let lk=+(Q.get('de')||0)%3,lan=0,doc=0;
const st=seg('',[['mui-ten','Mũi tên'],['luc-ke','Lực kế']],che,v=>{che=v;kt=0;hien()});
const sg=seg('Điểm đặt',[[0,'A'],[1,'B'],[2,'C']],0,v=>{goc=v;kt=0}),rh=range('Hướng',0,7,1,0,v=>HG[v],v=>{h=v;kt=0}),rl=range('Độ dài',.5,6,.5,1,v=>vn(v,v%1?1:0)+' ô',v=>{l=v;kt=0});
const rd=range('Số đọc của em',0,5,.2,0,v=>vn(v,1)+' N',v=>{doc=v;kt=0});nhNua(innerWidth>560?118:110,rh);nhNua(innerWidth>560?84:100,rl);
button('Kiểm tra',()=>kt=1,true);button('Đề khác',()=>{if(che==='mui-ten'){de=(de+1)%DE.length;dat()}else{lk=(lk+1)%3;if(!lk)lan++;datK()}});
function dat(){const o=DE[de].o;kt=0;goc=(o[0]+1)%3;h=(o[1]+6)%8;l=1.5;sg.set(goc);rh.put(h);rl.put(l)}
function buoc(){const k=LK[lk];return k.m/k.n/k.p}function gia(){return lan%2?LK[lk].v2:LK[lk].v}
function datK(){rd.max=LK[lk].m;rd.step=buoc();doc=0;rd.put(0);kt=0}
function hien(){const a=che==='mui-ten';nhHien(a,sg.box,rh,rl);nhHien(!a,rd)}dat();datK();hien();
if(Q.get('giai')){[goc,h,l]=DE[de].o;sg.set(goc);rh.put(h);rl.put(l);doc=gia();rd.put(doc)}if(Q.get('kt'))kt=1;
let hs=[];drags(()=>hs);
// ---- hình minh hoạ, đơn vị là ô ----
function banh(x,y,r){ball(x,y,r,'#334155');ball(x,y,r*.72,'#e2e8f0','','','#64748b');ball(x,y,r*.18,'#334155')}
const HINH=[(P,c)=>{ // xe nôi
  const w=[P(-.9,2.6),P(1.5,2.6)];line([P(-1.5,-1),P(-.9,.6),P(1.5,2.6)],'#64748b',4);line([P(-.2,1.1),P(-.9,2.6)],'#64748b',3);g.beginPath();g.moveTo(...P(-1.1,0));g.quadraticCurveTo(...P(-.9,1.5),...P(.3,1.5));g.quadraticCurveTo(...P(2,1.5),...P(2.1,0));g.closePath();g.fillStyle='#f472b6';g.fill();g.strokeStyle='#9d174d';g.lineWidth=2;g.stroke();g.beginPath();g.moveTo(...P(.5,0));g.arc(...P(.5,0),1.6*c,-Math.PI/2,0);g.closePath();g.fillStyle='#fbcfe8';g.fill();g.stroke();line([P(.5,0),P(1.63,-1.13)],'#9d174d',1.5);w.forEach(q=>banh(...q,.42*c));line([P(-1.75,-1.06),P(-1.3,-.94)],'#1f2937',6);lcNam(...P(-1.58,-1),Math.PI,c*.42,'#0f766e');
  box(...P(-5.2,-1.35),c*2.6,c*.8,c*.3,'#14b8a6','#0f766e',1.4)},
 (P,c)=>{ // xô nước
  g.beginPath();g.ellipse(...P(0,1.15),1.25*c,1.05*c,0,Math.PI,0);g.strokeStyle='#475569';g.lineWidth=3;g.stroke();V3.poly([P(-1.3,1.1),P(1.3,1.1),P(.95,3.4),P(-.95,3.4)],'#60a5fa','#1e40af',2);g.beginPath();g.ellipse(...P(0,1.1),1.3*c,.28*c,0,0,TAU);g.fillStyle='#bae6fd';g.fill();g.stroke();line([P(-1.2,1.75),P(1.2,1.75)],'#1e40af',1.5);line([P(-.85,-1.4),P(-2.3,-3.8)],'#0f766e',c*.62);lcNam(...P(0,0),-Math.PI/2-.55,c*.5,'#0f766e')},
 (P,c)=>{ // táo
  line([P(-4,-3.9),P(-1.5,-3.2),P(1,-3)],'#7c4a1e',c*.28);line([P(-1.5,-3.2),P(0,-2.6)],'#7c4a1e',c*.12);for(const[x,y,a]of[[-2.6,-3,.5],[-.8,-3.5,-.4],[.9,-3.2,.3],[-3.4,-4,-.3],[-.4,-2.5,2.6]]){g.beginPath();g.ellipse(...P(x,y),c*.52,c*.22,a,0,TAU);g.fillStyle='#4ade80';g.fill();g.strokeStyle='#15803d';g.lineWidth=1.2;g.stroke()}
  const[x,y]=P(0,-1.5),r=c*.62;g.beginPath();g.moveTo(x,y-r*.7);g.bezierCurveTo(x+r*.5,y-r*1.15,x+r*1.2,y-r*.7,x+r*1.05,y+r*.15);g.bezierCurveTo(x+r*.9,y+r*1.05,x+r*.4,y+r*1.1,x,y+r*.9);g.bezierCurveTo(x-r*.4,y+r*1.1,x-r*.9,y+r*1.05,x-r*1.05,y+r*.15);g.bezierCurveTo(x-r*1.2,y-r*.7,x-r*.5,y-r*1.15,x,y-r*.7);g.fillStyle='#fca5a5';g.fill();g.strokeStyle='#b91c1c';g.lineWidth=2;g.stroke();line([[x,y-r*.7],[x+r*.15,y-r*1.25]],'#7c4a1e',2.5);
  box(...P(-7,3),c*14,c*.5,0,'#86c06c');line([P(-7,3),P(7,3)],'#3f6212',2.5)},
 (P,c)=>{ // nam châm chữ U, kẹp giấy
  const[x,y]=P(0,-3.1),r=c*.95,d=c*.62;for(const[s,k]of[[-1,'#ef4444'],[1,'#3b82f6']]){g.beginPath();g.arc(x,y,r+d/2,s<0?Math.PI:-Math.PI/2,s<0?-Math.PI/2:0);g.lineTo(x+s*(s>0?r-d/2:0),y+(s>0?0:-r+d/2));g.arc(x,y,r-d/2,s<0?-Math.PI/2:0,s<0?Math.PI:-Math.PI/2,true);g.closePath();g.fillStyle=k;g.fill();g.fillRect(x+s*r-d/2,y-.5,d,c*.75);g.fillStyle='#cbd5e1';g.fillRect(x+s*r-d/2,y+c*.75,d,c*.35)}
  const K=(u,v)=>P(u,1.8+v);g.save();line([K(.22,-.35),K(.22,.55),K(.12,.72),K(-.12,.72),K(-.24,.55),K(-.24,-.62),K(-.12,-.8),K(.2,-.8),K(.36,-.62),K(.36,.7),K(.2,.95),K(-.2,.95),K(-.38,.7),K(-.38,-.35)],'#475569',2.6);g.restore();line([P(0,2.75),P(0,4)],'#94a3b8',1.6);box(...P(-1.6,4),c*3.2,c*.35,2,'#c08a52','#7c4a1e',1.2);T('sợi chỉ giữ kẹp',...P(.25,3.4),{s:13,min:11.5,a:'left',c:K0})},
 (P,c)=>{ // xe đồ chơi kéo dây
  line([P(.2,1.6),P(3,-1.2)],'#a16207',2);lcNam(...P(3,-1.2),-Math.PI/4,c*.42,'#0f766e');box(...P(-3.4,1),c*3.6,c*1.1,4,'#fbbf24','#92400e',2);V3.poly([P(-2.9,1),P(-2.5,.1),P(-1.1,.1),P(-.7,1)],'#fde68a','#92400e',2);banh(...P(-2.6,2.3),c*.45);banh(...P(-.6,2.3),c*.45);ball(...P(.2,1.6),c*.1,'#92400e');line([P(-7,2.78),P(7,2.78)],'#475569',2.5)}];
const K0=K.mut;
start((W,H)=>{const w=W>560;hs=[];
  if(che==='mui-ten'){const d=DE[de],c=Math.min(W/(w?16:10.4),H/9.2),ox=Math.round(W/2/c)*c,oy=H/2,P=(x,y)=>[ox+x*c,oy+y*c];
    for(let x=ox%c;x<=W;x+=c)line([[x,0],[x,H]],'#dfe6f0',1);for(let y=oy%c;y<=H;y+=c)line([[0,y],[W,y]],'#dfe6f0',1);HINH[de](P,c);
    line([[10,16],[10+c,16]],K.red,4);line([[10,11],[10,21]],K.red,2);line([[10+c,11],[10+c,21]],K.red,2);T('1 ô: '+vn(d.n,d.n%1?1:0)+' N',c+19,16,{s:16,min:14,a:'left',w:700,c:K.red,halo:true});
    d.D.forEach((q,i)=>{const[x,y]=P(...q),s=i===goc;ball(x,y,s?6:4.5,s?K.red:'#1f2937','','','#fff');T('ABC'[i],x-13,y-12,{s:16,min:14,w:800,c:s?K.red:K.ink,halo:true})});
    const[x,y]=P(...d.D[goc]),a=h*Math.PI/4,X=x+Math.cos(a)*l*c,Y=y-Math.sin(a)*l*c;arrow(x,y,X,Y,K.red,4.5);ball(X,Y,13,'rgba(220,38,38,.12)','','','rgba(220,38,38,.5)');
    hs=[{x:X,y:Y,r:30,on:(px,py)=>{const A=Math.atan2(y-py,px-x);h=(Math.round(A/Math.PI*4)+8)%8;l=clamp(Math.round(Math.hypot(px-x,py-y)/c*2)/2,.5,6);rh.put(h);rl.put(l);kt=0}},{x,y,r:24,on:(px,py)=>{let b=1e9;d.D.forEach((q,i)=>{const[u,v]=P(...q),e=Math.hypot(u-px,v-py);if(e<b){b=e;goc=i}});sg.set(goc);kt=0}}];
    const[p,q,r]=d.o;say('<p>'+(!kt?d.t+' Đặt mũi tên biểu diễn lực này.':goc!==p?`<span class="no">Chưa đúng điểm đặt.</span> Lực tác dụng vào vật nào, ở chỗ nào thì đặt gốc mũi tên ở đó.`:h!==q?'<span class="no">Chưa đúng hướng.</span> Mũi tên phải cùng hướng với lực: '+HG[q].replace('lên phải','chếch lên phải')+'.':l!==r?`<span class="no">Chưa đúng độ dài.</span> Mỗi ô ứng với ${vn(d.n,d.n%1?1:0)} N, vậy ${vn(d.f,d.f%1?1:0)} N dài mấy ô?`:`<span class="ok">Đúng.</span> Gốc ở ${d.vi}, hướng ${HG[q].replace('lên phải','chếch lên phải')}, dài ${r} ô vì ${vn(d.f,d.f%1?1:0)} : ${vn(d.n,d.n%1?1:0)} = ${r}.`)+'</p>');return}
  const k=LK[lk],v=gia(),cx=w?W*.3:W*.27,len=H*.5,[x,y]=lcLucKe(cx,6,Math.PI/2,len,v,k.m,{b:w?22:18,n:k.n,p:k.p,d:k.d}),s=Math.min(H-y-22,w?74:62);
  if(k.t==='hộp bút'){line([[x,y],[x-s*.35,y+s*.28]],'#475569',1.6);line([[x,y],[x+s*.35,y+s*.28]],'#475569',1.6);box(x-s*.75,y+s*.28,s*1.5,s*.6,8,'#38bdf8','#075985',1.8);line([[x-s*.68,y+s*.46],[x+s*.6,y+s*.46]],'#075985',2,[4,2]);ball(x+s*.6,y+s*.46,3.5,'#facc15')}
  else if(k.t==='túi cam'){for(const[a,b]of[[-.28,.68],[.02,.72],[.3,.68],[-.15,.47],[.16,.47]])ball(x+a*s,y+b*s,s*.17,'#fb923c','','','#c2410c');for(let i=-3;i<=3;i++){line([[x,y],[x+i*s*.16,y+s*.45],[x+i*s*.11,y+s*.9]],'#15803d',1.2)}line([[x-s*.48,y+s*.5],[x+s*.48,y+s*.5]],'#15803d',1);line([[x-s*.4,y+s*.75],[x+s*.4,y+s*.75]],'#15803d',1)}
  else{line([[x,y],[x,y+s*.25]],'#475569',1.8);g.beginPath();g.ellipse(x,y+s*.58,s*.3,s*.36,.35,0,TAU);g.fillStyle='#facc15';g.fill();g.strokeStyle='#a16207';g.lineWidth=1.8;g.stroke();g.beginPath();g.ellipse(x+s*.08,y+s*.22,s*.18,s*.07,-.4,0,TAU);g.fillStyle='#22c55e';g.fill()}
  // kính lúp phóng to quanh kim chỉ
  const R=Math.min(w?125:84,H*.36),zx=w?W*.68:W*.72,zy=H*.44,z=w?3:2.5,L=len*z,py=20-6+L*.14-0+clamp(v/k.m,0,1)*L*.72,y0=6+14+len*.14-6+v/k.m*len*.72;line([[cx+(w?22:18),y0],[zx-R,zy]],'#94a3b8',1.5,[5,4]);g.save();g.beginPath();g.arc(zx,zy,R,0,TAU);g.fillStyle='#fff';g.fill();g.clip();const s0=U;U=s0*1.5;lcLucKe(zx-R*.08,zy-py,Math.PI/2,L,v,k.m,{b:R*.45,n:k.n,p:k.p,d:k.d});U=s0;g.restore();g.beginPath();g.arc(zx,zy,R,0,TAU);g.strokeStyle='#334155';g.lineWidth=5;g.stroke();line([[zx+R*.72,zy+R*.72],[zx+R*1.12,zy+R*1.12]],'#334155',10);
  const ok=Math.abs(doc-v)<buoc()/3;say('<p>'+(!kt?`Lực kế này đo được nhiều nhất ${k.m} N, mỗi vạch nhỏ ứng với ${vn(buoc(),1)} N. Lực kéo ${k.t} lên là bao nhiêu?`:ok?`<span class="ok">Đúng, ${vn(v,1)} N.</span> Đọc ở vạch ngang với kim chỉ màu đỏ.`:`<span class="no">Chưa đúng.</span> Tìm số gần nhất phía trên kim đỏ rồi đếm thêm từng vạch ${vn(buoc(),1)} N.`)+'</p>')
},{noPause:true});
