/*{"title":"Gương conic: đặt nguồn sáng ở đâu?","height":500,"out":52}*/
let m=Q.get('m')==='elip'?'elip':'parabol',s={elip:0,parabol:3.25},found={};
const sg=seg('Gương',[['parabol','Parabol'],['elip','Elip']],m,v=>{m=v;dat()});
const rs=range('Vị trí nguồn',0,1,0,v=>{s[m]=v;upd()},vn,.25);
function dat(){const[a,b]=m==='elip'?[-4.5,4.5]:[1,3.5];rs.min=a;rs.max=b;rs.put(s[m]);upd()}
// elip x²/25 + y²/16 = 1 (c = 3); parabol y² = 8x (tiêu điểm x = 2)
function upd(){const v=s[m];let t;
  if(m==='elip')t=Math.abs(v)===3?`<span class="ok">Mọi tia gặp nhau tại một điểm.</span> Nguồn đang ở một tiêu điểm, tia phản xạ dồn về tiêu điểm kia.</p><p>${found.e?'Hai vị trí như vậy chính là hai tiêu điểm của elip.':'Còn một vị trí nữa của nguồn cũng cho kết quả này. Em tìm thử.'}`
    :`Các tia phản xạ không gặp nhau tại một điểm.</p><p><b>Kéo nguồn sáng tới chỗ làm mọi tia dồn về một điểm.</b>`;
  else t=v===2?'<span class="ok">Chùm tia song song.</span> Nguồn đang ở đúng tiêu điểm của parabol.</p><p>Đảo chiều các tia: chùm song song chiếu tới sẽ dồn về tiêu điểm.':`${v>2?'Nguồn xa gương quá: các tia chụm lại, cắt nhau rồi loe ra.':'Nguồn gần gương quá: chùm tia loe rộng.'}</p><p><b>Kéo nguồn sáng để chùm tia ra song song với trục.</b>`;
  if(m==='elip'&&Math.abs(v)===3){found[v]=1;if(found[3]&&found[-3]&&!found.e){found.e=1;return upd()}}
  say(`<p>${t}</p>`);redraw()}
const px2=(d,n)=>{const L=Math.hypot(...n),u=[n[0]/L,n[1]/L],k=2*(d[0]*u[0]+d[1]*u[1]);return[d[0]-k*u[0],d[1]-k*u[1]]};
// giao điểm tiếp theo của tia từ p theo hướng d với elip
const gE=(p,d)=>{const A=d[0]**2/25+d[1]**2/16,B=2*(p[0]*d[0]/25+p[1]*d[1]/16),c=p[0]**2/25+p[1]**2/16-1,t=(-B+Math.sqrt(Math.max(0,B*B-4*A*c)))/(2*A);return[p[0]+t*d[0],p[1]+t*d[1]]};
function tia(){const v=s[m],R=[];
  if(m==='elip')for(let i=0;i<14;i++){const t=(i+.5)/14*2*Math.PI,d=[Math.cos(t),Math.sin(t)],p=gE([v,0],d),r=px2(d,[p[0]/25,p[1]/16]);R.push([p,gE(p,r),r])}
  else for(let i=-5;i<=5;i++){if(!i)continue;const y=i*1.08,p=[y*y/8,y],d=[p[0]-v,y],r=px2(d,[-8,2*y]);R.push([p,[p[0]+r[0]*40/Math.hypot(...r),p[1]+r[1]*40/Math.hypot(...r)],r])}return R}
start((W,H)=>{const e=m==='elip',k=e?Math.min((W-16)/10.2,(H-12)/8.2):Math.min((W-16)/14,(H-12)/12.4),ox=e?W/2:(W-14*k)/2+6,oy=H/2,X=a=>ox+a*k,Y=a=>oy-a*k,v=s[m];
  ln(e?X(-5.1):X(0),oy,e?X(5.1):W-6,oy,'#c3ccda',1.5,'6 5');
  svg+=`<clipPath id="kg"><rect x="0" y="0" width="${W}" height="${H}"/></clipPath><g clip-path="url(#kg)">`;
  for(const[p,q]of tia()){ln(X(v),oy,X(p[0]),Y(p[1]),'#e0a03a',1.8);ln(X(p[0]),Y(p[1]),X(q[0]),Y(q[1]),C.blue,1.8);
    const t=e?.45:.1,a=[X(p[0]+(q[0]-p[0])*t),Y(p[1]+(q[1]-p[1])*t)],b=[X(p[0]+(q[0]-p[0])*(t+.01)),Y(p[1]+(q[1]-p[1])*(t+.01))],g=Math.atan2(b[1]-a[1],b[0]-a[0]);
    svg+=`<path d="M${a[0]+5*Math.cos(g)} ${a[1]+5*Math.sin(g)}L${a[0]+6*Math.cos(g+2.5)} ${a[1]+6*Math.sin(g+2.5)}L${a[0]+6*Math.cos(g-2.5)} ${a[1]+6*Math.sin(g-2.5)}Z" fill="${C.blue}"/>`}
  svg+='</g>';
  if(e)svg+=`<ellipse cx="${ox}" cy="${oy}" rx="${5*k}" ry="${4*k}" fill="none" stroke="${C.ink}" stroke-width="3.5"/>`;
  else{const c=[];for(let y=-6;y<=6.01;y+=.25)c.push([X(y*y/8),Y(y)]);poly(c,{open:1,c:C.ink,w:4})}
  if(e&&Math.abs(v)===3){dot(X(-v),oy,C.green,7);txt(X(-v),oy+21,'tiêu điểm',{s:13.5,c:C.green})}
  grip(X(v),oy,x=>{const[a,b]=[+rs.min,+rs.max];s[m]=clamp(Math.round((x-ox)/k*4)/4,a,b);rs.put(s[m]);upd()},C.red)});dat();
