/*{"title":"Lực ma sát nghỉ và lực ma sát trượt","height":610,"out":64,"label":"Lực kế kéo khối gỗ trên mặt bàn và đồ thị lực ma sát theo lực kéo"}*/
// [tên, hệ số ma sát nghỉ cực đại, hệ số ma sát trượt, màu mặt bàn]
const MAT={go:['gỗ',.3,.2,'#e7c79a'],giay:['tờ giấy',.4,.3,'#f1f5f9'],nham:['giấy nhám',.55,.45,'#c9b8a6']},P1=5,DAI=.9;
let mat=Q.get('mat')||'go',n=+(Q.get('n')||1),mong='rong',F=0,x=0,v=0,auto=false,end=false,tr=null,old=[];
const N=()=>n*P1,Fn=()=>MAT[mat][1]*N(),Ft=()=>MAT[mat][2]*N();
function moi(){if(tr&&tr.hi){old=old.filter(o=>o.k!==tr.k);old.push(tr);old=old.slice(-3)}tr={k:`${MAT[mat][0]}, ${n} khối`,kk:mat+n+mong,fn:Fn(),ft:Ft(),s:0,lo:0,hi:0};F=0;x=0;v=0;auto=end=false;if(rF)rF.put(0)}
let rF=null;
select('Mặt bàn',Object.entries(MAT).map(([k,m])=>[k,m[0][0].toUpperCase()+m[0].slice(1)]),mat,k=>{mat=k;moi()});
seg('Số khối gỗ',[[1,'1'],[2,'2'],[3,'3']],n,k=>{n=k;moi()});
seg('Mặt tiếp xúc',[['rong','Rộng'],['hep','Hẹp']],mong,k=>{mong=k;moi()});
rF=range('Lực kéo F',0,9,.1,0,v=>vn(v,1)+' N',k=>{auto=false;if(end){moi();rF.put(k)}F=k});
button('Kéo mạnh dần',()=>{if(end||F>=9||v>0)moi();auto=true},true);
button('Làm lại',()=>moi());
moi();
function tick(dt){if(auto&&!end){F=Math.min(9,F+dt*(v>0?1.8:1.1));rF.put(F)}
  if(end)return;const m=N()/G;
  if(v===0&&F<=Fn()+1e-9){tr.s=Math.max(tr.s,F);return}
  if(v===0){tr.s=Fn();tr.hi=Math.max(tr.hi,F);tr.lo=F}
  v=Math.max(0,v+(F-Ft())/m*dt);x+=v*dt;tr.hi=Math.max(tr.hi,F);tr.lo=Math.min(tr.lo,F);if(x>=DAI){x=DAI;v=0;end=true;auto=false}}
const fms=()=>end?0:v>0?Ft():Math.min(F,Fn());
start((W,H,_,dt)=>{
  for(let i=0;i<5;i++)tick(dt/5);
  const wide=W>560,sw=wide?W*.54:W,sh=wide?H:H*.47,by=wide?sh*.62:sh-16,k=wide?1.2:.78;
  // mặt bàn
  if(wide)for(const q of[26,sw-46])box(q,by+14,14,sh-by-18,2,'#b08a5c','#8a6d4b',1.2);
  box(4,by,sw-12,wide?16:12,3,MAT[mat][3],'#8a6d4b',1.4);
  const px=sw-12-212*k,X=8+26*k+x/DAI*Math.max(20,px-26*k),bw=74*k,bh=(mong==='rong'?24:36)*k,dep=(mong==='rong'?30:16)*k,ox=dep*.6,oy=dep*.42;
  for(let i=0;i<n;i++){const y=by-bh*(i+1);box(X,y,bw,bh,1,i%2?'#d9a35f':'#e0ad6c','#7c4a15',1.3);line([[X+8,y+bh*.35],[X+bw-14,y+bh*.35]],'#b9803f',1);line([[X+14,y+bh*.68],[X+bw-8,y+bh*.68]],'#b9803f',1);
    g.beginPath();g.moveTo(X+bw,y);g.lineTo(X+bw+ox,y-oy);g.lineTo(X+bw+ox,y-oy+bh);g.lineTo(X+bw,y+bh);g.closePath();g.fillStyle='#b97d3b';g.fill();g.strokeStyle='#7c4a15';g.stroke();
    if(i===n-1){g.beginPath();g.moveTo(X,y);g.lineTo(X+ox,y-oy);g.lineTo(X+bw+ox,y-oy);g.lineTo(X+bw,y);g.closePath();g.fillStyle='#f0c78d';g.fill();g.stroke()}}
  // lực kế: ống, lò xo, kim, tay
  const cy=by-bh*.5,gx=X+bw+ox+8*k,ke=F/9*34*k;line([[X+bw+ox*.5,cy],[gx+12*k,cy]],K.line,1.6);
  const ox2=gx+12*k+ke*.4;line([[gx,cy],[ox2+10*k,cy]],K.line,1.8);
  box(ox2,cy-9*k,78*k,18*k,5,'#fff',K.line,1.6);const p=[];for(let i=0;i<=14;i++)p.push([ox2+8*k+(30*k+ke)*i/14*.8,cy+(i%2?4:-4)*k*(i&&i<14?1:0)]);line(p,'#64748b',1.2);
  line([[ox2+78*k,cy],[ox2+90*k,cy]],K.line,2);box(ox2+88*k,cy-8*k,15*k,17*k,6,'#f2c9a1','#8a5a33',1.3);
  T(vn(F,1)+' N',ox2+39*k,cy-19*k,{s:14,w:700,min:13,c:K.red,halo:true});
  // vectơ
  const s=wide?8:4.8,ty=by-bh*n-oy-(wide?20:9),cx=X+bw/2+ox/2;
  if(!end){vec(cx,ty,F*s,0,K.red,'F',{oy:-3});vec(cx,ty,-fms()*s,0,K.org,'F_ms',{oy:-3,ox:-6});if(F*s>3)ball(cx,ty,wide?3:1.5,K.ink)}
  T(end?'Hết mặt bàn':v>0?'Đang trượt':'Đứng yên',8,14,{a:'left',s:14,w:650,c:v>0?K.blue:K.mut});
  T(`Áp lực lên bàn: ${N()} N`,sw-12,14,{a:'right',s:14,c:K.mut});
  // đồ thị
  const gxx=wide?W*.54+34:34,gy=wide?34:sh+34,gw=W-gxx-24,gh=(wide?H:H)-gy-24,A=axes(gxx,gy,gw,gh,{x:[0,9,1],y:[0,9,wide?1:3],xl:'lực kéo (N)',yl:'lực ma sát (N)'});
  const ve=(o,c,w,lab)=>{line([[A.X(0),A.Y(0)],[A.X(o.s),A.Y(o.s)]],c,w);if(o.hi){line([[A.X(o.fn),A.Y(o.fn)],[A.X(o.fn),A.Y(o.ft)]],c,w*.7,[3,4]);line([[A.X(o.lo),A.Y(o.ft)],[A.X(Math.max(o.hi,o.fn)),A.Y(o.ft)]],c,w);if(lab)T(o.k,A.X(Math.max(o.hi,o.fn))+5,A.Y(o.ft)-1,{a:'left',s:12,min:11,c:K.mut,halo:true})}};
  for(const o of old)if(o.kk!==tr.kk)ve(o,'#a3afbf',2,A.X(Math.max(o.hi,o.fn))<W-95);ve(tr,K.org,3);
  if(!end)ball(A.X(F),A.Y(fms()),5.5,K.org);
  say(end?`<p><b>Ma sát trượt đo được ${vn(Ft(),1)} N</b>, nhỏ hơn lực cần để bắt đầu trượt (${vn(Fn(),1)} N). Đổi một yếu tố (mặt bàn, số khối hoặc mặt tiếp xúc) rồi kéo lại để so sánh.</p>`
   :v>0?`<p>Khối gỗ trượt: lực ma sát giữ ở ${vn(Ft(),1)} N dù kéo mạnh hay nhẹ hơn. Nó chỉ phụ thuộc áp lực và vật liệu của hai mặt.</p>`
   :F>0?`<p>Khối gỗ chưa trượt vì lực ma sát nghỉ ${vn(F,1)} N vừa đúng bằng lực kéo. Kéo mạnh thêm nữa xem sao.</p>`
   :`<p>Tăng dần lực kéo và theo dõi lực ma sát trên đồ thị. Khối gỗ bắt đầu trượt khi lực kéo bằng bao nhiêu?</p>`);
},{noPause:true});
if(Q.has('F')){F=+Q.get('F');rF.put(F)}
