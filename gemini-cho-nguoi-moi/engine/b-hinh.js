/* b-hinh.js (agent B, khoá GEM 209): hình SVG tự vẽ, kiểu tranh đơn giản, dùng cho trang Module 4.
   Không phải ảnh thật, không phải ảnh do AI tạo. Mọi hàm trả về chuỗi SVG (phần tử con, chưa có thẻ <svg>). */
var BH = (function(){
  function r(x,y,w,h,f,o){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'"'+(o||'')+'/>'}
  function c(x,y,rr,f,o){return '<circle cx="'+x+'" cy="'+y+'" r="'+rr+'" fill="'+f+'"'+(o||'')+'/>'}
  function t(x,y,s,sz,f,o){return '<text x="'+x+'" y="'+y+'" font-size="'+sz+'" fill="'+f+'" text-anchor="middle" font-weight="700" font-family="system-ui,sans-serif"'+(o||'')+'>'+s+'</text>'}
  function st(k){return k?' stroke="#2b2b2b" stroke-width="'+k+'" stroke-linejoin="round"':''}
  /* người đơn giản: x,y = chân; s = tỉ lệ; o.shirt, o.skin, o.hair, o.k (nét viền) */
  function person(x,y,s,o){o=o||{};var k=st(o.k),sk=o.skin||'#f2c9a0',sh=o.shirt||'#3b82f6';
    return '<g transform="translate('+x+' '+y+') scale('+s+')">'+
      '<rect x="-14" y="-52" width="28" height="52" rx="8" fill="#374151"'+k+'/>'+
      '<rect x="-20" y="-100" width="40" height="52" rx="12" fill="'+sh+'"'+k+'/>'+
      '<circle cx="0" cy="-118" r="18" fill="'+sk+'"'+k+'/>'+
      '<path d="M-18 -122 q18 -22 36 0 q-4 -16 -18 -16 q-14 0 -18 16z" fill="'+(o.hair||'#2d2016')+'"/>'+
      '<circle cx="-6" cy="-118" r="2" fill="#222"/><circle cx="6" cy="-118" r="2" fill="#222"/>'+
      '<path d="M-6 -109 q6 5 12 0" stroke="#7a3b2e" stroke-width="2" fill="none"/></g>'}
  function cake(x,y,s,o){o=o||{};var k=st(o.k),a=o.a||'#f9a8d4',b=o.b||'#fde68a',n='';
    for(var i=0;i<7;i++){var cx=-48+i*16;n+='<rect x="'+(cx-2)+'" y="-92" width="5" height="18" fill="#60a5fa"/>'+'<path d="M'+cx+' -100 q4 6 0 9 q-4 -3 0 -9z" fill="#f59e0b"/>'}
    return '<g transform="translate('+x+' '+y+') scale('+s+')"><ellipse cx="0" cy="0" rx="78" ry="12" fill="#e5e7eb"'+k+'/>'+
      '<rect x="-64" y="-44" width="128" height="40" rx="8" fill="'+a+'"'+k+'/><rect x="-56" y="-74" width="112" height="32" rx="8" fill="'+b+'"'+k+'/>'+
      '<path d="M-64 -30 q16 10 32 0 q16 10 32 0 q16 10 32 0 q16 10 32 0" stroke="#fff" stroke-width="5" fill="none"/>'+n+'</g>'}
  function dino(x,y,s,o){o=o||{};var k=st(o.k),g=o.a||'#4ade80';
    return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M-70 -20 q-30 10 -50 -10 q30 0 50 -20z" fill="'+g+'"'+k+'/>'+
      '<ellipse cx="-10" cy="-40" rx="62" ry="40" fill="'+g+'"'+k+'/><rect x="-40" y="-14" width="18" height="16" rx="5" fill="'+g+'"'+k+'/><rect x="10" y="-14" width="18" height="16" rx="5" fill="'+g+'"'+k+'/>'+
      '<ellipse cx="44" cy="-92" rx="34" ry="28" fill="'+g+'"'+k+'/><circle cx="54" cy="-98" r="5" fill="#111"/><path d="M40 -80 q14 8 28 0" stroke="#111" stroke-width="3" fill="none"/>'+
      '<path d="M30 -118 l14 -30 l14 30z" fill="'+(o.b||'#facc15')+'"'+k+'/><circle cx="44" cy="-150" r="5" fill="#f472b6"/>'+
      '<path d="M-40 -78 l8 -14 l8 14 M-16 -82 l8 -14 l8 14 M8 -80 l8 -14 l8 14" fill="'+(o.b||'#facc15')+'"/></g>'}
  function box(x,y,s,o){o=o||{};var k=st(o.k),a=o.a||'#b91c1c',b=o.b||'#fbbf24';
    return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M-70 -20 l70 22 l70 -22 v-70 l-70 -22 l-70 22z" fill="'+a+'"'+k+'/>'+
      '<path d="M-70 -90 l70 22 l70 -22" fill="none" stroke="'+b+'" stroke-width="4"/><path d="M0 -68 v70" stroke="'+b+'" stroke-width="4"/>'+
      '<rect x="-60" y="-66" width="52" height="32" rx="4" fill="#fff7ed" transform="skewY(17)" />'+
      '<text x="-34" y="-53" font-size="10" font-weight="700" fill="'+a+'" text-anchor="middle" transform="skewY(17)" font-family="system-ui,sans-serif">BÁNH</text>'+
      '<text x="-34" y="-40" font-size="10" font-weight="700" fill="'+a+'" text-anchor="middle" transform="skewY(17)" font-family="system-ui,sans-serif">PÍA</text>'+
      '<path d="M-14 -96 q14 -26 28 0 q-14 8 -28 0z" fill="'+b+'"/></g>'}
  function cat(x,y,s,o){o=o||{};var k=st(o.k),a=o.a||'#fb923c';
    return '<g transform="translate('+x+' '+y+') scale('+s+')"><ellipse cx="0" cy="-34" rx="46" ry="36" fill="'+a+'"'+k+'/>'+
      '<path d="M40 -30 q40 -10 30 -50" stroke="'+a+'" stroke-width="12" fill="none" stroke-linecap="round"/>'+
      '<circle cx="-8" cy="-88" r="34" fill="'+a+'"'+k+'/><path d="M-38 -104 l6 -30 l20 18z M22 -104 l-6 -30 l-20 18z" fill="'+a+'"'+k+'/>'+
      '<circle cx="-20" cy="-92" r="5" fill="#111"/><circle cx="4" cy="-92" r="5" fill="#111"/><path d="M-14 -78 q6 6 12 0" stroke="#111" stroke-width="2.5" fill="none"/>'+
      '<path d="M-40 -82 h-20 M-40 -76 h-18 M24 -82 h20 M24 -76 h18" stroke="#111" stroke-width="2"/></g>'}
  function balloons(w,h,pal){var s='',cols=[pal[0],pal[1],pal[2]||pal[0]];for(var i=0;i<5;i++){var x=w*(.1+.2*i),y=h*(.18+.08*(i%2));s+='<line x1="'+x+'" y1="'+(y+26)+'" x2="'+(x+6)+'" y2="'+(y+80)+'" stroke="#888" stroke-width="2"/><ellipse cx="'+x+'" cy="'+y+'" rx="20" ry="26" fill="'+cols[i%3]+'"/>'}return s}
  function mai(x,y,s,col){var p='';for(var i=0;i<6;i++){var a=i*1.05,px=x+Math.cos(a)*60*s,py=y+Math.sin(a)*30*s-40*s;p+=flower(px,py,8*s,col)}return '<path d="M'+x+' '+y+' q'+(30*s)+' '+(-50*s)+' '+(80*s)+' '+(-70*s)+' M'+x+' '+y+' q'+(-20*s)+' '+(-40*s)+' '+(-70*s)+' '+(-60*s)+'" stroke="#5b3a29" stroke-width="'+(5*s)+'" fill="none"/>'+p}
  function flower(x,y,rr,col){var p='';for(var i=0;i<5;i++){var a=i*1.2566;p+=c(x+Math.cos(a)*rr,y+Math.sin(a)*rr,rr*.7,col)}return p+c(x,y,rr*.45,'#b45309')}
  return {r:r,c:c,t:t,person:person,cake:cake,dino:dino,box:box,cat:cat,balloons:balloons,mai:mai,flower:flower};
})();
