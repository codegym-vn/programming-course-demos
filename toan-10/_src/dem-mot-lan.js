/*{"title":"Đếm ba tập hợp: mỗi miền đúng một lần","height":540,"out":72}*/
// s: hệ số -1, 0, 1 của bảy số hạng; bit 1 = A, 2 = B, 4 = C
const T=[[1,'A'],[2,'B'],[4,'C'],[3,'A ∩ B'],[6,'B ∩ C'],[5,'C ∩ A'],[7,'A ∩ B ∩ C']],s=T.map(()=>0);
(Q.get('s')||'').split(',').forEach((v,j)=>{if(j<7&&v)s[j]=clamp(+v,-1,1)});
const bs=T.map((t,j)=>{const b=button('',()=>{s[j]=s[j]===0?1:s[j]===1?-1:0;upd()});b.style.cssText='flex:1 0 30%;padding:5px 4px;white-space:nowrap';return b});
const lai=button('Xoá hết',()=>{s.fill(0);upd()});lai.style.flex='1 0 30%';
const dem=r=>T.reduce((a,t,j)=>a+((r&t[0])===t[0]?s[j]:0),0);
const ten={1:'chỉ thuộc A',2:'chỉ thuộc B',4:'chỉ thuộc C',3:'chỉ thuộc A và B',6:'chỉ thuộc B và C',5:'chỉ thuộc C và A',7:'chung của cả ba'};
function upd(){T.forEach((t,j)=>{const v=s[j],b=bs[j];b.innerHTML=`${v?`<b>${v>0?'+':M}</b> `:''}n(${t[1]})`;b.setAttribute('aria-label',`n(${t[1]}): ${v>0?'cộng':v<0?'trừ':'chưa dùng'}`);b.style.background=v>0?'#dbe7ff':v<0?'#fde3e3':'#fff';b.style.borderColor=v>0?C.blue:v<0?C.red:'#aeb8c7'});
  const bad=[7,3,6,5,1,2,4].filter(r=>dem(r)!==1),n=s.filter(v=>v).length;
  if(!n)say('<p>Số trong mỗi miền là số lần miền đó được đếm. <b>Làm cho mọi miền được đếm đúng 1 lần.</b></p><p>Bấm một ô: lần đầu là cộng, lần hai là trừ, lần ba là bỏ.</p>');
  else if(!bad.length)say('<p><span class="ok">Mỗi miền được đếm đúng 1 lần.</span> Đó chính là n(A ∪ B ∪ C).</p><p>Cộng ba tập, trừ ba phần chung đôi một, rồi cộng lại phần chung của cả ba.</p>');
  else{const r=bad.find(x=>dem(x)>1)||bad.find(x=>dem(x)<0)||bad[0],d=dem(r);say(`<p>Miền ${ten[r]} ${d>1?`đang được đếm <b>${d} lần</b>, thừa ${d-1} lần`:d===0?'<b>chưa được đếm</b> lần nào':`bị trừ quá tay, còn <b>${neg(d)}</b>`}.</p><p>Cần ${d>1?'trừ bớt':'cộng thêm'} số hạng nào để sửa mà ít làm hỏng miền khác?</p>`)}
  redraw()}
start((W,H)=>{const r=Math.min((H-6)/2.95,W/3.2),gx=W/2,gy=3+1.62*r,e=.62*r,u=[[-Math.sqrt(3)/2,-.5],[Math.sqrt(3)/2,-.5],[0,1]],col=[C.blue,C.org,C.vio];
  const cy=gy-.31*r,at=(v,t)=>[gx+v[0]*t,cy+v[1]*t];
  u.forEach((v,k)=>{const p=at(v,e);circ(p[0],p[1],r,{f:col[k],fo:.1,c:col[k],w:2.2})});
  u.forEach((v,k)=>{const p=k<2?[gx+v[0]*(e+r*.86)+(k?1:-1)*10,cy+v[1]*e-r*.78]:[gx+r*.86+8,cy+e+r*.72];txt(p[0],p[1],'ABC'[k],{s:20,c:col[k],w:700})});
  const ve=(p,b)=>{const d=dem(b),ok=d===1;svg+=`<circle cx="${p[0]}" cy="${p[1]}" r="17" fill="${ok?C.green:'#fff'}" stroke="${ok?C.green:d===0?C.line:C.red}" stroke-width="2.5"/><text x="${p[0]}" y="${p[1]+1}" text-anchor="middle" dominant-baseline="central" font-size="17" font-weight="700" fill="${ok?'#fff':d===0?C.mut:C.red}">${neg(d)}</text>`};
  u.forEach((v,k)=>{ve(at(v,1.12*r),1<<k);ve(at(v,-.76*r),7-(1<<k))});ve([gx,cy],7)});upd();
