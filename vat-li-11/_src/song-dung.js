/*{"title":"Sóng dừng trên dây","height":570,"out":66,"label":"Dây nối cần rung, sóng dừng xuất hiện ở các tần số thích hợp, có đánh dấu nút và bụng"}*/
// Nghiệm đúng của dây có tắt dần nhỏ, đầu A bị rung biên độ a0: u = a0·Re[sinh(γ(L−x))/sinh(γL)·e^{iωt}] (đầu B cố định), cosh khi đầu B tự do.
const LD=1.2,V=24,AL=.07,A0=1;let end=Q.get('dau')==='tudo'?'tudo':'codinh',xem=Q.get('xem')==='song'?'song':'day',f=+(Q.get('f')||14),ph=0,iv=+(Q.get('nv')||0),thay={codinh:{},tudo:{}};
// phức [re, im]
const ex=(a,b)=>[Math.exp(a)*Math.cos(b),Math.exp(a)*Math.sin(b)],cdiv=(p,q)=>{const m=q[0]*q[0]+q[1]*q[1];return[(p[0]*q[0]+p[1]*q[1])/m,(p[1]*q[0]-p[0]*q[1])/m]};
function hai(x){const k=TAU*f/V,s=1-x/LD,kl=k*LD,sg=end==='tudo'?1:-1,E=(a,b)=>ex(a,b),p=E(AL,kl),q=E(-AL,-kl),mau=[p[0]+sg*q[0],p[1]+sg*q[1]],i=E(AL*s,kl*s),r=E(-AL*s,-kl*s);return[cdiv(i,mau),cdiv([sg*r[0],sg*r[1]],mau)]}
const khop=(f,e)=>{const n=e==='tudo'?f/(V/LD/4):f/(V/LD/2);return Math.abs(n-Math.round(n))<.001&&(e==='tudo'?Math.round(n)%2===1:n>.5)?(e==='tudo'?(Math.round(n)+1)/2:Math.round(n)):0};
const NV=[['codinh',3],['codinh',5],['tudo',2],['tudo',4]],se=seg('Đầu B',[['codinh','cố định'],['tudo','tự do']],end,v=>{end=v}),sx=seg('Hiện',[['day','dây'],['song','hai sóng']],xem,v=>xem=v);
const rf=range('Tần số',4,62,.5,f,v=>vn(v,1)+' Hz',v=>f=v);rf.closest('.f').style.flex='1 1 200px';button('Nhiệm vụ khác',()=>{iv=(iv+1)%NV.length});
start((W,H,dt)=>{ph+=dt*(3+f*.09);const wide=W>560,x0=wide?74:44,x1=W-(wide?50:26),X=x=>x0+x/LD*(x1-x0),yb=H-60,cy=yb*.46,ky=Math.min(cy-32,122)/(1/AL/1),n=khop(f,end),c=Math.cos(ph),s=Math.sin(ph),re=z=>z[0]*c-z[1]*s,K1=A0*ky,N=180;
  if(n)thay[end][n]=f;
  const U=x=>hai(x).map(re);line([[x0,cy],[x1,cy]],'#cbd5e1',1.3,[5,4]);
  // hình bao
  const e1=[],e2=[],day=[],t1=[],t2=[];for(let i=0;i<=N;i++){const x=LD*i/N,[p,q]=hai(x),m=Math.hypot(p[0]+q[0],p[1]+q[1])*K1,a=re(p)*K1,b=re(q)*K1;e1.push([X(x),cy-m]);e2.push([X(x),cy+m]);day.push([X(x),cy-a-b]);t1.push([X(x),cy-a]);t2.push([X(x),cy-b])}
  if(xem==='day'){g.beginPath();[...e1,...e2.slice().reverse()].forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.fillStyle='rgba(37,99,235,.13)';g.fill()}
  else{line(t1,K.green,2,[7,5]);line(t2,K.org,2,[3,4]);T('sóng tới →',x0,14,{a:'left',s:13,c:K.green,w:650});T('← sóng phản xạ',x0+(wide?110:88),14,{a:'left',s:13,c:K.org,w:650});T('tổng',x0+(wide?240:198),14,{a:'left',s:13,c:K.blue,w:650})}
  line(day,K.blue,3.6);
  // cần rung ở A
  const ya=day[0][1];box(6,cy-26,wide?34:20,52,5,'#475569','#1f2937',1.4);line([[wide?40:26,ya],[x0,ya]],'#94a3b8',5);ball(x0,ya,4,K.ink);T('A',x0-2,cy+38,{w:700,s:14});
  // đầu B
  const yB=day[N][1];if(end==='codinh'){line([[x1,cy-34],[x1,cy+34]],K.line,5);for(let y=-30;y<34;y+=10)line([[x1+3,cy+y+6],[x1+11,cy+y]],'#94a3b8',1.3);ball(x1,cy,5,K.ink)}else{line([[x1,16],[x1,yb-30]],'#94a3b8',5);ball(x1,yB,7,'#fff','','',K.ink);ball(x1,yB,3,K.ink)}
  T('B',x1+(wide?24:18),end==='codinh'?cy:cy,{w:700,s:14});
  // nút, bụng
  if(n){const q=end==='tudo'?LD*2/(2*n-1):LD/n,k=end==='tudo'?2*n-1:2*n;for(let i=0;i<=k;i++){const x=end==='tudo'?LD*i/k:LD*i/k,nut=i%2===0,Y=cy+(1/AL)*K1+14;const ro=n<4||wide||i<2;if(nut){ball(X(x),cy,4.5,K.red);if(ro)T('nút',X(x),Y,{s:12,min:11,c:K.red,w:650,halo:true})}else if(ro)T('bụng',X(x),Y,{s:12,min:11,c:K.blue,w:650,halo:true})}}
  // trục tần số, các tần số đã có sóng dừng
  const F=v=>18+v/65*(W-36);T('Tần số đã tạo được sóng dừng (Hz)',18,yb+6,{a:'left',s:12,c:K.mut});line([[F(0),yb+34],[F(65),yb+34]],K.line,1.6);for(let v=0;v<=60;v+=10){line([[F(v),yb+30],[F(v),yb+38]],K.line,1.2);T(v+'',F(v),yb+48,{s:12,min:11,c:K.mut})}
  for(const k in thay[end])ball(F(thay[end][k]),yb+34,wide?9:8,'#bfdbfe',k,K.ink,K.blue);g.beginPath();g.moveTo(F(f),yb+24);g.lineTo(F(f)-6,yb+14);g.lineTo(F(f)+6,yb+14);g.fillStyle=K.red;g.fill();
  const[de,dn]=NV[iv],ok=n===dn&&end===de,nd=`Nhiệm vụ: đầu B ${de==='codinh'?'cố định':'tự do'}, tạo <b>${dn} bụng sóng</b>.`,lam=V/f,sl=Object.keys(thay[end]).length;
  say(ok?`<p><span class="ok">Đạt.</span> ${end==='codinh'?`Dây dài ${dn} lần nửa bước sóng: 1,2 = ${dn}·λ/2`:`Dây dài ${2*dn-1} lần một phần tư bước sóng: 1,2 = ${2*dn-1}·λ/4`} nên λ = ${vn(lam,2)} m, v = λf = ${vn(lam*f,0)} m/s.</p>`
   :n?`<p>${nd}</p><p>Đang có sóng dừng với ${n} bụng vì sóng phản xạ luôn khớp nhịp với sóng tới.${sl>2?' Các tần số cách đều nhau.':''}</p>`
   :`<p>${nd}</p><p>Ở ${vn(f,1)} Hz sóng phản xạ lệch nhịp với sóng tới nên dây chỉ rung nhẹ.</p>`)
});
if(Q.has('p')){ph=+Q.get('p');running=false}
