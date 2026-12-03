/*{"title":"Nước cản vật chuyển động mạnh tới đâu?","height":600,"out":62,"label":"Xe lăn mang tấm cản được kéo đều dọc hộp trong suốt, có nước hoặc không có nước; lực kế và bảng kết quả"}*/
// Ma sát của xe 0,2 N; lực cản = 600·S·v² (nước, tấm phẳng vuông góc). ?nuoc=0|1 ; tam=0|1 ; v=cm/s ; chay=1 (đang kéo, cho đứng ở giữa) ; ghi=k kết quả mẫu
let nuoc=+(Q.get('nuoc')||0),tam=+(Q.get('tam')||0),v=+(Q.get('v')||30),x=0,ch=Q.get('chay')==='1',Fv=0,KQ=[],vua=null,muc=nuoc,tg=0;const SS=[.01,.02];
const luc=(n,s,v)=>.2+(n?600*SS[s]*(v/100)**2:0);
const f=(a,b,c)=>({n:a,s:b,v:c,F:luc(a,b,c)});KQ=[f(0,0,30),f(1,0,30),f(1,1,30),f(1,1,40),f(1,1,10)].slice(0,+(Q.get('ghi')||0));if(KQ.length)vua=KQ[KQ.length-1];
const dung=()=>{ch=false;x=0;vua=null},a=seg('Hộp',[[0,'Không nước'],[1,'Có nước']],nuoc,q=>{nuoc=q;dung()}),b=seg('Tấm cản',[[0,'Nhỏ'],[1,'Lớn']],tam,q=>{tam=q;dung()}),r=range('Tốc độ kéo',10,40,10,v,q=>q+' cm/s',q=>{v=q;dung()}),bk=button('Kéo',()=>{x=0;ch=true;vua=null},true);nhNua(130,r);if(ch)x=.22;
start((W,H,dt)=>{tg+=dt;muc+=(nuoc-muc)*Math.min(1,dt*4||0);if(!dt)muc=nuoc;const w=W>560,tb=w?84:78,h=H-tb-10,S=w?440:200,x0=8,x1=W-(w?74:46),yr=w?h*.36:h*.4,yd=h-6,len=w?128:84,cw=w?74:44,F=luc(nuoc,tam,v);
  const mx=(x1-x0-cw-len*1.75-50-(w?10:-14))/S;if(ch){x+=v/100*dt;if(x>=mx){x=mx;ch=false;vua=f(nuoc,tam,v);KQ=KQ.filter(q=>!(q.n===nuoc&&q.s===tam&&q.v===v));KQ.push(vua);if(KQ.length>5)KQ.shift()}}
  const dich=ch&&x>0?F+Math.sin(tg*9)*.012:vua?F:0;Fv+=(dich-Fv)*Math.min(1,(dt||.02)*9);
  // hộp và nước
  const ym=lerp(yd,yr+(w?30:24),muc),px=x0+14+x*S+cw/2,ph=(yd-yr)*(tam?.78:.39),pt=yr+(w?14:12);
  if(muc>.02){const cham=ch&&ym<pt+ph,A=cham?v*.16:0,p=[];for(let q=x0;q<=x1;q+=5){const d=q-px;p.push([q,ym-(d>0?A*Math.exp(-d*d/900)*1.3:-A*.7*Math.exp(-d*d/2500))+Math.sin(q*.06+tg*3)*(cham?1.4:.6)])}V3.poly([...p,[x1,yd],[x0,yd]],'rgba(96,180,240,.45)');line(p,'#2563eb',1.8);
    if(cham)for(let k=0;k<4;k++){const X=px-14-k*(w?24:15),Y=pt+ph*(k%2?.95:.6);if(X<x0+16)continue;g.beginPath();g.arc(X,Y,(w?9:6)-k,tg*7*(k%2?1:-1),tg*7*(k%2?1:-1)+4.6);g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=2.2;g.stroke()}}
  line([[x0,yr-4],[x0,yd],[x1,yd],[x1,yr-4]],'#64748b',4);T(nuoc?'có nước':'không có nước',x1-12,yd-18,{s:15,min:13,a:'right',w:650,c:nuoc?K.blue:K.mut,halo:true});
  // ray, xe, tấm cản
  box(x0-5,yr-3,x1-x0+10,6,2,'#94a3b8','#475569',1.2);const cx=px-cw/2,chh=w?30:20,wr=w?8:6,yc=yr-3-wr*2;box(cx,yc-chh+wr,cw,chh,4,'#f59e0b','#92400e',1.8);T('xe',px,yc-chh/2+wr,{s:15,min:12,w:700});for(const e of[.2,.8]){ball(cx+cw*e,yr-3-wr,wr,'#334155');ball(cx+cw*e,yr-3-wr,wr*.4,'#e2e8f0')}
  line([[px,yr],[px,pt+4]],'#475569',4);box(px-4,pt,8,ph,2,'#dc2626'.replace('dc2626','7c3aed'),'#3b0764',1.5);
  if(nuoc&&ch){const l=12+(F-.2)*(w?62:34);arrow(px-5,pt+ph*.62,Math.max(x0+3,px-5-l),pt+ph*.62,K.red,5);T('lực cản',Math.max(px-12,x0+62),pt+ph*.62-18,{s:15,min:13,a:'right',w:750,c:K.red,halo:true})}
  // lực kế nằm ngang, dây, trục quay kéo đều
  const ly=yc-chh/2+wr,e=clamp(Fv/2.5,0,1)*len*.72,hx=cx+cw,rx=hx+35+len+e;lcLucKe(rx,ly,Math.PI,len,Fv,2.5,{b:w?16:12,n:5,p:5,kc:1});const u0=14+len*.14;for(let k=0;k<=2;k++)T(k,rx-u0-k/2.5*len*.72,ly-(w?24:19),{s:13,min:11,w:650,halo:true});
  const tx=W-(w?34:20),R=w?26:17;line([[rx,ly],[tx,ly]],'#a16207',2);box(tx-5,ly,10,yd-ly,2,'#94a3b8','#475569',1.2);ball(tx,ly+R,R,'#cbd5e1','','','#334155');for(let k=0;k<3;k++){const q=x*S/R+k*TAU/3;line([[tx,ly+R],[tx+Math.cos(q)*R*.8,ly+R+Math.sin(q)*R*.8]],'#475569',2.5)}ball(tx,ly+R,4,'#334155');
  T(ch||vua?'Lực kế: '+vn(Fv,1)+' N':'Lực kế: 0 N',w?W*.5:W*.5,w?24:20,{s:22,min:18,w:800,c:K.red});
  // tấm cản nhìn thẳng
  if(w||h>200){const k=w?12:10;T('Tấm cản',10,w?18:14,{s:14,min:11.5,a:'left',w:600,c:K.mut});box(12,w?30:24,k*1.6,k*1.6*(tam+1),2,'#7c3aed','#3b0764',1.4);T(tam?'200 cm²':'100 cm²',18+k*1.6,(w?30:24)+k*.8*(tam+1),{s:14,min:11.5,a:'left',w:650})}
  nhBang(1,H-tb,W-2,tb/4,w?130:74,5,[['Hộp',K.ink,KQ.map(q=>q.n?'có nước':'không')],['Tấm cản',K.vio,KQ.map(q=>q.s?'lớn':'nhỏ')],['Tốc độ',K.ink,KQ.map(q=>q.v+(w?' cm/s':''))],['Lực kế',K.red,KQ.map(q=>vn(q.F,1)+' N')]]);
  const co=q=>KQ.some(q),L1=KQ.find(q=>!q.n),L2=KQ.find(q=>q.n);bk.disabled=ch;
  say('<p>'+(ch?nuoc?'Tấm cản phải đẩy nước dạt ra, nước đẩy ngược lại: đó là <b>lực cản của nước</b>.':'Không có nước, chỉ cần một lực nhỏ để thắng ma sát của xe.':!vua&&KQ.length<3?KQ.length?`Bấm <b>Kéo</b> rồi so với số đã đo.`:'Bấm <b>Kéo</b> để đo khi hộp chưa có nước. Sau đó đổ nước và đo lại.':!L2?'Đã ghi. Giờ chọn <b>Có nước</b> rồi kéo lại, giữ nguyên tấm cản và tốc độ.':!co(q=>q.n&&KQ.some(p=>p.n&&p.v===q.v&&p.s!==q.s))?`${L1?'Có nước thì lực kế chỉ số lớn hơn vì nước cản xe. ':''}Đổi sang tấm cản khác, giữ nguyên tốc độ rồi kéo lại.`:'Trong nước, <b>tấm cản càng lớn</b> thì lực cản càng mạnh. Thử đổi tốc độ xem lực cản thay đổi thế nào.')+'</p>')
});
