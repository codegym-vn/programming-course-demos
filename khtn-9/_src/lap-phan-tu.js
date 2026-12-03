/*{"title":"Lắp phân tử từ C, H, O","height":560,"out":74,"label":"Mô hình phân tử đang lắp, mỗi chỗ còn thiếu liên kết có dấu cộng"}*/
// ?che-do=tu-do|alkane|cung-cong-thuc, ?nv=số thứ tự nhiệm vụ, ?m=tên phân tử dựng sẵn (xem MAU).
// Nguyên tử C, O nằm ở toạ độ chẵn, cách nhau 2 ô; H cách 1 ô nên không đụng nhau khi mạch phân nhánh.
const HT={C:4,O:2,H:1},DIR=[[0,-1],[0,1],[-1,0],[1,0]],sub=n=>n<2?'':(''+n).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]);
let A=[],B=[],cu='H',msg='',nv=+Q.get('nv')||0,found=[],view=null;
const at=(x,y)=>A.find(a=>a.x===x&&a.y===y),lk=(a,b)=>B.find(k=>k.a===a&&k.b===b||k.a===b&&k.b===a),thieu=a=>HT[a.e]-B.reduce((s,k)=>s+(k.a===a||k.b===a?k.n:0),0);
const ke=a=>B.filter(k=>k.a===a||k.b===a).map(k=>({o:k.a===a?k.b:k.a,n:k.n}));
const them=(e,x,y,tu,n=1)=>{const a={e,x,y,s:0};A.push(a);if(tu)B.push({a:tu,b:a,n});return a};
function reset(){A=[];B=[];msg='';const c=them('C',0,0);if(mode==='tu-do'){them('H',0,-1,c);them('H',-1,0,c)}info()}
// chỗ trống quanh a: {x,y} ô H, {X,Y} ô nặng
function cho(){const r=[];for(const a of A)if(a.e!=='H'&&thieu(a)>0)for(const[p,q]of DIR){const x=a.x+p,y=a.y+q,X=a.x+2*p,Y=a.y+2*q,b=at(X,Y);if(at(x,y)||b&&lk(a,b))continue;if(b&&thieu(b)<1&&cu!=='H')continue;if(b&&r.some(s=>s.x===x&&s.y===y))continue;
  if(!b&&Math.max(...A.map(t=>t.x),X)-Math.min(...A.map(t=>t.x),X)>9&&cu!=='H')continue;if(!b&&Math.max(...A.map(t=>t.y),Y)-Math.min(...A.map(t=>t.y),Y)>5&&cu!=='H')continue;r.push({x,y,X,Y,a,b})}return r}
function dat(s){msg='';if(cu==='H')them('H',s.x,s.y,s.a);else if(s.b)B.push({a:s.a,b:s.b,n:1});else them(cu,s.X,s.Y,s.a);info()}
function xoa(a){if(A.length<2)return;B=B.filter(k=>k.a!==a&&k.b!==a);A=A.filter(t=>t!==a);let best=[];const left=new Set(A);while(left.size){const q=[[...left][0]],g0=[];left.delete(q[0]);while(q.length){const t=q.pop();g0.push(t);for(const{o}of ke(t))if(left.delete(o))q.push(o)}const w=g=>g.reduce((s,t)=>s+(t.e==='H'?1:10),0);if(w(g0)>w(best))best=g0}if(!best.some(t=>t.e!=='H')){reset();return}A=best;B=B.filter(k=>A.includes(k.a)&&A.includes(k.b));msg='';info()}
function doi(k){msg='';if(k.n===2)k.n=1;else if(thieu(k.a)&&thieu(k.b))k.n=2;else msg=`Chưa thành liên kết đôi được: ${thieu(k.a)?TEN[k.b.e]:TEN[k.a.e]} đã đủ hoá trị. Xoá bớt H trước.`;info()}
const TEN={C:'carbon',O:'oxygen',H:'hydrogen'};
function dienH(){const old=cu;cu='H';msg='';for(const a of A.filter(t=>t.e!=='H')){let n=thieu(a);let s=cho().filter(s=>s.a===a||s.b===a);const nb=ke(a).filter(q=>q.o.e!=='H').map(q=>[q.o.x-a.x,q.o.y-a.y]);const diem=q=>{const ux=q.x-a.x,uy=q.y-a.y;return n===2&&nb.length===1?(nb[0][0]*ux+nb[0][1]*uy?1:0):nb.some(v=>v[0]*ux+v[1]*uy<0)?0:1};s.sort((p,q)=>diem(p)-diem(q));for(const q of s){if(n<=0)break;if(at(q.x,q.y))continue;them('H',q.x,q.y,a);n--}}cu=old;info()}
// ---- nhận dạng ----
const nh=a=>ke(a).filter(q=>q.o.e==='H').length,nang=()=>A.filter(a=>a.e!=='H');
const chuKi=()=>nang().map(a=>a.e+nh(a)+'('+ke(a).filter(q=>q.o.e!=='H').map(q=>q.o.e+q.n+nh(q.o)).sort().join()+')').sort().join(' ');
const ctpt=()=>['C','H','O'].map(e=>{const n=A.filter(a=>a.e===e).length;return n?e+sub(n):''}).join('');
const DB={'C4()':['methane','CH₄'],'C3(C13) C3(C13)':['ethane','CH₃–CH₃'],'C2(C13,C13) C3(C12) C3(C12)':['propane','CH₃–CH₂–CH₃'],'C2(C12,C13) C2(C12,C13) C3(C12) C3(C12)':['butane','CH₃–CH₂–CH₂–CH₃'],'C1(C13,C13,C13) C3(C11) C3(C11) C3(C11)':['butane mạch nhánh','CH₃–CH(CH₃)–CH₃'],
 'C2(C22) C2(C22)':['ethylene','CH₂=CH₂'],'C1(C13,C22) C2(C21) C3(C11)':['propylene','CH₂=CH–CH₃'],'C2(C13,O11) C3(C12) O1(C12)':['ethylic alcohol','CH₃–CH₂–OH'],'C3(O10) C3(O10) O0(C13,C13)':['dimethyl ether','CH₃–O–CH₃'],'C3(O11) O1(C13)':['methylic alcohol','CH₃–OH'],'C0(C13,O11,O20) C3(C10) O0(C20) O1(C10)':['acetic acid','CH₃–COOH'],
 'C0(O20,O20) O0(C20) O0(C20)':['carbon dioxide, một chất vô cơ','O=C=O'],'O2()':['nước','H₂O'],'C2(C12,C12) C2(C12,C12) C2(C12,C12) C2(C12,C12)':['một hydrocarbon mạch vòng','']};
const NV={alkane:[['Ghép methane, CH₄: một carbon và đủ H.',['methane']],['Ghép ethane, C₂H₆.',['ethane']],['Ghép propane, C₃H₈.',['propane']],['Ghép butane, C₄H₁₀, mạch không nhánh.',['butane']]],
 'cung-cong-thuc':[['Ghép C₂H₆O theo <b>hai cách</b> khác nhau.',['ethylic alcohol','dimethyl ether']],['Ghép C₄H₁₀ theo <b>hai cách</b> khác nhau.',['butane','butane mạch nhánh']]]};
let mode=NV[Q.get('che-do')]?Q.get('che-do'):'tu-do';
seg('',[['tu-do','Tự do'],['alkane','Ghép alkane'],['cung-cong-thuc','Cùng công thức']],mode,v=>{mode=v;nv=0;found=[];nhHien(v!=='tu-do',tiep);reset()});
const tool=seg('Chọn rồi chạm dấu +',[['C','C'],['H','H'],['O','O'],['x','Xoá']],cu,v=>{cu=v;msg='';info()});
button('Điền H',dienH);button('Làm lại',reset);
const tiep=button('Nhiệm vụ tiếp',()=>{nv=(nv+1)%NV[mode].length;found=[];reset()},true);nhHien(mode!=='tu-do',tiep);
function info(){const t=A.reduce((s,a)=>s+thieu(a),0),d=t?null:DB[chuKi()],list=NV[mode];let s='';
 if(list){const[de,dap]=list[nv];if(d&&dap.includes(d[0])&&!found.includes(d[0]))found.push(d[0]);const xong=found.length===dap.length;tiep.disabled=!xong;
  s=`<p><b>Nhiệm vụ ${nv+1}/${list.length}:</b> ${de} `+(xong?`<span class="ok">${dap.length>1?'Đủ hai chất. Cùng công thức phân tử nhưng khác cấu tạo.':'Đúng.'}</span>`:found.length?`Được 1/2: ${found[0]}. Bấm Làm lại để ghép cách khác.`:!t?'<span class="no">Đủ hoá trị nhưng chưa đúng chất cần ghép.</span>':'')+'</p>'}
 if(msg)s+=`<p>${msg}</p>`;
 else if(t){const a=A.find(a=>thieu(a));s+=mode==='tu-do'&&A.length===3?'<p><b>Carbon luôn có 4 liên kết.</b> Nguyên tử viền cam còn thiếu: chạm dấu + để gắn thêm.</p>':`<p>${A.length<2?'Carbon':'Một nguyên tử '+TEN[a.e]} còn thiếu ${thieu(a)} liên kết.${list?'':' Chạm vào liên kết giữa hai nguyên tử lớn để đổi đơn, đôi.'}</p>`}
 else{const h=A.some(a=>a.e==='O'),cc=A.some(a=>a.e==='C'),db=B.some(k=>k.n>1),vo=cc&&h&&!A.some(a=>a.e==='H')&&A.filter(a=>a.e==='C').length===1;s+=`<p class="eq">${ctpt()}${d?' : '+d[0]+(d[1]&&d[1]!==ctpt()?', '+d[1]:''):''}</p>`;if(!list)s+=`<p>Đủ liên kết. ${!cc||vo?'Đây không phải hợp chất hữu cơ.':h?'Có thêm O nên là dẫn xuất của hydrocarbon.':'Chỉ có C và H nên là hydrocarbon'+(db?', có liên kết đôi.':'.')}</p>`}
 say(s)}
function dung(m){const c=[0,2,4,6].map(i=>[i,0]),L={methane:'C',ethane:'CC',propane:'CCC',butane:'CCCC',ethylene:'C=C',ethylic:'CCO',ether:'COC',isobutane:'CCC',acetic:'CC'}[m];if(!L)return;A=[];B=[];let p=null,n=1,i=0;for(const e of L){if(e==='='){n=2;continue}p=them(e,2*i++,0,p,n);n=1}
 if(m==='isobutane')them('C',2,-2,at(2,0));if(m==='acetic'){them('O',2,-2,at(2,0),2);them('O',4,0,at(2,0))}dienH();A.forEach(a=>a.s=1)}
reset();if(Q.get('m'))dung(Q.get('m'));if(Q.get('cu')){cu=Q.get('cu');tool.set(cu);info()}
let P=null,u=40;
start((W,H,_,dt)=>{const S=cho(),xs=[...A,...(cu==='x'?[]:S)].map(a=>a.x),ys=[...A,...(cu==='x'?[]:S)].map(a=>a.y),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),t=[(x0+x1)/2,(y0+y1)/2,Math.min(W/(x1-x0+1.3),H/(y1-y0+1.2),72)];
 if(!view)view=t;const k=1-Math.exp(-dt*9);view=view.map((v,i)=>v+(t[i]-v)*k);u=view[2];P=a=>[W/2+(a.x-view[0])*u,H/2+(a.y-view[1])*u];
 if(cu!=='x')for(const s of S){const p=P(s),a=P(s.a);line([a,p],'#b8c2d0',2,[3,5]);ball(p[0],p[1],u*.24,'#f1f5fd','+','#1d4ed8','#93b4f8')}
 for(const b of B){const n=b.a.e!=='H'&&b.b.e!=='H';hhLk(P(b.a),P(b.b),b.n,n?Math.max(3.5,u*.09):3,'#475569',u*.2)}
 for(const a of A){a.s=Math.min(1,a.s+dt*5);const p=P(a),r=u*(a.e==='H'?.31:.46)*ease(a.s);if(thieu(a)>0){g.beginPath();g.arc(p[0],p[1],r+4,0,TAU);g.strokeStyle='#f59e0b';g.lineWidth=3;g.stroke()}hhNt(p[0],p[1],r,a.e)}
},{noPause:true});
const cv=$('stage').firstElementChild;cv.style.cursor='pointer';
cv.addEventListener('click',e=>{const h=o=>{const p=P(o);return Math.hypot(p[0]-e.offsetX,p[1]-e.offsetY)};
 const L=A.map(a=>({d:h(a)-(a.e==='H'?0:u*.1),f:()=>cu==='x'?xoa(a):a.e!=='H'&&thieu(a)&&(msg='Chạm vào dấu + cạnh nguyên tử này để gắn thêm.',info())}));
 for(const b of B)if(b.a.e!=='H'&&b.b.e!=='H')L.push({d:h({x:(b.a.x+b.b.x)/2,y:(b.a.y+b.b.y)/2}),f:()=>doi(b)});if(cu!=='x')for(const s of cho())L.push({d:h(s)-2,f:()=>dat(s)});
 L.sort((a,b)=>a.d-b.d);if(L[0]&&L[0].d<Math.max(24,u*.6))L[0].f()});
