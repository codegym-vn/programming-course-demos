/*{"title":"Thí nghiệm tổng hợp hai lực","height":620,"out":104,"label":"Bảng thí nghiệm: lực kế kéo dây cao su, hoặc thanh treo hai lò xo với các quả nặng"}*/
let mode=Q.get('mode')||'dq',buoc=+(Q.get('buoc')||1),F1=3,F2=2,al=80,F=+(Q.get('F')||1),n1=2,n2=3,o=+(Q.get('o')||15),rd=rng(Date.now()%9999),lech=0,ds={dq:[],ss:[]},bao='';
const half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 125px'),show=(b,...r)=>r.forEach(e=>(e.closest('.f')||e).style.display=b?'':'none');
const AB=30,PN=.49;// hai móc cách nhau 30 cm, mỗi quả 50 g
seg('',[['dq','Đồng quy'],['ss','Song song']],mode,v=>{mode=v;buoc=1;sB.set(1);sB1();doi()});
const sB=seg('',[[1,'Bước 1'],[2,'Bước 2']],buoc,v=>{buoc=v;doi()});
const ch=f=>v=>{f(v);sB1()},r1=range('Lực F₁',1,5,.5,F1,v=>vn(v,1)+' N',ch(v=>F1=v)),r2=range('Lực F₂',1,5,.5,F2,v=>vn(v,1)+' N',ch(v=>F2=v)),r3=range('Góc α',30,120,10,al,v=>v+'°',ch(v=>al=v)),
 r4=range('Kéo một lực kế',0,10,.1,F,v=>'',v=>{F=v;bao=''}),r5=range('Số quả ở A',1,5,1,n1,v=>v,ch(v=>n1=v)),r6=range('Số quả ở B',1,5,1,n2,v=>v,ch(v=>n2=v)),r7=range('Móc treo O cách A',0,AB,.5,o,v=>vn(v,1)+' cm',v=>{o=v;bao=''});
half(r1,r2,r3,r4,r5,r6,r7);const bG=button('Ghi kết quả',ghi,true),bX=button('Xoá bảng',()=>{ds[mode]=[];bao=''});
function sB1(){lech=(rd()-.5);bao=''}function doi(){const d=mode==='dq',b=buoc===1;show(d&&b,r1,r2,r3);show(d&&!b,r4);show(!d&&b,r5,r6);show(!d&&!b,r7);show(!b,bG);show(!b&&0||ds[mode].length>0&&!b,bX);bao=''}
const hop=(a,b,q)=>Math.sqrt(a*a+b*b+2*a*b*Math.cos(q*Math.PI/180)),Fd=()=>hop(F1,F2,al)+lech*.3,// dấu đánh tay lệch chút ít
 OA=()=>AB*n2/(n1+n2),Od=()=>OA()+lech*.5;
const trung=()=>mode==='dq'?Math.abs(F-Fd())<.08:Math.abs(o-Od())<.36;
function ghi(){if(!trung()){bao=mode==='dq'?'Đầu dây cao su chưa trùng dấu A₁ nên chưa ghi được.':'Thanh chưa trùng vị trí đã đánh dấu nên chưa ghi được.';return}
  const r=mode==='dq'?[vn(F1,1),vn(F2,1),al+'°',vn(F,1),vn(hop(F1,F2,al),1)]:[vn(n1*PN,2),vn(n2*PN,2),vn((n1+n2)*PN,2),vn(o,1),vn(OA(),1)],k=r.slice(0,3).join()+lech;r.k=k;
  ds[mode]=[...ds[mode].filter(q=>q.k!==k),r].slice(-3);show(true,bX);bao=`<span class="ok">Đã ghi lần ${ds[mode].length}.</span> ${ds[mode].length<3?'Quay lại bước 1, chọn số liệu và đo tiếp.':'Đủ ba lần đo: so sánh hai cột cuối.'}`}
function luc(x,y,dx,dy,f,k,nm){// lực kế nằm dọc hướng (dx,dy), đầu móc tại (x,y)
  const a=Math.atan2(dy,dx),e=f/10*20*k;g.save();g.translate(x,y);g.rotate(a);line([[0,0],[12*k+e,0]],K.line,1.8);box(12*k+e-e*.0,-9*k,78*k,18*k,5,'#fde68a','#a16207',1.5);const p=[];for(let i=0;i<=12;i++)p.push([20*k+e+(50*k-e)*i/12,(i%2?4:-4)*k]);line(p,'#64748b',1.2);for(let i=0;i<6;i++)line([[22*k+e+i*10*k,-9*k],[22*k+e+i*10*k,-5*k]],'#a16207',1);line([[90*k+e,0],[98*k+e,0]],K.line,2);ball(103*k+e,0,6*k,'#e2e8f0');g.restore();return 108*k+e}
function nhan(nm,f,x,y,al2){const w=L(nm,x,y,{v:true,c:K.red,a:al2||'left'})+6;T(`${vn(f,1)} N`,al2==='right'?x-w:x+w,y,{a:al2||'left',s:14,w:650,halo:true})}
function dq(W,H){
  box(2,2,W-4,H-4,8,'#f8fafc','#cbd5e1',2);const R=hop(F1,F2,al),k=clamp(Math.min(W/330,H/272),.72,1.5),b1=Math.asin(F2*Math.sin(al*Math.PI/180)/R),b2=al*Math.PI/180-b1,f=buoc===1?R:F,ly=H-26,y0=q=>ly-30*k-q*6*k,cx=W/2,Oy=y0(f),My=y0(buoc===1?R:Fd());
  // đế nam châm, dây cao su
  const ds=9*k-f*.45;line([[cx,ly],[cx,Oy]],'#dc7f1e',Math.max(3,ds*.7));ball(cx,ly,9*k,'#475569');T('dây cao su',cx+15,ly-12*k,{a:'left',s:12,c:K.mut});
  const rr=Math.min(54*k,60);g.beginPath();g.arc(cx,My,rr,Math.PI,0);g.strokeStyle='#cbd5e1';g.lineWidth=1.3;g.stroke();for(let i=0;i<=18;i++){const q=Math.PI+i*Math.PI/18;line([[cx+rr*Math.cos(q),My+rr*Math.sin(q)],[cx+(rr-(i%3?4:8))*Math.cos(q),My+(rr-(i%3?4:8))*Math.sin(q)]],'#94a3b8',1)}
  if(buoc===1){const st=34*k;[[-b1,F1,'F_1'],[b2,F2,'F_2']].forEach(([q,v,nm],i)=>{const u=[Math.sin(q),-Math.cos(q)],sx=cx+u[0]*st,sy=Oy+u[1]*st;line([[cx,Oy],[sx,sy]],K.ink,1.4);const len=luc(sx,sy,u[0],u[1],v,k,nm),ex=sx+u[0]*len*.62,ey=sy+u[1]*len*.62;nhan(nm,v,ex+(i?15:-15)*k*(1+.2*Math.abs(u[1])),ey+14*Math.abs(u[0])*(1),i?'left':'right')});T(`α = ${al}°`,cx-15,ly-12*k,{a:'right',s:13,c:K.vio,w:650,halo:true})}
  else{const u=34*k;line([[cx,Oy],[cx,Oy-u]],K.ink,1.4);const len=luc(cx,Oy-u,0,-1,F,k);nhan('F',F,cx+18*k,Math.max(18,Oy-u-len*.55));for(const[q,nm]of[[-b1],[b2]])line([[cx,My],[cx+Math.sin(q)*rr*1.9,My-Math.cos(q)*rr*1.9]],'#f0a3a3',1.5,[5,5])}
  line([[cx-11,My],[cx-5,My]],K.red,2.5);line([[cx+5,My],[cx+11,My]],K.red,2.5);T('A₁',cx-21,My+4,{s:13,c:K.red,w:700,halo:true});ball(cx,Oy,4.5,K.ink)}
// độ dãn của lò xo tỉ lệ với lực kéo
function ss(W,H){
  box(2,2,W-4,H-4,8,'#f8fafc','#cbd5e1',2);const s=Math.min((W-50)/40,15),x0=W/2-20*s,X=q=>x0+(q+5)*s,ky=H/21,y0=20,tong=n1+n2,ly=H*.22;
  // lò xo treo tại hai đầu A và B (đúng giá của hai lực), thanh nghiêng theo độ dãn
  const dau=(fa,fb)=>[y0+ly+fa*ky,y0+ly+fb*ky],M=dau(n1*PN,n2*PN),u=o/AB,e=(Od()-OA())/AB,C=buoc===1?M:dau(tong*PN*(1-u),tong*PN*u),D=buoc===1?M:dau(tong*PN*(1-n2/tong-e),tong*PN*(n2/tong+e));
  const yy=(P,q)=>lerp(P[0],P[1],q/AB);
  if(buoc===2)line([[X(-5),yy(D,-5)],[X(35),yy(D,35)]],K.red,2,[7,5]);
  [[0,C[0]],[AB,C[1]]].forEach(([q,y])=>{box(X(q)-13,y0-13,26,13,3,'#475569');const p=[[X(q),y0]];for(let i=0;i<=16;i++)p.push([X(q)+(i%2?6:-6)*(i&&i<16),y0+5+(y-y0-12)*i/16]);p.push([X(q),y-3]);line(p,'#64748b',1.6)});
  line([[X(-5),yy(C,-5)],[X(35),yy(C,35)]],'#a16207',9);line([[X(-5),yy(C,-5)],[X(35),yy(C,35)]],'#fde68a',6);for(let q=0;q<=AB;q+=1)line([[X(q),yy(C,q)-3],[X(q),yy(C,q)+(q%5?0:3)]],'#854d0e',1);
  const nang=(q,n,nm)=>{const x=X(q),y=yy(C,q),h=Math.min(15,(H-y-34)/Math.max(5,n)-1.5);line([[x,y],[x,y+12]],K.line,1.6);for(let i=0;i<n;i++)box(x-11,y+12+i*(h+1.5),22,h,2,'#94a3b8','#475569',1.2);T(nm,x+(q>25?18:-19),y+19,{s:14,w:700,halo:true});return y+14+n*(h+1.5)};
  if(buoc===1){const a=nang(0,n1,'A'),b=nang(AB,n2,'B');T(`F₁ = ${vn(n1*PN,2)} N`,X(0)+16,Math.min(a-8,H-14),{a:'left',s:13,c:K.red,w:650,halo:true});T(`F₂ = ${vn(n2*PN,2)} N`,X(AB)-16,Math.min(b-8,H-14),{a:'right',s:13,c:K.red,w:650,halo:true});T('AB = 30 cm',X(15),yy(C,15)-16,{s:13,c:K.mut,halo:true})}
  else{nang(o,tong,'O');T('A',X(0),yy(C,0)+17,{s:14,w:700,halo:true});T('B',X(AB),yy(C,AB)+17,{s:14,w:700,halo:true});T('vạch đỏ: vị trí thanh ở bước 1',W/2,H-13,{s:12,c:K.red,halo:true})}}
const bang=()=>{const r=ds[mode];if(!r.length)return'';const h=mode==='dq'?['F₁ (N)','F₂ (N)','α','F đo (N)','F tính (N)']:['F₁ (N)','F₂ (N)','F (N)','OA đo (cm)','OA tính (cm)'];return`<table class="num" style="width:100%;border-collapse:collapse;text-align:center;font-size:13px;line-height:1.35"><tr>${h.map(x=>`<th style="border-bottom:1px solid #aeb8c7">${x}</th>`).join('')}</tr>${r.map(q=>'<tr>'+q.map(x=>`<td>${x}</td>`).join('')+'</tr>').join('')}</table>`};
start((W,H)=>{(mode==='dq'?dq:ss)(W,H);const ok=trung();
  say((bao?`<p>${bao}</p>`:buoc===1?(mode==='dq'?'<p>Hai lực kế kéo đầu dây cao su tới dấu A₁. Chọn F₁, F₂ và góc α rồi sang bước 2.</p>':'<p>Treo quả nặng (mỗi quả 50 g) ở A và B, ghi nhớ vị trí thanh, rồi sang bước 2 để dồn chúng về một móc.</p>')
   :ok?`<p><span class="ok">Trùng vạch!</span> ${mode==='dq'?'Một lực này gây tác dụng giống hệt hai lực lúc đầu.':'Một lực đặt ở O thay được cả hai lực.'} Bấm Ghi kết quả.</p>`
   :mode==='dq'?`<p>Chỉ dùng một lực kế: kéo ${F<Fd()?'mạnh thêm':'nhẹ bớt'} để đầu dây cao su trùng dấu A₁.</p>`:`<p>Cả ${n1+n2} quả đã treo vào móc O. Dời O về phía ${o<Od()?'B':'A'} cho thanh trùng vạch đỏ.</p>`)+(buoc===2||ds[mode].length?bang():''))},{noPause:true});
r4.closest('.f').lab.textContent='Kéo một lực kế';sB1();if(Q.has('lech'))lech=0;doi();if(Q.get('ghi')){for(const[a,b,c]of[[3,2,80],[4,3,90],[2,2,60]]){F1=a;F2=b;al=c;lech=.2;F=Math.round(Fd()*10)/10;ghi()}}
