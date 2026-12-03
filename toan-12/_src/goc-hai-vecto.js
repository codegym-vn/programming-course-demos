/*{"title":"Góc giữa hai vectơ trên hình lập phương","height":540,"out":74,"ctl":96}*/
const V={A:[0,0,0],B:[1,0,0],C:[1,1,0],D:[0,1,0],'A′':[0,0,1],'B′':[1,0,1],'C′':[1,1,1],'D′':[0,1,1]},N=Object.keys(V),q=(a,b)=>`<span class="v">${a}${b}</span>`;
const L=[
{a:['A','B′'],b:['B','C′'],e:`${q('B','C′')} = ${q('A','D′')} và tam giác AB′D′ đều, nên góc bằng 60°.`},
{a:['A','B′'],b:['C′','B'],e:`${q('C′','B')} ngược hướng với ${q('B','C′')}, nên góc là 180° ${M} 60° = 120°.`},
{a:['A','B'],b:['B','D'],e:`Góc ABD bằng 45°, nhưng B là điểm cuối của ${q('A','B')}. Góc giữa hai vectơ là 180° ${M} 45° = 135°.`},
{a:['A′','C′'],b:['B','D'],e:`${q('A′','C′')} = ${q('A','C')} và hai đường chéo của hình vuông ABCD vuông góc, nên góc bằng 90°.`},
{a:['A','B′'],b:['D','D′'],e:`${q('D','D′')} = ${q('A','A′')} và tam giác AA′B′ vuông cân, nên góc bằng 45°.`}];
const sub=(a,b)=>a.map((t,i)=>t-b[i]),add=(a,b,k=1)=>a.map((t,i)=>t+k*b[i]),dt=(a,b)=>a.reduce((s,t,i)=>s+t*b[i],0),len=a=>Math.sqrt(dt(a,a));
const vec=p=>sub(V[p[1]],V[p[0]]),deg=c=>Math.round(Math.acos(clamp(dt(vec(c.a),vec(c.b))/len(vec(c.a))/len(vec(c.b)),-1,1))*180/Math.PI);
let i=clamp((+Q.get('c')||1)-1,0,4),t=0,ok,msg;cam.yaw=-.38;cam.pitch=.3;orbit();
const rt=range('Dời vectơ đỏ về chung điểm đầu',0,100,0,v=>{t=v/100;if(!ok)msg=t===1?'Hai vectơ đã chung điểm đầu. <b>Góc bằng bao nhiêu độ?</b>':ask();upd()},v=>v+'%');rt.box=rt.closest('.f');rt.box.style.flexBasis='100%';
const B=[45,60,90,120,135].map(d=>button(d+'°',()=>{if(d===deg(L[i])){ok=1;rt.put(100);face();msg=`<span class="ok">Đúng, ${d}°.</span> ${L[i].e}`}else msg=`<span class="no">Không phải ${d}°.</span> ${t<1?'Kéo thanh trượt để hai vectơ chung điểm đầu rồi đoán lại.':'Kéo nền để xoay hình, nhìn thẳng vào mặt phẳng chứa hai vectơ.'}`;upd()})),nx=button('Cặp tiếp theo',()=>{i=(i+1)%L.length;load()},true);
B.forEach(b=>b.style.cssText='flex:1 1 44px;padding:5px 4px');
// dời vectơ đỏ rồi xoay máy nhìn về phía mặt phẳng chứa hai vectơ
function face(){const c=L[i],[a,b]=[vec(c.a),vec(c.b)];let n=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];if(n[2]<0||!n[2]&&n[1]>0)n=n.map(x=>-x);const r=Math.hypot(n[0],n[1]),y0=cam.yaw,p0=cam.pitch,t0=t;let dy=r?Math.atan2(-n[0],-n[1])+.48-y0:0;while(dy>Math.PI)dy-=2*Math.PI;while(dy<-Math.PI)dy+=2*Math.PI;const p1=Math.max(.22,Math.atan2(n[2],r)*.7);anim(1100,u=>{t=Math.max(t0,Math.min(1,u*2));cam.yaw=y0+dy*u;cam.pitch=p0+(p1-p0)*u;upd()})}
const ask=()=>`Em đoán góc giữa hai vectơ này bằng bao nhiêu độ?`;
function load(){cam.yaw=-.38;cam.pitch=.3;ok=0;t=0;rt.put(0);msg=ask();upd()}
function upd(){const c=L[i];B.forEach(b=>b.hidden=ok);nx.hidden=!ok;say(`<p>Cặp ${i+1}/${L.length}: <span style="color:${C.blue}">${q(...c.a)}</span> và <span style="color:${C.red}">${q(...c.b)}</span></p><p>${msg}</p>`);redraw()}
start((W,H)=>{const c=L[i],pa=V[c.a[0]],a=vec(c.a),b=vec(c.b),pts=[...N.map(n=>V[n]),add(pa,b)],g=[0,1,2].map(j=>{const o=pts.map(p=>p[j]);return(Math.min(...o)+Math.max(...o))/2}),rad=Math.max(...pts.map(p=>len(sub(p,g)))),k=Math.min(W*.46,H*.48)/rad,P=v=>pr3(sub(v,g),k,W/2,H/2),sb=add(V[c.b[0]],sub(pa,V[c.b[0]]),t);
  const S=solid(N.map(n=>sub(V[n],g)),[[0,1,2,3],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]],k,W/2,H/2,{c:'#7b8794'});
  if(ok&&t===1){const u=add([0,0,0],a,1/len(a)),w0=add(b,u,-dt(b,u)),w=add([0,0,0],w0,1/len(w0)),th=deg(c)*Math.PI/180,R=.32,arc=[];for(let j=0;j<=24;j++){const s=th*j/24;arc.push(P(add(add(pa,u,R*Math.cos(s)),w,R*Math.sin(s))))}poly([P(pa),...arc],{f:C.org,fo:.25,c:C.org,w:2});const m=P(add(add(pa,u,.55*Math.cos(th/2)),w,.55*Math.sin(th/2)));txt(m[0],m[1],deg(c)+'°',{c:C.org,s:17,w:700})}
  if(t>0)arrow(...P(V[c.b[0]]).slice(0,2),...P(V[c.b[1]]).slice(0,2),'#f0b4b4',2.5);
  const ar=(s,v,col)=>{const x=P(s),y=P(add(s,v));arrow(x[0],x[1],y[0],y[1],col,4)};ar(pa,a,C.blue);ar(sb,b,C.red);
  const o=P([.5,.5,.5]);N.forEach((n,j)=>{const x=S[j][0]-o[0],y=S[j][1]-o[1],l=Math.hypot(x,y)||1;txt(S[j][0]+x/l*17,S[j][1]+y/l*15,n,{s:16})})});load();
