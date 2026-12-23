/*{"title":"Vì sao hệ số trong khai triển là số tổ hợp?","height":470,"out":76}*/
const sup='⁰¹²³⁴',mu=(c,e)=>e?c+(e>1?`<sup>${e}</sup>`:''):'',tich=k=>mu('a',4-k)+mu('b',k);
let k=clamp(+Q.get('k')||2,1,3),ch='aaaa',ds=[],msg='',xong=false;const CK=[1,4,6,4,1];
select('Cần tạo ra',[1,2,3].map(j=>[j,'a'+(4-j>1?sup[4-j]:'')+'b'+(j>1?sup[j]:'')]),k,v=>{k=+v;ds=[];msg='';xong=false;upd()});
button('Ghi cách này',()=>{const b=[...ch].filter(c=>c==='b').length;msg=b!==k?`Cách chọn này cho ${tich(b)}, chưa phải ${tich(k)}.`:ds.includes(ch)?'Cách này em ghi rồi.':(ds.push(ch),`<span class="ok">Thêm một cách.</span> Đã có ${ds.length} cách. Còn cách nào nữa không?`);upd()},true);
button('Em tìm đủ rồi',()=>{if(ds.length===CK[k])xong=true;else msg=`<span class="no">Chưa đủ.</span> Em mới có ${ds.length} cách. Thử đổi chỗ ngoặc lấy b.`;upd()});
function upd(){const b=[...ch].filter(c=>c==='b').length;
  say(xong?`<p><span class="ok">Đủ ${CK[k]} cách.</span> Mỗi cách là một lần chọn ${k} ngoặc trong 4 ngoặc để lấy b, nên có C<sub>4</sub><sup>${k}</sup> = ${CK[k]} cách.</p><p>Vì vậy khi khai triển (a + b)<sup>4</sup>, ${tich(k)} có hệ số <b>${CK[k]}</b>.</p>`
    :`<p>Mỗi ngoặc lấy một số, a hoặc b. Đang chọn: <b class="q">${[...ch].join(' · ')} = ${tich(b)}</b>.</p><p>${msg||`<b>Tìm mọi cách chọn để được ${tich(k)}.</b> Em đoán có mấy cách?`}</p>`);redraw()}
start((W,H)=>{const c0=W<480?2:4,u=Math.min(150,W/c0),t=W<480?40:46,x0=(W-c0*u)/2;
  for(let i=0;i<4;i++){const y=6+Math.floor(i/c0)*(t+9),cy=y+t/2,cx=x0+i%c0*u+u/2,d=t/2+9;txt(cx-d-t/2-5,cy,'(',{s:t*.8,w:400});txt(cx+d+t/2+5,cy,')',{s:t*.8,w:400});txt(cx,cy,'+',{s:18,w:500});
    ['a','b'].forEach((c,j)=>{const on=ch[i]===c;put(i+c,{x:cx+(j?d-t/2+0:-d-t/2),y,w:t,h:t,t:c,l:`ngoặc ${i+1} lấy ${c}`,on:()=>{ch=ch.slice(0,i)+c+ch.slice(i+1);msg='';upd()},s:`border-radius:9px;font-size:${t*.52}px;font-style:italic;font-weight:700;border:${on?3:1.5}px solid ${on?(j?C.org:C.blue):'#b9c3d3'};background:${on?(j?'#fdecd2':'#dbe7ff'):'#fff'};color:${on?(j?C.org:C.blue):'#7b879a'}`})})}
  const y1=6+4/c0*(t+9)+14;txt(6,y1,ds.length?`Đã ghi ${ds.length} cách:`:'Các cách em ghi sẽ hiện ở đây.',{a:'start',c:C.mut,s:15});
  const c=3,g=8,w=Math.min(190,(W-g*(c-1))/c),h=W<480?34:40;ds.forEach((s,j)=>put('d'+s,{x:j%c*(w+g),y:y1+18+Math.floor(j/c)*(h+g),w,h,t:'<span>'+[...s].map(q=>`<i style="color:${q==='b'?C.org:C.blue};font-weight:${q==='b'?800:600}">${q}</i>`).join(' · ')+'</span>',s:`border:1.5px solid #15803d;border-radius:9px;font-size:${W<480?16:18}px;background:#f4fbf6`}))});upd();
