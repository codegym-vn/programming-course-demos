/*{"title":"Gia tốc phụ thuộc lực và khối lượng","height":620,"out":68,"label":"Xe trượt trên đệm khí được quả nặng kéo qua ròng rọc, hai cổng quang điện đo thời gian; hai đồ thị gia tốc theo lực và theo nghịch đảo khối lượng"}*/
const D=.5,R=rng(Date.now()%1e6);let F=1,m=.5,t=0,st=0,d=[],last=null;
const acc=(F,m)=>F/m,tE=()=>Math.sqrt(2*D/acc(F,m)),eq=(a,b)=>Math.abs(a-b)<1e-6;
range('Lực kéo F (quả nặng)',1,3,.5,F,v=>vn(v,1)+' N',v=>{F=v;st=t=0});
range('Khối lượng cả hệ m',.5,1,.1,m,v=>vn(v,1)+' kg',v=>{m=Math.round(v*10)/10;st=t=0});
const go=button('Thả xe',()=>{if(st===1)return;st=1;t=0},true);button('Xoá số liệu',()=>{d=[];st=t=0;last=null});
function rec(F,m){const t=Math.round(Math.sqrt(2*D*m/F)*(1+(R()+R()-1)*.012)*1000)/1000,o={F,m,t,a:2*D/t/t};d=d.filter(q=>!(eq(q.F,F)&&eq(q.m,m)));d.push(o);return last=o}
start((W,H,dt)=>{const T1=tE();if(st===1){t+=dt*.7;if(t>=T1+.04){t=T1+.04;st=2;rec(F,m)}}
  const th=Math.min(150,H*.42),y=58,xa=W<480?58:90,xb=W-(W<480?76:120),k=(xb-xa)/(D+.13),X=v=>xa+v*k,px=W-(W<480?26:44),s=clamp(W/620,.7,1),x=Math.min(D+.04,acc(F,m)*t*t/2);
  // băng đệm khí
  box(8,y,px-20,12,2,'#cbd5e1','#64748b',1.4);for(let i=16;i<px-18;i+=9)ball(i,y+4,1,'#64748b',0,0,'#64748b');line([[26,y+12],[26,y+30]],'#64748b',4);line([[px-40,y+12],[px-40,y+30]],'#64748b',4);
  // ròng rọc, dây, quả nặng
  const cw=44*s,xc=X(x)-5*s,wy=y+20+x*k*Math.min(1,(th-y-62)/(D*k+1));line([[xc,y-12*s],[px,y-12*s]],'#1f2937',1.5);line([[px+11*s,y],[px+11*s,wy]],'#1f2937',1.5);line([[px-14,y+4],[px,y]],'#64748b',4);ball(px,y-1,11*s,'#e2e8f0',0,0,'#475569');ball(px,y-1,2.5,'#475569');
  const n=Math.round(F/.5),hh=n*4+5;box(px+11*s-9,wy,18,hh,2,'#b45309','#78350f',1.3);for(let i=1;i<n;i++)line([[px+11*s-9,wy+i*hh/n],[px+11*s+9,wy+i*hh/n]],'#78350f',1);
  // xe trượt, gia trọng và tấm chắn sáng: mép trước tấm chắn là mốc
  box(xc-cw,y-18*s,cw,16*s,3,'#2563eb','#1e3a8a',1.6);const e=Math.round((m-.5)*10);for(let i=0;i<e;i++)box(xc-cw+3*s+i%3*13*s,y-18*s-6*(1+Math.floor(i/3)),12*s,5.5,1,'#94a3b8','#475569',1);box(X(x)-11*s,y-32*s,6*s,14*s,1,'#111827');
  for(const[g0,nm]of[[0,'1'],[D,'2']]){const q=X(g0)+3;line([[q-6,y+14],[q-6,y-38*s],[q+6,y-38*s]],'#1f2937',4);ball(q,y-27*s,2.6,'#ef4444',0,0,'#991b1b');T('cổng '+nm,q,y-38*s-10,{s:12,min:11})}
  T('d = 0,5 m',(X(0)+X(D))/2,y+24,{s:13,halo:true});
  const shown=st===1?Math.min(t,T1):st===2?last.t:0;box(W/2-32,y+36,64,24,5,'#2b0b0b','#64748b',2);T(shown.toFixed(3),W/2,y+48.5,{c:'#ff5a4d',w:700,s:16,min:14});
  if(st!==2&&x<.2)vec(px+11*s,wy+hh,0,F*9+4,K.green,'F',{ox:-14,oy:-13});
  // đồ thị
  const gt=th+38,gh=H-gt-22,gap=W<480?34:50,gw=(W-gap*2-(W<480?22:40))/2,mk=(x0,o,title,sel,fx)=>{const A=axes(x0,gt,gw,gh,o);T(title,x0+gw/2+10,gt-28,{s:13,min:11,w:650});
    const p=d.filter(sel);if(p.length>2){const k=p.reduce((s,q)=>s+q.a*fx(q),0)/p.reduce((s,q)=>s+fx(q)**2,0),mx=Math.min(o.x[1],o.y[1]/k);line([[A.X(0),A.Y(0)],[A.X(mx),A.Y(k*mx)]],K.vio,1.8)}
    for(const q of p)ball(A.X(fx(q)),A.Y(Math.min(7,q.a)),q===last?5.5:4.5,q===last?'#f59e0b':'#fbbf24')};
  mk(gap-8,{x:[0,3,1],y:[0,7,1],xl:'F (N)',yl:'a (m/s²)'},'Khi m = '+vn(m,1)+' kg',q=>eq(q.m,m),q=>q.F);
  mk(gap*2+gw+(W<480?0:8),{x:[0,2,W<480?1:.5],y:[0,7,1],xl:'1/m (1/kg)',yl:'a (m/s²)',xd:W<480?0:1},'Khi F = '+vn(F,1)+' N',q=>eq(q.F,F),q=>1/q.m);
  const a=d.filter(q=>eq(q.m,m)).length,b=d.filter(q=>eq(q.F,F)).length;
  say(st===2?`<p><b>a = 2d/t² = 1/${vn(last.t,3)}² = ${vn(last.a,2)} m/s².</b> ${a>2&&b>2?'Hai đồ thị đều thẳng qua gốc: a tỉ lệ thuận với F, tỉ lệ nghịch với m.':a>2?'Giữ m, tăng F thì a tăng tỉ lệ thuận. Giờ giữ F và đổi khối lượng.':b>2?'Giữ F, hệ càng nặng thì a càng nhỏ. Giờ giữ m và đổi lực kéo.':'Giữ nguyên khối lượng, đổi F rồi thả tiếp để có ít nhất 3 điểm.'}</p>`
   :st?'<p>Lực F kéo cả xe lẫn quả nặng cùng tăng tốc, nên m là khối lượng của cả hệ.</p>':d.length?'<p>Thả xe để thêm một điểm vào đồ thị. Mỗi lần chỉ đổi một đại lượng.</p>':'<p>F là trọng lượng quả nặng, kéo cả xe và quả nặng (khối lượng m). Giữ m, thả xe với ba giá trị F rồi xem đồ thị bên trái.</p>');
},{noPause:true});
if(Q.has('n')){for(const f of[1,2,3])rec(f,.5);if(Q.get('n')>1)for(const q of[1,.7,.5])rec(1,q);rec(1,.5);t=tE()+.04;st=2}if(Q.has('run'))go.click();
