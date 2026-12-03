/*{"title":"Thước lôgarit: cộng độ dài để nhân hai số","height":430,"out":74}*/
// Hai thước chia vạch theo log cơ số 2: số n cách số 1 một đoạn log₂ n.
const l2=Math.log2;let sh=+(Q.get('s')??0),N=+(Q.get('n')??4),free=Q.get('s')==null;
const rs=range('Đặt số 1 trên số',1,8,Math.max(1,sh||1),v=>{sh=l2(v);free=false;upd()});
range('Đọc ở số',2,8,N,v=>{N=v;free=false;upd()});sh=l2(sh||1);
const near8=()=>clamp(Math.round(2**sh),1,8),on=()=>Math.abs(sh-l2(near8()))<.004;
function upd(){const m=near8(),a=`log<sub>2</sub>`;if(free)say(`<p>Trên mỗi thước, số n cách số 1 một đoạn dài ${a} n.</p><p><b>Tính 3 · 4 bằng thước:</b> kéo thước trên để số 1 của nó nằm ngay trên số 3. Số nào nằm dưới số 4?</p>`);
  else if(!on())say('<p>Thả thước trên ở đúng một vạch số của thước dưới rồi đọc kết quả.</p>');
  else say(`<p>Ngay dưới số ${N} là <b class="q">${m*N} = ${m} · ${N}</b>.</p><p>Nối hai đoạn lại: <b class="q">${a} ${m} + ${a} ${N} = ${a} ${m*N}</b>${m===1?' (vì '+a+' 1 = 0)':`, chứ không phải ${a} ${m+N}`}.</p>`);redraw()}
start((W,H)=>{const m=W<480,L=m?14:20,u=(W-2*L-8)/6,y=H/2+4,h=m?40:46,X=v=>L+u*v,k=near8(),ok=on()&&!free;
  const rule=(o,y0,up,f,c,end,hot)=>{poly([[X(o)-9,y0],[X(o+l2(end))+13,y0],[X(o+l2(end))+13,y0+h],[X(o)-9,y0+h]],{f,fo:1,c,w:1.8});let last=-99;const major=[1,2,4,8,16,32,64],mid=[3,6,12,24,48,5,7,10],lab=new Set(hot);
    const e=up?y0+h:y0,s=up?-1:1,busy=hot.map(n=>X(o+l2(n)));for(const n of[...major,...mid])if(n<=end&&!lab.has(n)&&!busy.some(b=>Math.abs(b-X(o+l2(n)))<(m?25:24))){const x=X(o+l2(n));if([...lab].every(q=>Math.abs(X(o+l2(q))-x)>(m?14:18)))lab.add(n)}
    for(let n=1;n<=end;n++){if(n>16&&n%2&&!lab.has(n)||n>32&&n%4&&!lab.has(n))continue;const x=X(o+l2(n));ln(x,e,x,e+s*(lab.has(n)?12:7),hot.includes(n)?C.red:C.ink,hot.includes(n)?2.6:1.2);if(lab.has(n))txt(x,e+s*(m?24:27),n,{s:hot.includes(n)?18:14,c:hot.includes(n)?C.red:C.ink,w:hot.includes(n)?750:550})}};
  rule(0,y,false,'#f8fafc','#64748b',64,ok?[k,k*N].filter((v,i,a)=>a.indexOf(v)===i):[]);rule(sh,y-h,true,'#fef3c7',C.org,8,ok?[1,N]:[]);
  const br=(a,b,yy,t,c,up)=>{if(b-a<.05)return;const d=up?7:-7;ln(X(a),yy,X(b),yy,c,2.5);ln(X(a),yy,X(a),yy+d,c,2.5);ln(X(b),yy,X(b),yy+d,c,2.5);txt((X(a)+X(b))/2,yy+(up?-14:15),t,{c,s:15})};
  if(ok){br(0,sh,y-h-16,'log_2 '+k,C.blue,true);br(sh,sh+l2(N),y-h-16,'log_2 '+N,C.org,true);br(0,sh+l2(N),y+h+16,'log_2 '+k*N,C.green,false)}
  const pull=x=>{let v=clamp((x-L)/u,0,3);const q=clamp(Math.round(2**v),1,8);if(Math.abs(l2(q)-v)*u<9)v=l2(q);sh=v;free=false;rs.put(q);upd()};
  // nắm được ở bất cứ chỗ nào trên thước trên
  const x0=X(sh);grip(x0,y-h*.5-(m?30:34)-(ok?22:0),pull,C.org);ln(x0,y-h,x0,y-h*.5-(m?30:34)-(ok?22:0)+7,C.org,2)});upd();
