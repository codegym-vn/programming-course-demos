/*{"title":"Điều kiện này đã đủ để kết luận chưa?","height":530,"out":96}*/
// h=bh: hình bình hành; cn: hình chữ nhật; v: hình vuông. Mỗi ca: f(u,v) trả [A,B,C,D] luôn thoả điều kiện cho trước, u,v trong [-1;1].
const SS='<span class="ss" role="img" aria-label="song song với"></span>';
const pt=(r,d)=>[r*Math.cos(d*Math.PI/180),r*Math.sin(d*Math.PI/180)],nb=p=>[-p[0],-p[1]];
const hbh=(u,v)=>{const D=[-3.2,-1.7],C=[1.2,-1.7],B=[1.2+1.5*u,1.3+.6*v];return[[B[0]-4.4,B[1]],B,C,D]};
const trap=(u,v)=>{const y=1.3+.6*v;return[[-2.8+1.5*Math.abs(u),y],[2+1.5*u,y],[2,-1.7],[-2.8,-1.7]]};
const eqd=(u,v)=>[pt(2.9,149),pt(2.9*(1+.4*u),31+11*v),pt(2.9,-31),pt(2.9*(1-.4*u),211+11*v)];
const rec=(u,v)=>[pt(2.8+.4*u,149),pt(2.8+.4*u,31+11*v),pt(2.8+.4*u,-31),pt(2.8+.4*u,211+11*v)];
const sq=(u,v)=>[135,45,-45,-135].map(d=>pt(2.5+.4*u,d+12*v));
const S={bh:['hình bình hành',[
 {t:`AB${SS}CD và AD = BC`,f:trap,u:.7,ce:[-.7,0],e:['AD','BC'],p:['AB','CD'],w:'Nó có thể là hình thang cân. Cặp cạnh song song và cặp cạnh bằng nhau là hai cặp khác nhau.'},
 {t:`AB${SS}CD và AB = CD`,f:hbh,u:.5,ok:1,e:['AB','CD'],p:['AB','CD'],w:'Cùng một cặp cạnh đối vừa song song vừa bằng nhau thì đủ.'},
 {t:'AB = AD và CB = CD',f:(u,v)=>[[-2.7,0],[1.5*u,2+.4*v],[2.7,0],[1.5*u,-2-.4*v]],u:0,ce:[-.8,0],e:['AB','AD'],e2:['CB','CD'],w:'Hai cặp cạnh bằng nhau ở đây là cạnh kề. Dấu hiệu cần hai cặp cạnh đối.'},
 {t:'OA = OC, với O là giao điểm của AC và BD',f:(u,v)=>[pt(2.1,118),pt(3+1.1*u,9+12*v),pt(2.1,-62),pt(3,189+12*v)],u:0,ce:[-.9,0],d:1,e:['OA','OC'],w:'O còn phải là trung điểm của BD nữa.'},
 {t:'AB = CD và AD = BC',f:hbh,u:-.4,ok:1,e:['AB','CD'],e2:['AD','BC'],w:'Các cạnh đối bằng nhau thì đủ.'}]],
cn:['hình chữ nhật',[
 {t:'AC = BD',f:eqd,u:0,ce:[.8,0],d:1,w:'Hai đường chéo bằng nhau nhưng chưa chắc cắt nhau tại trung điểm của mỗi đường.'},
 {k:'Hình bình hành',t:'AC = BD',f:rec,u:0,ok:1,d:1,w:'Đã là hình bình hành thì chỉ cần thêm hai đường chéo bằng nhau.'},
 {t:'Â = 90° và D̂ = 90°',tx:'hai góc A và D vuông',f:(u,v)=>[[-2.8,1.3+.5*v],[2+1.5*u,1.3+.5*v],[2,-1.7],[-2.8,-1.7]],u:0,ce:[-.9,0],r:'AD',w:'Nó có thể là hình thang vuông. Cần thêm một góc vuông nữa.'},
 {t:'',tx:'ba góc A, C và D vuông',f:(u,v)=>{const x=2+1.2*u,y=1.3+.5*v;return[[-2.8,y],[x,y],[x,-1.7],[-2.8,-1.7]]},u:0,ok:1,r:'ACD',w:'Tổng bốn góc là 360°, nên góc còn lại cũng bằng 90°.'}]],
v:['hình vuông',[
 {t:'AC = BD và AC ⊥ BD',f:(u,v)=>[pt(2.6,135),pt(2.6*(1+.4*u),45),pt(2.6,-45),pt(2.6*(1-.4*u),225)].map(p=>{const a=v*.2;return[p[0]*Math.cos(a)-p[1]*Math.sin(a),p[0]*Math.sin(a)+p[1]*Math.cos(a)]}),u:0,ce:[-.8,0],d:1,ro:1,w:'Hai đường chéo còn phải cắt nhau tại trung điểm của mỗi đường.'},
 {k:'Hình chữ nhật',t:'AC ⊥ BD',f:sq,u:0,ok:1,d:1,ro:1,w:'Hình chữ nhật có hai đường chéo vuông góc là hình vuông.'},
 {k:'Hình bình hành',t:'AC ⊥ BD',f:(u,v)=>[pt(2.4,135+10*v),pt(2.4+.9*u,45+10*v),pt(2.4,-45+10*v),pt(2.4+.9*u,225+10*v)],u:0,ce:[.9,0],d:1,ro:1,w:'Như vậy mới chắc là hình thoi, góc của nó có thể không vuông.'},
 {k:'Hình thoi',tx:'góc A vuông',t:'',f:sq,u:0,ok:1,r:'A',w:'Hình thoi có một góc vuông là hình vuông.'}]]};
const H0=S[Q.get('h')]?Q.get('h'):'bh',[NAME,L]=S[H0];let i=clamp((+Q.get('c')||1)-1,0,L.length-1),u,v,ans,seen0,right=0;
const dd=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),E=.02,isP=([A,B,C,D])=>Math.hypot(A[0]+C[0]-B[0]-D[0],A[1]+C[1]-B[1]-D[1])<E,isR=P=>isP(P)&&Math.abs(dd(P[0],P[2])-dd(P[1],P[3]))<E,is=P=>H0==='bh'?isP(P):isR(P)&&(H0==='cn'||Math.abs(dd(P[0],P[1])-dd(P[1],P[2]))<E);
const by=button('Chắc chắn',()=>reply(1)),bn=button('Chưa chắc',()=>reply(0)),nx=button('',()=>{if(i===L.length-1)right=0;i=(i+1)%L.length;load()},true);
const bk=document.createElement('i');bk.className='brk';ctl.append(bk);
const ru=range('B sang ngang',-1,1,0,x=>{u=x;upd()},vn,.05),rv=range('B lên xuống',-1,1,0,x=>{v=x;upd()},vn,.05);[ru,rv].forEach(r=>{r.closest('.f').lab.textContent=r===ru?'B sang ngang':'B lên xuống'});
const cond=c=>`<b>${c.k||'Tứ giác'} ABCD</b> có <b class="q">${c.tx||c.t}</b>`;
function load(){const c=L[i];u=c.u;v=0;ans=null;seen0=false;nx.hidden=true;by.hidden=bn.hidden=false;upd()}
function reply(a){const c=L[i];ans=a===(c.ok||0);if(ans)right++;if(!c.ok&&is(c.f(u,v)))[u,v]=c.ce;by.hidden=bn.hidden=true;nx.textContent=i===L.length-1?'Làm lại từ đầu':'Câu tiếp theo';nx.hidden=false;upd();nx.focus({preventScroll:true})}
function upd(){const c=L[i],ok=is(c.f(u,v));if(!ok)seen0=true;ru.value=u;rv.value=v;ru.closest('.f').lab.textContent='B sang ngang';rv.closest('.f').lab.textContent='B lên xuống';
  say(ans===null?`<p><b>Câu ${i+1}/${L.length}.</b> ${cond(c)}. Như vậy đã chắc chắn là ${NAME} chưa?</p><p>${seen0?`${ok?'Em đã gặp một hình':'Hình này'} thoả điều kiện mà không phải ${NAME}.`:'Hãy kéo đỉnh B để thử trước khi trả lời. Điều kiện luôn được giữ nguyên.'}</p>`
    :`<p><span class="${ans?'ok':'no'}">${ans?'Đúng.':'Chưa đúng.'}</span> <b>${c.ok?'Chắc chắn':'Chưa chắc'}</b> là ${NAME}. ${c.w}</p>${i===L.length-1?`<p>Em trả lời đúng ${right}/${L.length} câu.</p>`:''}`);redraw()}
start((W,H)=>{const c=L[i];if(u==null)return;const X=[],Y=[];for(const a of[-1,0,1])for(const b of[-1,0,1])c.f(a,b).forEach(p=>{X.push(p[0]);Y.push(p[1])});const x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y),k=Math.min((W-56)/(x1-x0),(H-72)/(y1-y0)),T=p=>[W/2+(p[0]-(x0+x1)/2)*k,(H-26)/2-(p[1]-(y0+y1)/2)*k];
  const raw=c.f(u,v),P=raw.map(T),ok=is(raw),[A,B,Cc,D]=P,N={A,B,C:Cc,D};poly(P,{f:ok?C.green:C.org,fo:.12,c:ok?C.green:C.org,w:2.8,d:ok?'':'9 5'});
  // giao điểm hai đường chéo
  const o=(()=>{const[a,b,e,d]=raw,r=[e[0]-a[0],e[1]-a[1]],s=[d[0]-b[0],d[1]-b[1]],t=((b[0]-a[0])*s[1]-(b[1]-a[1])*s[0])/(r[0]*s[1]-r[1]*s[0]);return T([a[0]+r[0]*t,a[1]+r[1]*t])})();N.O=o;
  if(c.d){ln(...A,...Cc,C.mut,1.8);ln(...B,...D,C.mut,1.8);if(c.ro)angle(A,o,B,{r:16});else{const q=[(A[0]+B[0])/2-o[0],(A[1]+B[1])/2-o[1]],m=Math.hypot(...q)||1;txt(o[0]+q[0]/m*16,o[1]+q[1]/m*16,'O',{s:14})}}
  const tick=(s,n)=>{const[a,b]=[...s].map(q=>N[q]),m=Math.hypot(b[0]-a[0],b[1]-a[1])||1,d=[(b[0]-a[0])/m,(b[1]-a[1])/m];for(let j=0;j<n;j++){const z=(j-(n-1)/2)*6,x=(a[0]+b[0])/2+d[0]*z,y=(a[1]+b[1])/2+d[1]*z;ln(x-d[1]*7,y+d[0]*7,x+d[1]*7,y-d[0]*7,C.red,2.4)}};
  (c.e||[]).forEach(s=>tick(s,1));(c.e2||[]).forEach(s=>tick(s,2));
  (c.p||[]).forEach(s=>{const[a,b]=[...s].map(q=>N[q]),dir=Math.sign(b[0]-a[0])||1,x=a[0]+(b[0]-a[0])*.5+(c.e&&c.e.includes(s)?16:0),y=a[1];poly([[x-5,y-6],[x+4,y],[x-5,y+6]],{open:1,c:C.blue,w:2.4})});
  if(c.r)[...c.r].forEach(q=>{const j='ABCD'.indexOf(q);angle(P[(j+3)%4],P[j],P[(j+1)%4],{r:20})});
  {const g=[P.reduce((t,p)=>t+p[0],0)/4,P.reduce((t,p)=>t+p[1],0)/4];'ABCD'.split('').forEach((t,j)=>{const a=P[j],m=Math.hypot(a[0]-g[0],a[1]-g[1])||1;txt(a[0]+(a[0]-g[0])/m*18,a[1]+(a[1]-g[1])/m*18,t,{s:16})})}
  txt(W/2,H-10,ok?`Lúc này: là ${NAME}`:`Lúc này: không phải ${NAME}`,{c:ok?C.green:C.org,s:15});
  grip(...B,(x,y)=>{let best=1e9,bu=u,bv=v;for(let a=-20;a<=20;a++)for(let b=-20;b<=20;b++){const q=T(c.f(a/20,b/20)[1]),e=Math.hypot(q[0]-x,q[1]-y);if(e<best-1e-6){best=e;bu=a/20;bv=b/20}}u=bu;v=bv;upd()})});load();
