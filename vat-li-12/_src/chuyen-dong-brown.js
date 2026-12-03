/*{"title":"Chuyển động Brown trong không khí","height":560,"out":62,"label":"Hạt khói trong thị trường kính hiển vi để lại đường đi gấp khúc; có thể hiện các phân tử khí va vào nó"}*/
// Phân tử là chất điểm khối lượng 1, hạt khói là đĩa khối lượng M, va chạm đàn hồi. ?hien=1 ; T (K) ; co=0..2 ; chay=giây chạy trước
const CO=[[8,5,'nhỏ'],[14,14,'vừa'],[25,70,'lớn']];let T0=+(Q.get('T')||300),co=+(Q.get('co')||1),hien=+(Q.get('hien')||0),P=[],B=null,vet=[],tt=0,J=[0,0],A0=0,chay=+(Q.get('chay')||36),cuoi='';
const rd=rng(Math.floor(Math.random()*1e6)+3),gau=()=>Math.sqrt(-2*Math.log(rd()+1e-9))*Math.cos(TAU*rd()),vt=()=>190*Math.sqrt(T0/300);
const sh=seg('Phân tử khí',[[0,'Ẩn'],[1,'Hiện']],hien,v=>{hien=v;cuoi='hien'}),sc=seg('Hạt khói',CO.map((c,i)=>[i,c[2]]),co,v=>{co=v;vet=[];cuoi='co'}),rT=range('Nhiệt độ',200,700,50,T0,v=>v+' K',v=>{const k=Math.sqrt(v/T0);for(const p of P){p.u*=k;p.v*=k}T0=v;vet=[];cuoi='T'});rT.closest('.f').style.flex='1 1 180px';
function xep(W,H){P=Array.from({length:Math.round(W*H/400)},()=>({x:rd()*W,y:rd()*H,u:gau()*vt(),v:gau()*vt()}));B={x:W/2,y:H/2,u:0,v:0};vet=[[W/2,H/2]]}
function buoc(W,H,h){const[R,M]=CO[co],s=vt();for(const p of P){p.x+=p.u*h;p.y+=p.v*h;
    // phân tử ra khỏi khung được thay bằng phân tử mới đi vào từ thành, đúng phân bố theo nhiệt độ
    if(p.x<0||p.x>W){const q=s*Math.sqrt(-2*Math.log(rd()+1e-9));p.u=p.x<0?q:-q;p.v=gau()*s;p.x=clamp(p.x,0,W)}if(p.y<0||p.y>H){const q=s*Math.sqrt(-2*Math.log(rd()+1e-9));p.v=p.y<0?q:-q;p.u=gau()*s;p.y=clamp(p.y,0,H)}
    const dx=p.x-B.x,dy=p.y-B.y,d=dx*dx+dy*dy;if(d<R*R){const r=Math.sqrt(d)||1,nx=dx/r,ny=dy/r,w=(p.u-B.u)*nx+(p.v-B.v)*ny;if(w<0){const j=-2*w*M/(M+1);p.u+=j*nx;p.v+=j*ny;B.u-=j*nx/M;B.v-=j*ny/M;J[0]-=j*nx;J[1]-=j*ny}p.x=B.x+nx*R;p.y=B.y+ny*R}}
  B.x+=B.u*h;B.y+=B.v*h;const m=R+14;if(B.x<m||B.x>W-m){B.u=B.x<m?Math.abs(B.u):-Math.abs(B.u);B.x=clamp(B.x,m,W-m)}if(B.y<m||B.y>H-m){B.v=B.y<m?Math.abs(B.v):-Math.abs(B.v);B.y=clamp(B.y,m,H-m)}
  const k=Math.exp(-h/.16);J[0]*=k;J[1]*=k;tt+=h;if(tt>.6){tt-=.6;vet.push([B.x,B.y]);if(vet.length>110)vet.shift()}}
start((W,H,dt)=>{if(Math.abs(W*H-A0)>400||!B){A0=W*H;xep(W,H);for(let i=0;i<chay*60;i++)buoc(W,H,1/60)}
  if(dt)for(let i=0;i<2;i++)buoc(W,H,dt/2);const R=CO[co][0];
  box(0,0,W,H,12,'#0f1c33');g.save();g.beginPath();g.roundRect(0,0,W,H,12);g.clip();
  if(hien){g.fillStyle='#8ec5ff';for(const p of P){g.beginPath();g.arc(p.x,p.y,2,0,TAU);g.fill()}}
  line([...vet,[B.x,B.y]],hien?'rgba(253,224,71,.75)':'#fde047',1.8);for(const v of vet){g.beginPath();g.arc(v[0],v[1],2.2,0,TAU);g.fillStyle='#fde047';g.fill()}
  const q=g.createRadialGradient(B.x-R*.3,B.y-R*.3,R*.1,B.x,B.y,R);q.addColorStop(0,'#fff7ed');q.addColorStop(1,'#d6b48a');g.beginPath();g.arc(B.x,B.y,R,0,TAU);g.fillStyle=q;g.fill();
  const j=Math.hypot(...J);if(hien&&j>60){const l=Math.min(52,j*.035),x=B.x+J[0]/j*R,y=B.y+J[1]/j*R;arrow(x,y,x+J[0]/j*(l+8),y+J[1]/j*(l+8),'#f87171',3.2)}
  T('hạt khói',clamp(B.x,40,W-40),B.y>H-R-34?B.y-R-14:B.y+R+15,{s:14,min:13,w:650,c:'#fff',halo:'#0f1c33'});if(hien)T('→ lực đẩy tổng hợp',W-10,18,{s:14,min:12,a:'right',w:650,c:'#fca5a5',halo:'#0f1c33'});g.restore();
  say(`<p>${!hien?(cuoi==='T'||cuoi==='co'?'Đường đi của hạt khói đã thay đổi. Hiện phân tử khí để tìm nguyên nhân.':'Đường vàng nối vị trí của hạt khói sau mỗi 0,6 giây. Vì sao nó cứ đổi hướng? <b>Hiện phân tử khí</b> để kiểm tra dự đoán.'):cuoi==='T'?'Nhiệt độ càng cao, phân tử chuyển động càng nhanh và va càng mạnh, nên hạt khói <b>chuyển động càng nhanh</b>.':cuoi==='co'?(co===2?'Hạt lớn bị va từ mọi phía nhiều hơn nên các cú va gần như cân bằng, lại nặng hơn: nó <b>chuyển động rất chậm</b>.':co===0?'Hạt nhỏ nhẹ và ít bị va nên các cú va dễ lệch về một phía: nó <b>đổi hướng rất mạnh</b>.':'So sánh đường đi với hạt nhỏ và hạt lớn.'):'Phân tử khí va vào hạt khói từ mọi phía nhưng <b>không cân bằng</b>, nên lực tổng hợp luôn đổi hướng và đường đi gấp khúc. Phân tử được vẽ to hơn thật.'}</p>`)
});
