/*{"title":"Khoảng tứ phân vị: giữ lại nửa giữa của số liệu","height":520,"out":74}*/
const D={a:[6,8,10,12,4],b:[1,6,20,10,3]},n=40;let m=Q.get('m')==='b'?'b':'a',p=[8,46],fin={};
seg('Lớp',[['a','12A'],['b','12B']],m,v=>{m=v;p=[8,46];r.forEach((e,j)=>e.put(p[j]));upd()});
const r=[0,1].map(j=>range(j?'Vạch phải':'Vạch trái',0,50,p[j],v=>mv(j,v),vn,.5));
function mv(j,v){p[j]=j?clamp(v,p[0]+.5,50):clamp(v,0,p[1]-.5);r[j].put(p[j]);upd()}
// số số liệu bên trái x, coi số liệu trong mỗi nhóm trải đều
const left=x=>D[m].reduce((s,f,i)=>s+f*clamp(x/10-i,0,1),0),cum=i=>D[m].slice(0,i).reduce((a,b)=>a+b,0);
const qv=k=>{const g=D[m].findIndex((_,i)=>cum(i+1)>=k*n/4);return{g,v:g*10+(k*n/4-cum(g))/D[m][g]*10}};
const f=k=>{const{g,v}=qv(k);return`Q<sub>${k}</sub> = ${g*10} + ${frac(`${k*n/4} ${M} ${cum(g)}`,D[m][g])} · 10 = ${vn(v)}`};
function upd(){const a=left(p[0]),b=n-left(p[1]),A=Math.abs(a-10)<1e-6,B=Math.abs(b-10)<1e-6;
  if(A&&B){fin[m]=p[1]-p[0];say(`<p><span class="q">${f(1)}</span>; <span class="q">${f(3)}</span></p><p><b>Δ<sub>Q</sub> = ${vn(p[1])} ${M} ${vn(p[0])} = ${vn(fin[m])}</b> phút. ${fin.a&&fin.b?`Hai lớp cùng R = 50, nhưng nửa giữa của lớp 12A trải rộng hơn.`:`Lớp ${m==='a'?'12B':'12A'} cũng có R = 50. Em đoán Δ<sub>Q</sub> lớn hơn hay nhỏ hơn?`}</p>`)}
  else{const w=(o,x,s)=>o?`<span class="ok">Vạch ${s} đã đúng.</span>`:`Vạch ${s} đang cắt ra ${x<10?'quá ít':'quá nhiều'}.`;say(`<p><b>Kéo hai vạch để mỗi bên cắt ra đúng 25% số liệu</b> (10 trong 40 bạn).</p><p>${w(A,a,'trái')} ${w(B,b,'phải')}</p>`)}redraw()}
start((W,H)=>{const l=14,w=W-28,X=x=>l+x*w/50,by=H-40,top=44,u=(by-top-22)/20,hl=left(p[0]),hr=n-left(p[1]);
  D[m].forEach((f,i)=>{const x=X(i*10),h=f*u;svg+=`<rect x="${x}" y="${by-h}" width="${w/5}" height="${h}" fill="#e5e7eb" stroke="#fff" stroke-width="0"/>`;const a=clamp(p[0],i*10,i*10+10),b=clamp(p[1],i*10,i*10+10);if(b>a)svg+=`<rect x="${X(a)}" y="${by-h}" width="${X(b)-X(a)}" height="${h}" fill="#93b4f8"/>`;svg+=`<rect x="${x}" y="${by-h}" width="${w/5}" height="${h}" fill="none" stroke="${C.mut}" stroke-width="1.5"/>`;const cx=x+w/10,o=p.map(X).find(v=>Math.abs(v-cx)<15);txt(o==null?cx:o+(o>cx?-17:17),h<26?by-h-10:by-h/2,f,{s:15,c:C.ink})});
  ln(l,by,l+w,by,C.ink,2);for(let i=0;i<=5;i++)txt(X(i*10),by+13,i*10,{s:13,c:C.mut});txt(W/2,by+31,'Thời gian đọc sách mỗi ngày (phút)',{s:13,c:C.mut,w:500});
  p.forEach((x,j)=>{const v=j?hr:hl,ok=Math.abs(v-10)<1e-6,c=ok?C.green:C.org;ln(X(x),top-8,X(x),by,c,3);grip(X(x),top-8,px=>mv(j,Math.round((px-l)/w*100)/2),c);const t=`${vn(v/n*100,3)}%${ok?' ✓':''}`,side=j?1:-1,room=j?W-X(x):X(x);txt(X(x)+(room>74?side*16:-side*16),top-8,t,{s:16,c,a:(room>74?j:!j)?'start':'end',w:700})});
  const mid=n-hl-hr;if(X(p[1])-X(p[0])>(W<480?190:210))txt((X(p[0])+X(p[1]))/2,14,`ở giữa ${vn(mid/n*100,3)}%`,{s:14,c:C.blue})});upd();
