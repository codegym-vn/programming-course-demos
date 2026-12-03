/*{"title":"Áp suất trên một bề mặt","height":560,"out":66,"label":"Viên gạch hoặc người đứng trên mặt đất mềm, độ lún và áp suất"}*/
// ?che-do=gach (dat=nam|nghieng|dung, so=1..3) | nguoi (de=got|giay|van|nam, P=trọng lượng) ; tinh=1: bỏ chuyển động. Gạch 20 × 10 × 5 cm, 2 kg, trọng lượng 20 N.
const DAT={nam:['Nằm',200,20,5],nghieng:['Nghiêng',100,20,10],dung:['Dựng',50,10,20]};// S cm², rộng, cao (cm) khi nhìn từ phía trước
const DE={got:['Gót nhọn',2],giay:['Đế phẳng',300],van:['Tấm ván',3000],nam:['Nằm',5000]};
let mode=Q.get('che-do')==='nguoi'?'nguoi':'gach',dat=DAT[Q.get('dat')]?Q.get('dat'):'nam',n=+(Q.get('so')||1),de=DE[Q.get('de')]?Q.get('de'):'giay',P=+(Q.get('P')||450),lun=0;const cach=new Set;
seg('',[['gach','Viên gạch'],['nguoi','Người']],mode,v=>{mode=v;doi()});
const sD=seg('Cách đặt',Object.entries(DAT).map(([k,v])=>[k,v[0]]),dat,v=>dat=v),sN=seg('Số viên',[[1,'1'],[2,'2'],[3,'3']],n,v=>n=v),sE=seg('Người tiếp xúc với đất bằng',Object.entries(DE).map(([k,v])=>[k,v[0]]),de,v=>de=v),rP=range('Trọng lượng người',200,700,50,P,v=>v+' N',v=>P=v);
function doi(){nhHien(mode==='gach',sD,sN);nhHien(mode==='nguoi',sE,rP)}doi();
const apSuat=(F,S)=>F/(S/1e4),so=x=>String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g,' ');
function dat_(W,H,gy,x1,x2,y,mau){// nền mềm, lõm trong [x1,x2] tới y
  const b=Math.min(8,(y-gy)*.3);g.beginPath();g.moveTo(3,H-3);g.lineTo(3,gy);g.lineTo(x1-16,gy);g.quadraticCurveTo(x1-5,gy-b,x1,gy+1);g.lineTo(x1,y);g.lineTo(x2,y);g.lineTo(x2,gy+1);g.quadraticCurveTo(x2+5,gy-b,x2+16,gy);g.lineTo(W-3,gy);g.lineTo(W-3,H-3);g.closePath();g.fillStyle=mau[0];g.fill();g.strokeStyle=mau[1];g.lineWidth=1.6;g.stroke();
  const q=rng(7);for(let i=0;i<150;i++){const a=8+q()*(W-16),c=gy+6+q()*(H-gy-13);if(a>x1-3&&a<x2+3&&c<y+3)continue;g.fillStyle=mau[2];g.fillRect(a,c,2,2)}}
function vien(x,y,w,h){box(x,y-h,w,h,2,'#c8613d','#7c2d12',1.5);const q=rng(5);for(let i=0;i<16;i++){g.fillStyle=i%2?'#a94c2b':'#dd8a66';g.fillRect(x+4+q()*(w-11),y-5-q()*(h-11),3,2)}line([[x+4,y-h+4],[x+w-5,y-h+4]],'rgba(255,255,255,.35)',2)}
function bang(W,w,F,S){const p=apSuat(F,S),A=[[`Áp lực F = ${so(F)} N`,K.ink],[`Diện tích bị ép S = ${so(S)} cm²${S===2?' (hai gót)':''}`,K.ink],[`p = F : S = ${so(p)} Pa`,K.vio]];A.forEach(([t,c],i)=>T(t,w?W-14:W/2,w?20+i*26:13+i*19,{a:w?'right':'center',s:i===2?17:15,min:i===2?15:13,w:i===2?700:500,c,halo:true}));return p}
const CAT=['#ecd9a8','#b08a4a','#c9a765'],BUN=['#c9ad8f','#7c5f40','#a58763'];
function tien(d,dt){lun+=(d-lun)*Math.min(1,dt*6);if(Q.has('tinh'))lun=d;return lun}
function gach(W,H,dt){const w=W>560,[,S,rg,ca]=DAT[dat],F=20*n,p=apSuat(F,S),gy=w?H*.68:H*.74,s=Math.min((gy-(w?16:74))/31,w?8:5.4),x=w?W*.3:W/2,d=tien(p/12000*Math.min(95,H-gy-14),dt),y=gy+d;
  dat_(W,H,gy,x-rg*s/2,x+rg*s/2,y,CAT);vien(x-rg*s/2,y,rg*s,ca*s);for(let i=1;i<n;i++)vien(x-10*s,y-ca*s-(i-1)*5*s,20*s,5*s);
  if(d>5){const X=x+rg*s/2+26;line([[X-8,gy],[X+8,gy]],K.vio,1.5);line([[X-8,y],[X+8,y]],K.vio,1.5);T('độ lún',X+14,(gy+y)/2+4,{a:'left',s:13,w:600,c:K.vio,halo:'#ecd9a8'})}
  bang(W,w,F,S);if(p===4000)cach.add(dat);
  say('<p>'+(cach.size===2?'<span class="ok">Đủ hai cách!</span> Áp lực gấp đôi trên diện tích gấp đôi thì áp suất vẫn là 4 000 Pa, nên độ lún như nhau.':p===4000?`<span class="ok">Đúng 4 000 Pa, cách thứ nhất.</span> Tìm cách thứ hai với ${dat==='dung'?'nhiều viên gạch hơn':'một viên gạch'}.`
   :n===1&&dat==='nam'?'Viên gạch nằm gần như không lún. <b>Thử thách:</b> tìm hai cách để áp suất bằng 4 000 Pa.':dat!=='nam'?`Diện tích bị ép ${dat==='dung'?'nhỏ nhất':'nhỏ đi'} nên áp suất tăng, gạch lún sâu hơn. Tìm hai cách để có 4 000 Pa.`:'Thêm gạch thì áp lực tăng, áp suất tăng. Giờ đổi cách đặt: tìm hai cách để có 4 000 Pa.')+'</p>')}
// Người nhìn nghiêng, chân tại (x,y), cao h
function nguoi(x,y,h,got,nam){const u=h/100,da='#f2c9a1';for(const k of[-1,1]){const X=x+k*5*u;line([[x+k*3*u,y-46*u],[X,y-25*u],[X,y-(got?10:5)*u]],k<0?'#1e3a5f':'#274c77',8.5*u)}
  for(const k of[-1,1]){const X=x+k*5*u,q=a=>X+k*a*u;if(got){g.beginPath();g.moveTo(q(-4),y-11*u);g.lineTo(q(3),y-11*u);g.quadraticCurveTo(q(8),y-6*u,q(13),y-2*u);g.lineTo(q(13),y);g.lineTo(q(7),y);g.quadraticCurveTo(q(3),y-5*u,q(-2),y-6*u);g.lineTo(q(-2.4),y);g.lineTo(q(-3.4),y);g.closePath();g.fillStyle='#e11d48';g.fill();g.strokeStyle='#881337';g.lineWidth=.6;g.stroke()}else{box(Math.min(q(-5),q(9)),y-6*u,14*u,6*u,2.5*u,'#f8fafc','#334155',1.2);line([[q(-4),y-.8*u],[q(8),y-.8*u]],'#334155',1.6*u)}}
  if(!nam)for(const k of[-1,1])line([[x+k*8*u,y-72*u],[x+k*13*u,y-57*u],[x+k*10*u,y-44*u]],da,5*u);box(x-9*u,y-78*u,18*u,35*u,6*u,'#16a34a','#14532d',1.2);if(nam)line([[x,y-73*u],[x+2*u,y-58*u],[x,y-44*u]],da,5*u);box(x-2.5*u,y-83*u,5*u,7*u,1,da);ball(x,y-90*u,8.5*u,da);g.beginPath();g.arc(x,y-91.5*u,9*u,Math.PI*.97,TAU+.1);g.quadraticCurveTo(x+2*u,y-95*u,x-9*u,y-91*u);g.fillStyle='#3b2a20';g.fill();ball(x-3*u,y-89*u,.9*u,K.ink);ball(x+3*u,y-89*u,.9*u,K.ink);g.beginPath();g.arc(x,y-87*u,3*u,.4,2.7);g.strokeStyle='#9a3412';g.lineWidth=1.2;g.stroke()}
function nguoiVe(W,H,dt){const w=W>560,S=DE[de][1],p=apSuat(P,S),gy=w?H*.72:H*.76,h=Math.min((gy-(w?10:76)),250)*(.8+P/3500),x=w?W*.3:W*.3,u=h/100,d=tien(de==='got'?5.6*u:12*u*p/(p+20000),dt),y=gy+d,r=de==='van'?u*38:de==='nam'?u*50:u*15;
  const ve=()=>{if(de==='got'){dat_(W,H,gy,x,x,gy,BUN);for(const k of[-1,1])g.fillStyle='#8a6d4e',g.fillRect(x+k*2*u-u*.9,gy,u*1.8,d);nguoi(x,y,h,true);g.save();g.beginPath();g.rect(x-30*u,gy,60*u,9*u);g.clip();for(const k of[-1,1]){g.fillStyle=BUN[0];g.fillRect(Math.min(x+k*3.4*u,x+k*25*u),gy+.8,21.6*u,d+3)}g.restore()}
    else if(de==='giay'){dat_(W,H,gy,x-r,x+r,y,BUN);nguoi(x,y,h)}
    else{dat_(W,H,gy,x-r,x+r,y,BUN);if(de==='van'){box(x-r,y-5,2*r,6,2,'#d9a35f','#7c4a15',1.3);nguoi(x,y-5,h)}else{g.save();g.translate(x+r-1,y-9.4*u);g.rotate(-Math.PI/2);nguoi(0,0,h,false,true);g.restore()}}};ve();
  // kính phóng to chỗ tiếp xúc
  const R=w?Math.min(92,H*.27):58,X=w?W*.74:W-R-6,Y=w?H*.63:H*.66,z=w?3:2.6,fx=de==='van'?x+r*.8:de==='nam'?x+r*.1:x+(de==='got'?3*u:8*u);line([[fx+8,gy],[X-R,Y]],'#94a3b8',1.4,[4,4]);g.save();g.beginPath();g.arc(X,Y,R,0,TAU);g.fillStyle='#f0f7ff';g.fill();g.clip();g.translate(X,Y);g.scale(z,z);g.translate(-fx,-gy);ve();g.restore();g.beginPath();g.arc(X,Y,R,0,TAU);g.strokeStyle='#475569';g.lineWidth=3;g.stroke();T('phóng to',X,Y-R-11,{s:13,min:12,c:K.mut,halo:true});
  bang(W,w,P,S);
  say('<p>'+({got:'Hai gót rất nhỏ nên áp suất cực lớn, gót cắm ngập vào đất. Hãy thử đứng lên ván.',giay:'Cùng một người, hãy đoán cách nào làm đất lún ít nhất rồi thử từng cách.',van:'Trọng lượng không đổi, nhưng ván chia áp lực ra diện tích lớn. Vì thế người đi trên bãi bùn dùng ván.',nam:'Nằm thì diện tích bị ép lớn nhất nên lún ít nhất. Giờ thử em bé 200 N đứng: ai lún sâu hơn?'}[de])+'</p>')}
start((W,H,_,dt)=>(mode==='gach'?gach:nguoiVe)(W,H,dt),{noPause:true});
