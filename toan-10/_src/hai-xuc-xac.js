/*{"title":"Gieo hai xúc xắc: tổng nào hay ra nhất?","height":530,"out":76}*/
let d=Array(13).fill(0),n=0,cuoc=0,vs=false,vua=null;const E=s=>6-Math.abs(s-7);
select('Em đoán tổng hay ra nhất',[[0,'Chọn một tổng'],...Array.from({length:11},(_,i)=>[i+2,'Tổng '+(i+2)])],0,v=>{cuoc=+v;upd()});
const bs=[1,100,1000].map(k=>button(k===1?'Gieo 1 lần':'+ '+(k===1000?'1 000':k),()=>gieo(k),k===1)),bv=button('Vì sao?',()=>{vs=!vs;upd()});
function gieo(k){for(let j=0;j<k;j++){const a=1+Math.floor(Math.random()*6),b=1+Math.floor(Math.random()*6);d[a+b]++;n++;vua=k===1?[a,b]:null}upd()}
const so=x=>(''+x).replace(/\B(?=(\d{3})+$)/g,' ');
function upd(){bs.forEach(b=>b.disabled=!cuoc);bv.disabled=n<100;bv.textContent=vs?'Ẩn 36 kết quả':'Vì sao?';const mx=Math.max(...d),top=d.indexOf(mx);
  say(!cuoc?'<p>Tổng số chấm có thể là 2, 3, ..., 12. <b>Theo em, 11 tổng này có ra nhiều như nhau không?</b></p><p>Chọn tổng em cho là hay ra nhất rồi gieo.</p>'
    :!n?`<p>Em chọn tổng ${cuoc}. <b>Gieo thử</b> vài lần, rồi gieo thêm hàng trăm lần.</p>`
    :vs?`<p>Trong 36 kết quả đồng khả năng, có <b>${E(cuoc)}</b> kết quả cho tổng ${cuoc}, nên P = ${frac(E(cuoc),36)}.</p><p>Gieo ${so(n)} lần thì ước tính ${so(n)} · ${frac(E(cuoc),36)} ${n*E(cuoc)%36?'≈':'='} <b>${so(Math.round(n*E(cuoc)/36))}</b> lần. Thực tế: <b>${so(d[cuoc])}</b> lần.</p>`
    :`<p>${vua?`Ra ${vua[0]} và ${vua[1]}, tổng ${vua[0]+vua[1]}. `:''}Đã gieo ${so(n)} lần, tổng ${cuoc} ra <b>${so(d[cuoc])}</b> lần.</p><p>${n<100?'Gieo ít thì kết quả còn rất thất thường. Gieo thêm nhiều lần nữa.':`Ra nhiều nhất đang là tổng ${top}. <b>Vì sao các tổng không ra đều nhau?</b>`}</p>`);redraw()}
start((W,H)=>{const cw=W/11,b=H-26,hh=b-20,top=Math.max(6.2/36,n?Math.max(...d)/n:0),Y=f=>b-f/top*hh,r=1/36/top*hh;
  for(let s=2;s<=12;s++){const x=(s-2)*cw,f=n?d[s]/n:0,me=s===cuoc;
    if(f)svg+=`<rect x="${x+3}" y="${Y(f)}" width="${cw-6}" height="${b-Y(f)}" rx="3" fill="${me?C.red:C.blue}" fill-opacity="${vs?.3:.72}"/>`;
    if(vs)for(let j=0;j<E(s);j++){const a=Math.max(1,s-6)+j,y=b-(j+1)*r;svg+=`<rect x="${x+3}" y="${y}" width="${cw-6}" height="${r}" fill="none" stroke="${C.ink}" stroke-width="1.2"/>`;if(r>15)svg+=`<text x="${x+cw/2}" y="${y+r/2+1}" text-anchor="middle" dominant-baseline="central" font-size="${Math.min(14,cw*.4)}" font-weight="600" fill="${C.ink}">${W<480?a+';'+(s-a):`(${a}; ${s-a})`}</text>`}
    if(n&&!vs&&d[s])txt(x+cw/2,Y(f)-10,d[s],{s:W<480?12:14,c:me?C.red:C.ink});
    txt(x+cw/2,b+14,s,{s:16,c:me?C.red:C.ink,w:700})}
  ln(0,b,W,b,C.mut,2)});upd();
