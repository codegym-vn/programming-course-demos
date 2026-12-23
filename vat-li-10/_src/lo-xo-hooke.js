/*{"title":"Lực đàn hồi của lò xo","height":600,"out":66,"label":"Lò xo treo quả nặng bên cạnh thước và đồ thị lực đàn hồi theo độ dãn"}*/
// [tên, độ cứng N/m, giới hạn đàn hồi N, màu]; dài tự nhiên 10 cm; mỗi quả nặng 100 g
const LX={a:['Mềm',50,5.5,'#2563eb'],b:['Vừa',80,9,'#0f766e'],c:['Cứng',160,20,'#b45309']},L0=10,PQ=.98,NM=8;
let lx=Q.get('lx')||'a',n=+(Q.get('n')||0),x=0,v=0,du={a:0,b:0,c:0},dd={a:[[0,0]],b:[[0,0]],c:[[0,0]]};
seg('Lò xo',Object.entries(LX).map(([k,q])=>[k,q[0]]),lx,k=>{lx=k;n=0;rN.put(0);x=du[k];v=0});
const rN=range('Số quả nặng 100 g',0,NM,1,n,q=>q,q=>n=q);
button('Thay lò xo mới',()=>{n=0;rN.put(0);du[lx]=0;dd[lx]=[[0,0]];x=v=0});
// độ dãn cân bằng (cm) khi lực F; quá giới hạn thì dãn thêm nhanh và để lại phần dãn vĩnh viễn
const hong=(k,F)=>{const[,kk,Fg]=LX[k];return F>Fg?(F-Fg)/kk*100*1.1:0},dan=(k,F)=>{du[k]=Math.max(du[k],hong(k,F));return F/LX[k][1]*100+du[k]};
function buoc(dt){const F=n*PQ,g0=dan(lx,F),w=13;for(let i=0;i<8;i++){const h=dt/8;v+=(-(x-g0)*w*w-v*5.5)*h;x+=v*h}
  if(Math.abs(x-g0)<.03&&Math.abs(v)<.2){x=g0;v=0;if(!dd[lx].some(q=>Math.abs(q[0]-g0)<.02&&Math.abs(q[1]-F)<.01))dd[lx].push([g0,F])}}
start((W,H,_,dt)=>{
  buoc(dt);const wide=W>560,sw=wide?W*.4:W*.42,y0=18,s=(H-y0-12)/(L0+21+7.2),cx=wide?sw*.6:sw*.64,rx=wide?sw*.2:6,rw=wide?44:34,[ten,k,Fg,c]=LX[lx],Y=q=>y0+q*s,yl=Y(L0+x);
  ground(rx-4,sw-4,y0,true);box(rx,y0,rw,s*34,3,'#fef3c7','#a16207',1.3);for(let i=0;i<=33;i++){const l=i%5?7:13;line([[rx+rw,Y(i)],[rx+rw-l,Y(i)]],'#713f12',i%5?1:1.6);if(i%5===0&&i)T(i,rx+(wide?14:10),Y(i),{s:12,min:11,c:'#713f12'})}
  const p=[[cx,y0],[cx,y0+5]],N=22,r=wide?14:11;for(let i=0;i<=N;i++)p.push([cx+(i&&i<N?(i%2?r:-r):0),lerp(y0+5,yl-5,i/N)]);p.push([cx,yl]);line(p,c,lx==='a'?2:lx==='b'?2.8:3.8);
  line([[rx+rw+1,yl],[cx+r+5,yl]],K.red,1.6);g.beginPath();g.moveTo(rx+rw-1,yl);g.lineTo(rx+rw+8,yl-4);g.lineTo(rx+rw+8,yl+4);g.fillStyle=K.red;g.fill();
  line([[rx+rw+2,Y(L0)],[cx+r+8,Y(L0)]],'#94a3b8',1.3,[4,4]);
  const h=Math.min(16,s*.86);line([[cx,yl],[cx,yl+8]],K.ink,2);for(let i=0;i<n;i++)box(cx-17,yl+8+i*h,34,h-1.5,2,'#94a3b8','#334155',1.2);
  const gx=sw+(wide?40:30),A=axes(gx,34,W-gx-18,H-60,{x:[0,25,5],y:[0,8,wide?1:2],xl:'độ dãn (cm)',yl:'F (N)'});
  for(const q in LX){const D=dd[q],P=LX[q],on=q===lx;g.globalAlpha=on?1:.45;const Fm=Math.max(...D.map(e=>e[1]));if(D.length>2){const f=Math.min(Fm,P[2]);line([[A.X(0),A.Y(0)],[A.X(f/P[1]*100),A.Y(f)]],P[3],1.8);T(P[0],A.X(f/P[1]*100)+8,A.Y(f)+12,{a:'left',s:12,c:P[3],w:650,halo:true})}for(const e of D)ball(A.X(e[0]),A.Y(e[1]),4.2,e[0]-e[1]/P[1]*100>.05?'#fff':P[3],'','',P[3]);g.globalAlpha=1}
  const F=n*PQ,yen=!v,l=L0+x,qh=du[lx]>.05;
  say(!n&&dd[lx].length<2?`<p>Treo thêm từng quả nặng, đọc thước xem lò xo dài bao nhiêu. Các điểm trên đồ thị có nằm thẳng hàng không?</p>`
   :!n&&qh?`<p><span class="no">Lò xo không về 10 cm nữa</span>, nay dài ${vn(L0+du[lx],1)} cm. Nó đã bị kéo quá giới hạn đàn hồi.</p>`
   :F>Fg?`<p><span class="no">Vượt giới hạn đàn hồi.</span> Lò xo dãn nhiều hơn quy luật cũ, điểm lệch khỏi đường thẳng. Gỡ hết quả nặng ra xem lò xo dài bao nhiêu.</p>`
   :!yen&&Math.abs(x-dan(lx,F))>.3?`<p>Chờ lò xo đứng yên rồi đọc thước tại kim đỏ.</p>`
   :n?`<p>Dài ${vn(l,1)} cm, dãn ${vn(x,1)} cm. Lực đàn hồi cân bằng trọng lực: F = ${vn(F,2)} N${qh?'.':`, nên k = ${vn(F,2)} : ${vn(x/100,4).replace(/0$/,'')} ≈ ${Math.round(F/x*100)} N/m.`}</p>`
   :`<p>Gỡ hết quả nặng, lò xo về đúng 10 cm vì chưa vượt giới hạn đàn hồi. Thử lò xo khác để so độ dốc.</p>`);
},{noPause:true});
if(Q.has('n')){for(let i=0;i<=n;i++){const F=i*PQ;dd[lx].push([dan(lx,F),F])}x=dan(lx,n*PQ)}
