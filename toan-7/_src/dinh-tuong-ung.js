/*{"title":"Hai tam giác bằng nhau: đỉnh nào ứng với đỉnh nào?","height":520,"out":72}*/
// V: tam giác ABC (tâm ở gốc). t: tên đỉnh ứng với A, B, C ; f: có lật ; r: góc xoay ban đầu
const V=[[-.75,.62],[-.95,-.55],[1.7,-.07]],L=[{t:'NPM',f:0,r:-130},{t:'KIH',f:1,r:75},{t:'QTS',f:1,r:-160}];let i=clamp((+Q.get('c')||1)-1,0,2),r,f,pos,w;
const rr=range('Xoay',-180,180,0,v=>{r=v;upd()},v=>neg(v)+'°',5),bf=button('Lật mặt',()=>{f=1-f;upd()}),bm=button('Đặt chồng lên ABC',()=>{pos=[0,0];upd()});
const bs=[0,1,2].map(()=>button('',()=>{})),un=button('Xoá',()=>{w='';upd()}),nx=button('Cặp khác',()=>{i=(i+1)%3;load()},true);
bs.forEach((b,k)=>b.onclick=()=>{w+=b.textContent;upd()});
function load(){const p=L[i];r=p.r;f=p.f;pos=null;w='';[...p.t].sort().forEach((c,k)=>bs[k].textContent=c);rr.put(r);upd()}
const on0=()=>pos&&!pos[0]&&!pos[1],fit=()=>!f&&Math.abs(r)<4&&on0();
function upd(){const t=L[i].t,n=[...t].sort().join(''),F=fit(),e=`Δ ABC = Δ ${[0,1,2].map(k=>w[k]||'…').join(' ')}`.replace(/Δ /g,'Δ').replace(/(Δ)(\S) (\S) (\S)$/,'$1$2$3$4'),ok=w===t,full=w.length===3;
  bs.forEach(b=>{b.disabled=w.includes(b.textContent);b.hidden=ok||!F&&!w});un.hidden=!w||ok;nx.hidden=!ok;let k=[0,1,2].find(k=>w[k]!==t[k]);
  say(ok?`<p><span class="ok">Đúng: <span class="q">${e}</span>.</span> A ứng với ${t[0]}, B ứng với ${t[1]}, C ứng với ${t[2]}.</p><p>Đọc theo thứ tự đó: AB = ${t[0]+t[1]}, BC = ${t[1]+t[2]}, CA = ${t[2]+t[0]}.</p>`
  :full?`<p><span class="no"><span class="q">${e}</span> chưa đúng thứ tự.</span> ${F?`${'ABC'[k]} trùng với ${t[k]}, không trùng với ${w[k]}.`:'Em đặt chồng hai tam giác cho khít rồi xem lại.'}</p><p>Bấm Xoá để viết lại.</p>`
  :F?`<p><span class="ok">Hai tam giác chồng khít.</span> Xem đỉnh nào trùng nhau rồi bấm các chữ cái để viết:</p><p><b class="q">${e}</b></p>`
  :on0()?`<p>Chưa khít. Em xoay thêm${f?'; xoay mãi vẫn không khít thì thử lật mặt':''}.</p>`
  :`<p>Hai tam giác này bằng nhau. <b>Xoay và đặt chồng tam giác cam lên ABC</b> để biết đỉnh nào ứng với đỉnh nào.</p>`);bm.hidden=on0();redraw()}
load();start((W,H)=>{const nar=W<480,s=Math.min(W/(nar?5:7.6),H/(nar?5.5:4.3)),A=nar?[W*.4,H*.24]:[W*.27,H*.5],B=nar?[W*.55,H*.64]:[W*.72,H*.5],ct=pos?[A[0]+pos[0],A[1]+pos[1]]:B,F=fit();
  const T=(p,c,q,m)=>{const a=q*Math.PI/180,u=m?-p[0]:p[0];return[c[0]+s*(u*Math.cos(a)-p[1]*Math.sin(a)),c[1]-s*(u*Math.sin(a)+p[1]*Math.cos(a))]},P=V.map(p=>T(p,A,0,0)),R=V.map(p=>T(p,ct,F?0:r,f)),lab=(p,c,t,o,col)=>{const d=Math.hypot(p[0]-c[0],p[1]-c[1]);txt(p[0]+(p[0]-c[0])/d*o,p[1]+(p[1]-c[1])/d*o,t,{s:17,c:col})};
  poly(P,{f:C.blue,fo:.15,c:C.blue,w:3});poly(R,{f:C.org,fo:.22,c:C.org,w:3,d:F?'7 6':''});P.forEach((p,k)=>lab(p,A,'ABC'[k],15,C.blue));R.forEach((p,k)=>lab(p,ct,L[i].t[k],F?34:15,C.org));
  grip(...ct,(px,py)=>{pos=[clamp(px,30,W-30)-A[0],clamp(py,30,H-30)-A[1]];if(Math.hypot(...pos)<14)pos=[0,0];upd()},C.org)});
