/*{"title":"Sàng Eratosthenes từ 1 đến 50","height":430,"out":70}*/
const CO={2:'#dbeafe',3:'#fde9c8',5:'#dcf3e2',7:'#eadffb'},N=50;let by,prime,done;
const grid=document.createElement('div');grid.className='grid';stage.append(grid);
const cell=[...Array(N)].map((_,i)=>{const b=document.createElement('button');b.type='button';b.onclick=()=>hit(i+1);grid.append(b);return b});
const next=()=>{for(let n=2;n<=N;n++)if(!by[n]&&!prime.has(n))return n};
function paint(){cell.forEach((b,i)=>{const n=i+1,k=by[n];b.className=prime.has(n)?'p':k?'x':'';b.style.background=prime.has(n)?'':k?CO[k]||'#e5e7eb':'';b.style.transitionDelay=k?`${n*9}ms`:'0ms';b.innerHTML=n+(k>1?`<i>${k}</i>`:'');b.setAttribute('aria-label',n+(prime.has(n)?', đã khoanh':k?', đã gạch':''))})}
function reset(){by={1:1};prime=new Set;done=false;paint();say('<p>Số 1 đã bị gạch vì không là số nguyên tố. <b>Em hãy bấm vào số nhỏ nhất chưa bị gạch</b> để khoanh nó, rồi xem những số nào bị gạch theo.</p>')}
function hit(n){const k=by[n],w=next();
  if(n===1)return say('<p>1 chỉ có một ước là chính nó nên không là số nguyên tố.</p>');
  if(k)return say(`<p>${n} đã bị gạch vì là bội của ${k}: <b class="q">${n} = ${k} · ${n/k}</b>. Vậy ${n} là hợp số.</p>`);
  if(prime.has(n))return say(`<p>${n} đã được khoanh: ${n} là số nguyên tố.</p>`);
  if(n!==w)return say(`<p><span class="no">Chưa tới lượt ${n}.</span> Vẫn còn số nhỏ hơn ${n} chưa bị gạch và chưa được khoanh. Em tìm lại nhé.</p>`);
  if(n>7){for(let i=n;i<=N;i++)if(!by[i])prime.add(i);done=true;paint();return say('<p><span class="ok">Sàng xong!</span> Bội của 11 như 22, 33, 44 đều đã bị gạch từ trước, và 11 · 11 = 121 thì lớn hơn 50. Vì thế mọi số còn lại đều là số nguyên tố.</p>')}
  prime.add(n);const c=[];for(let m=2*n;m<=N;m+=n)if(!by[m]){by[m]=n;c.push(m)}paint();
  say(`<p>Khoanh <b>${n}</b>, gạch thêm ${c.length} bội của ${n}: ${c.slice(0,3).join('; ')}${c.length>3?'; ...':'.'} ${n>2?`Các bội khác của ${n} đã bị gạch từ trước. `:''}<b>Số nhỏ nhất còn lại là số nào?</b></p>`)}
const lg=document.createElement('span');lg.className='lg';lg.textContent='Số nhỏ ở góc cho biết ô đó bị gạch vì là bội của số nào.';ctl.append(lg);
button('Làm lại',reset);reset();(Q.get('s')||'').split(',').filter(Boolean).forEach(n=>hit(+n));
