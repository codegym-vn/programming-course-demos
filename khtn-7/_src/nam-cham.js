/*{"title":"Tính chất của nam châm","height":580,"out":64,"label":"Hai thanh nam châm hút hoặc đẩy nhau; đưa nam châm lại gần các vật; treo thanh nam châm cho quay tự do"}*/
(()=>{'use strict'; // tách tên biến khỏi base.js
// ?che-do=vat-lieu|huong ; gan=0..7.5 ; latA=1 ; latB=1 ; xong=số vật đã thử ; lan=số lần đã đẩy
const CD=['hai-thanh','vat-lieu','huong'];let che=CD.includes(Q.get('che-do'))?Q.get('che-do'):'hai-thanh';
const sm=seg('',[['hai-thanh','Hai nam châm'],['vat-lieu','Hút vật nào?'],['huong','Treo tự do']],che,v=>{che=v;hien()});sm.box.style.flexBasis='100%';sm.querySelectorAll('button').forEach(b=>b.style.padding='4px 5px');
// ---- hai thanh: A treo bằng hai sợi dây, lực giữa các cực tỉ lệ nghịch bình phương khoảng cách, đơn vị cm ----
const LN=6;let gan=+(Q.get('gan')||0),la=+(Q.get('latA')||0),lb=+(Q.get('latB')||0),x=0,v=0,da=gan>0,fa=la,fb=lb;
const luc=q=>20*(1/(q+.8)**2-2/(q+LN+.8)**2+1/(q+2*LN+.8)**2),hut=()=>la===lb; // A: S N, B: S N thì N của A đối diện S của B
const rg=range('Đưa thanh B lại gần',0,7.5,.1,gan,q=>q<2.5?'còn xa':q<5.5?'gần':'rất gần',q=>{gan=q;da=true}),bA=button('Lật thanh A',()=>{la=1-la;x=Math.min(x,0);v=0;da=true}),bB=button('Lật thanh B',()=>{lb=1-lb;x=Math.min(x,0);v=0;da=true},true);
// ---- vật liệu ----
const VT=[['Đinh sắt',1],['Thước nhựa',0],['Dây đồng',0],['Kim khâu thép',1],['Vỏ lon nhôm',0],['Bút chì gỗ',0],['Miếng nickel',1],['Kẹp giấy thép',1]];let i0=+(Q.get('xong')||0),pha=0,tt=0,doan=0,dung=0,KQ=[];for(let i=0;i<i0;i++)KQ.push(i);
const d1=button('Đoán: bị hút',()=>thu(1),true),d0=button('Đoán: không bị hút',()=>thu(0),true),nt=button('Vật tiếp theo',()=>{KQ.push(i0);i0++;pha=0;if(i0>=VT.length)pha=3;hien()},true);
function thu(k){if(pha)return;doan=k;pha=1;tt=0;if(k===VT[i0][1])dung++;hien()}
const ll=button('Làm lại',()=>{i0=0;KQ=[];pha=0;dung=0;hien()},true);if(i0>=VT.length){pha=3;dung=8}
// ---- treo tự do ----
let th=1.1,om=0,vl='nam-cham',VET=[],dang=false,R1=rng(+(Q.get('seed')||Date.now()%1e6));R1();
const sTreo=seg('Thanh đang treo',[['nam-cham','Nam châm'],['dong','Thanh đồng']],vl,q=>{vl=q;VET=[];dang=true;om=.4}),bd=button('Đẩy cho quay',()=>{om=(R1()<.5?-1:1)*(5+R1()*5);dang=true},true);for(let k=0;k<+(Q.get('lan')||0);k++)VET.push(0);if(VET.length)th=0;
function hien(){nhHien(che==='hai-thanh',rg,bA,bB);nhHien(che==='vat-lieu'&&pha===0,d1,d0);nhHien(che==='vat-lieu'&&pha>0&&pha<3,nt);nt.disabled=pha<2;nhHien(che==='vat-lieu'&&pha===3,ll);nhHien(che==='huong',sTreo.box,bd)}hien();
// nam châm thẳng: tâm (cx,cy), dài w, dày h, góc t; nua>0: đầu phải là N. k: -1..1 khi đang lật
function thanh(cx,cy,w,h,t,k){g.save();g.translate(cx,cy);g.rotate(t);const q=Math.max(.06,Math.abs(k)),d=k>0?1:-1;g.scale(1,1);for(const e of[-1,1]){const N=e===d;box(e<0?-w/2:0,-h/2*1,w/2,h,3,N?'#dc2626':'#2563eb')}g.fillStyle='rgba(255,255,255,.22)';g.fillRect(-w/2+2,-h/2+1.5,w-4,h*.26);box(-w/2,-h/2,w,h,3,null,'#1f2937',1.7);if(q>.4)for(const e of[-1,1]){g.save();g.translate(e*w*.37,0);g.rotate(-t);T(e===d?'N':'S',0,1,{s:h*.62/U,w:800,c:'#fff'});g.restore()}g.restore()}
// bàn tay cầm thanh ở (x,y), cổ tay về phía phải
function tay(x,y,s){g.beginPath();g.moveTo(x+s*2.6,y-s*.75);g.bezierCurveTo(x+s*1.4,y-s*.9,x+s*.5,y-s*1.15,x,y-s*.95);g.lineTo(x-s*.2,y+s*.5);g.bezierCurveTo(x+s*.3,y+s*1.2,x+s*1.6,y+s*1.05,x+s*2.6,y+s*.8);g.closePath();g.fillStyle='#f8cfae';g.fill();g.strokeStyle='#b7794e';g.lineWidth=1.6;g.stroke();for(let i=0;i<4;i++)box(x-s*.42,y-s*.78+i*s*.42,s*1.15,s*.4,s*.2,'#f8cfae','#b7794e',1.5)}
let hs=[];drags(()=>hs);
function veHai(W,H,dt){const w=W>560,s=W/23.5,h=s*1.5,D=8-gan,yT=w?26:30,cy=H*.62,Ax=s*(1+LN/2)+s*1.6;
  // A dịch x (cm) về phía B; tới khi chạm thì dính
  const q=()=>Math.max(0,D-x),F=()=>(hut()?1:-1)*luc(q());for(let i=0;i<20;i++){const h2=dt/20;v+=(9*(F()-x)-3.2*v)*h2;x+=v*h2;if(x>D){x=D;if(v>0)v=0}}
  fa+=(la-fa)*Math.min(1,dt*9);fb+=(lb-fb)*Math.min(1,dt*9);const X=Ax+x*s,lg=q(),f=luc(lg),cham=lg<.03&&hut(),Bx=Ax+LN/2*s+D*s+LN/2*s,yA=cy-Math.min(5,x*x*s*.02);
  // giá treo
  line([[s*.8,yT],[Ax+s*LN*.5,yT]],'#64748b',7);line([[s*.8,yT-4],[s*.8,H-12]],'#64748b',7);box(0,H-14,s*4.4,9,3,'#475569');for(const e of[-1,1])line([[Ax+e*s*LN*.3,yT],[X+e*s*LN*.3,yA-h/2]],'#92400e',1.8);
  line([[Ax+LN/2*s,cy+h*.5+8],[Ax+LN/2*s,cy+h*.5+26]],'#94a3b8',1.6,[4,3]);T(w?'vị trí ban đầu':'ban đầu',Ax+LN/2*s,cy+h*.5+37,{s:12,c:K.mut});
  thanh(X,yA,LN*s,h,0,1-2*fa);thanh(Bx,cy,LN*s,h,0,1-2*fb);tay(Bx+LN*s*.24,cy,h*.62);T('A',X,yA-h/2-13,{s:17,w:800});T('B',Bx-s*1,cy-h/2-13,{s:17,w:800});
  // hai lực bằng nhau về độ lớn, ngược chiều
  const l=clamp(f*s*1.15,0,s*3.4);if(l>13&&!cham){const e=hut()?1:-1,y=cy-h/2-(w?44:36),xa=X+LN/2*s,xb=Bx-LN/2*s;for(const[o,u]of[[xa-(e>0?s*1.6:0),e],[xb+(e>0?s*1.6:0),-e]])arrow(o,y,o+u*l,y,K.green,3.4);T(e>0?'hút':'đẩy',(xa+xb)/2,y-18,{s:16,w:750,c:K.green,halo:true})}
  hs=[{x:Bx,y:cy,r:LN*s*.5,on:u=>{gan=clamp(Math.round((8-(u-Ax-LN*s)/s)*10)/10,0,7.5);rg.put(gan);da=true}}];
  const a=la?'S':'N',b=lb?'N':'S';say(`<p>${!da?'Thanh A treo bằng hai sợi dây. Kéo thanh B lại gần và xem A di chuyển về phía nào, rồi bấm <b>Lật thanh B</b>.':hut()?`Cực ${a} của A đối diện cực ${b} của B: <b>khác tên thì hút nhau</b>. ${cham?'Hai thanh đã dính vào nhau, phải kéo xa mới rời ra.':'Càng gần, lực hút càng mạnh.'}`:`Cực ${a} của A đối diện cực ${b} của B: <b>cùng tên thì đẩy nhau</b>. Càng gần, lực đẩy càng mạnh.`}</p>`)}
// các vật nhỏ, tâm (x,y), cỡ s
function vat(i,x,y,s){g.save();g.translate(x,y);const L=(p,c,w)=>line(p.map(q=>[q[0]*s,q[1]*s]),c,w*s);
  if(i===0){L([[-.8,0],[.72,0]],'#475569',.17);L([[-.8,0],[.72,0]],'#94a3b8',.08);L([[-.85,-.2],[-.85,.2]],'#475569',.12);g.beginPath();g.moveTo(s*.7,-s*.085);g.lineTo(s*.98,0);g.lineTo(s*.7,s*.085);g.fillStyle='#475569';g.fill()}
  if(i===1){box(-s,-s*.2,s*2,s*.4,2,'#fde68a','#b45309',1.4);for(let k=0;k<13;k++)L([[-.9+k*.15,-.2],[-.9+k*.15,k%5?-.06:.04]],'#92400e',.025)}
  if(i===2){const p=[];for(let k=0;k<=90;k++)p.push([-.75+k/90*1.5+.16*Math.sin(k*.42),.28*Math.cos(k*.42)]);L([[-1,.1],p[0]],'#c2703d',.09);L(p,'#c2703d',.09);L([p.at(-1),[1,-.1]],'#c2703d',.09)}
  if(i===3){L([[-.9,0],[.95,0]],'#64748b',.07);L([[-.72,0],[-.88,0]],'#e2e8f0',.04);const p=[];for(let k=0;k<=30;k++)p.push([-.85-.1*Math.sin(k*.2),.02+k*.012+.1*Math.sin(k*.35)]);L(p,'#ec4899',.04)}
  if(i===4){g.rotate(-Math.PI/2);box(-s*.42,-s*.75,s*.84,s*1.5,s*.14,'#22c55e','#14532d',1.5);box(-s*.36,-s*.84,s*.72,s*.16,3,'#cbd5e1','#64748b',1.2);box(-s*.36,s*.7,s*.72,s*.12,3,'#cbd5e1','#64748b',1.2);ball(0,0,s*.25,'#fef08a','','','#14532d')}
  if(i===5){box(-s*.85,-s*.12,s*1.5,s*.24,1,'#f59e0b','#92400e',1.3);box(-s*1,-s*.12,s*.17,s*.24,2,'#f472b6','#9d174d',1.2);g.beginPath();g.moveTo(s*.65,-s*.12);g.lineTo(s,0);g.lineTo(s*.65,s*.12);g.closePath();g.fillStyle='#fde9c8';g.fill();g.strokeStyle='#92400e';g.stroke();L([[.9,0],[1,0]],'#1f2937',.06)}
  if(i===6){box(-s*.62,-s*.26,s*1.24,s*.52,s*.1,'#d6d3c4','#57534e',1.6);L([[-.5,-.14],[.4,-.14]],'#fff',.06);T('Ni',0,s*.06,{s:s*.36/U,min:9,w:800,c:'#57534e'})}
  if(i===7){L([[-.7,.2],[.55,.2]],'#475569',.08);g.beginPath();g.arc(s*.55,0,s*.2,-Math.PI/2,Math.PI/2);g.strokeStyle='#475569';g.lineWidth=s*.08;g.stroke();L([[.55,-.2],[-.55,-.2]],'#475569',.08);g.beginPath();g.arc(-s*.55,-s*.06,s*.14,Math.PI/2,Math.PI*1.5);g.stroke();L([[-.55,.08],[.45,.08]],'#475569',.08)}
  g.restore()}
function veVat(W,H,dt){const w=W>560,cw=w?W*.36:W,ch=w?H:H*.55,cx=W/2,tb=ch-(w?58:34),mw=w?30:24,mh=w?130:86,bh=VT[i0]&&VT[i0][1];if(pha===1){tt+=dt;if(tt>1.7){pha=2;hien()}}
  // khay
  const tw=w?W*.3:W/2-5,ty=w?8:ch+2,thh=w?H-14:H-ch-4;[[0,'Không bị hút',K.mut,0],[W-tw,'Bị hút',K.green,1]].forEach(([tx,t,c,k])=>{box(tx+1,ty,tw-2,thh,9,k?'#f0fdf4':'#f8fafc',c,1.6);T(t,tx+tw/2,ty+(w?17:13),{s:15,w:700,c});const L0=KQ.filter(i=>VT[i][1]===k);L0.forEach((i,j)=>{const r=w?(thh-34)/4:(thh-24)/4,y=ty+(w?34:24)+r*(j+.5);vat(i,tx+(w?42:27),y,w?28:17);T(VT[i][0],tx+(w?82:50),y,{s:13,a:'left',min:11.5})})});
  // bàn
  const x0=cx-cw/2+(w?12:24),x1=cx+cw/2-(w?12:24);box(x0,tb,x1-x0,12,3,'#d6a76a','#78350f',1.6);for(const e of[x0+12,x1-22])box(e,tb+12,10,ch-tb-14,1,'#b45309','#78350f',1.3);
  if(pha===3){T('Đã thử hết',cx,tb-60,{s:18,w:750});T(`Đoán đúng ${dung}/8`,cx,tb-32,{s:17,w:700,c:K.green})}
  else{const e=pha===0?0:pha===2?1:ease(clamp(tt/.9,0,1)),s=w?46:32,nh=pha===2?1:ease(clamp((tt-.85)/.2,0,1))*(pha?1:0),len=pha===2?1:ease(clamp((tt-1.1)/.6,0,1))*(pha?1:0),yV=tb-s*(i0===4?.45:.3),yM0=w?14:10,yM1=tb-s*.9-(w?20:10)-mh,yM=lerp(yM0,yM1,e)-len*(w?44:22)*.6,yT=yM+mh+s*(i0===4?.45:i0===6?.3:.22);
    vat(i0,cx,bh?lerp(yV,yT,nh):yV,s);T(VT[i0][0],cx,tb+(w?30:24),{s:16,min:14,w:750,halo:true});
    thanh(cx,yM+mh/2,mh,mw,Math.PI/2,1)}
  const n=VT[i0]&&VT[i0][0].toLowerCase();say(`<p>${pha===3?'Nam châm hút sắt, thép, nickel: đó là các <b>vật liệu có tính chất từ</b>. Đồng, nhôm, nhựa, gỗ thì không. Không phải kim loại nào cũng bị hút.':pha===0?`${i0?'':'Đoán trước rồi mới thử. '}Đưa nam châm lại gần <b>${n}</b>, nam châm có hút không?`:pha===1?'Nam châm đang lại gần...':`${doan===bh?'<span class="ok">Đoán đúng.</span>':'<span class="no">Khác với dự đoán.</span>'} ${VT[i0][0]} ${bh?'bị nam châm hút.':i0===2||i0===4?'là kim loại nhưng không bị nam châm hút.':'không bị nam châm hút.'}`}</p>`)}
function veHuong(W,H,dt){const w=W>560,R=Math.min(H/2-26,W/2-(w?120:38)),cx=w?W*.56:W/2,cy=H/2;
  for(let i=0;i<8;i++){const h=dt/8;om+=((vl==='nam-cham'?-14*Math.sin(th):0)-(vl==='nam-cham'?2.4:1.6)*om)*h;th+=om*h}
  if(dang&&Math.abs(om)<.015&&(vl==='dong'||Math.abs(Math.sin(th))<.02&&Math.cos(th)>0)){dang=false;om=0;VET.push(th);if(VET.length>5)VET.shift()}
  ball(cx,cy,R,'#f8fafc','','','#94a3b8');for(let i=0;i<24;i++){const a=i/24*TAU;line([[cx+Math.sin(a)*R*.95,cy-Math.cos(a)*R*.95],[cx+Math.sin(a)*R,cy-Math.cos(a)*R]],'#94a3b8',i%6?1.2:2.6)}
  [['bắc',0,-1],['đông',1,0],['nam',0,1],['tây',-1,0]].forEach(([t,a,b])=>T(t,cx+a*(R+(w?24:19)),cy+b*(R+13),{s:15,min:13,w:750}));
  for(const a of VET)line([[cx-Math.sin(a)*R*.9,cy+Math.cos(a)*R*.9],[cx+Math.sin(a)*R*.9,cy-Math.cos(a)*R*.9]],'#7c3aed',2,[6,5]);
  const l=R*1.4,h=R*.26;if(vl==='nam-cham')thanh(cx,cy,l,h,th-Math.PI/2,1);else{g.save();g.translate(cx,cy);g.rotate(th-Math.PI/2);box(-l/2,-h/2,l,h,3,'#d08a52','#7c3f12',1.8);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(-l/2+2,-h/2+2,l-4,h*.26);g.restore()}ball(cx,cy,5,'#fef3c7','','','#92400e');
  if(w){T('nhìn từ trên xuống',cx-R-70,H-14,{s:13,c:K.mut});const x=78,y=40;line([[x-44,y-14],[x+16,y-14]],'#64748b',5);line([[x-44,y-16],[x-44,y+128]],'#64748b',5);box(x-64,y+126,62,7,2,'#475569');line([[x,y-14],[x,y+62]],'#92400e',2);const q=Math.sin(th),b=48*Math.max(.12,Math.abs(q));if(vl==='nam-cham')thanh(x,y+70,2*b,16,0,q>=0?1:-1);else box(x-b,y+62,2*b,16,3,'#d08a52','#7c3f12',1.6);T('nhìn ngang',x-12,y+150,{s:13,c:K.mut})}
  say(`<p>${dang?'Đợi thanh đứng yên, xem nó chỉ hướng nào.':!VET.length?'Thanh nam châm treo bằng một sợi dây nên quay được tự do. Bấm <b>Đẩy cho quay</b> vài lần: khi đứng yên, nó chỉ hướng nào?':vl==='nam-cham'?`Lần nào đứng yên, cực N cũng chỉ hướng <b>bắc</b>, cực S chỉ hướng <b>nam</b>. ${VET.length>1?'Thử treo <b>Thanh đồng</b> để so sánh.':'Đẩy thêm lần nữa xem có đổi không.'}`:`Thanh đồng không có từ tính nên dừng ở hướng bất kì${VET.length>1?', mỗi lần một khác':''}. Chỉ nam châm mới tự định hướng bắc – nam.`}</p>`)}
start((W,H,_,dt)=>{hs=[];che==='hai-thanh'?veHai(W,H,dt):che==='vat-lieu'?veVat(W,H,dt):veHuong(W,H,dt)},{noPause:true});
})();
