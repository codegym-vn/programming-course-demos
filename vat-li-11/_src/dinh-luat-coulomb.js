/*{"title":"Định luật Coulomb","height":560,"out":70,"label":"Hai điện tích điểm với hai vectơ lực bằng nhau ngược chiều và đồ thị lực theo khoảng cách; chế độ thứ hai có ba điện tích trên một đường thẳng"}*/
// ?che=hai|ba ; q1,q2 (nC), r (cm) ; bo=cung|trai|bang, x (cm), q3=1|-1
const KE=9e9,show=(e,on)=>(e.closest('.f')||e).style.display=on?'':'none',half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 130px');
let che=Q.get('che')||'hai',q1=+(Q.get('q1')||30),q2=+(Q.get('q2')||20),r=+(Q.get('r')||8),bo=Q.get('bo')||'cung',x3=+(Q.get('x')||6),s3=+(Q.get('q3')||1);
const F2=(a,b,d)=>KE*a*b*1e-18/(d*d*1e-4)*1e3; // mN, a b theo nC, d theo cm; dương là đẩy
const BO={cung:[10,40],trai:[-10,40],bang:[20,20]},D=9,q$=q=>(q>0?'+':q<0?'−':'')+Math.abs(q)+' nC';
seg('',[['hai','Hai điện tích'],['ba','Ba điện tích']],che,k=>{che=k;ui()});
let moc=null,doi='';const grab=(n,f)=>{if(doi!==n){doi=n;moc={q1,q2,r}}f()};
const a1=range('q₁',-30,30,10,q1,q$,v=>grab('q₁',()=>q1=v)),a2=range('q₂',-30,30,10,q2,q$,v=>grab('q₂',()=>q2=v)),a3=range('Khoảng cách r',6,12,.5,r,v=>vn(v,1)+' cm',v=>grab('r',()=>r=v));half(a1,a2);
const b1=select('Hai điện tích cố định',[['cung','+10 nC và +40 nC'],['bang','+20 nC và +20 nC'],['trai','−10 nC và +40 nC']],bo,k=>{bo=k}),b2=seg('Điện tích thử q₃',[[1,'+10 nC'],[-1,'−10 nC']],s3,k=>s3=k),b3=range('Vị trí của q₃',-11,14,.1,x3,v=>vn(v,1)+' cm',v=>datx(v));
// không cho q3 chồng lên hai điện tích cố định
function datx(v){for(const c of[0,D])if(Math.abs(v-c)<1.5)v=v<c?c-1.5:c+1.5;x3=clamp(v,-11,14);b3.put(x3)}
function ui(){for(const e of[a1,a2,a3])show(e,che==='hai');for(const e of[b1,b2,b3])show(e,che==='ba')}ui();
function dt(x,y,R,q,n,ly){ball(x,y,R,q>0?'#dc2626':q<0?'#2563eb':'#94a3b8');const k=R*.5;if(q)line([[x-k,y],[x+k,y]],'#fff',2.4);if(q>0)line([[x,y-k],[x,y+k]],'#fff',2.4);if(n)L(n,x,y+(ly||-R-13),{s:15})}
let hs=[];drags(()=>hs);
start((W,H)=>{const w=W>560,M=W/2;
  if(che==='hai'){const px=(W-70)/13.6,hh=px*r/2,R=clamp(px*.3,10,15),f=F2(q1,q2,r),k=(px*3-R-6)/2.25,y=Math.max(54,H*.2),A=M-hh,B=M+hh,len=f*k;
    // thước đo khoảng cách
    line([[A,y+R+5],[A,y+R+26]],'#94a3b8',1.2);line([[B,y+R+5],[B,y+R+26]],'#94a3b8',1.2);arrow(M,y+R+20,A+1,y+R+20,K.mut,1.4);arrow(M,y+R+20,B-1,y+R+20,K.mut,1.4);T('r = '+vn(r,1)+' cm',M,y+R+20,{s:14,halo:true});
    dt(A,y,R,q1,'q_1');dt(B,y,R,q2,'q_2');
    const ve=(x,d,n)=>{if(Math.abs(d)>=3){const s=Math.sign(d),g0=15*Math.max(.9,U);vec(x+s*R,y,d,0,K.red,n,{oy:-17,ox:f<0?s*(Math.min(Math.max(Math.abs(d)/2,14),hh-R-15)-Math.abs(d)-g0):-s*8})}};ve(A,-len,'F_21');ve(B,len,'F_12');
    hs=[{x:A,y,on:p=>{const v=clamp(Math.round((M-p)*2/px*2)/2,6,12);grab('r',()=>r=v);a3.put(r)}},{x:B,y,on:p=>{const v=clamp(Math.round((p-M)*2/px*2)/2,6,12);grab('r',()=>r=v);a3.put(r)}}];
    // đồ thị F theo r với tích |q1q2| hiện tại
    const gy=y+R+64,gx=44,gw=Math.min(W-gx-24,560),x0=w?(W-gw)/2+10:gx,ax=axes(x0,gy,gw,H-gy-24,{x:[5,13,1],y:[0,2.5,.5],yd:1,xl:'r (cm)',yl:'F (mN)'}),p=[];
    for(let d=6;d<=12.01;d+=.1){const v=Math.abs(F2(q1,q2,d));if(v<=2.5)p.push([ax.X(d),ax.Y(v)])}line(p,K.blue,2.5);
    if(moc&&doi!=='r'){const o=[];for(let d=6;d<=12.01;d+=.1){const v=Math.abs(F2(moc.q1,moc.q2,d));if(v<=2.5)o.push([ax.X(d),ax.Y(v)])}line(o,'#a9b6c8',1.6,[5,4])}
    const Y=ax.Y(Math.abs(f)),X=ax.X(r);line([[ax.X(5),Y],[X,Y],[X,ax.Y(0)]],K.red,1.3,[4,4]);ball(X,Y,5.5,K.red);T('F = '+vn(Math.abs(f),2)+' mN',X+10,Y-13,{a:r>10?'right':'left',s:14,w:700,c:K.red,halo:true});
    const f0=moc&&F2(moc.q1,moc.q2,moc.r),ti=f0&&f?Math.abs(f/f0):1,lan=f&&f0&&Math.abs(ti-1)>.01?(ti>1?`lực tăng ${vn(ti,ti%1>.01?2:0)} lần`:`lực giảm ${vn(1/ti,(1/ti)%1>.01?2:0)} lần`):'';
    const tt=f<0&&Math.abs(Math.abs(f)-1)<.005;
    say(`<p>${lan?'':!f?'Một vật không mang điện nên lực Coulomb bằng 0.':`Hai điện tích ${f>0?'cùng dấu nên đẩy nhau':'trái dấu nên hút nhau'}; hai lực luôn bằng nhau và ngược chiều.`}${lan?`${doi==='r'?`r ${r>moc.r?'tăng':'giảm'} từ ${vn(moc.r,1)} đến ${vn(r,1)} cm`:`|${doi}| đổi từ ${Math.abs(moc[doi==='q₁'?'q1':'q2'])} thành ${Math.abs(doi==='q₁'?q1:q2)} nC`} nên ${lan}. Hai lực vẫn bằng nhau, ${f>0?'đẩy':'hút'} nhau.`:''}</p><p>${tt?'<span class="ok">Đúng rồi, lực hút 1,00 mN.</span>':'<b>Thử thách:</b> tạo một lực hút bằng 1,00 mN.'}</p>`);
  }else{const px=(W-30)/25.6,X=v=>15+(v+11.3)*px,[a,b]=BO[bo],q=10*s3,R=clamp(px*.55,9,16),y=H*.24,fa=F2(a,q,x3)*Math.sign(x3),fb=F2(b,q,x3-D)*Math.sign(x3-D),f=fa+fb,can=Math.abs(f)<.06*Math.max(Math.abs(fa),Math.abs(fb));
    line([[8,y],[W-8,y]],'#cbd5e1',1.5);for(let c=-10;c<=14;c+=1)line([[X(c),y-3],[X(c),y+3]],'#94a3b8',1);for(let c=-10;c<=10;c+=5)T(c===0||c===10||c%5===0?vn(c,0):'',X(c),y+R+12,{s:12,min:11,c:K.mut,halo:true});T('cm',X(13),y+R+12,{s:12,min:11,c:K.mut});
    dt(X(0),y,R,a,'q_1');dt(X(D),y,R,b,'q_2');if(can)ball(X(x3),y,R+6,'#dcfce7','','',K.green);dt(X(x3),y,R*.82,q,'q_3',-R-15);
    hs=[{x:X(x3),y,on:p=>datx(Math.round(((p-15)/px-11.3)*10)/10)}];
    // các lực lên q3, vẽ tách hàng từ cùng một gốc để không chồng lên nhau
    const y0=y+R+34,rh=Math.min(56,(H-y0-32)/3),hp=rh*3+30,m=M,k=(w?80:44)*(bo==='trai'?4:1),mx=M-(w?110:74),rw=[['F_13',fa,'do q₁'],['F_23',fb,'do q₂'],['F',f,'hợp lực']];box(4,y0,W-8,hp,8,'#f8fafc','#e2e8f0',1.4);T('Các lực tác dụng lên q₃',M,y0+14,{s:13,w:650});line([[m,y0+28],[m,y0+hp-6]],'#94a3b8',1.4,[4,4]);
    rw.forEach(([n,v,t],i)=>{const yy=y0+28+rh*(i+.5),l=clamp(v*k,-mx,mx),c=i===2?'#7f1d1d':K.red,cut=Math.abs(v*k)>mx;if(Math.abs(l)>=3){arrow(m,yy,m+l,yy,c,i===2?4.5:3);if(cut){const u=m+l*.6;box(u-4,yy-7,8,14,0,'#f8fafc');line([[u-6,yy+7],[u-2,yy-7]],c,1.6);line([[u+2,yy+7],[u+6,yy-7]],c,1.6)}}else ball(m,yy,3,c);
      const sd=l>0?-1:1;L(n,m+sd*(w?20:16),yy,{v:true,c,s:15});T(`${t}: ${vn(Math.abs(v),2)} mN`,m+sd*(w?38:30),yy,{a:sd<0?'right':'left',s:13,c:K.ink})});
    
    say(`<p>${can?`<span class="ok">Cân bằng!</span> Hai lực ngược chiều và cùng độ lớn ${vn(Math.abs(fa),2)} mN. Đổi dấu q₃ xem chỗ này có thay đổi không.`:fa*fb>0?'Hai lực cùng chiều nên không thể triệt tiêu. Kéo q₃ sang khoảng khác.':Math.abs(fa)>Math.abs(fb)?'Hai lực ngược chiều nhưng lực do q₁ lớn hơn. Đưa q₃ ra xa q₁ hơn.':x3>D?'Ở phía này lực do q₂ luôn lớn hơn. Kéo q₃ sang phía bên kia q₁.':'Hai lực ngược chiều nhưng lực do q₂ lớn hơn. Đưa q₃ lại gần q₁ hơn.'}</p><p>${can?'':'<b>Nhiệm vụ:</b> kéo q₃ tới chỗ hợp lực bằng 0.'}</p>`)}
},{noPause:true});
