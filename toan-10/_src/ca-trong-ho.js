/*{"title":"Đánh dấu và bắt lại: ước tính số cá trong hồ","height":560,"out":76}*/
const D=60,NS=[10,40,100];let N=+Q.get('N')||180+Math.floor(Math.random()*141),n=40,ca,bat=new Set(),kq={10:[],40:[],100:[]},hien=false,cu=null,hong=0;
seg('Số cá bắt lại n',NS.map(v=>[v+'',v+'']),'40',v=>{n=+v;bat.clear();cu=null;upd()});
button('Bắt lại',()=>{mot();upd()},true);button('Bắt 20 lần',()=>{for(let i=0;i<20;i++)mot();cu=null;upd()});
const bt=button('Đếm cả hồ',()=>{if(hien){N=180+Math.floor(Math.random()*141);kq={10:[],40:[],100:[]};hien=false;cu=null;bat.clear();tron()}else hien=true;upd()});
// trộn: xếp lại ngẫu nhiên vị trí của N con, con số 0..D-1 có dấu
function tron(){ca=Array.from({length:N},(_,i)=>i);for(let i=N-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ca[i],ca[j]]=[ca[j],ca[i]]}}
function mot(){tron();const v=Array.from({length:N},(_,i)=>i);for(let i=0;i<n;i++){const j=i+Math.floor(Math.random()*(N-i));[v[i],v[j]]=[v[j],v[i]]}bat=new Set(v.slice(0,n));let k=0;bat.forEach(p=>{if(ca[p]<D)k++});cu=k;if(k)kq[n].push(D*n/k)}
function upd(){bt.textContent=hien?'Hồ khác':'Đếm cả hồ';const u=NS.reduce((a,v)=>a+kq[v].length,0);
  say(`<p>${cu!=null?`Bắt ${n} con, có <b>${cu}</b> con mang dấu. ${cu?`N ≈ ${D} · ${n} : ${cu} ${D*n%cu?'≈':'='} <b>${Math.round(D*n/cu)}</b>.`:'<span class="no">k = 0 nên chưa ước tính được.</span>'}`:`Trong hồ có ${D} con cá đã đánh dấu.`}</p><p>${hien?`<span class="ok">Hồ có đúng ${N} con.</span> Với n nào thì các ước tính nằm sát số thật nhất?`:u<3?'<b>Bắt lại vài lần</b> và xem các ước tính có giống nhau không.':'Đổi n rồi bắt lại nhiều lần. <b>Với n nào, các ước tính tụ lại gần nhau nhất?</b>'}</p>`);redraw()}
start((W,H)=>{if(!ca)return;const ph=H*.47,c=Math.ceil(Math.sqrt(N*W/ph)),r=Math.ceil(N/c),sx=(W-14)/c,sy=(ph-12)/r,R=Math.min(sx,sy)*.3;
  svg+=`<rect x="1" y="1" width="${W-2}" height="${ph-2}" rx="16" fill="#e6f3fb" stroke="#9cc5df" stroke-width="1.5"/>`;
  ca.forEach((id,p)=>{const j=(p*7919%97)/97-.5,q=(p*6131%89)/89-.5,x=7+(p%c+.5+j*.3)*sx,y=6+(Math.floor(p/c)+.5+q*.3)*sy,b=bat.has(p),m=id<D,o=bat.size&&!b?.28:1;
    svg+=m?`<path d="M${x} ${y-R*1.5}L${x+R*1.4} ${y+R}L${x-R*1.4} ${y+R}Z" fill="${C.red}" fill-opacity="${o}"/>`:`<circle cx="${x}" cy="${y}" r="${R}" fill="#4b7fa3" fill-opacity="${o}"/>`});
  const y0=ph+20,L=W<480?46:64,MX=700,X=v=>L+Math.min(v,MX)/MX*(W-L-14),rh=(H-y0-24)/3;
  txt(W<480?4:0,ph+10,'Các ước tính N:',{a:'start',s:13.5,c:C.mut});
  NS.forEach((v,i)=>{const y=y0+rh*(i+.5);ln(L,y,W-14,y,'#dde3ec',1.5);txt(0,y,'n = '+v,{a:'start',s:W<480?12.5:15,c:v===n?C.ink:C.mut});
    kq[v].slice(-80).forEach((e,j)=>{svg+=`<circle cx="${X(e)}" cy="${y+((j*5)%7-3)*Math.min(2.4,rh/12)}" r="4.5" fill="${C.blue}" fill-opacity=".38" stroke="${C.blue}" stroke-width=".8"/>`})});
  const yb=y0+rh*3;ln(L,yb,W-14,yb,C.mut,1.8);for(let v=0;v<=MX;v+=100){if(W<480&&v%200)continue;ln(X(v),yb,X(v),yb+5,C.mut,1.5);txt(X(v),yb+15,v,{s:12.5,c:C.mut,w:500})}
  if(hien){ln(X(N),y0,X(N),yb,C.green,3);txt(X(N),y0-8,'N = '+N,{c:C.green})}});tron();upd();
