/*{"title":"Đo tiêu cự của thấu kính hội tụ","height":600,"out":64,"label":"Giá quang học có đèn, vật sáng hình chữ F, thấu kính và màn; nhìn ảnh trên màn để tìm chỗ rõ nét"}*/
// ?x = khoảng cách chung (mm) ; tk = 0..2 chọn thấu kính ; ghi = 3 số liệu tự động ; kq = kết quả, cham=1
// Vật và màn luôn cách đều thấu kính. Ảnh rõ và bằng vật khi d = d' = 2f. Vật cao 20 mm. Chỗ thấy rõ nhất lệch ngẫu nhiên tới 1,5 mm.
const TK=[100,75,125],TEN=['A','B','C'],h=20;let k=+(Q.get('tk')||0),x=+(Q.get('x')||40),B=[],kq=+(Q.get('kq')||60),ch=Q.has('cham'),tb='';const rd=rng(Q.has('ghi')?77:Date.now()%99991);rd();let le=0;const lai=()=>le=(rd()-.5)*3;lai();
seg('Thấu kính',TEN.map((t,i)=>[i,t]),k,i=>{k=i;B=[];ch=false;tb='';lai()});
const rx=range('Cùng cách thấu kính',40,290,1,x,v=>v+' mm',v=>{x=v;tb=''});
const bg=button('Ghi lần đo',()=>{if(B.length>2)return;const f=TK[k],m=mo();if(m>.25){tb=m>1?'Trên màn chưa có ảnh rõ, chưa ghi được. Dịch tiếp vật và màn.':'Ảnh còn hơi nhoè. Chỉnh từng chút cho nét hẳn rồi mới ghi.';return}B.push([x,x,Math.round(h*x*0+h+(rd()-.5)*1.1)]);lai();x=40;rx.put(x);tb=B.length<3?`Đã ghi lần ${B.length}. Làm lại từ đầu để giảm sai số.`:'';ui()},true);
const rk=range('Tiêu cự em tính được',50,150,1,kq,v=>v+' mm',v=>{kq=v;ch=false}),bc=button('Chấm',()=>ch=true,true),bl=button('Đo lại',()=>{B=[];ch=false;tb='';x=40;rx.put(x);ui()});rx.closest('.f').style.flex='1 1 190px';rk.closest('.f').style.flex='1 1 200px';
// độ nhoè: đường kính vệt của một điểm sáng trên màn so với độ dày nét chữ F (thấu kính mở 24 mm, nét chữ 4 mm)
function nhoe(){const f=TK[k],z=x+le;if(z<=f*1.001)return 99;const q=f*z/(z-f);return 24*Math.abs(z-q)/q/4}function mo(){return nhoe()}
function ui(){const b=B.length>2;nhHien(!b,rx,bg);nhHien(b,rk,bc,bl)}
if(Q.has('ghi')){const f=TK[k];for(let i=0;i<3;i++)B.push([2*f+[1,-2,2][i],2*f+[1,-2,2][i],[20,20,21][i]]);x=2*f}ui();
let hs=[];drags(()=>hs);
function chuF(c,x,y,s,m){c.fillRect(x-s*.28,y-s*.5,s*.17,s);c.fillRect(x-s*.11,y-s*.5,s*.43,s*.17);c.fillRect(x-s*.11,y-s*.08,s*.28,s*.16)}
start((W,H)=>{const wd=W>560,f=TK[k],th=wd?H:H,bh=wd?100:80,py=H-bh-(wd?14:8),gy=py-(wd?52:42),sc=(W-(wd?120:56))/600,cx=W/2+(wd?14:6),X=v=>cx+v*sc,dv=X(-x),dm=X(x),hg=wd?62:46;
  // giá quang học và thước
  box(6,gy,W-12,12,3,'#cbd5e1','#64748b',1.4);for(let v=-290;v<=290;v+=10){const l=v%50?4:v%100?7:10;line([[X(v),gy+12],[X(v),gy+12+l]],K.line,v%50?.8:1.4);if(v%100===0)T(Math.abs(v)+(v===0?' mm':''),X(v),gy+32,{s:13,min:11,c:K.mut})}
  const de=(u,c)=>{box(u-9,gy-10,18,12,2,'#475569','#1f2937',1.2);line([[u,gy-10],[u,gy-22]],'#64748b',4)},yt=gy-22-hg/2;
  // đèn và chùm sáng
  const lx=dv-(wd?16:11);const q=g.createLinearGradient(dv,0,dm,0);q.addColorStop(0,'rgba(253,224,71,.45)');q.addColorStop(1,'rgba(253,224,71,.12)');g.fillStyle=q;g.beginPath();g.moveTo(dv,yt-8);g.lineTo(cx,yt-hg*.42);g.lineTo(dm,yt-hg*.3);g.lineTo(dm,yt+hg*.3);g.lineTo(cx,yt+hg*.42);g.lineTo(dv,yt+8);g.fill();
  const dl=wd?34:15;de(Math.max(16,lx-dl/2));line([[Math.max(16,lx-dl/2),gy-20],[Math.max(16,lx-dl/2),yt+12]],'#64748b',4);box(Math.max(3,lx-dl),yt-13,dl,26,4,'#334155','#0f172a',1.4);
  de(dv);box(dv-4,yt-hg/2,8,hg,2,'#1f2937','#0f172a',1.2);box(dv-2,yt-9,4,18,1,'#fde047');
  de(cx);g.beginPath();g.ellipse(cx,yt,wd?9:6,hg/2+4,0,0,TAU);g.fillStyle='rgba(147,197,253,.75)';g.fill();g.strokeStyle='#2563eb';g.lineWidth=2;g.stroke();
  de(dm);box(dm-3,yt-hg/2-4,6,hg+8,1,'#f8fafc','#64748b',1.4);
  const yl=yt-hg/2-15;T('vật',Math.min(dv,cx-(wd?58:42)),yl,{s:14,w:650,halo:true});T(wd?'thấu kính '+TEN[k]:'kính '+TEN[k],cx,yl-(x*sc<70?14:0)-(wd?3:0),{s:14,w:650,c:K.blue,halo:true});T('màn',Math.max(dm,cx+(wd?58:42)),yl,{s:14,w:650,halo:true});
  for(const[a,b,t]of[[dv,cx,'d'],[cx,dm,'d′']])if(b-a>46){line([[a+6,gy-3],[b-6,gy-3]],'rgba(0,0,0,0)',1);T(t,(a+b)/2,gy-(wd?10:9),{s:14,w:700,c:K.vio,halo:true})}
  hs=[[dm,1],[dv,-1]].map(([u,s])=>({x:u,y:yt,r:32,on:a=>{if(B.length>2)return;x=clamp(Math.round((a-cx)*s/sc),40,290);rx.put(x);tb=''}}));
  // hai khung nhìn: vật và màn phóng to, cùng tỉ lệ
  const vh=yl-(wd?42:40),o=Math.min(vh-22,W*.4),pp=o/58,go=Math.max(o*.6,wd?84:62),xx=[W/2-go,W/2+go],yy=22+o/2,n=nhoe(),z=x+le,qq=f*z/(z-f),m=z>f?x/z:0;
  [['vật cao 20 mm',0],['ảnh trên màn',1]].forEach(([t,i])=>{const u=xx[i];T(t,u,9,{s:14,min:12,w:650});box(u-o/2,yy-o/2,o,o,4,i?'#e9ecef':'#1f2937','#64748b',1.5);
    if(!i){g.fillStyle='#fde047';chuF(g,u,yy,h*pp)}else{g.save();g.beginPath();g.rect(u-o/2+1,yy-o/2+1,o-2,o-2);g.clip();g.fillStyle='rgba(40,46,56,.82)';g.fillRect(u-o/2,yy-o/2,o,o);const bl=n>30?30:n*4;// mm
      // vệt nhoè: chồng nhiều bản chữ F lệch nhau trong vòng tròn đường kính bl
      const s=h*Math.min(3,m)*pp,K0=Math.max(1,Math.min(90,Math.round(bl*bl*1.2)+1));g.fillStyle=`rgba(253,224,71,${K0===1?1:Math.min(1,Math.max(.022,(K0<8?1.8:2.6)/K0))})`;g.globalCompositeOperation='lighter';
      if(n<30)for(let j=0;j<K0;j++){const r=Math.sqrt(j/K0)*bl/2*pp,a=j*2.39996;g.save();g.translate(u+Math.cos(a)*r,yy+Math.sin(a)*r);g.rotate(Math.PI);chuF(g,0,0,s);g.restore()}else{g.fillStyle='rgba(253,224,71,.35)';g.fillRect(u-o/2,yy-o/2,o,o)}g.restore();g.strokeStyle='#64748b';g.lineWidth=1.5;g.strokeRect(u-o/2,yy-o/2,o,o)}
    for(let v=-20;v<=20;v+=10)line([[u-o/2+2,yy+v*pp],[u+o/2-2,yy+v*pp]],i?'rgba(226,232,240,.35)':'rgba(148,163,184,.4)',1)});T('mỗi nấc 10 mm',W/2,yy+o/2+(wd?10:9),{s:12,min:11,c:K.mut});
  // bảng
  const hd=wd?170:128,tbm=j=>B.reduce((a,b)=>a+b[j],0)/3,cot=j=>[...B.map(b=>b[j]+''),...(B.length>2?[]:[])];nhBang(2,py,W-4,bh/4,hd,3,[['lần đo',K.ink,['1','2','3']],['d (mm)',K.vio,cot(0)],['d′ (mm)',K.vio,cot(1)],[wd?'chiều cao ảnh h′ (mm)':'ảnh cao h′ (mm)',K.green,cot(2)]]);
  const F=B.length>2?(tbm(0)+tbm(1))/4:0,ok=Math.abs(kq-F)<=1;
  say(`<p>${B.length>2?(!ch?'Tính trung bình của d và d′, rồi tính tiêu cự <b>f = (d + d′) : 4</b>, làm tròn đến 1 mm. Đặt kết quả rồi bấm Chấm.':ok?`<span class="ok">Đúng.</span> ${kq===f?`Trùng với số ghi trên thấu kính là ${f} mm.`:`Số ghi trên thấu kính là ${f} mm. Chênh ${Math.abs(kq-f)} mm là do mắt khó chọn đúng chỗ ảnh nét nhất.`}`:`<span class="no">Chưa đúng.</span> ${Math.abs(kq-2*F)<4||kq>=148&&2*F>150?'Em mới tính được 2f, vì d = d′ = 2f.':'Cộng d trung bình với d′ trung bình rồi chia cho 4.'}`)
   :tb||(z<=f?'Vật còn trong khoảng tiêu cự nên màn chỉ có vệt sáng. Kéo thanh trượt để <b>đưa vật và màn ra xa cùng lúc</b>.':n>.25?(z<2*f?'Ảnh đang nét dần. Dịch tiếp cho tới khi chữ F rõ nhất.':'Đã đi quá chỗ rõ nét, kéo lại gần một chút.'):'Ảnh rõ nét, ngược chiều và <b>bằng vật</b>. Bấm Ghi lần đo.')}</p>`)
},{noPause:true});
