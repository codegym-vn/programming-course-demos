/*{"title":"Đồ thị độ dịch chuyển - thời gian","height":600,"out":68,"label":"Xe chạy trên đường thẳng theo đồ thị độ dịch chuyển theo thời gian, kéo các điểm để đổi đồ thị; phía trên ghi vận tốc từng đoạn"}*/
let d=[0,10,20,20,30,10],t=0,run=false,sel=1,ch=0;
const V=()=>d.slice(1).map((x,i)=>(x-d[i])/2),at=t=>{const i=Math.min(4,Math.floor(t/2));return lerp(d[i],d[i+1],(t-i*2)/2)};
const CH=[['Xuất phát từ gốc, đi đều theo chiều dương 4 s, đứng yên 2 s, rồi đi đều về gốc đúng lúc 10 s.',v=>!d[0]&&v[0]>0&&v[0]===v[1]&&!v[2]&&v[3]===v[4]&&!d[5]],
 ['Đi ngược chiều dương suốt 10 s với vận tốc không đổi −5 m/s.',v=>v.every(x=>x===-5)],
 ['Đi theo chiều dương: 4 s đầu đều, 4 s sau vẫn đều nhưng chậm bằng một nửa, 2 s cuối đứng yên.',v=>v[0]>0&&v[0]===v[1]&&v[2]===v[3]&&v[0]===2*v[2]&&!v[4]]];
const se=select('Chọn điểm lúc',[0,1,2,3,4,5].map(i=>[i,i*2+' s']),1,v=>{sel=+v;r.put(d[sel])});
const r=range('Độ dịch chuyển',-20,40,2,d[1],v=>vn(v,0)+' m',v=>{d[sel]=v;stop()});
button('Cho xe chạy',()=>{t=0;run=true;running=true},true);
const cs=select('',[[0,'Thử thách 1'],[1,'Thử thách 2'],[2,'Thử thách 3']],0,v=>{ch=+v;stop()});cs.setAttribute('aria-label','Chọn thử thách');
const nb=h=>h.replace(/(\d) (m\/s|m|s)\b/g,'$1\u00a0$2');
function stop(){run=false;t=0}
let A;drags(()=>A?d.map((v,i)=>({x:A.X(i*2),y:A.Y(v),on(px,py){sel=i;se.value=i;d[i]=clamp(Math.round((40-(py-A.Y(40))/(A.Y(-20)-A.Y(40))*60)/2)*2,-20,40);r.put(d[i]);stop()}})):[]);
function car(x,y,s,dir){g.save();g.translate(x,y);g.scale(s*dir,s);g.beginPath();g.moveTo(-23,-6);g.lineTo(-22,-15);g.lineTo(-14,-17);g.lineTo(-8,-25);g.lineTo(6,-25);g.lineTo(13,-16);g.lineTo(21,-13);g.lineTo(23,-6);g.closePath();g.fillStyle='#f59e0b';g.fill();g.strokeStyle='#92400e';g.lineWidth=1.3;g.lineJoin='round';g.stroke();g.beginPath();g.moveTo(-11,-17);g.lineTo(-6.5,-23);g.lineTo(5,-23);g.lineTo(10,-17);g.closePath();g.fillStyle='#dbeafe';g.fill();for(const w of[-13,13]){ball(w,-5,5,'#334155');ball(w,-5,2,'#cbd5e1')}g.restore()}
start((W,H,dt)=>{if(run){t+=dt*1.25;if(t>=10){t=10;run=false}}
  const v=V(),i=Math.min(4,Math.floor(t/2)),cv=v[i],pos=at(t),yr=62,x0=36,w=W-70,X=p=>24+(p+20)/60*(W-48);
  ground(6,W-6,yr);for(let p=-20;p<=40;p+=10){line([[X(p),yr],[X(p),yr+5]],K.line,1.4);T(p===0?'0':vn(p,0)+(p===40?' m':''),X(p),yr+16,{s:12,min:11,c:K.mut,halo:true})}
  line([[X(0),yr],[X(0),yr-36]],K.red,1.6);T('gốc',X(0),yr-44,{s:12,min:11,c:K.red});
  const b=t>0&&t<10?cv:v[0],cs=clamp(W/640,.8,1.1);car(X(pos),yr,cs,b<0?-1:1);
  if(t>0&&t<10&&cv){const dx=cv*2.6,sx=X(pos),fl=sx+dx>W-24||sx+dx<24;arrow(sx,yr-33,sx+dx,yr-33,K.blue,3);L('v',fl?sx-Math.sign(dx)*12:sx+dx+Math.sign(dx)*11,yr-34,{c:K.blue,v:true})}
  const top=yr+82,h=H-top-12;A=axes(x0,top,w,h,{x:[0,10,2],y:[-20,40,10],xl:'t (s)',yl:'d (m)'});
  v.forEach((q,k)=>{const a=A.X(k*2),on=t>0&&k===i,ww=A.X(2)-A.X(0);box(a+2,top-41,ww-4,20,4,on?K.blue:'#eef3fd');T(vn(q,0)+(W>560?' m/s':''),a+ww/2,top-30.5,{s:13,min:12,w:650,c:on?'#fff':K.blue})});T('v',x0-10,top-31,{s:14,w:650,c:K.blue});if(W<=560)T('m/s',x0+w+17,top-31,{s:12,c:K.blue})
  if(t>0){line([[A.X(t),A.Y(0)],[A.X(t),A.Y(pos)]],K.red,1.5,[4,4])}
  for(let k=0;k<5;k++)line([[A.X(k*2),A.Y(d[k])],[A.X(k*2+2),A.Y(d[k+1])]],K.blue,t>0&&k===i?4.5:3);
  d.forEach((q,k)=>ball(A.X(k*2),A.Y(q),k===sel?8.5:7,k===sel?'#fbbf24':'#fff',0,0,K.blue));
  if(t>0)ball(A.X(t),A.Y(pos),5.5,K.red);
  const ok=CH[ch][1](v);
  say(nb(run||t>0&&t<10?`<p>Từ ${i*2} s đến ${i*2+2} s: ${cv>0?`đồ thị dốc lên, xe đi theo chiều dương, <b>v = ${vn(cv,0)} m/s</b>.`:cv<0?`đồ thị dốc xuống, xe đi ngược chiều dương, <b>v = ${vn(cv,0)} m/s</b>.`:'đồ thị nằm ngang, d không đổi nên <b>xe đứng yên</b>.'} Vận tốc là độ dốc (m trên mỗi giây).</p>`
   :`<p><b>Thử thách:</b> ${CH[ch][0]} ${ok?'<span class="ok">Đạt!</span> Cho xe chạy để xem lại.':'Kéo các điểm trên đồ thị.'}</p>`));
});
if(Q.has('d'))d=Q.get('d').split('_').map(Number);if(Q.has('ch')){ch=+Q.get('ch');cs.value=ch}if(Q.has('t')){t=+Q.get('t');running=false}r.put(d[sel]);
