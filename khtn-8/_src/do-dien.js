/*{"title":"Đo cường độ dòng điện và hiệu điện thế","height":620,"out":62,"label":"Mạch điện có nguồn, công tắc, bóng đèn; ampe kế và vôn kế kim; bảng số liệu"}*/
// ?che-do=tim-hieu (Bài 24) | thuc-hanh (Bài 25) ; e=nguồn (V) ; dong=1 ; r=6..40 ; mac=a1|a2|ud|un|an|vn ; thuan=1 (đúng chốt) ; thang=0|1 ; doc=số ; mau=1 (bảng điền sẵn)
const TH=Q.get('che-do')==='thuc-hanh';
// Đèn dây tóc: I = Io·(U/Uo)^0,55. Giải mạch nối tiếp E = I·R + U(I)
function mach(E,R,Uo,Io){let a=0,b=Io*2;for(let k=0;k<50;k++){const i=(a+b)/2;if(i*R+Uo*Math.pow(i/Io,1/.55)>E)b=i;else a=i}return a}
let E=+(Q.get('e')||(TH?1.5:3)),on=Q.has('dong'),R=+(Q.get('r')||24),t=0,kim=0,kimV=0,B=[],cau='',bao='';
if(!TH){
  const s=seg('Nguồn điện',[[1.5,'1,5 V'],[3,'3 V'],[4.5,'4,5 V']],E,v=>{const c=E;E=v;cau=on&&v!==c?'e'+(v>c?1:0):''}),bk=button('',()=>{on=!on;cau='';ui()},true),bg=button('Ghi số liệu',()=>{const[i,u]=do2();B.push([E,u,i]);if(B.length>5)B.shift()}),bx=button('Xoá bảng',()=>B=[]);
  const rr=range('Con chạy biến trở',6,40,1,46-R,v=>v>28?'đèn gần sáng nhất':v>16?'ở giữa':'cản trở nhiều nhất',v=>{const c=R;R=46-v;if(on)cau=R<c?'r1':'r0'});
  const ui=()=>{bk.textContent=on?'Ngắt công tắc':'Đóng công tắc';bg.disabled=!on};ui();
  const do2=()=>{if(!on)return[0,E];const i=mach(E,R+.6,2.5,.3);return[Math.round(i*100)/100,Math.round((E-i*.3)*10)/10]};
  if(Q.has('mau'))for(const e of[1.5,3,4.5]){E=e;on=true;const[i,u]=do2();B.push([e,u,i])}if(Q.has('mau'))E=+(Q.get('e')||3);ui();
  start((W,H,dt)=>{t+=dt;const w=W>560,i=on?mach(E,R+.6,2.5,.3):0,u=E-i*.3,k=Math.min(1,(dt||.05)*7);kim+=(i-kim)*k;kimV+=(u-kimV)*k;const ud=2.5*Math.pow(i/.3,1/.55);
    const cw=w?W-206:W,r=w?66:43,x0=w?24:12,x1=cw-(w?24:12),yt=w?54:30,yb=w?H-58:H*.6,s=w?68:50,pw=w?120:90,xp=x0+(w?150:104),xk=x1-(w?90:62),xa=x0+r*1.22+(w?34:12),xd=lerp(xa+r*1.22,x1,w?.3:.28),xr=lerp(xa+r*1.22,x1,w?.75:.76);
    const P=[[xp+pw/2,yt],[x1,yt],[x1,yb],[x0,yb],[x0,yt],[xp-pw/2,yt]];DN.day(P);
    // vôn kế mắc song song với nguồn
    const yv=yt+(w?40:30)+r*1.22,nL=xp-pw/2-(w?16:9),nR=xp+pw/2+(w?16:9);line([[nL,yt],[nL,yv-r*.1],[xp,yv-r*.1]],'#1f2937',2.4);line([[nR,yt],[nR,yv-r*.1],[xp,yv-r*.1]],'#b91c1c',2.4);ball(nL,yt,3.2,'#1f2937');ball(nR,yt,3.2,'#b91c1c');
    if(on){const z=t*i*.16;DN.chieu(P,[0,1,2,3,4,5].map(q=>(q/6+z)%1).filter(q=>{const[a,b]=along(P,q);return!(b>yb-2&&[xd,xr].some(x=>Math.abs(x-a)<s*.75))&&!(b<yt+2&&Math.abs(a-xk)<s*.75)}),6)}
    DN.pin(xp,yt,pw,E/1.5,'');DN.ct(xk,yt,s*.9,on);DN.kim(xp,yv,r,kimV,6,'V','#0f766e');DN.kim(xa,yb,r,kim,.6,'A','#1d4ed8');
    for(const[x,y]of[[xp,yv],[xa,yb]]){T('−',x-r*1.22-8,y+(y===yb?-11:10),{s:17,w:800,halo:true});T('+',x+r*1.22+8,y+(y===yb?-11:10),{s:17,w:800,c:K.red,halo:true})}
    DN.den(xd,yb,s,clamp(Math.pow(ud*i/.75,1.1),0,1));const h=s*.17;box(xr-s*.6,yb-h,s*1.2,h*2,3,'#e7d3b3','#78500f',1.3);for(let q=0;q<22;q++)line([[xr-s*.52+q*s*.05,yb-h*.8],[xr-s*.5+q*s*.05,yb+h*.8]],'#b45309',1.6);line([[xr-s*.6,yb-s*.36],[xr+s*.6,yb-s*.36]],'#64748b',3);const c=lerp(xr-s*.46,xr+s*.46,(40-R)/34);box(c-s*.09,yb-s*.46,s*.18,s*.2,2,'#1f2937');line([[c,yb-s*.28],[c,yb-h]],'#d6a64a',3);T('biến trở',xr,yb+h+13,{s:13,min:11.5,c:K.mut});
    T(`U = ${vn(u,1)} V`,w?nR+14:nR+9,yv-r*.5,{s:17,min:14,w:700,a:'left',c:'#0f766e'});T(`I = ${vn(i,2)} A`,xd,yb+(w?34:26),{s:17,min:13,w:700,c:K.blue,halo:true});
    // bảng
    const bx=w?cw+6:8,by=w?30:H-78,bw=W-bx-4;if(w){T('Bảng số liệu',bx+bw/2,14,{s:14,w:700});const rh=30;box(bx,by,bw,rh*6,3,'#f8fafc','#cbd5e1',1);['Nguồn','U (V)','I (A)'].forEach((q,j)=>T(q,bx+bw*(j+.5)/3,by+rh/2,{s:13,w:700}));for(let q=1;q<6;q++){line([[bx,by+rh*q],[bx+bw,by+rh*q]],'#cbd5e1',1);if(B[q-1])B[q-1].forEach((v,j)=>T(vn(v,j===2?2:1)+(j?'':' V'),bx+bw*(j+.5)/3,by+rh*(q+.5),{s:14}))}}
    else nhBang(bx,H-60,bw,19,56,5,[['Nguồn',K.ink,B.map(v=>vn(v[0],1)+' V')],['U (V)','#0f766e',B.map(v=>vn(v[1],1))],['I (A)',K.blue,B.map(v=>vn(v[2],2))]]);
    say(`<p>${!on?'Đóng công tắc, kéo con chạy tới ba vị trí. So độ sáng của đèn với số chỉ của ampe kế.':{r1:'Số chỉ ampe kế tăng và đèn sáng hơn: dòng điện <b>mạnh</b> hơn.',r0:'Số chỉ ampe kế giảm và đèn tối đi: dòng điện <b>yếu</b> hơn.',e1:'Nguồn có hiệu điện thế lớn hơn tạo ra dòng điện <b>mạnh</b> hơn, đèn sáng hơn.',e0:'Nguồn có hiệu điện thế nhỏ hơn tạo ra dòng điện <b>yếu</b> hơn, đèn tối đi.'}[cau]||'Ampe kế cho biết dòng điện mạnh hay yếu. Giữ nguyên con chạy rồi đổi nguồn điện xem số chỉ đổi thế nào.'}</p>`)
  },{noPause:true})
}else{
  const LC=[['a1','Ampe kế ở vị trí (1)'],['a2','Ampe kế ở vị trí (2)'],['un','Vôn kế: hai cực nguồn'],['ud','Vôn kế: hai đầu đèn'],['an','Ampe kế: hai cực nguồn'],['vn','Vôn kế ở vị trí (1)']],TG={A:[.6,3],V:[3,6]},NG=[1.5,3,6];
  let mac=Q.get('mac')||'a1',dao=!Q.has('thuan'),th=+(Q.get('thang')||1),doc=+(Q.get('doc')||0),hong=0;const D={};
  const la=()=>mac[0]==='a'?'A':'V',gh=()=>TG[la()][th],I0=e=>mach(e,.5,6,.5);
  // giá trị thật tại chỗ đo
  const that=(e=E,m=mac,o=on)=>{const i=o?I0(e):0;return m==='a1'||m==='a2'?i:m==='ud'?(o?e-i*.5:0):m==='un'?e-i*.3:m==='an'?9:o?e:0};
  const sm=select('Mắc',LC,mac,v=>{mac=v;on=false;bao='';doc=0;dao=v!=='a1'&&v!=='ud'?false:true;ui()}),sn=seg('Nguồn',[[1.5,'1,5 V'],[3,'3 V'],[6,'6 V']],E,v=>{E=v;bao='';ui()}),st=seg('Thang đo',[[0,''],[1,'']],th,v=>{th=v;bao='';ui()});
  const bk=button('',()=>{on=!on;bao='';ui()},true),bd=button('Đổi chốt',()=>{dao=!dao;bao='';ui()}),rd=range('Em đọc',0,60,1,0,v=>vn(v*gh()/60,2)+' '+la(),v=>{doc=v*gh()/60;bao=''}),bg=button('Ghi',ghi);rd.closest('.f').style.flex='1 1 105px';
  function ui(){[...st.children].forEach((b,j)=>b.textContent=vn(TG[la()][j],TG[la()][j]<1?1:0)+' '+la());bk.textContent=on?'Ngắt':'Đóng công tắc';rd.put(Math.round(doc/gh()*60));doc=+rd.value*gh()/60;bg.disabled=mac==='an'||mac==='vn'}
  function ghi(){const v=that();if(!on&&mac!=='un'||dao||v>gh()){bao='chua';return}if(Math.abs(doc-v)<=gh()/60*1.05){D[mac+E]=doc;bao='duoc'}else bao='lech'}
  if(Q.has('doc'))rd.value=Math.round(doc/gh()*60);ui();if(Q.has('mau'))for(const e of NG)for(const m of['a1','a2','un','ud'])D[m+e]=that(e,m,true);
  start((W,H,dt)=>{t+=dt;const w=W>560,A=la()==='A',i=on&&mac!=='vn'?I0(E):0,v0=that()*(dao?-1:1),k=Math.min(1,(dt||.05)*8);kim+=(clamp(v0/gh(),-.1,1.1)-kim)*k;const ngan=mac==='an';
    const x0=w?40:12,x1=W-x0,yt=w?38:24,yb=w?150:112,s=w?70:50,pw=w?120:84,xp=x0+(w?96:54),x11=lerp(xp+pw/2,x1,w?.17:.15),xd=lerp(xp+pw/2,x1,w?.5:.49),x22=lerp(xp+pw/2,x1,w?.83:.84),q=w?24:15;
    const P=[[xp+pw/2,yb],[x1,yb],[x1,yt],[x0,yt],[x0,yb],[xp-pw/2,yb]];DN.day(P);const ho=mac==='a1'||mac==='vn'?x11:mac==='a2'?x22:0;if(ho){g.fillStyle='#fff';g.fillRect(ho-q,yb-5,2*q,10)}
    if(i&&!ngan)DN.chieu(P,[0,1,2,3,4,5,6].map(z=>(z/7+t*i*.1)%1).filter(z=>{const[a,b]=along(P,z);return!(b>yb-2&&(Math.abs(a-xd)<s*.75||Math.abs(a-(ho||-99))<q+6))&&!(b<yt+2&&Math.abs(a-(x0+x1)/2)<s*.75)}),w?7:5.5);
    DN.pin(xp,yb,pw,E/1.5,'');T(vn(E,E%1?1:0)+' V',xp,yb-pw*.18-12,{s:15,min:13,w:700});DN.ct((x0+x1)/2,yt,s*.9,on);const ud=i&&!ngan?E-i*.5:0;DN.den(xd,yb,s,clamp(Math.pow(ud/6,1.1),0,1));if(!ho||ho!==x11)T('(1)',x11,yb-14,{s:15,min:12.5,w:650,halo:true});else T('(1)',x11,yb-14,{s:15,min:12.5,w:750,c:K.vio,halo:true});T('(2)',x22,yb-14,{s:15,min:12.5,w:ho===x22?750:650,c:ho===x22?K.vio:K.ink,halo:true});
    // đồng hồ và hai dây đo; chiều đúng: dây đỏ (+) ở phía dòng điện đi vào
    const r=w?78:50,mx=w?x0+r*1.22+30:r*1.22+6,my=H-r*.4-(w?8:30),top=my-r*1.22,a=ho?[ho-q,ho+q]:mac==='ud'?[xd-s*.58,xd+s*.58]:[xp+pw/2+5,xp-pw/2-5],c=[mx+r*.55,mx-r*.55],nguon=mac==='un'||ngan,noi=(x,cx,cl)=>{const yy=top-4;g.beginPath();g.moveTo(x,yb+3);g.bezierCurveTo(x,yb+(yy-yb)*.75,cx,yy-(yy-yb)*.6,cx,yy);g.strokeStyle='#fff';g.lineWidth=6;g.stroke();g.strokeStyle=cl;g.lineWidth=3;g.stroke();ball(x,yb,4.5,cl);box(cx-5,top-7,10,9,2,cl)};
    // chốt trái đồng hồ: khi đo ở nguồn thì cực (−) nằm bên trái, còn lại dòng điện đi vào từ bên trái
    const duong=nguon?0:1,cot=(dao?1-duong:duong)?1:0;const trai=nguon?a[1]:a[0],phai=nguon?a[0]:a[1];noi(trai,c[1],cot?K.red:'#1f2937');noi(phai,c[0],cot?'#1f2937':K.red);
    DN.kim(mx,my,r,kim*gh(),gh(),la(),A?'#1d4ed8':'#0f766e');T(cot?'+':'−',c[1]-13,top-5,{s:17,w:800,c:cot?K.red:K.ink,halo:true});T(cot?'−':'+',c[0]+13,top-5,{s:17,w:800,c:cot?K.ink:K.red,halo:true});
    if(ngan)for(let z=0;z<3;z++){const u=xp-20+z*20;line([0,1,2,3].map(j=>[u+Math.sin(j*1.6+t*6+z)*3,yb+pw*.18+16-j*4]),K.red,2)}
    // bảng số liệu
    const bx=w?mx+r*1.22+36:mx+r*1.22+8,bw=W-bx-(w?10:2),rh=w?28:22,by=w?H-rh*4-12:H-rh*4-8,C=[['a1','I₁'],['a2','I₂'],['un','Uₙ'],['ud','U_đ']],hd=w?74:36,cw=(bw-hd)/4;box(bx,by,bw,rh*4,3,'#f8fafc','#cbd5e1',1);
    C.forEach(([m],j)=>{const x=bx+hd+cw*(j+.5);if(w)T(['I ở (1)','I ở (2)','U nguồn','U đèn'][j],x,by+rh/2,{s:13,w:700,c:m===mac?K.vio:K.ink});else T(['I (1)','I (2)','Ung','Uđ'][j],x,by+rh/2,{s:12,min:11,w:700,c:m===mac?K.vio:K.ink});NG.forEach((e,z)=>{const v=D[m+e];if(m===mac&&e===E)box(x-cw/2+1,by+rh*(z+1)+1,cw-2,rh-2,2,'#ede9fe');if(v!==undefined)T(vn(v,2)+(w?j<2?' A':' V':''),x,by+rh*(z+1.5),{s:14,min:11})})});NG.forEach((e,z)=>{line([[bx,by+rh*(z+1)],[bx+bw,by+rh*(z+1)]],'#cbd5e1',1);T((w?'Pin ':'')+vn(e,e%1?1:0)+' V',bx+hd/2,by+rh*(z+1.5),{s:13,min:11,w:650})});
    const x=that(),d1=D['a1'+E],d2=D['a2'+E],u1=D['un'+E],u2=D['ud'+E];
    say(`<p>${ngan?'<span class="no">Nguy hiểm.</span> Nối ampe kế thẳng vào hai cực nguồn thì dòng điện rất lớn, hỏng cả ampe kế và nguồn. Chọn cách mắc khác.':mac==='vn'?(on?'<span class="no">Đèn tắt.</span> Vôn kế gần như không cho dòng điện đi qua, nên phải mắc nó vào hai đầu vật cần đo.':'Mắc vôn kế chen vào mạch thế này có được không? Đóng công tắc để thử.'):bao==='duoc'?`<span class="ok">Đã ghi.</span> ${mac[0]==='a'&&d1!==undefined&&d2!==undefined?'I ở (1) và (2) như nhau: dòng điện không hao đi khi qua đèn.':mac[0]==='u'&&u1!==undefined&&u2!==undefined?'Hai hiệu điện thế gần bằng nhau, chênh một chút do dây nối.':'Chọn chỗ đo tiếp theo.'}`:bao==='lech'?`<span class="no">Chưa khớp với kim.</span> Mỗi vạch nhỏ là ${vn(gh()/60,2)} ${la()}. Đọc lại rồi ghi.`:!on&&mac!=='un'?`${mac==='a1'&&!Object.keys(D).length?'Đo dòng điện trước khi vào đèn. ':''}Xem hai chốt của ${A?'ampe kế':'vôn kế'} đã đúng chưa, rồi đóng công tắc.`:dao?`<span class="no">Kim quay ngược.</span> Chốt (+) phải nối về phía cực (+) của nguồn. Bấm <b>Đổi chốt</b>.`:x>gh()?'<span class="no">Kim vượt hết thang.</span> Giá trị lớn hơn giới hạn đo. Chọn thang lớn hơn.':x<TG[la()][0]&&th?`Kim lệch ít nên khó đọc. Chuyển sang thang ${vn(TG[la()][0],A?1:0)} ${la()} để đọc chính xác hơn.`:`Đọc số chỉ, kéo <b>Em đọc</b> tới đúng giá trị rồi bấm <b>Ghi</b>. Mỗi vạch nhỏ là ${vn(gh()/60,2)} ${la()}.`}</p>`)
  },{noPause:true})
}
