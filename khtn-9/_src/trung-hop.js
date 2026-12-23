/*{"title":"Nối monomer thành polymer","height":550,"out":76,"label":"Các phân tử ethylene hoặc propylene nối thành mạch polymer dài"}*/
// ?m=pp (propylene), ?n=số monomer, ?khoanh=1, ?p=0..1 tiến độ lần nối cuối
// n: số monomer đã nối; p: tiến độ lần nối đang chạy; q: số lần nối đang chờ; cx: tâm khung nhìn (đơn vị mắt xích)
const MAX=200,D={pe:{ten:'ethylene',po:'polyethylene (PE)',M:28,a:'CH₂=CH₂',x:'–CH₂–CH₂–',eq:'nCH₂=CH₂ → (–CH₂–CH₂–)ₙ'},pp:{ten:'propylene',po:'polypropylene (PP)',M:42,a:'CH₂=CH–CH₃',x:'–CH₂–CH(CH₃)–',eq:'nCH₂=CH(CH₃) → (–CH₂–CH(CH₃)–)ₙ'}};
let k=Q.get('m')==='pp'?'pp':'pe',n=clamp(+Q.get('n')||1,1,MAX),p=Q.has('p')?+Q.get('p'):1,dung=Q.has('p'),q=0,kh=+Q.get('khoanh')||0,ac=0,cx=-1;
seg('',[['pe','Ethylene'],['pp','Propylene']],k,v=>{k=v;n=1;p=1;q=0;info()});
const b1=button('Nối 1',()=>{dung=false;q=Math.min(q+1,MAX-n)},true),b2=button('Nối 50',()=>{dung=false;q=Math.min(q+50,MAX-n)});
const bk=button('Khoanh mắt xích',()=>{kh^=1;bk.setAttribute('aria-pressed',!!kh);info()});bk.setAttribute('aria-pressed',!!kh);{const s=document.createElement('style');s.textContent='button.b[aria-pressed=true]{background:#fef3c7;border-color:#d97706}';document.head.append(s)}
button('Làm lại',()=>{n=1;p=1;q=0;kh=0;dung=false;bk.setAttribute('aria-pressed',false);info()});
function info(){const d=D[k];b1.disabled=b2.disabled=n>=MAX;bk.disabled=n<2;
 say(n<2?`<p><b>Mỗi phân tử ${d.ten} có một liên kết đôi.</b> Đoán xem nó nối với phân tử bên cạnh bằng cách nào, rồi bấm Nối 1.</p>`
 :kh?`<p><b>Mắt xích ${d.x}</b> lặp lại <b>n = ${n}</b> lần, mỗi mắt xích do một phân tử ${d.ten} tạo thành.</p><span class="eq">${d.eq}</span>`
 :`<p>Đã nối <b>${n}</b> phân tử ${d.ten}. Khối lượng phân tử: ${d.M} · ${n} = <b>${(d.M*n+'').replace(/(\d)(?=(\d{3})+$)/g,'$1 ')}</b> amu.</p><p>${n<50?'Một liên kết của C=C mở ra nên mỗi carbon nối thêm được.':`Đây là một đoạn ${d.po}. Mạch thật có n tới hàng nghìn.`}</p>`)}info();
start((W,H,_,dt)=>{if(!dung){if(p<1){p=Math.min(1,p+dt/(q>3?.12:1.6));if(p===1)info()}else if(q){if(q>3){ac+=dt*32;while(ac>1&&q>3){ac--;q--;n++}info()}else{q--;n++;p=0}}}
 const e=ease(clamp(p/.5,0,1)),o=ease(clamp((p-.45)/.5,0,1)),pp=k==='pp',u=Math.min(H*.19,W*.115,74),r=u*.36,h=u*.23,step=2*u,y=H*.34,vis=Math.max(1,Math.floor((W-u*.8)/step));
 const tg=n<=vis?(n-1)/2:n-1-(vis-1)/2;cx=cx<0?tg:Math.abs(tg-cx)>30?tg:cx+(tg-cx)*(1-Math.exp(-dt*4));const X=j=>W/2+(j-cx)*step,at=[];
 for(let j=Math.max(0,n-vis-4);j<n;j++){const neu=j===n-1&&n>1,d=neu?(1-e)*W*.42+(1-o)*u*.55:0,x=X(j)-u/2+d,c1=[x,y],c2=[x+u,y],dbl=n===1?1:neu||n===2?1-o:0;
  if(kh&&n>1&&p===1){box(x-u*.47,y-u*1.17,u*1.94,u*2.42,12,j%2?'rgba(219,234,254,.75)':'rgba(254,243,199,.85)','#f59e0b',2)}
  const f=u*.1*dbl;line([[x,y-f],[x+u,y-f]],K.ink,4);if(dbl>.01){g.globalAlpha=dbl;line([[x,y+f],[x+u,y+f]],K.red,4);g.globalAlpha=1}
  if(j>0){g.globalAlpha=neu?o:1;line([[X(j-1)+u/2,y],c1],neu&&p<1?K.red:K.ink,4);g.globalAlpha=1}
  if(n>1&&(j===0||j===n-1)){g.globalAlpha=n===2||neu?o:1;if(j===0)line([[x-u*.85,y],c1],K.mut,3,[4,6]);if(j===n-1)line([c2,[x+u*1.85,y]],K.mut,3,[4,6]);g.globalAlpha=1}
  [c1,c2].forEach((c,i)=>{for(const s of[-1,1]){const me=pp&&i&&s>0;line([c,[c[0],y+s*u*.8]],K.ink,2.6);at.push([c[0],y+s*u*.8,me?'CH₃':'H'])}});at.push([...c1,'C'],[...c2,'C'])}
 for(const a of at)if(a[2]==='H')hhNt(a[0],a[1],h,'H');else if(a[2]==='C')hhNt(a[0],a[1],r,'C');
 for(const a of at)if(a[2]==='CH₃'){const w=u*.86;box(a[0]-w/2,a[1]-u*.22,w,u*.46,u*.23,'#4b5563','#1f2937',1.3);T('CH₃',a[0],a[1]+1.5,{s:15,w:700,c:'#fff'})}
 if(n===1)T(D[k].a,W/2,y-u*1.35,{s:18,w:700});
 // toàn mạch thu nhỏ: mỗi chấm là một mắt xích
 const y0=H*.72,m=p<1?n-1:n,bd=clamp((W-20)/Math.max(m,1),W<480?8:12,30),per=Math.floor((W-20)/bd),row=Math.ceil(m/per),rh=Math.min((H-y0-12)/row,bd+4),P=[];for(let i=0;i<m;i++){const R=Math.floor(i/per),c=i%per;P.push([10+bd/2+(R%2?per-1-c:c)*bd,y0+R*rh+rh/2+Math.sin(i*.9)*rh*.14])}
 if(m<2){T('Mạch polymer sẽ hiện thu nhỏ ở đây.',W/2,y0+14,{s:13,c:K.mut});return}
 T(`Toàn mạch: ${m} mắt xích`,10,y0-11,{a:'left',s:13,w:600,c:K.mut});if(m>1)line(P,'#64748b',2);P.forEach((a,i)=>ball(a[0],a[1],bd*.38,i%2?'#93c5fd':'#fcd34d','','','#475569'))
},{noPause:true});
