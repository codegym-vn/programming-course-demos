/*{"title":"Rút gọn phân thức: gạch như vậy được không?","height":460,"out":72}*/
// t,m: tử, mẫu ([..] là phần bị gạch); r: kết quả sau khi gạch; f,g: giá trị trước và sau; x: giá trị thử ban đầu
const D=[{t:'[x] + 2',m:'[x] + 5',r:['2','5'],f:x=>[x+2,x+5],g:x=>[2,5],x:0,w:'x ở đây là hạng tử của tổng, không phải nhân tử của cả tử và mẫu.'},
{t:'[x](x + 2)',m:'3[x]',r:['x + 2','3'],f:x=>[x*(x+2),3*x],g:x=>[x+2,3],x:1,ok:1,w:'x là nhân tử chung của cả tử và mẫu.'},
{t:'[3]x + 1',m:'[3]',r:['x + 1',''],f:x=>[3*x+1,3],g:x=>[x+1,1],x:1,w:'Số 3 chỉ là nhân tử của 3x, không phải của cả tử 3x + 1.'},
{t:'[(x − 1)](x + 4)',m:'2[(x − 1)]',r:['x + 4','2'],f:x=>[(x-1)*(x+4),2*(x-1)],g:x=>[x+4,2],x:3,ok:1,w:'x − 1 là nhân tử chung, được phép gạch với x ≠ 1.'},
{t:'x² − 16',m:'x − 4',r:['x − 4',''],nt:'x²:x, 16:4',f:x=>[x*x-16,x-4],g:x=>[x-4,1],x:1,w:'Phải phân tích tử thành (x − 4)(x + 4) trước. Kết quả đúng là x + 4.'}];
let i=clamp((+Q.get('c')||1)-1,0,D.length-1),x,ans,right=0,diff;
const ml=s=>s.replace(/\[(.*?)\]/g,'<s>$1</s>').replace(/x/g,'<i>x</i>').replace(/²/g,'<sup>2</sup>'),pf=(a,b)=>b?`<span class="pf"><span>${ml(a)}</span><span>${ml(b)}</span></span>`:`<span>${ml(a)}</span>`;
const val=([a,b])=>{if(!b)return'không xác định';const g=gcd(Math.abs(a),Math.abs(b))||1,p=a/g*Math.sign(b),q=Math.abs(b)/g;return q===1?neg(p):(p<0?M:'')+frac(Math.abs(p),q)},same=()=>{const[a,b]=D[i].f(x),[c,d]=D[i].g(x);return a*d===b*c};
const by=button('Gạch được',()=>rep(1)),bn=button('Không được',()=>rep(0)),nx=button('',()=>{if(i===D.length-1)right=0;i=(i+1)%D.length;load()},true),rx=range('Thử với <i>x</i>',-6,6,0,v=>{x=v;upd()});
function load(){x=D[i].x;rx.put(x);ans=null;diff=0;by.hidden=bn.hidden=false;nx.hidden=true;upd()}
function rep(a){ans=a===(D[i].ok||0);if(ans)right++;if(!D[i].ok&&same()){x=2;rx.put(2)}by.hidden=bn.hidden=true;nx.hidden=false;nx.textContent=i===D.length-1?'Làm lại từ đầu':'Câu tiếp theo';upd();nx.focus({preventScroll:true})}
function upd(){const d=D[i],u=!d.f(x)[1];if(!u&&!same())diff=1;say(ans===null?`<p><b>Câu ${i+1}/${D.length}.</b> Một bạn rút gọn như dưới đây. Cách gạch này có đúng không?</p><p>${u?`Tại <i>x</i> = ${neg(x)} mẫu bằng 0, hãy thử giá trị khác.`:diff?same()?'Giá trị này thì bằng nhau, nhưng em đã gặp giá trị không bằng.':'Hai bên khác nhau rồi. Vậy em kết luận thế nào?':'Hãy đổi giá trị của <i>x</i> để so sánh hai bên.'}</p>`
 :`<p><span class="${ans?'ok':'no'}">${ans?'Đúng.':'Chưa đúng.'}</span> <b>${d.ok?'Gạch được':'Không được gạch'}:</b> ${d.w.replace(/x/g,'<i>x</i>')}</p>${i===D.length-1?`<p>Em trả lời đúng ${right}/${D.length} câu.</p>`:''}`);redraw()}
start((W,H)=>{const d=D[i];if(x==null)return;const sm=W<480,f=sm?22:30,u=!d.f(x)[1],eq=!u&&same(),c1=W*.25,c2=W*.75,bw=Math.min(W*.43,230),y1=H*.3;
  put('a'+i,{x:c1-bw/2,y:y1-50,w:bw,h:100,t:pf(d.nt?'[x²] − [16]':d.t,d.nt?'[x] − [4]':d.m),s:`font-size:${sm&&i===3?20:f}px`});put('eq',{x:W*.51-20,y:y1-20,w:40,h:40,t:ans===null?'<span style="position:relative">=<b style="position:absolute;left:3px;top:-.9em;font-size:.6em">?</b></span>':d.ok?'=':'≠',s:`font-size:${f}px;color:${ans===null?C.mut:d.ok?C.green:C.red}`});put('b'+i,{x:c2-bw/2,y:y1-50,w:bw,h:100,t:pf(...d.r),s:`font-size:${f}px`});
  const y2=H*.6,bh=Math.min(92,H*.36);[[c1,d.f(x)],[c2,d.g(x)]].forEach(([c,v],k)=>put('v'+k,{x:c-bw/2,y:y2,w:bw,h:bh,t:`<span style="display:grid;gap:8px;justify-items:center"><span style="font-size:14px;color:${C.mut}">Giá trị khi <i>x</i> = ${neg(x)}</span><b>${val(v)}</b></span>`,s:`font-size:${!v[1]?16:23}px;border-radius:10px;background:${u?'#f1f5f9':eq?'#e7f5ec':'#fdecec'}`}));
  put('cmp',{x:W*.5-20,y:y2+bh/2-20,w:40,h:40,t:u?'':eq?'=':'≠',s:`font-size:28px;font-weight:700;color:${eq?C.green:C.red}`})});load();
