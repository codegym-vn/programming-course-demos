/*{"title":"Trả lại bi hay không: xác suất lượt sau có đổi?","height":520,"out":74,"ctl":52}*/
// Hộp 4 bi đỏ, 5 bi xanh. n[c] số lượt người thứ nhất được màu c (0 đỏ, 1 xanh); b[c] số lượt trong đó người thứ hai được bi xanh.
let back=Q.get('m')==='co',n,b,last,go=0;const bx=seg('Viên thứ nhất',[['co','Trả lại'],['ko','Giữ ngoài']],back?'co':'ko',v=>{back=v==='co';clear_()});
const pct=c=>n[c]?b[c]/n[c]:0;
function one(){const i=Math.floor(Math.random()*9);let j=Math.floor(Math.random()*(back?9:8));if(!back&&j>=i)j++;const c=i<4?0:1;n[c]++;if(j>=4)b[c]++;last=[i,j]}
function clear_(){cancelAnimationFrame(rafId);n=[0,0];b=[0,0];last=null;upd()}
button('Rút 1 lượt',()=>{cancelAnimationFrame(rafId);one();upd()});button('Rút 3 000 lượt',()=>{let k=0;anim(1800,t=>{const g=Math.round(3000*t);for(;k<g;k++)one();upd()})},true);button('Xoá',clear_);
function upd(){const N=n[0]+n[1],d=Math.abs(pct(0)-pct(1));
  say(!N?`<p>Hai người lần lượt rút 1 viên bi. Người thứ nhất rút xong thì <b>${back?'trả bi lại hộp':'giữ bi ở ngoài'}</b>.</p><p><b>Đoán xem:</b> biết người thứ nhất được bi đỏ, người thứ hai có dễ được bi xanh hơn không?</p>`
  :N<2000?`<p>Mới ${N} lượt nên hai tỉ lệ còn nhảy nhiều do may rủi.</p><p>Rút thêm vài nghìn lượt rồi hãy so sánh.</p>`
  :back?`<p>Hai tỉ lệ gần như bằng nhau, quanh 5/9 ≈ 55,6%.</p><p>Hộp luôn có đủ 9 viên nên màu viên thứ nhất không ảnh hưởng gì: hai biến cố <b>độc lập</b>.</p>`
  :`<p>Hai tỉ lệ khác hẳn nhau: quanh 5/8 = 62,5% và 4/8 = 50%.</p><p>Màu viên thứ nhất làm đổi số bi còn lại trong hộp: hai biến cố <b>không độc lập</b>.</p>`);redraw()}
start((W,H)=>{if(!n)return;const m=W<480,r=Math.min(m?14:17,(W-40)/24),gx=r*2+5,x0=W/2-4.5*gx+gx/2,y0=r+20;poly([[x0-r-8,y0-r-8],[x0+8*gx+r+8,y0-r-8],[x0+8*gx+r+8,y0+r+8],[x0-r-8,y0+r+8]],{f:'#f8fafc',c:C.line});
  for(let i=0;i<9;i++){const x=x0+i*gx,red=i<4,out=last&&!back&&last[0]===i;circ(x,y0,r,{f:red?'#dc2626':'#2563eb',fo:out?.12:1,c:red?C.red:C.blue,d:out?'4 3':'',w:1.5});svg+=`<text x="${x}" y="${y0}" fill="${out?C.mut:'#fff'}" font-size="13" font-weight="700" text-anchor="middle" dominant-baseline="central">${red?'Đ':'X'}</text>`}
  if(last){const[i,j]=last,t=(k,s,o)=>txt(x0+k*gx+o,y0+r+21,s,{s:13,c:C.ink});if(i===j)t(i,'thứ 1 và 2',0);else{t(i,m?'1':'thứ 1',0);t(j,m?'2':'thứ 2',0)}}
  const L=m?4:8,R=W-(m?58:84),top=y0+r+46,h=(H-top-24)/2;txt(L,top,'Tỉ lệ người thứ hai được bi xanh',{s:14,c:C.mut,a:'start',w:500});
  [0,1].forEach(c=>{const y=top+14+c*h,hb=Math.min(30,h-30),yb=y+25,w=R-L;txt(L,y+11,`Khi người thứ nhất được bi ${c?'xanh':'đỏ'}`,{s:15,c:c?C.blue:C.red,a:'start'});if(n[c])txt(W-2,y+11,`${b[c]} / ${n[c]}`,{s:13,c:C.mut,a:'end',w:500});
    poly([[L,yb],[R,yb],[R,yb+hb],[L,yb+hb]],{f:'#f1f5f9',c:C.line,w:1.2});if(n[c])poly([[L,yb],[L+w*pct(c),yb],[L+w*pct(c),yb+hb],[L,yb+hb]],{f:'#2563eb',fo:.75,c:C.blue,w:1.2});ln(L+w/2,yb-3,L+w/2,yb+hb+3,C.mut,1.3,'3 3');
    txt(R+8,yb+hb/2,n[c]?vn(pct(c)*100,1)+'%':'?',{s:m?14:17,a:'start'})});txt(L+(R-L)/2,top+14+h+25+Math.min(30,h-30)+13,'50%',{s:12,c:C.mut,w:500})});
clear_();if(Q.get('n')){for(let i=0;i<+Q.get('n');i++)one();upd()}
