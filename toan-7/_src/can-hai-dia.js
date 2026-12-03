/*{"title":"Cân hai đĩa: vì sao chuyển vế phải đổi dấu","height":480,"out":72}*/
const L=[[1,3,7],[2,1,7],[3,2,8]];let i=clamp((+Q.get('c')||1)-1,0,2),k,l,r,tilt=0,sh=0;
select('Đẳng thức',L.map((p,j)=>[j,`${p[0]>1?p[0]:''}x + ${p[1]} = ${p[2]}`]),i,v=>{i=+v;load()});
const bl=button('Bớt 1 bên trái',()=>{l--;upd()}),br=button('Bớt 1 bên phải',()=>{r--;upd()}),bd=button('',()=>{r/=k;k=1;upd()},true);button('Làm lại',()=>load());
const X=()=>(L[i][2]-L[i][1])/L[i][0];
function load(){[k,l,r]=L[i];upd()}
function upd(){const[K,m,n]=L[i],d=k*X()+l-r,kx=k>1?k+'x':'x',e=`${kx}${l?' + '+l:''}`,cut=m-l,done=!l&&!d;bl.disabled=!l;br.disabled=!r;bl.hidden=br.hidden=done;bd.hidden=!(done&&k>1);bd.textContent=`Chia đều mỗi đĩa thành ${k} phần`;
  say(done&&k===1?`<p><span class="ok">Tìm được x = ${X()}.</span> ${K===1?`Bớt ${m} ở cả hai đĩa, nghĩa là <b class="q">x = ${n} ${M} ${m}</b>.`:`Bớt ${m} ở cả hai đĩa rồi chia cả hai đĩa cho ${K}.`}</p><p>Viết gọn bước bớt: số hạng +${m} ở vế trái sang vế phải thành ${M}${m}.</p>`
  :done?`<p>Cân thăng bằng: <b class="q">${kx} = ${n} ${M} ${m} = ${r}</b>.</p><p>${k} túi như nhau nặng bằng ${r} quả cân. Giờ chia đều để biết một túi.</p>`
  :d?`<p>Đĩa ${d>0?'trái':'phải'} nặng hơn: <b class="q">${e} ${d>0?'&gt;':'&lt;'} ${r}</b>. Mới bớt ở một vế nên đẳng thức không còn đúng.</p><p>Bớt thêm ${Math.abs(d)} quả ở đĩa ${d>0?'trái':'phải'} thì cân trở lại.</p>`
  :cut?`<p>Đã bớt ${cut} ở <b>cả hai</b> đĩa, cân vẫn thăng bằng: <b class="q">${e} = ${r}</b>.</p><p>Bớt tiếp cho đến khi đĩa trái chỉ còn túi x.</p>`
  :`<p>Cân đang thăng bằng: <b class="q">${e} = ${r}</b>. Mỗi quả cân nặng 1, ${k>1?'các túi x nặng như nhau':'túi x chưa biết'}.</p><p><b>Bấm vào quả cân để bớt, sao cho đĩa trái chỉ còn túi x mà cân vẫn thăng bằng.</b></p>`);
  tilt=clamp(d,-4,4)*-2.6;const a=sh;anim(350,t=>{sh=a+(tilt-a)*t;redraw()})}
load();start((W,H)=>{const cx=W/2,cy=H*.6,arm=Math.min(W*.27,190),a=-sh*Math.PI/180,E=s=>[cx+s*arm*Math.cos(a),cy+s*arm*Math.sin(a)],pw=Math.min(W*.22,120);
  poly([[cx,cy],[cx-30,H-6],[cx+30,H-6]],{f:'#e2e8f0',c:'#64748b'});const p=E(-1),q=E(1);ln(...p,...q,'#475569',7);dot(cx,cy,'#475569',8);
  const sz=Math.min(34,pw*2/4.4),pan=(c,bags,w,id)=>{const y=c[1]-18;ln(c[0],c[1],c[0],y,'#475569',4);ln(c[0]-pw,y,c[0]+pw,y,'#475569',5);
    const bs=sz*1.5,gap=4,per=4,wt=w?Math.min(per,w)*sz+(Math.min(per,w)-1)*gap:0,tot=bags*bs+(bags?gap*bags:0);let x=c[0]-Math.min(pw,(tot+wt)/2);const ov=tot+wt>2*pw?(2*pw-wt)/tot:1;
    for(let j=0;j<bags;j++){put(id+'x'+j,{x,y:y-bs-3,w:bs*ov-2,h:bs,t:'<i>x</i>',s:'transition:none;background:#1d4ed8;color:#fff;font-weight:700;font-size:20px;border-radius:40% 40% 8px 8px'});x+=(bs+gap)*ov}
    for(let j=0;j<w;j++)put(id+j,{x:x+j%per*(sz+gap),y:y-3-sz-Math.floor(j/per)*(sz+gap),w:sz,h:sz,t:1,l:'bớt một quả cân '+(id==='l'?'bên trái':'bên phải'),on:bl.hidden?null:()=>{id==='l'?l--:r--;upd()},s:'transition:none;background:#fcd9a5;box-shadow:inset 0 0 0 2px #b45309;font-weight:700;font-size:16px;border-radius:6px'})};
  pan(p,k,l,'l');pan(q,0,r,'r')});
