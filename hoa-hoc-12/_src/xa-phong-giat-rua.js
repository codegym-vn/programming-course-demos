/*{"title":"Xà phòng kéo vết dầu ra khỏi vải","height":470,"out":52,"label":"Phân tử xà phòng cắm đuôi vào vết dầu, chia nhỏ vết dầu rồi kéo vào nước"}*/
const S=['<p><b>1. Làm ướt.</b> Xà phòng tan vào nước, làm giảm sức căng bề mặt nên vải dễ thấm ướt.</p>','<p><b>2. Cắm đuôi.</b> Đuôi kị nước đi vào vết dầu, đầu ưa nước ở lại phía nước.</p>','<p><b>3. Chia nhỏ.</b> Khi vò, vết dầu tách thành hạt nhỏ, bọc kín bởi các đầu ưa nước. Các hạt cùng mang điện âm ở ngoài nên đẩy nhau.</p>','<p><b>4. Cuốn trôi.</b> Các hạt dầu phân tán vào nước và bị rửa trôi. Vải sạch.</p>'];
let k=0,t=0,f=[0,0,0];const R=rng(11),N=33,M=Array.from({length:N},(_,i)=>({i,hx:R(),hy:R(),ha:R()*TAU,x:null}));
const bk=button('Quay lại',()=>set(k-1)),nx=button('Bước tiếp',()=>set(k===3?0:k+1),true);
function set(v){k=v;say(S[k]);bk.disabled=!k;nx.textContent=k===3?'Xem lại':'Bước tiếp'}set(0);
start((W,H,dt,ui)=>{t+=dt;const fy=H*.86,cx=W/2,rx=Math.min(W*.27,150*U+20),ry=Math.min(H*.22,70*U),s=1-Math.exp(-ui*2.6);
 const tgt=[k>=2?1:0,k>=3?1:0];f[0]+=(tgt[0]-f[0])*s;f[1]+=(tgt[1]-f[1])*s*.6;
 box(0,0,W,fy+2,[8,8,0,0],'#e3f1fd');box(0,fy,W,H-fy,[0,0,8,8],'#f8d3e6');
 const L=Math.max(15,19*U),hr=Math.max(4.5,5.5*U),dr=Math.min(W*.075,H*.12);
 const D=[0,1,2].map(i=>({x:lerp(cx+(i-1)*rx*.55,cx+(i-1)*W*.3+(f[1]*W*.04),f[0])+Math.sin(t*.8+i*2)*5*f[0],y:lerp(fy,H*(.5-.06*(i%2))-f[1]*H*(.08),f[0])+Math.cos(t*.9+i)*4*f[0],r:dr*[1,1.15,.9][i]}));
 // vết dầu trên vải co lại khi các hạt tách ra
 const a=1-f[0];if(a>.03){g.beginPath();g.ellipse(cx,fy,rx*Math.sqrt(a),ry*a,0,Math.PI,TAU);g.fillStyle='#8a4b12';g.fill()}
 if(f[0]>.05)D.forEach(d=>{g.save();g.beginPath();g.rect(0,0,W,fy);g.clip();ball(d.x,d.y,d.r*Math.min(1,f[0]*1.4),'#8a4b12','','','#6d3a0c');g.restore()});
 M.forEach(m=>{let x,y,an; // an: hướng từ đầu ưa nước tới đuôi
  if(k===0){x=W*.04+m.hx*W*.92+Math.sin(t*.7+m.i)*8;y=H*.06+m.hy*(fy-ry-H*.14)+Math.cos(t*.6+m.i*2)*6;an=m.ha+Math.sin(t*.5+m.i)*.5}
  else if(k===1){const q=Math.PI*(1+(m.i+.5)/N),nx=Math.cos(q)/rx,ny=Math.sin(q)/ry,l=Math.hypot(nx,ny);x=cx+rx*Math.cos(q)+nx/l*hr*1.4;y=fy+ry*Math.sin(q)+ny/l*hr*1.4;an=Math.atan2(-ny,-nx)}
  else{const d=D[m.i%3],q=TAU*Math.floor(m.i/3)/11+t*.12;x=d.x+Math.cos(q)*(d.r+hr*1.3);y=d.y+Math.sin(q)*(d.r+hr*1.3);an=q+Math.PI}
  if(m.x===null)Object.assign(m,{x,y,an});const e=1-Math.exp(-ui*(k<2?2.2:4.5));m.x+=(x-m.x)*e;m.y+=(y-m.y)*e;m.an+=Math.atan2(Math.sin(an-m.an),Math.cos(an-m.an))*e;
  const tx=m.x+Math.cos(m.an)*L,ty=m.y+Math.sin(m.an)*L;line([[m.x,m.y],[tx,ty]],k?'#f0a94e':'#b45309',2.6);ball(m.x,m.y,hr,K.blue,'','','#1e40af')});
 T(k<3?'vải':'vải đã sạch',W-12,(fy+H)/2,{a:'right',s:14,w:600,c:'#831843'});if(k<2)T('vết dầu',cx,fy-ry*.38,{w:700,s:15,c:'#fff'});
 const ly=(fy+H)/2;ball(16,ly,hr,K.blue,'','','#1e40af');const w=T('đầu ưa nước',26,ly,{a:'left',s:13});line([[38+w,ly],[38+w+16,ly]],'#b45309',2.6);T('đuôi kị nước',60+w,ly,{a:'left',s:13})
});
