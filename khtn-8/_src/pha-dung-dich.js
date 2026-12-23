/*{"title":"Pha dung dịch","height":590,"out":66,"label":"Cốc nước được thêm từng thìa chất tan tới khi bão hoà; cân điện tử và ống đong để pha dung dịch"}*/
// ?che-do=hoa-tan | pha-che ; chat=0..2 ; m = g chất tan đã thêm ; nuoc = g nước ; bai=0..3 ; a, b = g muối, mL nước ; xong=1
// Khối lượng riêng dung dịch (g/mL) theo C%: 0,997 + p·w + q·w² (khớp bảng tra ở 10%, 20%)
const C=[['Muối ăn NaCl',58.5,36,.00702,.000023,'NaCl'],['KNO₃',101,38,.00618,.000027,'KNO₃'],['CuSO₄ khan',160,22,.01008,.0000811,'CuSO₄']],TH=3,
 BAI=[[50,10],[60,5],[100,.9],[80,15]];
let cd=Q.get('che-do')==='pha-che'?'pha-che':'hoa-tan',c=+(Q.get('chat')||0),m=+(Q.get('m')||0),nu=+(Q.get('nuoc')||50),tan=Math.min(m,C[c][2]*nu/100),roi=[],tg=0,bai=+(Q.get('bai')||0),a=+(Q.get('a')||0),b=+(Q.get('b')||0),xong=Q.get('xong')==='1',do_=xong?1:0;
seg('',[['hoa-tan','Hoà tan'],['pha-che','Pha theo đề']],cd,v=>{cd=v;hien()});
const sc=select('',C.map((x,i)=>[''+i,x[0]]),''+c,v=>{c=+v;moi()}),b1=button('Thêm thìa 3 g',()=>{if(m+roi.length*TH<33)roi.push({t:0})},true),b2=button('Thêm 10 g nước',()=>{nu=Math.min(100,nu+10)}),b3=button('Làm lại',()=>moi());
const b4=button('',()=>{if(xong&&kq().ok){bai=(bai+1)%BAI.length;a=b=0;ra.put(0);rb.put(0);xong=false}else xong=!xong;do_=0;nut()},true),
 ra=range('Cân muối',0,15,.1,a,v=>vn(v,1)+' g',v=>{a=v;xong=false;nut()}),rb=range('Đong nước',0,100,1,b,v=>v+' mL',v=>{b=v;xong=false;nut()});
function moi(){m=0;nu=50;tan=0;roi=[]}function nut(){b4.textContent=xong?(kq().ok?'Đề khác':'Pha lại'):'Pha thử'}
function hien(){const h=cd==='hoa-tan';nhHien(h,sc,b1,b2,b3);nhHien(!h,ra,rb,b4)}hien();
// chấm: đúng khối lượng muối (±0,1 g) và nước (±0,6 g)
function kq(){const[M,p]=BAI[bai],x=M*p/100,y=M-x,w=a+b>0?a/(a+b)*100:0;return{x,y,w,ok:Math.abs(a-x)<.051&&Math.abs(b-y)<.6}}nut();
const thetich=(ct,nuoc,k)=>{const w=ct/(ct+nuoc)*100;return(ct+nuoc)/(.997+k[3]*w+k[4]*w*w)};
const mau=(k,w)=>k===2?`rgba(37,120,225,${.3+Math.min(.5,w/30)})`:'rgba(150,205,245,.45)';
// ống đong: tâm đáy (x,y), rộng w, cao h, mực v trên thang 0..mx
function ongDong(x,y,w,h,v,mx,s){const Y=q=>y-5-(h-16)*q/mx;if(v>0){box(x-w/2+1,Y(v),w-2,y-4-Y(v),[0,0,3,3],'rgba(110,185,240,.55)');g.beginPath();g.ellipse(x,Y(v),w/2-1.5,3,0,0,TAU);g.fillStyle='rgba(255,255,255,.65)';g.fill();g.strokeStyle='#3b82f6';g.lineWidth=1;g.stroke()}
  line([[x-w/2-4,y-h-2],[x-w/2,y-h+5],[x-w/2,y-4],[x+w/2,y-4],[x+w/2,y-h+5],[x+w/2+2,y-h]],'#64748b',2);box(x-w*.8,y-4,w*1.6,6,2,'#cbd5e1','#64748b',1.4);for(let q=0;q<=mx;q+=s){const to=q%(s*2)===0;line([[x+w/2-(to?w*.42:w*.24),Y(q)],[x+w/2-1,Y(q)]],'#475569',to?1.5:1);if(to&&q)T(''+q,x+w/2+6,Y(q),{s:13,min:11,a:'left',c:K.mut})}return Y}
start((W,H,_,dr)=>{tg+=dr;const w=W>560;
 if(cd==='hoa-tan'){const k=C[c],S=k[2],bh_=S*nu/100,dich=Math.min(m,bh_);tan+=(dich-tan)*(1-Math.exp(-dr*1.6));if(Math.abs(dich-tan)<.02)tan=dich;const du=Math.max(0,m-tan),dang=dich-tan>.05,no=m>bh_+.001&&!dang,bht=m>=bh_-.001&&!dang;
  const cw=w?W*.46:W*.47,bw=w?220:Math.min(138,cw-26),bh=Math.min(w?230:190,H-96),bx=w?(cw-bw)/2+12:12,by=H-bh-12,W100=tan/(tan+nu)*100,V=thetich(tan,nu,k);
  const Y=nhCoc(bx,by,bw,bh,V/135,mau(c,W100));for(const v of[50,100]){const y=by+bh-3-(bh-6)*v/135;line([[bx+3,y],[bx+15,y]],'#475569',1.6);T(v+(w?' mL':''),bx+19,y,{s:13,min:11,a:'left',c:K.ink})}
  // chất dư ở đáy
  if(du>.05){const h=Math.sqrt(du)*(w?7:5.6),g0=by+bh-4,r=Math.min(bw*.44,10+Math.sqrt(du)*(w?24:17));g.beginPath();g.moveTo(bx+bw/2-r,g0);g.quadraticCurveTo(bx+bw/2-r*.4,g0-h*1.1,bx+bw/2,g0-h);g.quadraticCurveTo(bx+bw/2+r*.5,g0-h,bx+bw/2+r,g0);g.closePath();g.fillStyle=c===2?'#bcd3ee':'#fff';g.fill();g.strokeStyle='#94a3b8';g.lineWidth=1.3;g.stroke();for(let i=0;i<14;i++){const u=nhNg(i)*2-1;box(bx+bw/2+u*r*.75,g0-5-nhNg(i+9)*h*.6*(1-u*u),3.5,3.5,0,'#fff','#94a3b8',.8)}}
  // đũa khuấy
  const q=dang?Math.sin(tg*7)*bw*.2:bw*.16;line([[bx+bw*.72+q*.3,by-34],[bx+bw*.5+q,by+bh-12-(du>0?10:0)]],'rgba(100,116,139,.75)',5);line([[bx+bw*.72+q*.3,by-34],[bx+bw*.5+q,by+bh-12-(du>0?10:0)]],'rgba(241,245,249,.9)',2.4);
  roi=roi.filter(p=>{p.t+=dr*1.7;if(p.t>=1){m+=TH;return false}for(let i=0;i<12;i++)box(bx+bw*.28+nhNg(i)*22,lerp(by-28,Y,clamp(p.t*1.25-nhNg(i+5)*.25,0,1)**2),4,4,0,c===2?'#e2e8f0':'#fff','#94a3b8',1);return true});
  // số đo
  const x=w?cw+32:cw+8,y0=w?Math.max(30,H*.1):14,f=(s,i,o={})=>T(s,x,y0+i*(w?33:25),{a:'left',s:18,min:12.5,...o}),n=tan/k[1];
  f(`Đã thêm: ${m} g`,0);f(`Đã tan: ${vn(tan,1)} g`,1,{c:K.blue,w:650});f(`Nước: ${nu} g`,2);f(`Dung dịch: ${vn(tan+nu,1)} g`,3);f(`Thể tích: ${vn(V,0)} mL`,4);
  f('C% = '+vn(W100,1)+'%',5.4,{w:700,s:21,min:17,c:K.vio});f(w?`${vn(tan,1)} : ${vn(tan+nu,1)} · 100%`:'m(tan) : m(dd) · 100%',6.3,{s:14,min:11.5,c:K.mut});L('C_M',x,y0+7.6*(w?33:25),{a:'left',s:21,min:17,w:700,c:K.org});
  return hoaTanGhi(x,y0,w,n,V,bht,no,dang,du,bh_,k)}
 // pha chế
 const[M,p]=BAI[bai],r=kq(),cx=w?W*.22:W*.27,ox=w?W*.5:W*.6,kx=w?W*.8:W*.75,g0=H-16,cw=w?170:140;do_+=((xong?1:0)-do_)*(1-Math.exp(-dr*3));
 T(`Pha ${M} g dung dịch NaCl ${vn(p,p%1?1:0)}%`,W/2,w?18:15,{s:20,min:16,w:700,c:K.vio});line([[4,g0],[W-4,g0]],'#94a3b8',3);
 {const y=g0-cw*.33-17;box(cx-cw*.42,y,cw*.84,5,2,'#cbd5e1','#64748b',1.2);box(cx-cw*.06,y+5,cw*.12,6,0,'#94a3b8');g.beginPath();g.moveTo(cx-cw*.4,y+11);g.lineTo(cx+cw*.4,y+11);g.lineTo(cx+cw*.5,g0-2);g.lineTo(cx-cw*.5,g0-2);g.closePath();g.fillStyle='#475569';g.fill();box(cx-cw*.32,y+17,cw*.64,cw*.2,3,'#d9f2e0','#1f2937',1);T(vn(a,1)+' g',cx,y+18+cw*.1,{s:20,min:17,w:700,c:'#14532d'});
  const al=a*(1-do_),rr=Math.cbrt(al/15)*cw*.27,hh=rr*.75;if(al>.05){g.beginPath();g.moveTo(cx-rr,y-3);g.quadraticCurveTo(cx-rr*.3,y-3-hh,cx,y-3-hh);g.quadraticCurveTo(cx+rr*.3,y-3-hh,cx+rr,y-3);g.closePath();g.fillStyle='#fff';g.fill();g.strokeStyle='#94a3b8';g.lineWidth=1.4;g.stroke()}line([[cx-cw*.36,y-9],[cx-cw*.28,y-2],[cx+cw*.28,y-2],[cx+cw*.36,y-9]],'#64748b',2);T('muối ăn',cx,y-cw*.3-8,{s:15,min:13,c:K.mut})}
 const oh=w?Math.min(270,H-70):H-64;if(w||do_<.5){g.globalAlpha=w?1:1-do_*2;ongDong(ox,g0-3,w?42:36,oh,b*(1-do_),100,5);T('nước',ox-(w?52:46),g0-oh*.5,{s:15,min:13,c:K.mut});g.globalAlpha=1}
 if(w||do_>.5){g.globalAlpha=w?1:do_*2-1;const bw=w?130:100,bh=w?150:130;nhCoc(kx-bw/2,g0-bh-3,bw,bh,(a+b)/125*do_,'rgba(150,205,245,.5)');if(do_>.6){T(vn(r.w,r.w<2?2:1)+'%',kx,g0-bh-(w?52:46),{s:22,min:18,w:700,c:r.ok?K.green:K.red});T(vn(a+b,1)+' g',kx,g0-bh-25,{s:16,min:14,w:650})}else if(w)T('cốc pha',kx,g0-bh-22,{s:15,c:K.mut});g.globalAlpha=1}
 const tron=Math.abs(a-r.x)<.051,loi=tron&&Math.abs(b-M)<.6?`Em lấy ${M} g nước, nhưng ${M} g là khối lượng cả <b>dung dịch</b>. Trừ đi phần muối.`:Math.abs(a-p)<.051&&M!==100?`${vn(p,p%1?1:0)} g muối là dùng cho 100 g dung dịch. Đề chỉ cần ${M} g.`:Math.abs(r.w-p)<p*.02+.005?`Nồng độ đúng nhưng khối lượng dung dịch là ${vn(a+b,1)} g, không phải ${M} g.`:!tron?`Khối lượng muối = ${M} · ${vn(p,p%1?1:0)} : 100. Tính lại nhé.`:`Muối đúng rồi. Khối lượng nước = ${M} − ${vn(r.x,1)} (g).`;
 say('<p>'+(!xong?'Tính khối lượng muối và nước, kéo để cân và đong, rồi bấm <b>Pha thử</b>. Coi 1 mL nước nặng 1 g.':r.ok?`<span class="ok">Pha đúng.</span> Muối ${vn(a,1)} g và nước ${b} g cho ${M} g dung dịch ${vn(p,p%1?1:0)}%.`:`<span class="no">Chưa đúng.</span> ${loi}`)+'</p>')
},{noPause:true});
function hoaTanGhi(x,y0,w,n,V,bht,no,dang,du,S,k){const d=w?33:25;T(`= ${vn(n/V*1000,2)} mol/L`,x+(w?38:30),y0+7.6*d,{a:'left',s:21,min:15,w:700,c:K.org});
 say('<p>'+(m===0?'Thêm từng thìa và theo dõi nồng độ. Thêm bao nhiêu thìa thì chất rắn không tan hết?':dang?'Đang khuấy cho tan...':no?`Dung dịch đã <b>bão hoà</b>: ${nu} g nước chỉ hoà tan được ${vn(S,1)} g, phần dư ${vn(du,1)} g lắng xuống nên nồng độ không tăng nữa. Thử thêm nước.`:bht?`Vừa <b>bão hoà</b>: ${vn(S,1)} g tan trong ${nu} g nước. Thêm một thìa nữa xem sao.`:'Tan hết: dung dịch <b>chưa bão hoà</b>. Thêm chất tan thì nồng độ tăng, thêm nước thì nồng độ giảm.')+'</p>')}
