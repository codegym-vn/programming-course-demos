/*{"title":"Trang mẫu: điểm kéo trên đồ thị và khối 3D","height":480,"out":48}*/
// Mẫu tham khảo cho người viết trang, không nhúng vào khoá nào.
let mode=Q.get('m')||'dt',a=1,x0=1.5;
const sg=seg('Chế độ',[['dt','Đồ thị'],['3d','Hình chóp']],mode,v=>{mode=v;upd()});
const ra=range('a',-3,3,a,v=>{a=v;upd()}),rx=range('x',-3,3,x0,v=>{x0=v;upd()},vn,.1);
function upd(){ra.closest('.f').hidden=rx.closest('.f').hidden=mode!=='dt';cam.on=mode==='3d';say(mode==='dt'?`<p>Kéo điểm M trên đồ thị. <b class="q">y = ${neg(a)} · ${vn(x0)}<sup>2</sup> = ${vn(a*x0*x0)}</b></p>`:'<p>Kéo để xoay hình. Cạnh bị che vẽ bằng nét đứt.</p>');redraw()}
start((W,H)=>{if(mode==='dt'){const p=plane(W,H,{x:[-4,4],y:[-4,6],eq:true});p.fn(x=>a*x*x);const y=a*x0*x0;p.clip(()=>{ln(p.X(x0),p.Y(0),p.X(x0),p.Y(y),C.org,1.5,'4 4')});if(y<p.yb&&y>p.ya){txt(p.X(x0)+16,p.Y(y)-12,'M',{c:C.red});grip(p.X(x0),p.Y(y),px=>{x0=clamp(Math.round(p.ix(px)*10)/10,-3,3);rx.put(x0);upd()},C.red)}}
  else{const P=solid([[-1,-1,-.8],[1,-1,-.8],[1,1,-.8],[-1,1,-.8],[0,0,1.2]],[[0,1,2,3],[0,1,4],[1,2,4],[2,3,4],[3,0,4]],Math.min(W,H)*.3,W/2,H/2,{f:C.blue});'ABCDS'.split('').forEach((t,i)=>txt(P[i][0],P[i][1]+(i===4?-14:15),t))}});upd();
