/*{"title":"Khử một ẩn: nhân với số nào, cộng hay trừ?","height":430,"out":72}*/
const S=[[2,3,7,4,-3,5],[3,4,11,3,-2,-1],[2,3,9,1,-4,-1],[3,2,10,2,5,3],[1,-2,3,-2,4,1]];
let i=clamp((+Q.get('c')||1)-1,0,4),k=+Q.get('k')||1,m=+Q.get('n')||1,op=Q.get('p')==='cong'?1:Q.get('p')==='tru'||!i?-1:1,touched=Q.has('k')||Q.has('p');
const box=document.createElement('div');box.className='sys';stage.append(box);
select('Hệ phương trình',S.map((_,j)=>[j,'Hệ '+(j+1)]),i,v=>{i=+v;k=m=1;op=i?1:-1;touched=false;rk.put(1);rm.put(1);so.set(op);upd()});
const so=seg('Hai phương trình',[[1,'Cộng'],[-1,'Trừ']],op,v=>{op=v;touched=true;upd()});
const rk=range('Nhân (1) với',1,6,k,v=>{k=v;touched=true;upd()}),rm=range('Nhân (2) với',1,6,m,v=>{m=v;touched=true;upd()});
const co=(a,v)=>(Math.abs(a)===1?'':Math.abs(a))+v,first=(a,v)=>(a<0?M:'')+co(a,v),next=(a,v)=>(a<0?M:'+')+' '+co(a,v);
// nghiệm của hệ, hoặc null nếu vô nghiệm
const root=([a,b,c,d,e,f])=>{const D=a*e-b*d;return D?[(c*e-b*f)/D,(a*f-c*d)/D]:null};
const row=(lab,a,b,c,cls)=>`<span class="k">${lab}</span><span class="${a?cls:'z'}">${first(a,'x')}</span><span class="${b?cls:'z'}">${next(b,'y')}</span><span>=</span><span>${neg(c)}</span>`;
function upd(){const[a,b,c,d,e,f]=S[i],A=a*k,B=b*k,G=c*k,D=d*m,E=e*m,F=f*m,x=A+op*D,y=B+op*E,z=G+op*F,R=root(S[i]);
  box.innerHTML=row(k>1?`(1) · ${k}`:'(1)',A,B,G,'m')+row(m>1?`(2) · ${m}`:'(2)',D,E,F,'m')+'<hr>'+row(op>0?'Cộng':'Trừ',x,y,z,'');
  let t;if(!x&&!y)t=`<p><span class="ok">Cả hai ẩn cùng mất.</span> Còn lại 0 = ${neg(z)}, điều này không thể xảy ra nên <b>hệ vô nghiệm</b>.</p>`;
  else if(!x||!y){const[v,q,h,w]=x?['y',x,'x',0]:['x',y,'y',1];t=`<p><span class="ok">Ẩn ${v} đã mất.</span> Từ <b class="q">${first(q,h)} = ${neg(z)}</b> suy ra <b class="q">${h} = ${neg(R[w])}</b>.</p><p>Thế vào phương trình (1), ta được nghiệm <b class="q">(${neg(R[0])}; ${neg(R[1])})</b>.</p>`}
  else if(!touched)t='<p>Hãy làm cho phương trình ở dưới cùng <b>chỉ còn một ẩn</b>.</p><p>Nên cộng hay trừ? Có cần nhân trước không?</p>';
  else{const s=Math.abs(A)===Math.abs(D)?['x',A,D,x]:Math.abs(B)===Math.abs(E)?['y',B,E,y]:0;
    t=s?`<p><span class="no">Vẫn còn cả x và y.</span> Hai hệ số của ${s[0]} ${s[1]===s[2]?'bằng nhau mà lại cộng':'đối nhau mà lại trừ'}, nên được ${neg(s[3])}${s[0]}. Đổi phép tính thử xem.</p>`:'<p><span class="no">Vẫn còn cả x và y.</span> Chọn số nhân để hai hệ số của cùng một ẩn bằng nhau hoặc đối nhau.</p>'}
  say(t)}
upd();
