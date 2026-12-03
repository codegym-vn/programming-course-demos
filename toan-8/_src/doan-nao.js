/*{"title":"Chiều cao, trung đoạn hay cạnh bên?","height":530,"out":96}*/
const S=[0,0,4],O=[0,0,0],Hh=[3,0,0],A=[-3,-3,0],B=[3,-3,0],Cc=[3,3,0],D=[-3,3,0],V0={yaw:-1.08,pitch:.34};orbit();Object.assign(cam,V0);
const L=[{n:'SO',p:O,a:'chiều cao',d:'nối S với tâm O của đáy',t:[S,O,Hh],r:[S,O,Hh],w:'SO vuông góc với mặt đáy nên vuông góc với OH.',v:[0,0],l:'4 cm'},
{n:'SH',p:Hh,a:'trung đoạn',d:'nối S với trung điểm H của cạnh đáy',t:[S,O,Hh],r:[S,O,Hh],w:'Tam giác SOH vuông tại O: <span class="q">SH² = 4² + 3² = 25</span>, nên SH = 5 cm.',v:[0,0],l:'5 cm'},
{n:'SB',p:B,a:'cạnh bên',d:'nối S với đỉnh B của đáy',t:[S,Hh,B],r:[S,Hh,B],w:'Tam giác SHB vuông tại H: <span class="q">SB² = 5² + 3² = 34</span>, nên SB ≈ 5,8 cm.',v:[-Math.PI/2,Math.asin(.6)],l:'≈ 5,8 cm'}];
let i=0,ok=false,bad='';const bs=['Cạnh bên','Trung đoạn','Chiều cao'].map(t=>button(t,()=>{const c=L[i];if(t.toLowerCase()===c.a){ok=true;bad=''}else bad=t;upd()}));
const turn=v=>{const a=cam.yaw,b=cam.pitch;anim(700,t=>{const e=t*t*(3-2*t);cam.yaw=a+(v[0]-a)*e;cam.pitch=b+(v[1]-b)*e;redraw()})};
const bv=button('Nhìn thẳng vào tam giác',()=>turn(L[i].v)),nx=button('',()=>{i=(i+1)%3;ok=false;bad='';turn([V0.yaw,V0.pitch]);upd()},true);
function upd(){const c=L[i];bs.forEach(b=>b.hidden=ok);bv.hidden=nx.hidden=!ok;nx.textContent=i===2?'Làm lại từ đầu':'Đoạn tiếp theo';
  say(ok?`<p><span class="ok">Đúng, ${c.n} là ${c.a}.</span> ${c.w}</p>${i===2?'<p>Ba đoạn dài khác nhau, dùng nhầm là sai kết quả.</p>':''}`:`<p>Hình chóp tứ giác đều S.ABCD có cạnh đáy 6 cm, chiều cao 4 cm. <b>Đoạn ${c.n} tô đỏ là gì?</b></p><p>${bad?`<span class="no">${bad} thì chưa đúng.</span> ${c.n} ${c.d}.`:'Kéo hình để xoay trước khi chọn.'}</p>`);redraw()}
start((W,H)=>{const s=Math.min(W/10,H/8.4),cx=W/2,cy=H/2+s*1.05,q=v=>pr3(v,s,cx,cy),c=L[i];
  if(ok)poly(c.t.map(q),{f:C.org,fo:.22,c:C.org,w:1.5});
  solid([A,B,Cc,D,S],[[0,1,2,3],[0,1,4],[1,2,4],[2,3,4],[3,0,4]],s,cx,cy,{f:C.blue,fo:.06});
  const l=(a,b,k,w,d)=>{const x=q(a),y=q(b);ln(x[0],x[1],y[0],y[1],k,w,d)};l(S,O,C.mut,1.8,'5 5');l(O,Hh,C.mut,1.8,'5 5');l(S,Hh,C.mut,1.8);l(S,c.p,C.red,4.5);
  if(ok){const[a,b,d]=c.r,e=.45,u=(p,o)=>{const m=Math.hypot(...p.map((t,j)=>t-o[j]));return p.map((t,j)=>(t-o[j])/m*e)},m=u(a,b),n=u(d,b);poly([b.map((t,j)=>t+m[j]),b.map((t,j)=>t+m[j]+n[j]),b.map((t,j)=>t+n[j])].map(q),{open:1,c:C.org,w:2.2})}
  const g=q([0,0,1.2]),P=[['S',S],['A',A],['B',B],['C',Cc],['D',D],['H',Hh],['O',O]].map(([t,v])=>{const p=q(v);if(t==='O')return[t,p[0]-13,p[1]+(cam.pitch>.1?-2:14)];const m=Math.hypot(p[0]-g[0],p[1]-g[1])||1;return[t,p[0]+(p[0]-g[0])/m*15,p[1]+(p[1]-g[1])/m*15]}),use=[];
  // hai đỉnh trùng hình chiếu khi nhìn thẳng: ghi chung một nhãn
  P.forEach(p=>{const o=use.find(r=>Math.hypot(r[1]-p[1],r[2]-p[2])<15);o?o[0]+=', '+p[0]:use.push(p)});use.forEach(([t,x,y])=>txt(t[1]?x+(x<cx?4:-4):x,y,t,{s:16,a:t[1]?(x<cx?'end':'start'):'middle'}));
  if(ok){const a=q(S),b=q(c.p),dx=b[0]-a[0],dy=b[1]-a[1],m=Math.hypot(dx,dy)||1,sg=i===1?1:-1,f=[.62,.78,.5][i];txt(a[0]+dx*f+Math.abs(dy)/m*12*sg,a[1]+dy*f-Math.abs(dx)/m*8,c.l,{c:C.red,s:15,a:sg>0?'start':'end'})}});upd();
