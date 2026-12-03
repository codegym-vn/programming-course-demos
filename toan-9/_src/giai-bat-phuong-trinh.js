/*{"title":"Giải bất phương trình: khi nào đổi chiều?","height":460,"out":92}*/
const B=[[-2,6,'>'],[3,12,'<'],[-5,-10,'≤'],[4,-8,'≥']],FL={'>':'<','<':'>','≤':'≥','≥':'≤'},T={'>':(a,b)=>a>b,'<':(a,b)=>a<b,'≤':(a,b)=>a<=b,'≥':(a,b)=>a>=b};
let i=clamp((+Q.get('c')||1)-1,0,3),s=0,bad=null,miss=0;
const keep=button('Giữ chiều',()=>pick(false),true),flip=button('Đổi chiều',()=>pick(true),true),nx=button('',()=>{i=(i+1)%B.length;s=0;bad=null;upd()},true);
const ax=a=>a===1?'x':a===-1?M+'x':neg(a)+'x';
// dòng thứ s của lời giải đúng: [hệ số, chiều, vế phải]
const line=(i,s)=>{const[a,b,o]=B[i];return s===0?[a,o,-b]:s===1?[a,o,-b]:[1,a<0?FL[o]:o,-b/a]};
const orig=x=>{const[a,b,o]=B[i];return T[o](a*x+b,0)},cur=()=>bad||line(i,s),ok=x=>{const[a,o,r]=cur();return T[o](a*x,r)};
function pick(f){const g=line(i,s+1),o=f?FL[cur0()]:cur0();if(o===g[1]){s++;bad=null}else{bad=[g[0],o,g[2]];miss++}upd()}
const cur0=()=>line(i,s)[1];
const ask=()=>{const[a,b]=B[i];return s===0?`Chuyển <b class="q">${b>0?'+':M}${Math.abs(b)}</b> sang vế phải.`:`Chia hai vế cho <b class="q">${neg(a)}</b>.`};
function upd(){const[a,b,o]=B[i],e=s===2;keep.hidden=flip.hidden=e;nx.hidden=!e;nx.textContent=i===3?'Làm lại từ đầu':'Câu tiếp theo';let t;
  if(bad){const N=[0,1,2,3,4,5,6,-1,-2,-3,-4,-5,-6],x=N.find(x=>ok(x)&&!orig(x))??N.find(x=>ok(x)!==orig(x));t=`<p><span class="no">Hai hàng chấm đã khác nhau.</span> Chẳng hạn <b class="q">x = ${neg(x)}</b> làm dòng mới ${ok(x)?'đúng':'sai'}, còn bất phương trình đầu ${orig(x)?'đúng':'sai'}.</p><p>Em chọn lại nhé.</p>`}
  else if(e)t=`<p><span class="ok">Hai hàng giống hệt nhau.</span> Nghiệm là <b class="q">x ${line(i,2)[1]} ${neg(line(i,2)[2])}</b>.</p><p>${a<0?'Chia cho số âm nên phải đổi chiều.':'Chia cho số dương nên giữ chiều'+(b>0?', dù vế phải là số âm.':'.')}</p>`;
  else t=`<p>${s?'<span class="ok">Đúng, chuyển vế không làm đổi chiều.</span> ':`<b>Câu ${i+1}/4.</b> `}${ask()}</p><p>Dấu <b class="q">${cur0()}</b> giữ chiều hay đổi chiều?</p>`;
  say(t);redraw()}
start((W,H)=>{const[a,b,o]=B[i],cx=W/2,n=W<480,y0=18,st=34,L=[`${ax(a)} ${b>0?'+':M} ${Math.abs(b)} ${o} 0`];for(let j=1;j<=s;j++){const[p,q,r]=line(i,j);L.push(`${ax(p)} ${q} ${neg(r)}`)}
  L.forEach((t,j)=>txt(cx,y0+j*st,t,{s:22}));if(bad)txt(cx,y0+L.length*st,`${ax(bad[0])} ${bad[1]} ${neg(bad[2])}`,{s:22,c:C.red});
  const sp=Math.min(44,(W-24)/13),x0=cx-6*sp,ya=H-112,yb=H-28,r=Math.min(9,sp*.32),hd=(y,t)=>txt(x0-r,y-24,t,{s:14,c:C.mut,a:'start',w:500});
  hd(ya,'Chấm đặc: số làm bất phương trình đầu đúng');hd(yb-14,s||bad?'Chấm đặc: số làm dòng cuối đúng':'Dòng em viết tiếp sẽ hiện ở đây');
  for(let x=-6;x<=6;x++){const X=x0+(x+6)*sp,p=orig(x),q=ok(x);circ(X,ya,r,{c:C.blue,f:p?C.blue:'#fff'});txt(X,ya+21,neg(x),{s:13,c:C.mut,w:500});
    if(s||bad){if(p!==q)svg+=`<rect x="${X-r-4}" y="${yb-14-r-4}" width="${2*r+8}" height="${2*r+8}" rx="4" fill="none" stroke="${C.red}" stroke-width="2"/>`;circ(X,yb-14,r,{c:bad?C.red:C.green,f:q?(bad?C.red:C.green):'#fff'})}}});upd();
