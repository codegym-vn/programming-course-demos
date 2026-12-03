/*{"title":"Cổng quang điện và đồng hồ đo thời gian hiện số","height":620,"out":66,"label":"Xe chạy trên máng qua hai cổng quang A và B nối với đồng hồ đo thời gian hiện số"}*/
// ?che-do=bam-tay ; mode=A|B|A+B|AB ; s= cm ; tha= giây đã chạy ; mau=1: có sẵn 3 lần đo bấm tay
const TAY=Q.get('che-do')==='bam-tay',TC=.05,GA=.38,X0=.07,X1=.24,XE=1.17,rd=rng((+Q.get('mam')||Math.floor(Math.random()*1e6))+11);rd();rd();
let mode=Q.get('mode')||(TAY?'AB':'A'),thang=2,s=+(Q.get('s')||(TAY?60:50)),V=.44+rd()*.16,v=V,t=-1,nen=0,so=0,chot=null,quen=false,da=null,ban=[],bam=[],canh='';
const lucMode=[['A','A'],['B','B'],['A+B','A + B'],['AB','A ↔ B']];
const sm=select('MODE',lucMode,mode,x=>{mode=x;huy()}),st0=select('THANG ĐO',[[3,'9,999 s'],[2,'99,99 s']],2,x=>{thang=+x;da=null}),rs=range('Từ A đến B',20,75,5,s,x=>x+' cm',x=>{s=x;ban=[];huy()});rs.closest('.f').style.flex='1 1 150px';
const br=button('RESET',()=>{so=nen=0;t=-1;chot=null;quen=false;da=null;ui()}),bt=button('Thả xe',()=>tha(),true),bb=button('Bấm giờ',()=>bamGio()),bl=button('Xoá bảng',()=>{ban=[];t=-1;bam=[];canh='';ui()});
let sd=null;
function huy(){t=-1;da=null;chot=null;bam=[];ui()}
// thời điểm tấm chắn tới vị trí x
const toi=x=>2*(X1-X0)/v+(x-X1)/v,xe=t=>{const T1=2*(X1-X0)/v;return t<0?X0:t<T1?X0+v*t*t/(2*T1):Math.min(XE,X1+v*(t-T1))},het=()=>toi(XE)+.25;
const che=()=>{const B=GA+s/100;return[[toi(GA-TC/2),toi(GA+TC/2)],[toi(B-TC/2),toi(B+TC/2)]]};
const chay=()=>{const[a,b]=che();return mode==='A'?[a]:mode==='B'?[b]:mode==='AB'?[[a[0],b[0]]]:[a,b]};
const tong=u=>chay().reduce((q,[a,b])=>q+clamp(u,a,b)-a,0);
function tha(){if(t>=0&&!chot)return;v=V*(1+(rd()-.5)*.016);quen=!TAY&&so>0;nen=TAY?0:so;t=0;chot=null;da=null;bam=[];canh='';ui()}
function bamGio(){if(t<0||bam.length>1)return;bam.push(t);ui()}
function xong(){chot=true;so=nen+tong(99);if(TAY){if(bam.length===2&&ban.length<3)ban.push([bam[1]-bam[0],so]);else if(bam.length<2)canh='Lần này em chưa bấm đủ hai lần nên không ghi. Thả xe và bấm lại.'}ui()}
const lam=x=>Math.floor(x*10**thang+1e-6)/10**thang,dung=()=>chot&&!quen&&mode==='AB'&&!TAY;
function ui(){nhHien(!TAY,sm,st0,br);nhHien(TAY,bb,bl);const cho=t>=0&&!chot;bt.disabled=cho||TAY&&ban.length>2;bb.disabled=!cho&&!(t>=0&&bam.length===1)||bam.length>1;bb.textContent=bam.length===1?'Bấm dừng':'Bấm giờ';bb.className='b'+(cho?' p':'');sm.disabled=st0.disabled=rs.disabled=cho;
  if(sd){sd.box.remove();sd=null}if(dung()){const q=s/100/lam(so),o=[[0,q],[1,lam(so)/(s/100)],[2,q*100]].map(([k,x])=>[k,vn(x,2)+' m/s']),c=Math.floor(q*1e3)%3;o.push(...o.splice(0,c));sd=seg('Tốc độ của xe là bao nhiêu?',o,da,x=>da=x)}}
if(Q.has('mau')){ban=[[1.31,1.162],[1.06,1.17],[1.25,1.158]].map(a=>a.map(x=>x*s/60));t=-1}
if(Q.has('tha')){v=V;t=+Q.get('tha');if(t>het())xong()}ui();
function cong(x,y,h,ten,bi){box(x-9,y-h,18,12,3,'#1f2937');box(x-9,y-h,5,h+14,2,'#334155');box(x+4,y-h,5,h+14,2,'#334155');box(x-14,y+12,28,6,2,'#1f2937');ball(x,y-h*.72,4.5,bi?'#fbbf24':'#ef4444','','','#7f1d1d');if(bi){g.globalAlpha=.35;ball(x,y-h*.72,10,'#fbbf24','','','#fbbf24');g.globalAlpha=1}box(x-11,y-h-24,22,20,5,bi?'#f59e0b':'#e2e8f0','#475569',1.2);T(ten,x,y-h-13.5,{s:14/U,w:750})}
start((W,H,d0,d)=>{if(t>=0&&!(chot&&(!TAY||bam.length!==1))){const u=t;t+=d;if(!chot&&t>het()&&!(TAY&&bam.length===1&&t<het()+1.2))xong()}
  const w=W>560,X=m=>14+m/1.25*(W-28),ty=w?H*.33:H*.38,B=GA+s/100,c=che(),o=c.map(([a,b])=>t>=a&&t<b),doc=w?40:26,cao=w?66:54,x=xe(t);
  // máng: dốc ngắn rồi nằm ngang
  const M=m=>m<X1-.02?ty-doc*((X1-.02-m)/(X1-.02))**1.4:ty,p=[];for(let m=0;m<=1.251;m+=.01)p.push([X(m),M(m)+3]);line(p,'#64748b',7);line(p,'#cbd5e1',3);for(const m of[.1,1.12]){const u=M(m)+6;line([[X(m),u],[X(m),ty+30]],'#475569',5);line([[X(m)-12,ty+32],[X(m)+12,ty+32]],'#475569',4)}box(X(XE)+X(.06)-14,ty-16,6,18,2,'#b45309');
  // xe có tấm chắn
  const px=X(x),py=M(x),cw=X(.12)-14,tw=X(TC)-14,go=Math.atan2(M(x+.03)-M(x-.03),X(.06)-14);g.save();g.translate(px,py);g.rotate(go);box(-tw/2,-cao*.86,tw,cao*.55,2,'#0f172a');box(-cw/2,-cao*.34,cw,cao*.2,4,K.blue,'#1e3a8a',1.2);for(const q of[-.3,.3])ball(cw*q,-cao*.08,cao*.085,'#e2e8f0','','','#1f2937');g.restore();
  // cổng và dây
  const dx=w?W*.2:W/2,dy=w?H*.6:H*.58,dw=w?W*.38:W-12,dh=w?H*.37:76;[[GA,0],[B,1]].forEach(([m,i])=>{if(!TAY)line([[X(m),ty+16],[X(m),dy-18+i*7],[dx+(i?22:-22),dy-18+i*7],[dx+(i?22:-22),dy+2]],i?'#b45309':'#0f766e',2)});
  [[GA,'A',0],[B,'B',1]].forEach(([m,n,i])=>cong(X(m),ty,cao,n,o[i]));
  const sy=ty+(w?32:26),xa=X(GA),xb=X(B);line([[xa,sy-5],[xa,sy+5]],K.mut,1.4);line([[xb,sy-5],[xb,sy+5]],K.mut,1.4);line([[xa,sy],[xb,sy]],K.mut,1.4);box((xa+xb)/2-40,sy-9,80,18,0,'#fff');T(`s = ${s} cm`,(xa+xb)/2,sy,{s:15/U,w:700});
  const hien=t>=0&&!chot?nen+tong(t):so;
  if(!TAY){// đồng hồ hiện số
    const x0=dx-dw/2+(w?0:0),tr=10**(4-thang),qua=lam(hien)>=tr;box(x0,dy,dw,dh,9,'#eef1f4','#64748b',2);const lw=w?dw*.62:dw*.46,lh=w?dh*.44:46,lx=x0+12,ly=dy+(w?14:15);box(lx,ly,lw,lh,5,'#1b0b0b','#334155',1.5);g.font=`700 ${lh*.74}px ui-monospace,Menlo,Consolas,monospace`;g.textAlign='right';g.textBaseline='middle';g.fillStyle='#ff4d3d';g.fillText(qua?'----':vn(lam(hien),thang).padStart(5,' '),lx+lw-8,ly+lh/2+1);
    const kx=lx+lw+(x0+dw-lx-lw)/2;T('s',lx+lw+9,ly+lh-8,{s:14/U,w:700});
    if(w){T('MODE',kx+6,ly+8,{s:12/U,c:K.mut,w:650});T(lucMode.find(q=>q[0]===mode)[1],kx+6,ly+30,{s:18/U,w:750});T(`Thang đo ${thang===2?'99,99 s, ĐCNN 0,01 s':'9,999 s, ĐCNN 0,001 s'}`,x0+14,dy+dh-(dh*.22),{s:13/U,a:'left',c:K.mut})}
    else{T('MODE '+lucMode.find(q=>q[0]===mode)[1],kx+8,ly+10,{s:14,w:750});T(thang===2?'ĐCNN 0,01 s':'ĐCNN 0,001 s',kx+8,ly+34,{s:12,c:K.mut})}
    // dải thời gian
    const gx=w?W*.43+56:66,gw=W-gx-10,gy=w?H*.64:dy+dh+14,rh=w?28:17,te=het(),Z=u=>gx+clamp(u,0,te)/te*gw,u=t<0?0:chot?te:t;[['Che A',[c[0]],'#0f766e'],['Che B',[c[1]],'#b45309'],['Đồng hồ',chay(),'#dc2626']].forEach(([n,q,m],i)=>{const y=gy+i*rh;box(gx,y,gw,rh-7,3,'#f1f5f9');T(n,gx-6,y+(rh-7)/2,{s:13/U,min:12,a:'right',w:600,c:m});for(const[a,b]of q)if(u>a)box(Z(a),y,Math.max(2,Z(Math.min(u,b))-Z(a)),rh-7,2,m)});if(w)T('Vạch màu: khoảng thời gian cổng bị che, đồng hồ chạy',gx-50,gy+rh*3+12,{s:13/U,a:'left',c:K.mut})}
  else{// đồng hồ bấm giây và bảng
    const r=w?Math.min(64,H*.17):37,cx=w?W*.16:r+8,cy=w?H*.75:H*.75,ht=bam.length?(bam[1]||t)-bam[0]:0;box(cx-6,cy-r-13,12,14,3,bam.length===1?'#dc2626':'#475569');ball(cx,cy,r,'#475569','','','#1f2937');ball(cx,cy,r*.86,'#f8fafc','','','#94a3b8');T(vn(ht,2),cx,cy-2,{s:r*.5/U,w:750});T('giây',cx,cy+r*.42,{s:12/U,c:K.mut});
    const tx=w?W*.34:r*2+20,tw2=W-tx-6,rh=w?29:23,ty2=cy-rh*2.5,cot=['Lần',w?'Bấm tay (s)':'Tay (s)',w?'Cổng quang (s)':'Cổng (s)'],cwd=[tw2*.2,tw2*.4,tw2*.4];const tb=i=>ban.reduce((a,b)=>a+b[i],0)/ban.length,R=[cot,...[0,1,2].map(i=>[''+(i+1),ban[i]?vn(ban[i][0],2):'',ban[i]?vn(ban[i][1],2):'']),['TB',ban.length?vn(tb(0),2):'',ban.length?vn(tb(1),2):'']];
    box(tx,ty2,tw2,rh*5,5,'#fff','#94a3b8',1.2);R.forEach((q,i)=>{if(i)line([[tx,ty2+rh*i],[tx+tw2,ty2+rh*i]],'#dbe2ea',1);let a=tx;q.forEach((z,j)=>{T(z,a+cwd[j]/2,ty2+rh*(i+.5),{s:14/U,min:12,w:i&&i<4?550:700,c:j===1?K.blue:j===2?'#b91c1c':K.ink});a+=cwd[j]})})
    const n=ban.length,S=s/100;say(`<p>${n>2?`Tốc độ theo bấm tay: ${vn(S,2)} : ${vn(tb(0),2)} = <b>${vn(S/tb(0),2)} m/s</b>; theo cổng quang: <b>${vn(S/tb(1),2)} m/s</b>.`:canh||(t>=0&&!chot?'Bấm khi tấm chắn tới cổng A, bấm lần nữa khi tới cổng B.':n?`Lần ${n}: tay em lệch ${vn(Math.abs(ban[n-1][0]-ban[n-1][1]),2)} s so với cổng quang. Đo tiếp cho đủ 3 lần.`:'Thả xe, bấm giờ khi xe tới cổng A và bấm dừng khi xe tới cổng B. Đo 3 lần.')}</p>${n>2?'<p>Mắt thấy rồi tay mới bấm nên mỗi lần lệch một ít. Đo 3 lần lấy trung bình để bớt lệch.</p>':''}`);return}
  const L1={A:'Đồng hồ chỉ chạy khi tấm chắn che cổng A, nên không đo được thời gian đi từ A đến B.',B:'Đồng hồ chỉ chạy khi tấm chắn che cổng B, nên không đo được thời gian đi từ A đến B.','A+B':'Đồng hồ cộng hai lần tấm chắn che cổng, nên không đo được thời gian đi từ A đến B.'};
  say(`<p>${t>=0&&!chot?'Xe đang chạy. Nhìn đèn ở hai cổng và số trên đồng hồ.':!chot?(so>0?'Đồng hồ còn giữ số cũ. Bấm RESET trước khi đo.':mode==='AB'?'Chế độ A ↔ B: qua A đồng hồ chạy, qua B đồng hồ dừng. Thả xe để đo.':'Cần đo thời gian xe đi từ cổng A đến cổng B. Cứ thả xe, xem đồng hồ ở chế độ này đo được gì.'):quen?'<span class="no">Quên bấm RESET.</span> Số mới bị cộng vào số của lần trước. Bấm RESET rồi đo lại.':mode!=='AB'?`<span class="no">Sai chế độ.</span> ${L1[mode]} Đổi MODE rồi đo lại.`:da===null?`Xe đi ${s} cm trong ${vn(lam(so),thang)} s. Tính tốc độ rồi chọn đáp án.`:da===0?`<span class="ok">Đúng.</span> v = s : t = ${vn(s/100,2)} m : ${vn(lam(so),thang)} s = ${vn(s/100/lam(so),2)} m/s.`:da===1?'<span class="no">Chưa đúng.</span> Đây là lấy thời gian chia quãng đường. Tốc độ là quãng đường chia thời gian.':'<span class="no">Chưa đúng.</span> Quãng đường đang tính bằng cm. Đổi ra mét trước khi chia.'}</p>`)
},{noPause:true});
