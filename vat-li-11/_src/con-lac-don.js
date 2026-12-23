/*{"title":"Đo chu kì con lắc đơn","height":580,"out":134,"label":"Con lắc đơn dao động, đồng hồ bấm giây, bảng số liệu và đồ thị T bình phương theo chiều dài dây"}*/
document.head.insertAdjacentHTML('beforeend','<style>#out table{border-collapse:collapse;width:100%;table-layout:fixed;margin:0 0 4px;font-size:13.5px;line-height:1.35;text-align:center;font-variant-numeric:tabular-nums}#out td,#out th{border:1px solid var(--line);padding:0 2px;font-weight:500;white-space:nowrap}#out th{background:var(--soft)}#out th:first-child{width:19%}@media(max-width:480px){#out table{font-size:12.5px}#out p{line-height:1.35}}</style>');
const half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 130px'),R=rng(Date.now()%1e6),NN=10,rad=a=>a*Math.PI/180;
let l=.6,m=100,a=10,th=rad(a),om=0,tt=0,d=[],do_=false;
// chu kì đúng với mọi góc lệch: T = 2π√(l/g) / AGM(1, cos(α/2))
const Tk=(l,a)=>{let p=1,q=Math.cos(rad(a)/2);for(let i=0;i<6;i++)[p,q]=[(p+q)/2,Math.sqrt(p*q)];return TAU*Math.sqrt(l/G)/p};
const tha=()=>{th=rad(a);om=0;tt=0;do_=false;lab()};
const r1=range('Chiều dài dây',30,100,10,l*100,v=>v+' cm',v=>{l=v/100;tha()}),r2=range('Góc lệch ban đầu',5,50,5,a,v=>v+'°',v=>{a=v;tha()}),r3=range('Khối lượng',50,200,50,m,v=>v+' g',v=>{m=v;tha()});half(r1,r2,r3);
const bd=button('',()=>{if(do_)return;if(d.length>4)d=[];tha();do_=true;running=true;lab()},true);
function lab(){bd.textContent=do_?'Đang đo...':d.length>4?'Đo lại từ đầu':`Đo ${NN} dao động`;bd.disabled=do_}
const ghi=()=>{d.push([l,m,a,Math.round((NN*Tk(l,a)+(R()+R()-1)*.13)*100)/100]);do_=false;lab()};
function buoc(h){const f=x=>-G/l*Math.sin(x),n=Math.ceil(h/.004);h/=n;for(let i=0;i<n;i++){om+=f(th)*h/2;th+=om*h;om+=f(th)*h/2}}
start((W,H,_,dt)=>{const sp=do_?5:1,T0=Tk(l,a);buoc(dt*sp);tt+=dt*sp;if(do_&&tt>=NN*T0)ghi();
  const wide=W>560,pw=wide?W*.48:W*.49,cx=pw/2,y0=22,s=Math.min((H-y0-74)/1.06,(pw/2-8)/.77);
  ground(cx-34,cx+34,y0,true);line([[cx,y0],[cx,y0+s*l+24]],'#94a3b8',1.2,[4,4]);
  const x=cx+s*l*Math.sin(th),y=y0+s*l*Math.cos(th),ar=rad(a);g.beginPath();g.arc(cx,y0,Math.min(34,s*l*.6),Math.PI/2-ar,Math.PI/2);g.strokeStyle=K.vio;g.lineWidth=1.8;g.stroke();T(a+'°',cx+14+a*.35,y0+Math.min(34,s*l*.6)+11,{s:12,c:K.vio,a:'left',halo:true});
  line([[cx+s*l*Math.sin(ar),y0+s*l*Math.cos(ar)],[cx,y0]],'#c4b5fd',1.2,[3,4]);line([[cx,y0],[x,y]],K.ink,1.8);
  const br=(wide?9:7.5)*Math.cbrt(m/100);g.beginPath();g.arc(x,y,br,0,TAU);const q=g.createRadialGradient(x-br*.35,y-br*.35,1,x,y,br);q.addColorStop(0,'#f8fafc');q.addColorStop(.5,'#94a3b8');q.addColorStop(1,'#475569');g.fillStyle=q;g.fill();ball(cx,y0,3,K.ink);
  // đồng hồ bấm giây
  const bx=cx-58,by=H-46;box(cx-9,by-8,18,9,2,'#94a3b8','#475569',1.2);box(bx,by,116,30,8,'#1f2937','#0f172a',1.5);T(vn(do_?tt:d.length?d[d.length-1][3]:0,2)+' s',cx,by+16,{c:'#86efac',w:700,s:18,min:16});T(do_?`${Math.floor(tt/T0)} dao động (chiếu nhanh)`:`thời gian ${NN} dao động`,cx,H-7,{s:12,min:11,c:K.mut});
  // đồ thị
  const gx=pw+(wide?44:34),A=axes(gx,32,W-gx-(wide?30:24),H-60,{x:[0,1,wide?.2:.5],y:[0,5,1],xl:'ℓ (m)',yl:'T² (s²)',xd:1});
  const nho=d.filter(e=>e[2]<=10),kl=new Set(nho.map(e=>e[0])).size,k=nho.reduce((s,e)=>s+e[0]*(e[3]/NN)**2,0)/nho.reduce((s,e)=>s+e[0]*e[0],0);
  if(kl>2)line([[A.X(0),A.Y(0)],[A.X(1.05),A.Y(k*1.05)]],K.blue,2);
  d.forEach((e,i)=>{const X=A.X(e[0]),Y=A.Y((e[3]/NN)**2),to=e[2]>10;ball(X,Y,5,to?'#fff':i===d.length-1?'#f59e0b':'#fbbf24','','',to?K.red:0);if(to)T(e[2]+'°',X-9,Y-9,{s:12,c:K.red,w:650,a:'right',halo:true})});
  // so với phép đo trước chỉ khác một yếu tố
  const z=d[d.length-1],kh=(e,i)=>[0,1,2].every(j=>j===i?e[j]!==z[j]:e[j]===z[j]),T1=e=>vn(e[3]/NN,2)+' s';let c='';
  if(z){for(let i=d.length-2;i>=0&&!c;i--)for(const j of[0,1,2])if(kh(d[i],j)){const e=d[i];c=j===1?`Chỉ đổi khối lượng: T từ ${T1(e)} thành ${T1(z)}, chênh lệch chỉ cỡ sai số bấm giờ.`:j===0?`Chỉ đổi chiều dài: dây ${z[0]>e[0]?'dài':'ngắn'} hơn thì T ${z[0]>e[0]?'lớn':'nhỏ'} hơn.`:Math.max(z[2],e[2])>15?`Chỉ đổi góc lệch: góc lớn thì T dài hơn rõ rệt, công thức 2π√(ℓ/g) không còn đúng.`:`Chỉ đổi góc lệch nhưng góc còn nhỏ: T gần như không đổi.`}
    if(kl>2&&z[2]<=10)c=`Các điểm góc nhỏ nằm trên đường thẳng qua gốc: T² tỉ lệ với ℓ. Độ dốc 4π²/g cho g ≈ ${vn(4*Math.PI**2/k,2)} m/s².`}
  const tb=[['ℓ (cm)',e=>vn(e[0]*100,0)],['m (g)',e=>e[1]],['α',e=>e[2]+'°'],['T (s)',e=>vn(e[3]/NN,2)]].map(([n,f])=>`<tr><th>${n}</th>${[0,1,2,3,4].map(i=>`<td>${d[i]?f(d[i]):'&nbsp;'}</td>`).join('')}</tr>`).join('');
  say(`<table>${tb}</table><p>${!d.length?'Chu kì phụ thuộc chiều dài, khối lượng hay góc lệch? Đo một lần, rồi chỉ đổi một yếu tố và đo lại.':c||'Muốn biết yếu tố nào làm đổi T, mỗi lần chỉ đổi một yếu tố rồi đo.'}</p>`);
},{noPause:true});lab();
if(Q.has('n'))[[.6,100,10],[.6,200,10],[1,100,10],[.3,100,10],[1,100,50]].slice(0,+Q.get('n')).forEach(q=>{[l,m,a]=q;r1.put(l*100);r2.put(a);r3.put(m);tha();ghi()});
