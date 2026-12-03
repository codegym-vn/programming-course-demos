/*{"title":"Phân tích một vectơ theo hai vectơ cho trước","height":560,"out":80}*/
const V=c=>`<span class="v">${c}</span>`,a=[1.8,.3];let cp=Q.get('cp')==='1',b=[.7,1],m=1,n=1,i=0;
// đích: cặp (m; n) với hai vectơ không cùng phương
const b0=[.7,1],L=[[2,-1],[-1,2],[-1.5,-1],[.5,1.5],[1,-2]];
seg('Hai vectơ a, b',[['0','Không cùng phương'],['1','Cùng phương']],cp?'1':'0',v=>{cp=v==='1';m=n=1;rm.put(1);rn.put(1);upd()});
const bt=button('Vectơ x khác',()=>{i=(i+1)%L.length;m=n=1;rm.put(1);rn.put(1);upd()});
const rm=range('m',-2,2,m,v=>{m=v;upd()},vn,.5),rn=range('n',-2,2,n,v=>{n=v;upd()},vn,.5);
rm.closest('.f').style.flexBasis=rn.closest('.f').style.flexBasis='42%';
if(innerWidth<480)bt.style.flexBasis='100%';
const hs=k=>k===1?'':k===-1?M:vn(k);
const he=(k,c,first)=>k===0?'':(first?(k<0?M:''):k<0?` ${M} `:' + ')+(Math.abs(k)===1?'':vn(Math.abs(k)))+V(c),tong=()=>(he(m,'a',true)+he(n,'b',m===0))||V('0');
function upd(){b=cp?[-1.2,-.2]:b0;const ok=!cp&&m===L[i][0]&&n===L[i][1];
  say(cp?`<p>m${V('a')} + n${V('b')} luôn nằm trên một đường thẳng, chỉnh m, n thế nào cũng không tới được ${V('x')}.</p><p>Vì vậy cần hai vectơ <b>không cùng phương</b>.</p>`
    :ok?`<p><span class="ok">Đúng rồi:</span> ${V('x')} = ${tong()}.</p><p>Đổi m hoặc n một chút là lệch khỏi ${V('x')}: chỉ có một cặp số (m; n).</p>`
    :`<p>Đang có: m${V('a')} + n${V('b')} = ${tong()}.</p><p><b>Chỉnh m và n để điểm cuối trùng với điểm cuối của ${V('x')}.</b></p>`);redraw()}
// nhãn vectơ: hệ số rồi chữ có mũi tên ở trên; (x, y) là tâm cả nhãn
function nh(x,y,pre,c,col){const w=pre.length*8.4;x+=w/2;if(pre)txt(x-5,y,pre,{c:col,i:1,a:'end'});txt(x,y,c,{c:col,i:1,s:17});ln(x-5,y-12,x+6,y-12,col,1.4);ln(x+6,y-12,x+3,y-14.5,col,1.4);ln(x+6,y-12,x+3,y-9.5,col,1.4)}
const xa=(p,A,B)=>{const u=B[0]-A[0],v=B[1]-A[1],t=clamp(((p[0]-A[0])*u+(p[1]-A[1])*v)/(u*u+v*v||1),0,1);return Math.hypot(p[0]-A[0]-t*u,p[1]-A[1]-t*v)};
start((W,H)=>{const w=(p,q)=>[p*a[0]+q*b[0],p*a[1]+q*b[1]],w0=(p,q)=>[p*a[0]+q*b0[0],p*a[1]+q*b0[1]],[tm,tn]=L[i];
  // khung nhìn ôm vừa: hình bình hành của đích, vị trí xuất phát và vị trí hiện tại
  const K=[[0,0],w0(tm,0),w0(0,tn),w0(tm,tn),w0(1,0),w0(0,1),w0(1,1),w(m,0),w(0,n),w(m,n)],mi=j=>Math.min(...K.map(v=>v[j])),ma=j=>Math.max(...K.map(v=>v[j]));
  const gx=W<480?42:46,k=Math.min((W-2*gx)/(ma(0)-mi(0)),(H-72)/(ma(1)-mi(1))),ox=W/2-k*(ma(0)+mi(0))/2,oy=H/2+5+k*(ma(1)+mi(1))/2,P=v=>[ox+v[0]*k,oy-v[1]*k],O=[ox,oy];
  svg+=`<clipPath id="kh"><rect width="${W}" height="${H}"/></clipPath><g clip-path="url(#kh)">`;
  if(!cp)for(let t=-7;t<=7;t++){const f=(p,q)=>{const A=P(p),B=P(q);svg+=`<path d="M${A}L${B}" stroke="#e3e8f0" stroke-width="1"/>`};f(w(t,-9),w(t,9));f(w(-9,t),w(9,t))}
  else{const p=P(w(-9,0)),q=P(w(9,0));ln(...p,...q,'#cfd7e4',1.5,'5 5')}svg+='</g>';
  const x=P(w0(tm,tn)),p=P(w(m,0)),q=P(w(m,n)),r=P(w(0,n)),sh=cp?10:0,p1=[p[0],p[1]-sh],q1=[q[0],q[1]-sh];
  if(!cp&&m&&n){ln(...r,...q,'#8fa0ba',1.6,'5 5');ln(...O,...r,'#8fa0ba',1.6,'5 5')}
  arrow(...O,...x,C.red,3.4);circ(x[0],x[1],12,{c:C.red,w:1.6,d:'3 3'});
  if(m)arrow(...O,...p,C.blue,3.2);if(n)arrow(...p1,...q1,C.org,3.2);dot(...O);dot(q[0],q[1],C.ink,5.5);
  // đặt nhãn ở bên nào của mũi tên thoáng nhất
  const S=[[O,x],[x,x],[q,q]];if(m)S.push([O,p]);if(n)S.push([p1,q1]);
  const dat=(A,B,pre,c,col)=>{const d=Math.hypot(B[0]-A[0],B[1]-A[1])||1,nx=(B[1]-A[1])/d,ny=-(B[0]-A[0])/d,hw=(pre.length*8.4+12)/2,hh=13;let best=[-99];
    for(const s of[1,-1])for(const t of[.5,.35,.65,.2,.8,-.4,1.4]){const e=8+Math.abs(nx)*hw+Math.abs(ny)*hh,X=A[0]+(B[0]-A[0])*t+s*nx*e,Y=A[1]+(B[1]-A[1])*t+s*ny*e;
      if(X-hw<2||X+hw>W-2||Y-hh-3<0||Y+hh>H)continue;let g=99;for(const u of[-1,-.5,0,.5,1])for(const v of[-1,0,1])for(const z of S)g=Math.min(g,xa([X+u*hw,Y+v*hh],...z)-(z[0]===z[1]?12:0));
      g=Math.min(g,6)-Math.abs(t-.5)*d/25;if(g>best[0])best=[g,X,Y]}
    if(best.length>1){nh(best[1],best[2],pre,c,col);const[,X,Y]=best;S.push([[X-hw,Y-6],[X+hw,Y-6]],[[X-hw,Y+8],[X+hw,Y+8]])}};
  dat(O,x,'','x',C.red);if(m)dat(O,p,hs(m),'a',C.blue);if(n)dat(p1,q1,hs(n),'b',C.org)});upd();
