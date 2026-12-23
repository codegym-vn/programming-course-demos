/*{"title":"Sóng trên dây","height":620,"out":66,"label":"Sóng ngang truyền trên dây gồm nhiều hạt, theo dõi một hạt, đo bước sóng và đoán chiều chuyển động của hạt"}*/
// mode=theo | do | doan. Dây dài 4 m, rất dài về bên phải nên không có sóng phản xạ. Trục đứng vẽ phóng to.
const half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 130px'),show=(b,...r)=>r.forEach(e=>(e.closest('.f')||e).style.display=b?'':'none');
let mode=['do','doan'].includes(Q.get('mode'))?Q.get('mode'):'theo',f=+(Q.get('f')||1),A=4,v=Q.get('v')?+Q.get('v'):2,xm=+(Q.get('m')||1.5),t=0,a=+(Q.get('a')||.3),b=+(Q.get('b')||1.2);const LD=4,R=rng(7),M0=20;
const u=(x,s)=>{const q=s-x/v;return q<=0?0:A*Math.sin(TAU*f*q)};
const sm=seg('',[['theo','Theo dõi hạt'],['do','Đo bước sóng'],['doan','Đoán chiều']],mode,q=>{mode=q;doi()});sm.box.style.flexBasis='100%';sm.querySelectorAll('button').forEach(e=>e.style.padding='4px 6px');
const rv=seg('Dây',[[2,'nhẹ'],[1,'nặng']],v,q=>{v=q;lam()}),rf=range('Tần số f',.5,2,.25,f,q=>vn(q,2)+' Hz',q=>{f=q;lam()}),rA=range('Biên độ',2,6,1,A,q=>q+' cm',q=>{A=q;lam()}),rm=range('Hạt M',.5,3.5,.1,xm,q=>'x = '+vn(q,1)+' m',q=>xm=q),ra=range('Vạch 1',0,4,.02,a,q=>vn(q,2)+' m',q=>a=q),rb=range('Vạch 2',0,4,.02,b,q=>vn(q,2)+' m',q=>b=q);half(rf,rA,rm,ra,rb);
// đoán chiều: t lấy ngẫu nhiên, chiều truyền có thể sang trái (d = −1)
let cau=null,tl=0,dung=0,hoi=0,chay=0;const bl=button('Đi lên',()=>traloi(1)),bx=button('Đi xuống',()=>traloi(-1)),bn=button('Hình khác',()=>hoiMoi(),true);
function hoiMoi(){let q,s;do{q={d:R()<.5?1:-1,p:R(),k:1.4+R()*.5,x:1+R()*2};s=Math.cos(TAU*(q.x/q.k*-q.d+q.p))}while(Math.abs(s)<.45);q.s=Math.sign(s);cau=q;tl=chay=0;nut()}
function traloi(s){if(tl)return;tl=s;hoi++;if(s===cau.s)dung++;running=true;nut()}
function nut(){bl.disabled=bx.disabled=!!tl}
function lam(){t=mode==='theo'?0:M0+.13}
function doi(){show(mode!=='doan',rv,rf);show(mode==='theo',rA,rm);show(mode==='do',ra,rb);show(mode==='doan',bl,bx,bn);$('pause').style.display=mode==='theo'?'':'none';lam();if(mode==='doan'&&!cau)hoiMoi()}
let hs=[];drags(()=>hs);
start((W,H,dt,dr)=>{const wide=W>560,gx=wide?70:44,gw=W-gx-(wide?30:20),X=x=>gx+x/LD*gw,theo=mode==='theo',rh=theo?H*.5:H-30,y0=theo?rh*.5+6:rh*.5+12,ky=(theo?rh*.5-26:Math.min(rh*.5-46,mode==='doan'?165:120))/6;
  const day=(F,mk,al)=>{const n=40,p=[];for(let i=0;i<=n*3;i++){const x=LD*i/n/3;p.push([X(x),y0-F(x)*ky])}line(p,al?'#cbd5e1':'#93c5fd',al?2:3);if(!al)for(let i=0;i<=n;i++){const x=LD*i/n;if(Math.abs(x-mk)<.051)continue;ball(X(x),y0-F(x)*ky,wide?4.2:3,K.blue)}};
  line([[X(0),y0],[X(LD)+10,y0]],'#94a3b8',1.3,[5,4]);
  const nguon=y=>{const h=5.2*ky,w=gx>60?26:18;box(8,y0-h,w,2*h,4,'#475569','#1f2937',1.3);line([[8+w/2,y0-h+7],[8+w/2,y0+h-7]],'#0f172a',4);line([[8+w/2,y],[gx-4,y]],'#94a3b8',5);ball(gx,y,5.5,K.org)};
  const thuoc=y=>{line([[X(0),y],[X(LD),y]],K.line,1.6);for(let i=0;i<=40;i++)line([[X(i/10),y],[X(i/10),y+(i%10?i%5?3:5:8)]],K.line,1);for(let i=0;i<=4;i++)T(i+(i===4?' m':''),X(i),y+16,{s:12,min:11,c:K.mut})};
  hs=[];
  if(theo){t+=dt;day(x=>u(x,t),xm);nguon(y0-u(0,t)*ky);const y=y0-u(xm,t)*ky;
    line([[X(xm),y0-6*ky],[X(xm),y0+6*ky]],'#fca5a5',1.6);ball(X(xm),y,7.5,K.red);T('M',X(xm)+15,y-9,{c:K.red,w:700,s:15,halo:true});arrow(X(LD)-62,14,X(LD),14,K.green,2.5);T('truyền sóng',X(LD)-68,14,{a:'right',s:12,c:K.green});
    hs=[{x:X(xm),y,r:32,on:q=>{xm=clamp(Math.round((q-gx)/gw*LD*10)/10,.5,3.5);rm.put(xm)}}];
    const t0=Math.floor(t/4)*4,gy=rh+26,G1=axes(gx,gy,gw-8,H-gy-12,{x:[0,4,9],y:[-6,6,6],xl:'t (s)',yl:'li độ của M (cm)'});for(let i=0;i<=4;i++){line([[G1.X(i),gy],[G1.X(i),H-12]],'#e5e9f0',1);if(i)T(t0+i+'',G1.X(i),G1.Y(0)+11,{s:12,min:11,c:K.mut,halo:true})}
    plot(G1,s=>u(xm,t0+s),0,t-t0,K.red,2.5,[],Math.max(2,Math.ceil((t-t0)*40)));ball(G1.X(t-t0),G1.Y(u(xm,t)),5,K.red);
    const tr=xm/v;say(t<tr?`<p>Cần rung kéo hạt đầu lên xuống, hạt này kéo hạt kế bên. Đoán xem khi sóng tới, hạt M sẽ chạy theo sóng hay đứng tại chỗ?</p>`
     :t<tr+2/f?`<p>M chỉ lên xuống quanh chỗ của nó, không chạy theo sóng. M bắt đầu trễ ${vn(tr,2)} s vì dao động phải truyền qua các hạt đứng trước.</p>`
     :`<p>M có cùng tần số ${vn(f,2)} Hz với nguồn. Thử đổi tần số, đổi dây, đổi vị trí M xem bước sóng và độ trễ thay đổi thế nào.</p>`)}
  else if(mode==='do'){day(x=>u(x,t),-9);nguon(y0-u(0,t)*ky);thuoc(H-30);const l=v/f,d=Math.abs(a-b);
    for(const[x,n,set,r]of[[a,'1',q=>a=q,ra],[b,'2',q=>b=q,rb]]){line([[X(x),30],[X(x),H-30]],K.org,2);ball(X(x),22,11,'#fde68a',n,K.ink,K.org);ball(X(x),y0-u(x,t)*ky,6,K.org);hs.push({x:X(x),y:22,r:34,on:q=>{const e=clamp(Math.round((q-gx)/gw*LD*50)/50,0,4);set(e);r.put(e)}})}
    line([[X(a),H-44],[X(b),H-44]],K.org,3);T(vn(d,2)+' m',clamp((X(a)+X(b))/2,gx+30,W-34),H-56,{c:K.org,w:700,s:15,halo:true});
    const k=d/l,e=q=>Math.abs(d-q*l)<.045;say(e(1)?`<p><span class="ok">Đúng, λ = ${vn(d,2)} m.</span> Với f = ${vn(f,2)} Hz thì v = λf ≈ ${vn(d*f,1)} m/s. Đổi tần số rồi đo lại: λ đổi, còn v có đổi không?</p>`
     :e(.5)?`<p>Hai điểm này ngược pha: một điểm ở đỉnh thì điểm kia ở đáy. Đó mới là nửa bước sóng.</p>`:k>1.4&&Math.abs(k-Math.round(k))<.05?`<p>Hai điểm này đồng pha nhưng cách nhau ${Math.round(k)} bước sóng. Tìm hai điểm đồng pha <b>gần nhau nhất</b>.</p>`
     :`<p>Ảnh chụp dây tại một thời điểm. Đặt hai vạch vào hai điểm đồng pha gần nhau nhất (như hai đỉnh liên tiếp) để đo bước sóng.</p>`)}
  else{const q=cau;if(tl&&chay<.12)chay=Math.min(.12,chay+dr*.1);const F=s=>x=>4.6*Math.sin(TAU*(q.p+s-q.d*x/q.k)),y=y0-F(chay)(q.x)*ky,yo=y0-F(0)(q.x)*ky;
    if(tl)day(F(0),-9,1);day(F(chay),q.x);ball(X(q.x),y,8,K.red);if(tl)vec(X(q.x),yo,0,-q.s*44,K.green,'v',{gap:13,ox:12});T('M',X(q.x)-17,y-4,{c:K.red,w:700,s:15,halo:true});
    const xa=W/2;arrow(xa-q.d*46,16,xa+q.d*46,16,K.green,3);T('chiều truyền sóng',xa,34,{s:13,c:K.green});
    say(!tl?`<p>Ảnh chụp sóng tại một thời điểm, mũi tên cho biết chiều truyền. Ngay sau đó hạt M đi lên hay đi xuống?${hoi?` Đúng ${dung}/${hoi}.`:''}</p>`
     :`<p><span class="${tl===q.s?'ok':'no'}">${tl===q.s?'Đúng.':'Chưa đúng.'}</span> M lặp lại dao động của hạt đứng trước nó (phía ${q.d>0?'trái':'phải'}). Hạt đó đang ${q.s>0?'cao':'thấp'} hơn nên M đi ${q.s>0?'lên':'xuống'}. Đúng ${dung}/${hoi}.</p>`)}
});doi();
if(Q.has('t')){t=+Q.get('t');running=false}
