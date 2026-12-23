/*{"title":"Đồ thị vận tốc - thời gian","height":620,"out":90,"label":"Xe chạy theo đồ thị vận tốc theo thời gian; kéo các điểm để đổi đồ thị, diện tích giữa đồ thị và trục thời gian được tô màu"}*/
let v=[0,4,4,0,-3,0],t=0,run=false,sel=1,ch=0;
const nb=h=>h.replace(/(\d) (m\/s|m|s)(?![\wđ])/g,'$1\u00a0$2');
const acc=v=>v.slice(1).map((x,i)=>(x-v[i])/2),vat=t=>{const i=Math.min(4,Math.floor(t/2));return lerp(v[i],v[i+1],(t-i*2)/2)};
// độ dịch chuyển và quãng đường tới thời điểm T: cộng diện tích từng phần dương, âm
function area(T){let p=0,n=0;for(let i=0;i<5&&i*2<T;i++){const h=Math.min(2,T-i*2),a=v[i],b=lerp(v[i],v[i+1],h/2);if(a*b>=0){const s=(a+b)/2*h;s>0?p+=s:n-=s}else{const z=h*a/(a-b),s1=a*z/2,s2=b*(h-z)/2;p+=Math.max(s1,s2);n-=Math.min(s1,s2)}}return{p,n,d:p-n,s:p+n}}
const CH=[['Từ lúc đứng yên, nhanh dần đều 4 s với gia tốc 1 m/s², đi đều 4 s, rồi dừng lại đúng lúc 10 s.',()=>v.join()==='0,2,4,4,4,0'],
 ['Cho xe chạy đi rồi về đúng chỗ cũ lúc 10 s (d = 0).',()=>Math.abs(area(10).d)<1e-9&&area(10).s>0],
 ['Giữ gia tốc bằng −1 m/s² suốt 10 s.',()=>acc(v).every(x=>x===-1)]];
const se=select('Chọn điểm lúc',[0,1,2,3,4,5].map(i=>[i,i*2+' s']),1,x=>{sel=+x;r.put(v[sel])});
const r=range('Vận tốc',-6,6,1,v[1],x=>vn(x,0)+' m/s',x=>{v[sel]=x;stop()});
button('Cho xe chạy',()=>{t=0;run=true;running=true},true);
const cs=select('',[[0,'Thử thách 1'],[1,'Thử thách 2'],[2,'Thử thách 3']],0,x=>{ch=+x;stop()});cs.setAttribute('aria-label','Chọn thử thách');
function stop(){run=false;t=0}
let A;drags(()=>A?v.map((q,i)=>({x:A.X(i*2),y:A.Y(q),on(px,py){sel=i;se.value=i;v[i]=clamp(Math.round(6-(py-A.Y(6))/(A.Y(-6)-A.Y(6))*12),-6,6)+0;r.put(v[i]);stop()}})):[]);
function car(x,y,s,dir){g.save();g.translate(x,y);g.scale(s*dir,s);g.beginPath();g.moveTo(-23,-6);g.lineTo(-22,-15);g.lineTo(-14,-17);g.lineTo(-8,-25);g.lineTo(6,-25);g.lineTo(13,-16);g.lineTo(21,-13);g.lineTo(23,-6);g.closePath();g.fillStyle='#f59e0b';g.fill();g.strokeStyle='#92400e';g.lineWidth=1.3;g.lineJoin='round';g.stroke();g.beginPath();g.moveTo(-11,-17);g.lineTo(-6.5,-23);g.lineTo(5,-23);g.lineTo(10,-17);g.closePath();g.fillStyle='#dbeafe';g.fill();for(const w of[-13,13]){ball(w,-5,5,'#334155');ball(w,-5,2,'#cbd5e1')}g.restore()}
start((W,H,dt)=>{if(run){t+=dt*1.25;if(t>=10){t=10;run=false}}
  const a=acc(v),i=Math.min(4,Math.floor(t/2)),cv=vat(t),yr=80,x0=36,w=W-70,TT=t>0?t:10,S=area(TT),pos=t>0?S.d:0;
  // thước đường tự chọn khoảng chứa cả chuyến đi
  let lo=0,hi=0;for(let k=0;k<=40;k++){const q=area(k/4).d;lo=Math.min(lo,q);hi=Math.max(hi,q)}lo=Math.floor((lo-3)/10)*10;hi=Math.max(lo+30,Math.ceil((hi+3)/10)*10);
  const X=p=>28+(p-lo)/(hi-lo)*(W-56);ground(6,W-6,yr);for(let p=lo;p<=hi;p+=10){line([[X(p),yr],[X(p),yr+5]],K.line,1.4);T(vn(p,0)+(p===hi?' m':''),X(p),yr+16,{s:12,min:11,c:K.mut,halo:true})}
  line([[X(0),yr],[X(0),yr-30]],K.red,1.6);if(Math.abs(X(pos)-X(0))>44)T('gốc',X(0),yr-38,{s:12,min:11,c:K.red});
  const on=t>0&&t<10,m=on?cv:v[0]||v[1];car(X(pos),yr,clamp(W/640,.8,1.1),m<-1e-9?-1:1);
  if(on){const V=(q,y,k,c,n)=>{if(Math.abs(q)<.15)return;const dx=q*k,sx=X(pos);arrow(sx,y,sx+dx,y,c,3);const o=sx+dx+Math.sign(dx)*12;L(n,o<8||o>W-8?sx-Math.sign(dx)*12:o,y,{c,v:true})};V(cv,yr-35,9,K.blue,'v');V(a[i],yr-58,18,K.vio,'a')}
  const top=yr+82,h=H-top-10;A=axes(x0,top,w,h,{x:[0,10,2],y:[-6,6,W>1e3?1:2],xl:'t (s)',yl:'v (m/s)'});
  const fill=(sg,c)=>{g.beginPath();g.moveTo(A.X(0),A.Y(0));for(let k=0;k<=200&&k/20<=TT+1e-9;k++)g.lineTo(A.X(k/20),A.Y(Math.max(0,sg*vat(k/20))*sg));g.lineTo(A.X(TT),A.Y(0));g.closePath();g.fillStyle=c;g.fill()};fill(1,'rgba(37,99,235,.2)');fill(-1,'rgba(180,83,9,.24)');
  a.forEach((q,k)=>{const x=A.X(k*2),o=t>0&&k===i,ww=A.X(2)-A.X(0);box(x+2,top-41,ww-4,20,4,o?K.vio:'#f3eefe');T(vn(q,q%1?1:0)+(W>560?' m/s²':''),x+ww/2,top-30.5,{s:13,min:12,w:650,c:o?'#fff':K.vio})});T('a',x0-10,top-31,{s:14,w:650,c:K.vio});if(W<=560)T('m/s²',x0+w+17,top-31,{s:12,c:K.vio});
  for(let k=0;k<5;k++)line([[A.X(k*2),A.Y(v[k])],[A.X(k*2+2),A.Y(v[k+1])]],K.blue,t>0&&k===i?4.5:3);
  // dấu của diện tích đặt ở chỗ cao nhất của từng phần
  for(const[sg,c]of[[1,K.blue],[-1,K.org]]){let b=-1,q=0;for(let k=1;k<5;k++){const e=v[k]*sg;if(e>q&&k*2<TT){q=e;b=k}}if(q>=2)T(sg>0?'+':'−',A.X(b*2),A.Y(sg*q*.42),{s:22,w:700,c})}
  v.forEach((q,k)=>ball(A.X(k*2),A.Y(q),k===sel?8.5:7,k===sel?'#fbbf24':'#fff',0,0,K.blue));if(t>0)ball(A.X(t),A.Y(cv),5.5,K.red);
  const R1=x=>Math.round(x*10)/10,f=x=>vn(x,Math.abs(x*10%10)<.05||Math.abs(x*10%10)>9.95?0:1),sum=`<p><b>${t>0&&t<10?'Đến lúc này':'Sau 10 s'}:</b> d = <span class="ca">${f(S.p)}</span> − <span style="color:${K.org}">${f(S.n)}</span> = <b>${f(R1(S.p)-R1(S.n))} m</b>, quãng đường ${f(R1(S.p)+R1(S.n))} m.</p>`;
  say(nb(sum+(on?`<p>${!a[i]?(cv?'Đồ thị nằm ngang, a = 0 nên xe chạy đều.':'v = 0, xe đứng yên.'):Math.abs(cv)<.15?'v = 0, xe đang đổi chiều.':cv*a[i]>0?'a cùng chiều với v nên xe chạy nhanh dần.':'a ngược chiều với v nên xe chạy chậm dần.'}</p>`
   :`<p><b>Thử thách:</b> ${CH[ch][0]} ${CH[ch][1]()?'<span class="ok">Đạt!</span> Cho xe chạy để xem lại.':'Kéo các điểm trên đồ thị.'}</p>`)));
});
if(Q.has('v'))v=Q.get('v').split('_').map(Number);if(Q.has('ch')){ch=+Q.get('ch');cs.value=ch}if(Q.has('t')){t=+Q.get('t');running=false}r.put(v[sel]);
