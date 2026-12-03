/*{"title":"Lắp phân tử","height":580,"out":66,"label":"Các quả cầu nguyên tử được ghép thành phân tử, bên dưới là phép cộng khối lượng"}*/
// ?n=HHO (dãy kí hiệu, L là Cl) ; tt= thử thách số mấy
const NT={H:[1,'#ffffff',.66,'#1f2937'],C:[12,'#4b5563',1,'#fff'],N:[14,'#2563eb',.95,'#fff'],O:[16,'#dc2626',.93,'#fff'],Cl:[35.5,'#16a34a',1.12,'#fff']},TEN={H:'hydrogen',C:'carbon',N:'nitrogen',O:'oxygen',Cl:'chlorine'};
// Phân tử: [công thức, tên, các nguyên tử [kí hiệu, x, y, lớp vẽ]]; đơn vị: bán kính nguyên tử carbon. Góc gần đúng với phân tử thật.
const PT={H2:['H₂','khí hydrogen',[['H',-.45,0],['H',.45,0]]],O2:['O₂','khí oxygen',[['O',-.68,0],['O',.68,0]]],N2:['N₂','khí nitrogen',[['N',-.66,0],['N',.66,0]]],Cl2:['Cl₂','khí chlorine',[['Cl',-.88,0],['Cl',.88,0]]],O3:['O₃','khí ozone',[['O',0,-.42],['O',-1.2,.38],['O',1.2,.38]]],
 H2O1:['H₂O','nước',[['O',0,-.2],['H',-.9,.5,1],['H',.9,.5,1]]],C1O2:['CO₂','khí carbon dioxide',[['C',0,0],['O',-1.35,0,-1],['O',1.35,0,-1]]],C1O1:['CO','khí carbon monoxide',[['C',-.68,0],['O',.68,0]]],C1H4:['CH₄','khí methane',[['C',0,0],['H',0,-1.28,-1],['H',-1.18,.38,1],['H',1.18,.38,1],['H',.06,1.02,2]]],H3N1:['NH₃','khí ammonia',[['N',0,-.25],['H',-1.1,.25,1],['H',1.1,.25,1],['H',.05,.75,2]]],Cl1H1:['HCl','khí hydrogen chloride',[['H',-.88,0,1],['Cl',.32,0]]],H2O2:['H₂O₂','hydrogen peroxide (oxy già)',[['O',-.68,.1],['O',.68,-.1],['H',-1.15,-.7,1],['H',1.15,.7,1]]]};
const TT=[['phân tử nước','H2O1'],['phân tử đơn chất nặng 28 amu','N2'],['phân tử hợp chất nặng 44 amu','C1O2'],['phân tử methane: 1 nguyên tử carbon liên kết với 4 nguyên tử hydrogen','C1H4'],['phân tử hợp chất nặng 17 amu','H3N1'],['phân tử đơn chất gồm 3 nguyên tử, nặng 48 amu','O3'],['phân tử hợp chất nặng 28 amu','C1O1']];
let A=[],it=+(Q.get('tt')||0),t=0,id=0;const MAX=6;
const khoa=()=>{const d={};A.forEach(a=>d[a.k]=(d[a.k]||0)+1);return Object.keys(d).sort().map(k=>k+d[k]).join('')},nhan=()=>PT[khoa()]||null;
const w0=document.createElement('div');w0.className='seg';const NB=Object.keys(NT).map(k=>{const b=document.createElement('button');b.type='button';b.textContent='+ '+k;b.style.cssText='font-weight:650;padding:4px 9px;min-width:52px';b.setAttribute('aria-label','Thêm nguyên tử '+TEN[k]);b.onclick=()=>them(k);w0.append(b);return b});field('Thêm nguyên tử',w0);
const bb=button('Bớt',()=>{A.pop();dat()}),bl=button('Làm lại',()=>{A=[];dat()}),bt=button('Thử thách khác',()=>{it=(it+1)%TT.length;A=[];dat()});
function them(k){if(A.length<MAX){A.push({k,x:(A.length%2?1:-1)*3,y:2.2,id:id++,z:0});dat()}}
// đặt đích đến: đúng phân tử thì ghép lại, không thì xếp rời thành hàng
function dat(){const m=nhan();if(m){const con=[...A];for(const[k,x,y,z]of m[2]){const i=con.findIndex(a=>a.k===k),a=con.splice(i,1)[0];a.tx=x;a.ty=y;a.z=z||0}}else{const n=A.length;A.forEach((a,i)=>{const c=n>3?3:n,r=Math.floor(i/3),h=r?n-3:c;a.tx=((i%3)-(h-1)/2)*2.5;a.ty=n>3?(r-.5)*2.4:0;a.z=0})}
  NB.forEach(b=>{b.disabled=A.length>=MAX;b.style.opacity=b.disabled?.35:1});bb.disabled=bl.disabled=!A.length}
for(const c of(Q.has('n')?Q.get('n'):'O'))them(c==='L'?'Cl':c);A.forEach(a=>{a.x=a.tx;a.y=a.ty});
const cau=(x,y,r,k)=>{const c=NT[k][1],q=g.createRadialGradient(x-r*.35,y-r*.4,r*.08,x,y,r);q.addColorStop(0,k==='H'?'#fff':V3.sh(c,.45));q.addColorStop(1,k==='H'?'#dfe4ec':c);ball(x,y,r,q,'','',k==='H'?'#64748b':'rgba(15,23,42,.55)');T(k,x,y,{s:r*.72/U,min:10,w:700,c:NT[k][3]})};
const sv1=x=>vn(x,x%1?1:0);
let hs=[];const cv=$('stage').firstElementChild;cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,h=hs.find(q=>Math.hypot(q.x-x,q.y-y)<q.r);if(h){A=A.filter(a=>a!==h.a);dat()}});
start((W,H,d)=>{const w=W>560,m=nhan(),n=A.length,bh=w?104:100,ah=H-bh,cx=W/2,cy=ah/2+(w?8:6),s=Math.min(W/8.4,ah/5.2,64);
  box(6,6,W-12,ah-8,12,m?'#f2fbf5':'#f8fafc',m?'#16a34a':'#cbd5e1',m?2:1.2);
  const f=Math.min(1,d*7);for(const a of A){a.x+=(a.tx-a.x)*f;a.y+=(a.ty-a.y)*f}
  hs=[];[...A].sort((a,b)=>a.z-b.z).forEach(a=>{const x=cx+a.x*s*(m?1.25:1),y=cy+a.y*s*(m?1.25:1),r=NT[a.k][2]*s*(m?1.25:.95);cau(x,y,r,a.k);hs.unshift({x,y,r,a})});
  if(!n)T('Thêm nguyên tử bằng các nút bên dưới',cx,cy,{s:15/U,c:K.mut});
  const loai=new Set(A.map(a=>a.k)).size,D={};A.forEach(a=>D[a.k]=(D[a.k]||0)+1);
  if(m){T(m[0],20,w?32:26,{s:(w?26:21)/U,a:'left',w:750,c:K.green});T(loai>1?'hợp chất':'đơn chất',W-20,w?32:26,{s:(w?19:16)/U,a:'right',w:700,c:loai>1?K.vio:K.org})}
  // cộng khối lượng từng bước
  let y=ah+16;T('Khối lượng (amu)',8,y,{s:13/U,a:'left',c:K.mut});const cw=Math.min(w?92:54,(W-16)/7),o=cw*.62;let tong=0;A.forEach((a,i)=>{const x=8+cw*i+o/2;tong+=NT[a.k][0];box(x-o/2,y+14,o,30,6,a.k==='H'?'#fff':NT[a.k][1],'#64748b',1.2);T(sv1(NT[a.k][0]),x,y+29,{s:(a.k==='Cl'&&!w?11:15)/U,min:11,w:700,c:NT[a.k][3]});T(i<n-1?'+':'=',x+cw/2,y+29,{s:17/U,w:700})});
  if(n){T(sv1(tong),8+cw*n+(w?14:4),y+29,{s:19/U,a:'left',w:800,c:K.blue});if(n>1)T(Object.keys(D).map(k=>(D[k]>1?D[k]+' · ':'')+sv1(NT[k][0])).join(' + ')+' = '+sv1(tong)+' amu',8,y+64,{s:15/U,a:'left',w:600})}
  const[de,kq]=TT[it],ok=khoa()===kq,nh=!n?'Chọn nguyên tử đầu tiên.':n===1?`Một nguyên tử ${TEN[A[0].k]}. Thêm nguyên tử để ghép thành phân tử.`:m?`${m[1][0].toUpperCase()+m[1].slice(1)}: ${loai>1?`có ${loai} nguyên tố nên là <b>hợp chất</b>`:`chỉ có một nguyên tố nên là <b>đơn chất</b>`}.`:n>=MAX?'Chưa ghép được. Chạm vào một nguyên tử để bỏ nó ra.':'Số nguyên tử này chưa ghép được thành phân tử quen thuộc. Thêm hoặc bớt thử.';
  say(`<p><b>Thử thách:</b> ghép ${de}. ${ok?'<span class="ok">Đạt.</span>':''}</p><p>${nh}</p>`)
},{noPause:true});
