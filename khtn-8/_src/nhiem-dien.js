/*{"title":"Vì sao cọ xát làm vật nhiễm điện?","height":560,"out":62,"label":"Đũa và mảnh vải cọ vào nhau, electron chuyển từ vật này sang vật kia"}*/
// ?che-do=co-xat | hai-dua | giay-vun ; dua=nhua|thuy-tinh ; lan=số lần đã cọ 0..5 ; treo, cam = nhua|thuy-tinh ; gan=0..100
let cd=Q.get('che-do')||'co-xat',vl=Q.get('dua')==='thuy-tinh'?1:0,lan=clamp(+(Q.get('lan')||0),0,5),gan=+(Q.get('gan')||0),treo=Q.get('treo')==='thuy-tinh'?1:0,cam=Q.get('cam')==='thuy-tinh'?1:0,tg=0,co=0,dt0=lan,th=0,om=0;
const D=[['nhựa','vải len','#f9a8a8','#9f1239','#c4a6e8','#6d28d9'],['thuỷ tinh','vải lụa','#cfe9f7','#0369a1','#fcd9a0','#b45309']],NE=1;
seg('Thí nghiệm',[['co-xat','Cọ xát'],['giay-vun','Hút giấy'],['hai-dua','Hai đũa']],cd,v=>{cd=v;gan=0;rg.put(0);th=om=0;ui()});
const s1=seg('Đũa',[[0,'Nhựa + len'],[1,'Thuỷ tinh + lụa']],vl,v=>{vl=v;lan=dt0=co=0;ui()});
const s2=seg('Đũa treo',[[0,'Nhựa'],[1,'Thuỷ tinh']],treo,v=>{treo=v;lai()}),s3=seg('Đũa cầm',[[0,'Nhựa'],[1,'Thuỷ tinh']],cam,v=>{cam=v;lai()});
const bc=button('Cọ xát',()=>{if(lan<5&&co<=0){lan++;co=1}ui()},true),bl=button('Làm lại',()=>{lan=dt0=co=0;ui()}),rg=range('Đưa đũa lại gần',0,100,1,gan,v=>v+'%',v=>gan=v);
function lai(){gan=0;rg.put(0);th=om=0}
function ui(){const h=cd==='hai-dua';nhHien(!h,s1,bc,bl);nhHien(h,s2,s3);nhHien(cd!=='co-xat',rg);bc.disabled=lan>=5;rg.closest('.f').style.flex='1 1 '+(h?220:150)+'px'}ui();
const dauq=(x,y,d,r=7)=>{ball(x,y,r,d>0?'#fee2e2':'#dbeafe','','',d>0?K.red:K.blue);const c=d>0?K.red:K.blue;line([[x-r*.5,y],[x+r*.5,y]],c,1.9);if(d>0)line([[x,y-r*.5],[x,y+r*.5]],c,1.9)};
// bàn tay nắm đuôi đũa, ngón hướng trái
const tay=(x,y,s)=>{const c='#f5c9a6',v='#b07a50';g.beginPath();g.moveTo(x+s*1.5,y-s*.34);g.quadraticCurveTo(x+s*.7,y-s*.5,x+s*.25,y-s*.42);g.quadraticCurveTo(x-s*.2,y-s*.36,x-s*.28,y-s*.1);g.quadraticCurveTo(x-s*.3,y+s*.4,x+s*.1,y+s*.46);g.quadraticCurveTo(x+s*.8,y+s*.5,x+s*1.5,y+s*.36);g.closePath();g.fillStyle=c;g.fill();g.strokeStyle=v;g.lineWidth=1.6;g.stroke();for(let i=0;i<3;i++)line([[x+s*(.02+i*.2),y+s*.04],[x+s*(-.02+i*.2),y+s*.3]],v,1.3);box(x-s*.26,y-s*.32,s*.62,s*.24,s*.12,c,v,1.4);box(x+s*1.35,y-s*.46,s*1.4,s*.94,4,'#60a5fa','#1d4ed8',1.4)};
const dua=(x,y,l,h,v)=>{box(x,y-h/2,l,h,h/2,D[v][2],D[v][3],1.8);line([[x+h*.5,y-h*.24],[x+l-h*.6,y-h*.24]],'rgba(255,255,255,.8)',2.2)};
const giay=Array.from({length:22},(_,i)=>({x:nhNg(i),g:nhNg(i+40),h:0,c:['#fde68a','#bbf7d0','#fbcfe8','#e0e7ff'][i%4]}));
start((W,H,dt)=>{tg+=dt;const w=W>560,q=D[vl];if(co>0){co=Math.max(0,co-dt*1.1);dt0=lan-ease(clamp(co*1.6-.1,0,1))}else dt0=lan;
  if(cd==='co-xat'){// đũa trên, vải dưới; mỗi vật 10 điện tích dương cố định và 10 electron lúc đầu
    const rw=w?W*.78:W-16,rx=(W-rw)/2,rh=H*.26,ry=H*.2,vh=H*.26,vy=H*.6,cx=rx+rw*.06+Math.sin((1-co)*TAU)*(co>0?rw*.05:0),vw=rw*.88,tx=co>0?-(H*.6-ry-rh-3)*Math.sin(Math.min(1,co*2.2)*Math.PI/2):0;
    box(rx,ry,rw,rh,rh*.3,q[2],q[3],2);line([[rx+rh*.3,ry+7],[rx+rw-rh*.3,ry+7]],'rgba(255,255,255,.8)',3);
    const y0=vy+tx;g.beginPath();g.moveTo(cx,y0+5);for(let i=0;i<=16;i++)g.lineTo(cx+vw*i/16,y0+(i%2?0:5));for(let i=16;i>=0;i--)g.lineTo(cx+vw*i/16,y0+vh+(i%2?0:6));g.closePath();g.fillStyle=q[4];g.fill();g.strokeStyle=q[5];g.lineWidth=2;g.stroke();g.globalAlpha=.16;for(let i=1;i<24;i++)line([[cx+vw*i/24,y0+6],[cx+vw*i/24,y0+vh-2]],q[5],1);for(let i=1;i<5;i++)line([[cx+4,y0+vh*i/5],[cx+vw-4,y0+vh*i/5]],q[5],1);g.globalAlpha=1;
    const r=w?9:6.5,N=10,X=(i,o,l)=>o+l*(.09+.82*i/(N-1)),tu=vl?0:1; // tu: vật mất electron (0 đũa, 1 vải)
    for(let i=0;i<N;i++){dauq(X(i,rx,rw),ry+rh*.32,1,r);dauq(X(i,cx,vw),y0+vh*.72,1,r)}
    // electron thứ k của mỗi vật; 10 electron đi theo thứ tự xen kẽ
    const di=[1,4,7,2,8,5,0,9,3,6];for(let o=0;o<2;o++)for(let i=0;i<N;i++){const k=di.indexOf(i),a=o===tu?clamp(dt0*NE-k,0,1):0,j=i===9?-.5:i+.5,u=o?[X(i,cx,vw),y0+vh*.34]:[X(i,rx,rw),ry+rh*.7],z=o?[X(j,rx,rw),ry+rh*.7]:[X(j,cx,vw),y0+vh*.34];DN.e(lerp(u[0],z[0],ease(a))+Math.sin(tg*3+i*2+o)*1.3,lerp(u[1],z[1],ease(a))+Math.cos(tg*2.6+i)*1.3,r)}
    const n=lan*NE,e0=N+(vl?-n:n),e1=N+(vl?n:-n),nh=e=>e===N?'trung hoà':e>N?'nhiễm điện âm (−)':'nhiễm điện dương (+)',cl=e=>e===N?K.mut:e>N?K.blue:K.red;
    const dong=(t,e,y)=>{g.font='700 15px system-ui';const s=`${t}: 10 (+), ${e} (−)`;if(w){T(s,W/2-8,y,{s:16,a:'right',w:700});T(nh(e),W/2+8,y,{s:16,a:'left',w:700,c:cl(e)})}else{T(s,6,y,{s:15,min:12.5,a:'left',w:650});T(nh(e),W-6,y,{s:15,min:12.5,a:'right',w:700,c:cl(e)})}};
    T('Mỗi dấu đại diện cho rất nhiều hạt',W/2,9,{s:13,min:11.5,c:K.mut});dong('Đũa '+q[0],e0,ry-H*.085);dong(q[1][0].toUpperCase()+q[1].slice(1),e1,vy+vh+H*.085);
    say(`<p>${!lan?`Bấm <b>Cọ xát</b> và theo dõi các electron (xanh). Chúng chạy từ vật nào sang vật nào?`:lan<3?`Electron chuyển từ ${vl?'đũa thuỷ tinh sang vải lụa':'vải len sang đũa nhựa'}. Điện tích dương nằm trong hạt nhân nên đứng yên.`:`${vl?'Đũa mất bớt electron nên nhiễm điện dương, vải lụa nhận thêm nên nhiễm điện âm.':'Đũa nhận thêm electron nên nhiễm điện âm, vải len mất bớt nên nhiễm điện dương.'} Tổng số electron không đổi.`}</p>`)}
  if(cd==='giay-vun'){const yb=H-18,xa=W*.1,l=W*(w?.52:.6),f=gan/100,h=w?18:14,y=lerp(H*.2,H*.6,f),kc=yb-y;box(0,yb,W,18,2,'#e7d3b3','#a88a5c',1.4);
    let n=0;const K1=lan*Math.pow(clamp(1.35-kc/H*1.75,0,1),1.6)*5.2;giay.forEach((p,i)=>{const x=xa+l*(.04+p.x*.9),hut=K1>2+p.g*12;p.h=hut?Math.min(1,p.h+dt*3.5*(1+p.h*3)):Math.max(0,p.h-dt*3);if(p.h>.9)n++;const s=w?11:8,Y=lerp(yb-3,y+h/2+s*.55,p.h);g.save();g.translate(x,Y);g.rotate(p.x*6+p.h*2.5);box(-s/2,-s*.3,s,s*.6,1,p.c,'#78716c',1);g.restore()});
    dua(xa-10,y,l+50,h,vl);const z=Math.round(lan*2);for(let i=0;i<z;i++)dauq(xa+l*(i+.5)/z,y,vl?1:-1,w?6:5);tay(xa+l+(w?34:26),y,w?34:26);
    T(lan?`đũa ${q[0]} đã cọ vào ${q[1]}`:`đũa ${q[0]} chưa cọ`,xa,y-h-8,{s:15,min:13,w:650,a:'left'});T('vụn giấy',xa+l+(w?70:50),yb-14,{s:14,min:12,c:K.mut});
    say(`<p>${!lan?(f>.75?'Đũa chưa cọ xát thì không hút được giấy. Bấm <b>Cọ xát</b> rồi so lại.':'Đưa đũa xuống gần vụn giấy, rồi cọ xát và làm lại lần nữa.'):n?`Đũa nhiễm điện hút được ${n} mẩu giấy nhẹ. Cọ nhiều hơn, đưa gần hơn thì lực hút mạnh hơn.`:f<.5?'Đũa đã nhiễm điện. Đưa đũa lại gần vụn giấy xem.':'Đũa nhiễm điện còn yếu. Cọ xát thêm hoặc đưa xuống gần hơn.'}</p>`)}
  if(cd==='hai-dua'){// đũa treo quay trong mặt phẳng ngang; th > 0: đầu phải quay về phía người xem (phía đũa cầm)
    const d=lerp(1,.16,gan/100),dau=treo===cam?-1:1,l=Math.min(w?W*.27:W*.29,H*.62),z0=.95*d+.12,kc=Math.max(.16,z0-Math.sin(th)),mo=dau*.5/(kc*kc+.12)*Math.max(0,gan/100);
    if(dt){for(let i=0;i<4;i++){om+=(mo*Math.cos(th)*2.2-th*2.6-om*2.4)*dt/4;th+=om*dt/4}const mx=Math.asin(clamp(z0-.13,0,1));if(dau>0&&th>mx){th=mx;om=0}th=clamp(th,-1.1,1.1)}
    const cx=w?W*.42:W*.4,cy=H*.56,P=a=>[cx+Math.cos(a)*l,cy+Math.sin(a)*l*.5],A=P(th),B=P(th+Math.PI),h=w?14:11,yt=16;
    box(cx-44,yt-12,88,11,2,'#d6a64a','#78500f',1.4);g.beginPath();g.ellipse(cx,cy,l,l*.5,0,0,TAU);g.setLineDash([4,6]);g.strokeStyle='#dbe2ea';g.lineWidth=1.5;g.stroke();g.setLineDash([]);
    const thanh=(a,b,v,n)=>{line([a,b],D[v][3],h+3);line([a,b],D[v][2],h);const k=v?1:-1;for(let i=0;i<n;i++)dauq(lerp(a[0],b[0],.04+i*.12),lerp(a[1],b[1],.04+i*.12),k,w?6:5)};
    const y2=cy+(z0*.5)*l,x2=cx+l*.62,ve2=()=>{thanh([x2,y2],[x2+l*1.1,y2+l*.06],cam,4);tay(x2+l*.98,y2+l*.06,w?32:24);T('đũa cầm: '+D[cam][0],Math.min(x2+l*.5,W-70),y2+(w?30:26),{s:14,min:12,w:650,halo:true})};
    // dây treo rẽ hai nhánh
    const p=(k)=>[lerp(A[0],B[0],k),lerp(A[1],B[1],k)],j=[cx,cy-l*.32];line([[cx,yt],j],'#78716c',1.8);line([j,p(.36)],'#78716c',1.5);line([j,p(.64)],'#78716c',1.5);thanh(A,B,treo,4);T('đũa treo: '+D[treo][0],cx-l*.55,cy-l*.32-(w?8:4),{s:14,min:12,w:650,halo:true});ve2();
    if(gan>45&&th<-.08){const u=P(th),s=w?30:22;arrow(u[0]+10,u[1],u[0]+10,u[1]+(dau>0?s:-s),K.vio,3)}
    say(`<p>${gan<45?'Cả hai đũa đều đã cọ xát. Đưa đũa cầm lại gần: đầu đũa treo sẽ quay tới hay lùi ra? Đoán rồi kéo.':dau<0?`Hai đũa ${D[treo][0]} nhiễm điện cùng dấu (${treo?'+':'−'}) nên <b>đẩy</b> nhau, đũa treo quay ra xa.`:'Đũa nhựa mang điện âm, đũa thuỷ tinh mang điện dương. Khác dấu nên <b>hút</b> nhau, đũa treo quay lại gần.'}</p>`)}
},{noPause:true});
