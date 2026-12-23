/*{"title":"Đo góc bằng thước đo góc","height":520,"out":48}*/
const G=[[18,65],[12,140],[70,35],[35,105],[8,155]],rad=d=>d*Math.PI/180,mod=(a,m)=>((a%m)+m)%m;
let i=clamp((+Q.get('c')||1)-1,0,4),dx,dy,rot,ans,R=150;
const rr=range('Xoay thước',-180,180,0,v=>{if(ans)ans=0;rot=v;upd()},v=>neg(v)+'°');
const bo=button('Đặt tâm vào O',()=>{dx=dy=0;upd()}),b1=button('',()=>pick(b1.v)),b2=button('',()=>pick(b2.v)),nx=button('Góc khác',()=>{i=(i+1)%G.length;load()},true);
// góc của tia so với thước (0..360, đã dính vạch khi lệch dưới 2,5 độ)
const snap=()=>{for(const d of[G[i][0],G[i][0]+G[i][1]])for(const z of[0,180]){const e=mod(d-rot-z+180,360)-180;if(Math.abs(e)<=2.5)return rot+e}return rot};
function read(){const r=snap(),c=!dx&&!dy,s=[G[i][0],G[i][0]+G[i][1]].map(d=>mod(Math.round(d-r),360));
  const k=s.findIndex(x=>x===0||x===180),o=s[1-k];return{r,c,k,s:k<0?null:o,inner:s[k]===0,ok:c&&k>=0&&o>0&&o<180}}
function load(){const nar=stage.clientWidth<480;dx=nar?-22:-110;dy=nar?-44:-26;rot=i%2?14:-22;ans=0;rr.put(rot);upd()}
function pick(v){const q=read();ans=v===G[i][1]?1:-1;const ray='xy'[q.k],vg=q.inner?'trong':'ngoài';
  say(ans>0?`<p><span class="ok">Đúng, góc xOy bằng ${v}°.</span> Tia O${ray} qua vạch 0 của vòng ${vg}, nên số đo của góc cũng đọc trên vòng ${vg}.</p>`:`<p><span class="no">${v}° là số ở vòng kia.</span> Tia O${ray} qua vạch 0 của vòng ${vg}. Em đọc lại trên đúng vòng đó nhé.</p>`);ui(q);redraw()}
function ui(q){for(const b of[b1,b2])b.hidden=!q.ok||ans>0;bo.hidden=q.c;nx.hidden=ans<=0;if(q.ok){const v=[q.s,180-q.s].sort((a,b)=>a-b);[b1,b2].forEach((b,j)=>{b.v=v[j];b.textContent=v[j]+'°'})}}
function upd(){const q=read();ans=0;ui(q);say(`<p>${!q.c?'Kéo <b>tâm thước</b> (chấm đỏ) vào đỉnh O để bắt đầu đo góc xOy.':q.k<0?'Tâm thước đã trùng đỉnh O. Giờ xoay thước để <b>một cạnh của góc đi qua vạch 0</b>.':!q.ok?`Tia O${'xy'[q.k]} đã qua vạch 0, nhưng cạnh còn lại nằm ngoài thước. Em xoay thước thêm nửa vòng.`:`Tia O${'xy'[q.k]} đã qua vạch 0. Tia O${'xy'[1-q.k]} qua vạch có hai số. <b>Góc xOy bằng số nào?</b>`}</p>`);redraw()}
load();start((W,H)=>{const nar=W<480;R=nar?Math.min(W/2-8,H*.5):Math.min(W/2-36,H*.62,215);const O=[W/2,H-Math.max(34,(H-R)*.56)],q=read(),[a,v]=G[i],T=[O[0]+dx,O[1]+dy],P=(d,r)=>[O[0]+r*Math.cos(rad(d)),O[1]-r*Math.sin(rad(d))];
  const r0=nar?4:2;let g='';for(let s=0;s<=180;s++){const c=Math.cos(rad(s)),n=-Math.sin(rad(s)),t=s%10?s%5?.955:.935:.91;g+=`<path d="M${R*c} ${R*n}L${R*t*c} ${R*t*n}" stroke="#64748b" stroke-width="${s%10?.7:1.4}"/>`;
    if(s%10===0){const z=clamp(s,r0,180-r0),L=(r,x,f,col)=>g+=`<text transform="translate(${r*Math.cos(rad(z))} ${-r*Math.sin(rad(z))}) rotate(${90-z})" text-anchor="middle" dominant-baseline="central" font-size="${x===180&&!nar?f*.8:f}" font-weight="650" fill="${col}">${x}</text>`;
      if(!nar||s%20===0){L(R*.84,180-s,nar?14:13,'#b45309');L(R*(nar?.67:.7),s,nar?14:12,'#1d4ed8')}}}
  svg+=`<clipPath id="k"><rect x="-4" width="${W+8}" height="${H}"/></clipPath><g clip-path="url(#k)"><g transform="translate(${T}) rotate(${-q.r})"><path d="M${R} 0A${R} ${R} 0 0 0 ${-R} 0L${-R} 9L${R} 9Z" fill="#fef9c3" fill-opacity=".8" stroke="#a16207" stroke-width="1.5"/>${g}<path d="M${-R} 0L${R} 0" stroke="#64748b"/></g></g>`;
  [[a,'x'],[a+v,'y']].forEach(([d,t])=>{const e=P(d,R+(nar?5:16)),m=nar?P(d+(t==='x'?-11:11),R*.42):P(d,R+27);ln(...O,...e,C.ink,2.6);txt(...m,t,{i:1,s:16})});
  txt(O[0]+(a<90?-6:6),O[1]+19,'O',{s:16});dot(...O,C.ink,4);
  if(ans<=0)grip(...T,(x,y)=>{dx=x-O[0];dy=y-O[1];if(Math.hypot(dx,dy)<12)dx=dy=0;dx=clamp(dx,-W/2+20,W/2-20);dy=clamp(dy,-O[1]+30,H-O[1]-8);upd()},C.red)});
