/*{"title":"Săn phản ví dụ: một số là đủ bác bỏ","height":460,"out":76,"ctl":56}*/
const sn=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true};
// mỗi cặp: [A, kiểm A, B, kiểm B, lí do A ⇒ B đúng, lí do B ⇒ A đúng]
const L=[
  ['chia hết cho cả 4 và 6',n=>n%4===0&&n%6===0,'chia hết cho 24',n=>n%24===0,'','24 chia hết cho cả 4 và 6, nên số nào chia hết cho 24 cũng vậy'],
  ['chia hết cho 4',n=>n%4===0,'chia hết cho 2',n=>n%2===0,'n = 4k thì n = 2 · (2k)',''],
  ['là số nguyên tố',sn,'là số lẻ',n=>n%2===1,'',''],
  ['có tận cùng là 0',n=>n%10===0,'chia hết cho 10',n=>n%10===0,'n có tận cùng là 0 thì n = 10k, với k là số chục','10k luôn có tận cùng là 0']];
const N=24;let i=clamp(+Q.get('c')||0,0,3),dao=Q.get('dao')==='1',thu=new Set(),last=0;
select('Cặp mệnh đề',L.map((p,j)=>[j,p[0][0].toUpperCase()+p[0].slice(1)+' / '+p[2]]),i,v=>{i=+v;moi()}).style.maxWidth='100%';
seg('Xét',[['0','P ⇒ Q'],['1','Mệnh đề đảo']],dao?'1':'0',v=>{dao=v==='1';moi()});
button('Thử hết',()=>{for(let n=1;n<=N;n++)thu.add(n);last=0;upd()});
const P=n=>L[i][dao?3:1](n),K=n=>L[i][dao?1:3](n),tP=()=>L[i][dao?2:0],tK=()=>L[i][dao?0:2],pvd=n=>P(n)&&!K(n);
function moi(){thu.clear();last=0;upd()}
function upd(){const cau=`<p>“Nếu n ${tP()} thì n ${tK()}.”</p>`,f=[...thu].filter(pvd);let t;
  if(last)t=pvd(last)?`<span class="no">n = ${last} là phản ví dụ:</span> ${last} ${tP()} nhưng không ${tK()}. Mệnh đề này sai.`
    :P(last)?`n = ${last} thoả mãn cả hai vế nên không bác bỏ được. <b>Thử số khác.</b>`
    :`${last} không ${tP()}, nên không bác bỏ được dù vế sau đúng hay sai.`;
  else if(thu.size===N)t=f.length?`<span class="no">Mệnh đề sai.</span> Phản ví dụ: ${f.sort((a,b)=>a-b).join('; ')}. Chỉ cần một số là đủ.`:`<span class="ok">Mệnh đề đúng.</span> Thử 24 số chưa phải là chứng minh. Lí do: ${L[i][dao?5:4]}.`;
  else t='<b>Em đoán câu này đúng hay sai?</b> Bấm các số để tìm một số bác bỏ nó.';
  say(cau+`<p>${t}</p>`);redraw()}
start((W,H)=>{const c=W<480?6:8,r=N/c,g=6,w=(W-g*(c-1))/c,h=Math.min(74,(H-g*(r-1))/r),y0=(H-r*h-g*(r-1))/2;
  for(let n=1;n<=N;n++){const k=n-1,d=thu.has(n),x=d&&pvd(n),o=d&&P(n)&&K(n);
    put(n,{x:k%c*(w+g),y:y0+Math.floor(k/c)*(h+g),w,h,on:()=>{thu.add(n);last=n;upd()},l:`thử n = ${n}`,
      t:`<span>${n}${d?`<br><span style="font-size:12.5px;font-weight:600">${W<480?x?'✗':o?'✓':'–':x?'✗ bác bỏ':o?'✓ cả hai':'vế đầu sai'}</span>`:''}</span>`,
      s:`border-radius:9px;line-height:1.15;font-size:19px;font-weight:700;border:${last===n?3:1.5}px solid ${x?'#b91c1c':o?'#15803d':d?'#cbd3df':'#93a4bd'};background:${x?'#fde3e3':o?'#e2f5e8':d?'#f3f5f8':'#fff'};color:${x?'#b91c1c':o?'#15803d':d?'#66738a':'#1f2937'}`})}});upd();
