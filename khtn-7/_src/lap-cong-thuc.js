/*{"title":"Lập công thức từ hoá trị","height":570,"out":66,"label":"Hai hàng khối ghép, mỗi khối có số tay nắm bằng hoá trị; hai hàng khớp nhau khi tổng số tay nắm bằng nhau"}*/
// ?a=Al3&b=SO4 ; x, y ; do= câu đố số mấy ; cham=1
const R=['','I','II','III','IV','V','VI'],HA={Na:['Na',1],K:['K',1],H:['H',1],Mg:['Mg',2],Ca:['Ca',2],Al:['Al',3],C:['C',4],S4:['S',4],S6:['S',6],P:['P',5],N:['N',3]},HB={O:['O',2],Cl:['Cl',1],S:['S',2],H:['H',1],OH:['OH',1],NO3:['NO₃',1],SO4:['SO₄',2],CO3:['CO₃',2],PO4:['PO₄',3]};
const KL=['O','Cl','S','OH','NO3','SO4','CO3','PO4'],DI={Na:KL,K:KL,Mg:KL,Ca:KL,Al:['O','Cl','S','OH','NO3','SO4','PO4'],H:['O','Cl','S','NO3','SO4','CO3','PO4'],C:['O','H'],S4:['O'],S6:['O'],P:['O'],N:['H']};
const DO=[['Na','O'],['Mg','Cl'],['Al','O'],['Ca','OH'],['S6','O'],['Al','SO4'],['P','O'],['Ca','PO4'],['K','CO3'],['C','H']],U12=12;
let a=Q.get('a')||'Al',b=Q.get('b')||'O',x=+(Q.get('x')||1),y=+(Q.get('y')||1),dk=Q.has('do')?+Q.get('do'):-1,cham=Q.has('cham');
if(dk>=0)[a,b]=DO[dk];
const sg=seg('',[[0,'Ghép'],[1,'Câu đố']],dk<0?0:1,v=>{if(v){dk=0;mo()}else dk=-1;ui()});
const sa=select('Thứ nhất',Object.keys(HA).map(k=>[k,`${HA[k][0]} (${R[HA[k][1]]})`]),a,v=>{a=v;if(!DI[a].includes(b))b=DI[a][0];x=y=1;ui()}),sb=select('Thứ hai',[['O','O']],'O',v=>{b=v;x=y=1;ui()});
const bx=ntBuoc('Chỉ số x',1,6,x,v=>{x=v;cham=false}),by=ntBuoc('Chỉ số y',1,6,y,v=>{y=v;cham=false}),bc=button('Chấm',()=>cham=true,true),bt=button('Câu khác',()=>{dk=(dk+1)%DO.length;mo();ui()});
function mo(){[a,b]=DO[dk];x=y=1;cham=false}
function ui(){sa.value=a;sb.replaceChildren(...DI[a].map(k=>new Option(`${HB[k][0]} (${R[HB[k][1]]})`,k,false,k===b)));bx.put(x);by.put(y);bx.lim(1,Math.min(6,Math.floor(U12/HA[a][1])));by.lim(1,Math.min(6,Math.floor(U12/HB[b][1])));x=bx.v;y=by.v;nhHien(dk<0,sa,sb);nhHien(dk>=0,bc,bt)}ui();
const uc=(p,q)=>q?uc(q,p%q):p,ds=k=>k>1?'₀₁₂₃₄₅₆₇₈₉'[k]:'';
const viet=(x,y)=>{const A=HA[a][0]+ds(x),B=HB[b][0];return A+(y>1&&/^.*[A-Z₀-₉].*[A-Z₀-₉]/.test(B)?`(${B})${ds(y)}`:B+ds(y))};
start((W,H)=>{const w=W>560,[A,p]=HA[a],[B,q]=HB[b],an=dk>=0&&!cham,S=x*p,T2=y*q,khop=S===T2,gon=uc(x,y)===1,dat=khop&&gon;
  // công thức lớn và phép so sánh
  const c=viet(x,y);T(c,W/2,w?30:26,{s:(w?38:32)/U,w:750,c:an?K.ink:dat?K.green:'#94a3b8'});
  const yt=w?66:58;T(an?`${A} hoá trị ${R[p]},  ${B} hoá trị ${R[q]}`:`${x} · ${R[p]} ${khop?'=':'≠'} ${y} · ${R[q]}   (${S} ${khop?'=':'≠'} ${T2})`,W/2,yt,{s:17/U,min:14,w:650,c:an?K.mut:khop?K.green:K.org});
  const y0=yt+26,ch=H-y0-(w?30:26),cy=y0+ch/2,n=Math.max(S,T2,6),u=Math.min((W-20)/n,w?66:52),x0=(W-u*Math.max(S,T2))/2,bh=Math.min(ch*.36,84),k=Math.min(u*.2,11),tay=Math.min(ch*.12,24);
  if(an){for(const[s,m,dy,f]of[[A,x,-1,'#f59e0b'],[B,y,1,'#0e9f8e']]){const bw=Math.min(84,(W-20)/m-8);for(let i=0;i<m;i++){const X=W/2+(i-(m-1)/2)*(bw+8);box(X-bw/2,cy+dy*(bh*.62)-bh/2,bw,bh,10,f,'rgba(15,23,42,.5)',1.5);T(s,X,cy+dy*bh*.62,{s:22/U,w:750,c:'#fff'})}}T('Tay nắm hiện ra sau khi chấm',W/2,H-10,{s:13/U,c:K.mut});return noi()}
  const hang=(s,m,h,dy,f)=>{for(let i=0;i<m;i++){const X=x0+i*h*u,Y=dy<0?cy-tay-bh:cy+tay;box(X+2,Y,h*u-4,bh,9,f,'rgba(15,23,42,.5)',1.5);let fs=24;g.font=`750 ${fs}px system-ui`;const tw=g.measureText(s).width;if(tw>h*u-12)fs*=(h*u-12)/tw;T(s,X+h*u/2,Y+bh/2,{s:fs/U,min:8,w:750,c:'#fff'});
    for(let j=0;j<h;j++){const l=i*h+j,X1=x0+(l+.5)*u,Y1=dy<0?cy-tay:cy+tay,noi=l<Math.min(S,T2),e=cy+dy*(noi?0:tay*.35);line([[X1,Y1],[X1,e]],noi?K.green:K.red,k);if(!noi){ball(X1,e,k*.9,'#fff','','',K.red)}else if(dy>0)ball(X1,cy,k*1.05,'#bbf7d0','','',K.green)}}};
  hang(A,x,p,-1,'#f59e0b');hang(B,y,q,1,'#0e9f8e');T(khop?'Mọi tay nắm đều có đôi':`Còn ${Math.abs(S-T2)} tay nắm của ${S>T2?A:B} chưa có đôi`,W/2,H-10,{s:14/U,w:650,c:khop?K.green:K.red});noi();
  function noi(){const ten=`${A} và ${B}`;say(dk>=0?`<p><b>Câu đố ${dk+1}:</b> chọn x và y để có công thức đúng của hợp chất gồm ${ten}.</p><p>${an?'Chọn xong bấm Chấm.':dat?`<span class="ok">Đúng, ${c}.</span> ${x} · ${R[p]} = ${y} · ${R[q]}.`:khop?'<span class="no">Gần đúng.</span> Hai bên bằng nhau nhưng x và y còn rút gọn được.':`<span class="no">Chưa đúng.</span> Tích chỉ số và hoá trị hai bên là ${S} và ${T2}, chưa bằng nhau.`}</p>`:
   `<p>${dat?`<span class="ok">Vừa khít: ${c}.</span> Tích của chỉ số và hoá trị hai bên bằng nhau.`:khop?`Vừa khít nhưng x và y cùng chia hết cho ${uc(x,y)}. Rút gọn để được công thức đúng.`:`Mỗi khối có số tay nắm bằng hoá trị. Đổi x, y để không còn tay nắm nào bị thừa.`}</p>`)}
},{noPause:true});
