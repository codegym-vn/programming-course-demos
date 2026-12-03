/*{"title":"Ghép khối lập phương cạnh a + b","height":500,"out":72}*/
const a=3,b=1.8;let n1=+Q.get('n1')||0,n2=+Q.get('n2')||0,gap=+Q.get('g')||0;orbit();cam.yaw=-.6;cam.pitch=.42;
// thứ tự đặt khối: [ô x, ô y, ô z], 0 là đoạn a, 1 là đoạn b
const P1=[[1,0,0],[0,0,1],[0,1,0]],P2=[[1,0,1],[1,1,0],[0,1,1]],COL=['#3b82f6','#f59e0b','#14b8a6','#e0567b'],NM=['a^3','a^2b','ab^2','b^3'];
const b1=button('',()=>{n1++;upd()}),b2=button('',()=>{n2++;upd()}),rg=range('Tách các khối ra',0,1,gap,v=>{gap=v;redraw()},v=>v?'có':'không',.05);button('Làm lại',()=>{n1=n2=0;gap=0;rg.put(0);upd()});
const sw=c=>`<span style="display:inline-block;width:13px;height:13px;border-radius:3px;background:${c};margin-right:6px;vertical-align:-1px"></span>`;
function upd(){b1.innerHTML=sw(COL[1])+`Thêm <i>a</i> · <i>a</i> · <i>b</i>`;b2.innerHTML=sw(COL[2])+`Thêm <i>a</i> · <i>b</i> · <i>b</i>`;b1.disabled=n1>2;b2.disabled=n2>2;
  const V=(k,s)=>k?` + ${k>1?k:''}${s}`:'',A='<i>a</i><sup>3</sup>',B='<i>b</i><sup>3</sup>',now=`<span class="q">${A}${V(n1,'<i>a</i><sup>2</sup><i>b</i>')}${V(n2,'<i>a</i><i>b</i><sup>2</sup>')} + ${B}</span>`;
  say(n1+n2===6?`<p><span class="ok">Vừa khít!</span> <b class="q">(<i>a</i> + <i>b</i>)<sup>3</sup> = ${now}</b></p><p>Tách các khối ra và xoay hình để đếm lại từng loại.</p>`
   :n1+n2===0?`<p>Hộp lập phương cạnh <i>a</i> + <i>b</i> mới có ${now}.</p><p><b>Em đoán cần thêm mấy khối mỗi loại thì đầy hộp?</b></p>`
   :`<p>Đang có ${now}.</p><p>Hộp vẫn còn chỗ trống. ${n1===3?'Loại <i>a</i> · <i>a</i> · <i>b</i> đã hết chỗ.':n2===3?'Loại <i>a</i> · <i>b</i> · <i>b</i> đã hết chỗ.':'Cần thêm khối nào nữa?'}</p>`);redraw()}
start((W,H)=>{const S=a+b,s=Math.min(W/(S*1.5+gap*2.2),(H-16)/(S*1.52+gap*2.2)),cx=W/2,cy=H/2,G=gap*1.1,at=v=>pr3(v.map(t=>t-S/2),s,cx,cy),sg=[0,1,2].map(i=>pr3([0,1,2].map(j=>+(i===j)),1,0,0)[2]>0?1:-1);
  const box=(l,h)=>{const V=[];for(let i=0;i<8;i++)V.push([i&1?h[0]:l[0],i&2?h[1]:l[1],i&4?h[2]:l[2]]);return V.map(at)},F=[[0,2,6,4],[1,3,7,5],[0,1,5,4],[2,3,7,6],[0,1,3,2],[4,5,7,6]];
  // mặt i: trục i>>1, phía i&1; mặt trước là mặt có độ sâu nhỏ hơn
  const front=i=>(i&1?1:-1)*sg[i>>1]<0,sh=[.86,.72,1];
  const out=box([0,0,0],[S,S,S]);if(gap<.02)F.forEach((f,i)=>{if(!front(i))poly(f.map(k=>out[k]),{c:'#94a3b8',w:1.5,d:'5 5',f:'#f1f5f9',fo:.6})});
  const L=[[0,0,0,0],[1,1,1,3],...P1.slice(0,n1).map(p=>[...p,1]),...P2.slice(0,n2).map(p=>[...p,2])];
  L.sort((p,q)=>[0,1,2].reduce((t,i)=>t+sg[i]*(q[i]-p[i]),0));
  for(const p of L){const lo=[0,1,2].map(i=>p[i]?a+G/2:-G/2),hi=[0,1,2].map(i=>p[i]?S+G/2:a-G/2),Z=box(lo,hi),col=COL[p[3]];
    F.forEach((f,i)=>{if(front(i)){poly(f.map(k=>Z[k]),{f:'#111827',c:'#fff',w:0});poly(f.map(k=>Z[k]),{f:col,fo:sh[i>>1],c:'#fff',w:2})}});
    const f=F.filter((_,i)=>front(i)&&i>>1===2)[0]||F.filter((_,i)=>front(i))[0],m=f.reduce((t,k)=>[t[0]+Z[k][0]/4,t[1]+Z[k][1]/4],[0,0]);txt(m[0],m[1],NM[p[3]],{s:W<480?13:16,i:true,c:'#111827'})}
  if(gap<.02){F.forEach((f,i)=>{if(front(i))poly(f.map(k=>out[k]),{c:'#475569',w:1.8})})}});upd();
