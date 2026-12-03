/*{"title":"Gấp được hình lập phương không?","height":520,"out":48}*/
const N=[[[0,0],[1,0],[2,0],[3,0],[0,1],[3,-1]],[[0,0],[1,0],[2,0],[3,0],[0,1],[2,1]],[[0,0],[1,0],[1,1],[2,1],[2,2],[3,2]],[[0,0],[1,0],[2,0],[2,1],[3,1],[4,1]],[[0,1],[0,0],[1,0],[2,0],[2,1],[1,-1]],[[0,0],[1,0],[2,0],[3,0],[4,0],[1,1]]];
let i=clamp((+Q.get('c')||1)-1,0,5),t=0,g=null;const col=['#93b4f8','#fcd9a5','#a7e3bd','#f5b5b5','#d3c1f7','#fde68a'];
const yes=button('Gấp được',()=>guess(1)),no=button('Bị chồng mặt',()=>guess(0)),rt=range('Gấp',0,100,0,v=>{t=v/100;upd()},v=>v+'%'),nx=button('Hình khác',()=>{i=(i+1)%6;load()},true);
const ad=(a,b,k=1)=>a.map((x,j)=>x+b[j]*k),lc=(a,p,b,q)=>a.map((x,j)=>x*p+b[j]*q);
// gấp từ ô đế, mỗi nếp quay một góc a; trả khung của từng mặt {p gốc, u phải, v lên, n pháp tuyến}
function fold(net,a){const c=Math.cos(a),s=Math.sin(a),nb=k=>net.map((q,j)=>[j,q[0]-net[k][0],q[1]-net[k][1]]).filter(q=>Math.abs(q[1])+Math.abs(q[2])===1),root=net.map((_,k)=>[nb(k).length*9-Math.abs(net[k][0]-1.6),k]).sort((a,b)=>b[0]-a[0])[0][1],T={[root]:{p:[0,0,0],u:[1,0,0],v:[0,1,0],n:[0,0,1]}},st=[root];
  while(st.length){const k=st.shift(),f=T[k];for(const[j,dx,dy]of nb(k)){if(T[j])continue;let{p,u,v,n}=f;if(dx===1){p=ad(p,u);[u,n]=[lc(u,c,n,s),lc(n,c,u,-s)]}else if(dx===-1){[u,n]=[lc(u,c,n,-s),lc(n,c,u,s)];p=ad(p,u,-1)}else if(dy===1){p=ad(p,v);[v,n]=[lc(v,c,n,s),lc(n,c,v,-s)]}else{[v,n]=[lc(v,c,n,-s),lc(n,c,v,s)];p=ad(p,v,-1)}T[j]={p,u,v,n};st.push(j)}}return net.map((_,k)=>T[k])}
const quad=f=>[f.p,ad(f.p,f.u),ad(ad(f.p,f.u),f.v),ad(f.p,f.v)],mid=f=>ad(ad(f.p,f.u,.5),f.v,.5);
function over(net){const m={};fold(net,Math.PI/2).forEach((f,k)=>(m[mid(f).map(x=>Math.round(x*2)).join()]??=[]).push(k+1));return Object.values(m).filter(a=>a.length>1)}
function load(){t=0;g=null;rt.put(0);cam.yaw=-.35;cam.pitch=1;upd()}
function guess(v){g=v;anim(1800,x=>{t=x;rt.put(Math.round(x*100));upd()})}
function upd(){const o=over(N[i]),ok=!o.length;yes.hidden=no.hidden=g!==null;rt.closest('.f').hidden=nx.hidden=g===null;
  say(g===null?`<p><b>Hình ${i+1}/6.</b> Gấp theo các nếp thì sáu ô vuông này có thành hình lập phương không? <b>Em đoán đi.</b></p>`
  :t<1?'<p>Đang gấp. Kéo thanh “Gấp” để xem lại, kéo vào hình để xoay.</p>'
  :`<p>${g==ok?'<span class="ok">Em đoán đúng.</span>':'<span class="no">Chưa đúng.</span>'} ${ok?'Sáu mặt kín vừa đủ, không mặt nào chồng lên nhau.':`Mặt ${o[0].join(' và mặt ')} chồng lên nhau, nên hộp bị hở một mặt.`} Kéo hình để xoay xem.</p>`);redraw()}
orbit();load();start((W,H)=>{const F=fold(N[i],-t*Math.PI/2),ps=F.flatMap(quad),lo=[0,1,2].map(k=>Math.min(...ps.map(p=>p[k]))),hi=[0,1,2].map(k=>Math.max(...ps.map(p=>p[k]))),ct=lo.map((a,k)=>(a+hi[k])/2),s=Math.min((W-20)/(5.3-t*2.4),(H-20)/(3.8-t*.9),130),P=p=>pr3(ad(p,ct,-1),s,W/2,H/2);
  F.map((f,k)=>({k,q:quad(f).map(P),c:P(mid(f))})).sort((a,b)=>b.c[2]-a.c[2]).forEach(f=>{poly(f.q,{f:col[f.k],fo:g!==null&&t>.6?.72:.95,c:'#334155',w:2});const[A,B,,D]=f.q,m=[(B[0]-A[0])/s,(B[1]-A[1])/s,(A[0]-D[0])/s,(A[1]-D[1])/s];
    svg+=`<text transform="matrix(${m} ${f.c[0]} ${f.c[1]})" font-size="${s*.36}" font-weight="700" fill="#1f2937" text-anchor="middle" dominant-baseline="central">${f.k+1}</text>`})});
