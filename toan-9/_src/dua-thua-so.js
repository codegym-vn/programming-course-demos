/*{"title":"Đưa thừa số ra ngoài dấu căn: tìm cặp giống nhau","height":420,"out":92}*/
const L=[20,90,108,200,144];let i=clamp((+Q.get('c')||1)-1,0,4),F,out,id=0;
select('Số dưới dấu căn',L.map((n,j)=>[j,n]),i,v=>{i=+v;reset()});button('Làm lại',()=>reset());
const pr=a=>a.reduce((s,f)=>s*f.p,1),more=()=>F.some((f,j)=>F.some((g,h)=>h>j&&g.p===f.p)),rad=n=>`√<span style="text-decoration:overline">&thinsp;${n}&thinsp;</span>`;
const form=()=>{const o=pr(out),n=pr(F);return n===1?''+o:(o>1?o:'')+rad(n)};
function reset(){id++;F=factors(L[i]).map((p,j)=>({p,k:[id+'_'+j]}));out=[];say(`<p>${L[i]} đã được tách thành các thừa số nguyên tố. <b>Bấm vào một thừa số</b> mà em nghĩ đưa được ra ngoài dấu căn.</p>`);redraw()}
function hit(f){const g=F.find(h=>h!==f&&h.p===f.p);if(!g)return say(`<p><span class="no">Thừa số ${f.p} chỉ có một mình.</span> Muốn ra ngoài, cần hai thừa số ${f.p} để có ${f.p}<sup>2</sup>.</p>`);
  F=F.filter(h=>h!==f&&h!==g);out.push({p:f.p,k:[...f.k,...g.k]});
  say(`<p><span class="ok">Hai thừa số ${f.p} ra ngoài thành một số ${f.p}</span>, vì <span class="q">${rad(f.p+' · '+f.p)} = ${f.p}</span>.</p><p><b class="q">${rad(L[i])} = ${form()}</b>. ${more()?'Dưới dấu căn vẫn còn cặp giống nhau.':F.length?'Không còn cặp nào giống nhau: đã gọn nhất.':`Không còn gì dưới dấu căn: ${L[i]} là số chính phương.`}</p>`);redraw()}
start((W,H)=>{if(!F)return;const c=Math.min(56,(W-70)/(F.length+out.length+.6)-6),g=6,cy=H/2+6,wo=out.length*(c+g),wi=Math.max(F.length,1)*(c+g)+8,x0=(W-wo-wi-34)/2,xr=x0+wo;
  out.forEach((f,j)=>f.k.forEach((k,h)=>put(k,{x:x0+j*(c+g),y:cy-c/2,w:c,h:c,t:f.p,s:`border-radius:10px;font-size:${c*.5}px;font-weight:700;background:#e5f4ea;border:2px solid #15803d;z-index:${h+1}`})));
  poly([[xr,cy+4],[xr+8,cy],[xr+17,cy+c/2+10],[xr+28,cy-c/2-12],[xr+30+wi,cy-c/2-12]],{open:1,c:C.ink,w:3});
  F.forEach((f,j)=>put(f.k[0],{x:xr+34+j*(c+g),y:cy-c/2,w:c,h:c,t:f.p,on:()=>hit(f),l:'thừa số '+f.p,s:`border-radius:10px;font-size:${c*.5}px;font-weight:700;background:#fff;border:2px solid #1d4ed8`}));
  if(!F.length)put('one',{x:xr+34,y:cy-c/2,w:c,h:c,t:'1',s:`font-size:${c*.5}px;color:#526074`});
  if(out.length)txt(x0+wo/2,cy-c/2-28,'ngoài căn',{s:14,c:C.green});txt(xr+30+wi/2,cy-c/2-28,'trong căn',{s:14,c:C.blue})});reset();
(Q.get('s')||'').split(',').filter(Boolean).forEach(p=>{const f=F.find(h=>h.p===+p);f&&hit(f)});
