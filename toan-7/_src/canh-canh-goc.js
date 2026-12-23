/*{"title":"Hai cạnh và một góc: vẽ được mấy tam giác?","height":500,"out":72}*/
// AB = 5, AC = 4, góc B = 40 độ (không xen giữa) hoặc góc A = 70 độ (xen giữa)
const rd=Math.PI/180,A0=[5*Math.cos(40*rd),5*Math.sin(40*rd)],h0=Math.asin(A0[1]/4)/rd,HIT=[180-h0,h0];let mode=Q.get('m')||'ko',u=+(Q.get('u')??90),got=new Set;
const sg=seg('Biết AB = 5 cm, AC = 4 cm và',[['ko','góc B = 40°'],['xen','góc A = 70°']],mode,v=>{mode=v;got.clear();u=90;ru.put(u);upd()});
const ru=range('Xoay cạnh AC',20,138,u,v=>{u=v;upd()},()=>'quanh điểm A');
// u: góc tia AC quay xuống kể từ phương ngang bên phải; tia AB ứng với 140 độ, nên góc A = |140 - u|
const near=()=>mode==='ko'?HIT.findIndex(a=>Math.abs(a-u)<1.8):Math.abs(u-70)<1.8?0:-1,angA=v=>Math.abs(140-v),BC=v=>Math.sqrt(41-40*Math.cos(angA(v)*rd));
function upd(){const n=near(),v=mode==='ko'?HIT[n]:70;if(n>=0)got.add(n);
  say(mode==='ko'?(got.size===2&&n>=0?`<p><span class="no">Vẽ được hai tam giác khác nhau!</span> Cùng AB, AC và góc B, nhưng BC ≈ ${vn(BC(HIT[0]),1)} cm hoặc BC ≈ ${vn(BC(HIT[1]),1)} cm.</p><p>Góc B không xen giữa AB và AC nên chưa đủ để kết luận bằng nhau.</p>`
    :n>=0?`<p><span class="ok">C đã nằm trên tia Bx:</span> được một tam giác ABC với BC ≈ ${vn(BC(v),1)} cm.</p><p><b>Còn vị trí nào khác của C không? Em xoay tiếp để tìm.</b></p>`
    :`<p>AC phải dài đúng 4 cm và C phải nằm trên tia Bx.</p><p><b>Xoay cạnh AC để C chạm tia Bx. Em đoán xem có mấy vị trí như vậy?</b></p>`)
   :n>=0?`<p><span class="ok">Góc A = 70°: chỉ có một vị trí,</span> khi đó BC ≈ ${vn(BC(70),1)} cm.</p><p>Góc A xen giữa AB và AC nên tam giác đã được xác định.</p>`
   :`<p>Góc A đang là ${vn(angA(u),0)}°. <b>Xoay cạnh AC để góc A bằng 70°.</b></p><p>Em đếm xem có mấy vị trí như vậy.</p>`);redraw()}
start((W,H)=>{const s=Math.min((W-56)/7,(H-66)/4.02),bx=(W-7*s)/2+8,by=32+3.214*s+(H-66-4.02*s)/2,T=p=>[bx+p[0]*s,by-p[1]*s],n=near(),ko=mode==='ko',uu=n<0?u:ko?HIT[n]:70,Cv=v=>[A0[0]+4*Math.cos(v*rd),A0[1]-4*Math.sin(v*rd)],a=T(A0),b=T([0,0]),c=T(Cv(uu));
  svg+=`<clipPath id="kk"><rect x="-4" y="0" width="${W+8}" height="${H}"/></clipPath>`;
  if(ko){ln(...b,W-12,by,C.mut,2);txt(W-10,by+15,'x',{i:1,a:'end'});for(const g of got)if(g!==n){const q=T(Cv(HIT[g]));poly([a,b,q],{f:C.org,fo:.14,c:C.org,d:'6 4',w:2});txt(q[0],q[1]+17,g?'C_2':'C_1',{c:C.org})}}
  svg+=`<g clip-path="url(#kk)"><path d="M${T(Cv(20))}A${4*s} ${4*s} 0 0 1 ${T(Cv(138))}" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3 5"/></g>`;
  if(n>=0)poly([a,b,c],{f:C.blue,fo:.16,c:C.blue,w:3});else{ln(...a,...b,C.ink,3);ln(...a,...c,C.blue,3)}
  if(ko)angle([W,by],b,a,{r:26,t:'40°'});else angle(b,a,c,{r:24,t:Math.round(angA(uu))+'°'});
  const md=(p,q,t,o,e)=>txt((p[0]+q[0])/2+o,(p[1]+q[1])/2+e,t,{s:14,c:C.mut});md(a,b,'5 cm',-26,-8);md(a,c,'4 cm',uu>100?-2:26,uu>100?-18:-6);
  txt(a[0],a[1]-16,'A',{s:17});txt(b[0]-14,b[1]+6,'B',{s:17});dot(...a);dot(...b);txt(c[0]+(n>=0?0:16),c[1]+(n>=0?17:8),ko&&n>=0?(n?'C_2':'C_1'):'C',{s:17,c:C.blue});
  grip(...c,(x,y)=>{u=clamp(Math.atan2(y-a[1],x-a[0])/rd,20,138);ru.put(u);upd()})});upd();
