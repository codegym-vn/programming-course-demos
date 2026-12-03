/*{"title":"Định luật Boyle: nén khí ở nhiệt độ không đổi","height":620,"out":62,"label":"Xi lanh chứa khí có pit-tông và áp kế, bảng số liệu và đồ thị áp suất theo thể tích"}*/
// pV = 40 (10⁵ Pa·cm³) ở 300 K. ?V=cm³ ; T=300|350|400 ; do=1 ghi sẵn ; do=2 ghi cả ba nhiệt độ ; dt=V|N (p–V hoặc p–1/V)
const TS=[[300,'27 °C',K.blue],[350,'77 °C',K.org],[400,'127 °C',K.red]],NX=7,rd=rng(Math.floor(Math.random()*1e6)+5);let V=+(Q.get('V')||40),To=+(Q.get('T')||300),dt0=Q.get('dt')||'V',D={300:[],350:[],400:[]},Tv=To,cuoi='';rd();
const p=(V,T)=>40*T/300/V,khi=nhKhi(70,5),st=seg('Nhiệt độ khí',TS.map(t=>[t[0],t[1]]),To,v=>{To=v;cuoi='T'}),sd=seg('Đồ thị',[['V','p – V'],['N','p – 1/V']],dt0,v=>dt0=v),rV=range('Thể tích',16,60,1,V,v=>v+' cm³',v=>{V=v;cuoi='V'}),bg=button('Ghi số liệu',()=>ghi(),true),bx=button('Xoá',()=>D[To]=[]);rV.closest('.f').style.flex='1 1 120px';
function ghi(){const d=D[To];if(d.length>=NX||d.some(q=>q[0]===V))return;d.push([V,Math.round(p(V,To)*(1+(rd()-.5)*.014)*100)/100]);d.sort((a,b)=>a[0]-b[0]);cuoi='ghi'}
if(Q.get('do')){const a=To,b=V;for(To of Q.get('do')==='2'?[300,350,400]:[a])for(V of[18,22,28,36,46,58])ghi();To=a;V=b}
let hs=[];drags(()=>hs);
start((W,H,dt,ui)=>{Tv+=(To-Tv)*Math.min(1,ui*2.5);const w=W>560,cw=w?W*.36:W,ch=w?H:H*.39,xw=w?112:96,hs0=w?H*.7:ch-32,x=w?28:30,yb=w?H-16:ch-6,yt=yb-hs0,px=(hs0-26)/62,py=yb-V*px,pa=p(V,Tv),cl=nhMau((Tv-250)/170,.28);
  g.fillStyle=cl;g.fillRect(x,py,xw,yb-py);khi.buoc(running?dt:0,xw,yb-py,80*Math.sqrt(Tv/300));khi.ve(x,py,xw,yb-py,w?3.2:2.6,nhMau((Tv-250)/170));nhXi(x,yt,xw,hs0,py,Math.max(6,Math.min(44,py-yt+(w?24:6))));
  for(let v=0;v<=60;v+=10){const y=yb-v*px;line([[x+xw-12,y],[x+xw-3,y]],'#1f2937',1.4);if(v)T(v,x+xw-24,y,{s:12,min:11,w:600,halo:'rgba(255,255,255,.8)'})}
  arrow(x-13,py+22,x-13,py+2,K.blue,2);arrow(x-13,py-34,x-13,py-14,K.blue,2);
  const r=w?44:38,gx0=w?x+xw+66:W*.62,gy0=w?yb-r-34:ch*.44;line([[x+xw+3,yb-14],[gx0,yb-14],[gx0,gy0+r]],'#64748b',6);line([[x+xw+3,yb-14],[gx0,yb-14],[gx0,gy0+r]],'#e2e8f0',2.5);nhApKe(gx0,gy0,r,pa,3,w?'':'');T(vn(pa,2)+'·10⁵ Pa',gx0,gy0-r-13,{s:16,min:14,w:750,c:K.vio,halo:true});
  if(w)T(V+' cm³',x+xw/2,yb-9,{s:14,w:700,c:K.blue,halo:true});else T('V = '+V+' cm³',W-44,ch-10,{s:14,w:700,c:K.blue,halo:true});
  hs=[{x:x+xw/2,y:py-24,r:50,on:(_,y)=>{V=Math.round(clamp((yb-y-24)/px,16,60));rV.put(V);cuoi='V'}}];
  // đồ thị
  const gx=w?cw+52:38,gy=w?30:ch+28,gw=W-gx-28,gh=H-gy-(w?98:84),N=dt0==='N',A=axes(gx,gy,gw,gh,{x:N?[0,.06,.01]:[0,60,10],y:[0,3,w?.5:1],xd:N?2:0,yd:w?1:0,xl:N?'1/V (1/cm³)':'V (cm³)',yl:'p (10⁵ Pa)'}),fx=v=>A.X(N?1/v:v);
  let le=0;for(const[t,n,c]of TS){const d=D[t];if(d.length>=4){const k=d.reduce((a,q)=>a+q[0]*q[1],0)/d.length;if(N)line([[A.X(0),A.Y(0)],[A.X(Math.min(.06,3/k)),A.Y(Math.min(3,k*.06))]],c,2);else plot(A,v=>k/v,Math.max(14,k/3),60,c,2);const i=le++,X=N?gx+16:gx+gw-66;line([[X,gy+12+i*19],[X+16,gy+12+i*19]],c,3);T(n,X+21,gy+12+i*19,{s:14,min:12,w:650,c,a:'left',halo:true})}
    d.forEach(q=>ball(fx(q[0]),A.Y(q[1]),4.5,c,'','','#fff'))}
  const q=[fx(V),A.Y(pa)];if(q[0]<=gx+gw+2){line([[q[0]-7,q[1]],[q[0]+7,q[1]]],'#1f2937',1.6);line([[q[0],q[1]-7],[q[0],q[1]+7]],'#1f2937',1.6)}
  const d=D[To],x0=gx-(w?40:36);nhBang(x0,H-(w?62:56),W-x0-4,w?20:18,w?64:48,NX,[[w?'V (cm³)':'V',K.blue,d.map(q=>q[0])],[w?'p (10⁵ Pa)':'p',K.vio,d.map(q=>vn(q[1],2))],['p·V',K.ink,d.map(q=>vn(q[0]*q[1],1))]]);
  bg.disabled=d.length>=NX||d.some(q=>q[0]===V);const du=TS.filter(t=>D[t[0]].length>=4).length;
  say(`<p>${du>1?'Mỗi nhiệt độ cho một đường đẳng nhiệt. Nhiệt độ cao hơn thì tích pV lớn hơn nên đường nằm <b>cao hơn</b>.':d.length>=4?(N?'Các điểm nằm trên đường thẳng kéo dài qua gốc toạ độ, vậy p <b>tỉ lệ thuận với 1/V</b>.':'Hàng p·V gần như không đổi: p <b>tỉ lệ nghịch với V</b>. Xem đồ thị p – 1/V, rồi đo lại ở nhiệt độ khác.'):cuoi==='V'&&!d.length?`Thể tích ${V<40?'giảm nên phân tử va vào thành bình dày hơn, áp suất tăng':'tăng nên phân tử va vào thành bình thưa hơn, áp suất giảm'}. Bấm <b>Ghi số liệu</b>.`:`Kéo pit-tông chậm để nhiệt độ không đổi, ghi ít nhất 4 cặp (V, p) khác nhau. Đã có ${d.length}.`}</p>`)
},{noPause:true});
