/*{"title":"Dịch mã và đột biến gene","height":620,"out":66,"label":"Ribosome dịch mRNA thành chuỗi amino acid theo bảng mã di truyền; hoặc so sánh protein trước và sau đột biến gene"}*/
// ?che-do=dich-ma|dot-bien ; k: số codon đã dịch ; db: thay|mat|them ; vt: vị trí cặp 1..24 ; lan: số lần bấm Thay
const rd=rng(Q.has('k')?5:Date.now()%1e6),N4='UCAG',AA='FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG';
const TN={F:['Phe','phenylalanine'],L:['Leu','leucine'],S:['Ser','serine'],Y:['Tyr','tyrosine'],C:['Cys','cysteine'],W:['Trp','tryptophan'],P:['Pro','proline'],H:['His','histidine'],Q:['Gln','glutamine'],R:['Arg','arginine'],I:['Ile','isoleucine'],M:['Met','methionine'],T:['Thr','threonine'],N:['Asn','asparagine'],K:['Lys','lysine'],V:['Val','valine'],A:['Ala','alanine'],D:['Asp','aspartic acid'],E:['Glu','glutamic acid'],G:['Gly','glycine'],'*':['Kết thúc','']};
const ma=c=>AA[N4.indexOf(c[0])*16+N4.indexOf(c[1])*4+N4.indexOf(c[2])],mau=a=>`hsl(${'MLFIVPWAGSTCYNQHKRDE'.indexOf(a)*137%360} 62% 78%)`,hat=(a,x,y,r)=>ball(x,y,r,mau(a),TN[a][0],'#1f2937','#475569');
const cat=s=>s.match(/.../g)||[],RN=['AUGGGCUCCAUCGGCGCAUGA','AUGGAAUGUUUCCCAAGAUAA','AUGCAUGCUUGGGUCAAAUAG'];
let che=Q.get('che-do')==='dot-bien'?'dot-bien':'dich-ma',r=0,S=[],k=0,t=1,sai='',chon=[],tu=false,cam=0,thoat=0;
seg('',[['dich-ma','Dịch mã'],['dot-bien','Đột biến gene']],che,v=>{che=v;ui()});
const bl=button('mRNA khác',()=>{r=(r+1)%RN.length;lam()}),b0=button('Ban đầu',()=>{kd='';lan=1;ap('')}),br=document.createElement('i');br.style.cssText='flex-basis:100%;height:0;margin-top:-8px';if(innerWidth<480)ctl.append(br);const cb=[0,1,2].map(i=>button('',()=>tl(i))),bn=button('Dịch nốt',()=>{tu=true});
for(const b of cb)b.style.minWidth='52px';
const rv=range('Cặp số',1,24,1,+(Q.get('vt')||8),v=>''+v,v=>{vt=v-1;if(kd)ap(kd)}),bt=button('Thay',()=>{lan=kd==='thay'?lan%3+1:1;ap('thay')},true),bm=button('Mất',()=>ap('mat')),bh=button('Thêm',()=>ap('them'));
rv.closest('.f').style.flex='1 1 100px';
const hien=(b,...e)=>{for(const x of e)(x.closest('.f')||x).style.display=b?'':'none'};
function lam(){S=cat(RN[r]);k=0;t=1;sai='';tu=false;thoat=0;de()}
const het=()=>k>=S.length;
function de(){if(het()){ui();return}const a=ma(S[k]),o=Object.keys(TN).filter(x=>x!==a).sort(()=>rd()-.5).slice(0,2);if(k>2&&a!=='*'&&rd()<.4&&!o.includes('*'))o[0]='*';chon=[a,...o].sort(()=>rd()-.5);cb.forEach((b,i)=>b.textContent=TN[chon[i]][0]);ui()}
function tl(i){if(t<1||het()||tu)return;if(chon[i]===ma(S[k]))buoc();else sai=chon[i]}
function buoc(){sai='';k++;t=0;if(het()){t=1;thoat=.001}de()}
function ui(){const d=che==='dich-ma';hien(d&&!het(),bn,...cb);hien(d,bl);hien(!d,rv,bt,bm,bh,b0)}
// bảng mã di truyền: cột theo nucleotide thứ hai, hàng theo nucleotide thứ nhất; tô codon đang đọc
function bang(x,y,w,h,cd){const hd=15,lh=(h-hd)/16,cw=(w-hd)/4;for(let j=0;j<4;j++){box(x+hd+cw*j,y,cw-2,hd-2,3,DTM[N4[j]]);T(N4[j],x+hd+cw*(j+.5),y+hd/2-.5,{s:12,min:11,w:700,c:'#fff'});box(x,y+hd+lh*4*j,hd-2,lh*4-2,3,DTM[N4[j]]);T(N4[j],x+hd/2-1,y+hd+lh*(4*j+2),{s:12,min:11,w:700,c:'#fff'})}
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){box(x+hd+cw*j,y+hd+lh*4*i,cw-2,lh*4-2,3,cd&&cd[0]===N4[i]?'#fdf6e3':cd&&cd[1]===N4[j]?'#fdf6e3':'#f8fafc','#e2e8f0',1);for(let m=0;m<4;m++){const c=N4[i]+N4[j]+N4[m],a=ma(c),X=x+hd+cw*j,Y=y+hd+lh*(4*i+m+.5)-1,q=Math.min(cw/2,66);T(c,X+q*.48,Y,{s:12,min:11,w:500,c:K.ink});T(TN[a][0],X+q*1.35+(a==='*'&&cw>100?8:0),Y,{s:12,min:a==='*'&&cw<100?10:11,w:650,c:a==='*'?K.red:c==='AUG'?K.green:K.blue})}}}
const rb=(x,y,w,h,c,s)=>{g.beginPath();g.ellipse(x,y,w,h,0,0,TAU);g.fillStyle=c;g.fill();g.strokeStyle=s;g.lineWidth=1.5;g.stroke()};
// tRNA: ba nucleotide đối mã chĩa xuống, thân, đầu trên mang amino acid. (x,y): mép trên của bộ ba đối mã
function trna(x,y,nw,h,cd,al){g.globalAlpha=al;[...cd].forEach((c,i)=>dtNuc(c==='A'?'U':dtBu[c],x+(i-1)*nw,y,nw*.9,h,1,{a:al}));g.globalAlpha=al;g.beginPath();g.moveTo(x-nw*1.5,y+1);g.lineTo(x+nw*1.5,y+1);g.quadraticCurveTo(x+nw*1.5,y-nw*.55,x+nw*.4,y-nw*.6);g.lineTo(x+nw*.3,y-nw*1.35);g.lineTo(x-nw*.3,y-nw*1.35);g.lineTo(x-nw*.4,y-nw*.6);g.quadraticCurveTo(x-nw*1.5,y-nw*.55,x-nw*1.5,y+1);g.closePath();g.fillStyle='#5eb8a8';g.fill();g.strokeStyle='#2b7266';g.lineWidth=1.4;g.stroke();g.globalAlpha=1}
function dich(W,H,dt,rt){const w=W>560,n=S.length,tb=Math.max(218,H*.5),hs=H-tb-8,nw=w?Math.min(27,(W-30)/(3*n)):21,cw=nw*3,h=clamp(hs*.3,44,w?68:56);t=Math.min(1,t+rt/1.5);if(thoat)thoat=Math.min(1,thoat+rt/1.2);if(tu&&t>=1&&!het())buoc();
  const p=ease(clamp(t/.4,0,1)),tr=ease(clamp((t-.4)/.2,0,1)),sl=ease(clamp((t-.62)/.38,0,1)),cu=k-1,hd=het(),R=hd?n-2:k<1?0:k===1?0:k-2+sl;
  // khung nhìn trượt theo ribosome khi màn hẹp
  const Wt=cw*n,tx=w?(W-Wt)/2:clamp(W*.5-(R+1)*cw,W-Wt-12,12);cam=dt||rt?lerp(cam||tx,tx,Math.min(1,rt*6)):tx;if(Math.abs(cam-tx)>W)cam=tx;const x0=cam,X=i=>x0+(i+.5)*cw,yb=hs-16,yt=yb-h,ra=thoat?1-ease(thoat):1;
  g.save();g.beginPath();g.rect(0,0,W,hs+2);g.clip();const rx=(X(0)+X(1))/2+R*cw,bn=nw*1.35+14;
  if(ra>.02){g.globalAlpha=ra*.9;rb(rx,yb+2,cw*1.12,17,'#d7dee9','#8fa0b8');rb(rx,yt-bn*.35+6,cw*1.2,h*.62+bn*.75,'#e6ebf3','#a3b1c6');g.globalAlpha=1}
  if(!hd)box(X(k)-cw/2,yb-h*.6,cw,h*.6+10,5,t>=1?'#fff1c2':'rgba(0,0,0,0)',t>=1?'#d97706':'rgba(0,0,0,0)',2);
  line([[x0-6,yb+5],[x0+Wt+6,yb+5]],'#be185d',8);S.forEach((c,i)=>{[...c].forEach((q,j)=>dtNuc(q,X(i)+(j-1)*nw,yb,nw*.9,h,-1));if(i)line([[x0+i*cw,yb+2],[x0+i*cw,yb+8]],'#fff',1.5)});
  const s=w?42:34,rr=s*.45,top=yt-nw*1.35-rr+3,xE=hd?X(n-2):0,m=hd?n-1:k;
  if(hd){if(ra>.02){g.globalAlpha=ra;trna(X(n-2),yt,nw,h,S[n-2],ra)}}else{if(k>1&&t<1&&sl<1)trna(X(k-2)-sl*30,yt-sl*24,nw,h,S[k-2],1-sl);if(k>0){const dx=(1-p)*90,dy=(1-p)*46;trna(X(cu)+dx,yt-dy,nw,h,S[cu],1)}}
  // chuỗi amino acid: hạt cuối nằm trên tRNA đang giữ chuỗi
  if(m>0){const e=hd?xE:X(cu),P=j=>{if(hd){const u=ease(thoat);return[lerp(e-(m-1-j)*s,W/2+(j-(m-1)/2)*(s+3),u),lerp(top-(m-1-j?4*Math.sin(j*2):0),Math.max(rr+3,hs*.3)+3*Math.sin(j*2),u)]}if(j===cu)return[e+(1-p)*90,top-(1-p)*46];const a=X(cu-1)-(cu-1-j)*s,b=e-(cu-j)*s;return[lerp(a,b,tr),top-(cu-1-j||tr>0?5*Math.sin(j*2)*(cu-1-j?1:tr):0)]};
    for(let j=1;j<m;j++)if(j<m-1||hd||tr>=1)line([P(j-1),P(j)],'#475569',4);for(let j=0;j<m;j++)hat(ma(S[j]),...P(j),rr)}
  g.restore();T('mRNA',w?x0-14:W-4,w?yb+4:yt-9,{a:'right',s:13,min:12,w:700,c:'#be185d',halo:true});if(ra>.9)T('ribosome',rx+cw*.95,yt-bn*.35+6-h*.5-bn*.5,{a:'left',s:13,min:12,w:600,c:'#64748b',halo:true});
  bang(w?30:0,H-tb,W-(w?60:0),tb,hd?S[n-1]:S[k]);const a=k&&TN[ma(S[k-1])];
  say(hd?`<p><span class="ok">Gặp mã kết thúc ${S[n-1]}, dịch mã xong.</span> Trình tự codon trên mRNA đã quyết định trình tự ${n-1} amino acid của chuỗi.</p>`:sai?`<p><span class="no">${TN[sai][0]} không ứng với ${S[k]}.</span> Trong bảng, tìm hàng <b>${S[k][0]}</b>, cột <b>${S[k][1]}</b>, rồi dòng ${S[k]}.</p>`:k?`<p>tRNA đã mang <b>${a[0]}</b> (${a[1]}) tới đúng codon ${S[k-1]}. Tra bảng: codon tiếp theo <b>${S[k]}</b> ứng với gì?</p>`:`<p>Ribosome gặp codon mở đầu <b>AUG</b>. Tra bảng mã di truyền, chọn amino acid mà tRNA cần mang tới.</p>`)}
// ---- đột biến gene: G0 là mạch DNA bổ sung với mạch khuôn (giống mRNA, T thay U)
const G0='ATGGTGGAGTGCAAACTTGGATAA';let vt=+(Q.get('vt')||8)-1,kd=Q.get('db')||'',lan=+(Q.get('lan')||1),G1=G0,nut=[];
function ap(x){kd=x;const o=G0[vt];G1=!x?G0:x==='thay'?G0.slice(0,vt)+'ATGC'.replace(o,'')[lan-1]+G0.slice(vt+1):x==='mat'?G0.slice(0,vt)+G0.slice(vt+1):G0.slice(0,vt+1)+({A:'C',T:'G',G:'A',C:'T'})[o]+G0.slice(vt+1)}
function dichG(s){const c=cat(s.replace(/T/g,'U'));if(c[0]!=='AUG')return{p:[],st:'mo'};const p=[];for(const q of c){const a=ma(q);if(a==='*')return{p,st:'het'};p.push(a)}return{p,st:'dai'}}
ap(kd);
function dot(W,H){const w=W>560,n=25,lb=w?84:0,c=Math.min(26,(W-4-lb)/n),x0=lb+(W-lb-c*n)/2,half=H/2,A=dichG(G0),B=dichG(G1);nut=[];
  [[G0,A,'Gene ban đầu',0],[G1,B,kd?'Gene đột biến':'Gene đột biến (chưa có thay đổi)',1]].forEach(([s,d,ten,q])=>{const y0=q*half+4,u=(half-30)/4.4,hp=Math.min(u*.92,24),fs=Math.min(c*.9,15),y1=y0+22,o=(a,x,y,vien)=>{box(x+.5,y,c-1,hp,2,DTM[a],vien,2.5);g.font=`700 ${fs}px system-ui,Arial`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText(a,x+c/2,y+hp/2+.5)};
    T(ten,w?x0:2,y0+8,{a:'left',s:15,min:13,w:700,c:q&&kd?K.red:K.ink});const gap=(half-30-hp*4.3)/3,y2=y1+hp*2+gap,y3=y2+hp+gap;
    [...s].forEach((a,i)=>{const x=x0+c*i;o(a,x,y1);o(dtBu[a],x,y1+hp+1)});const m=s.replace(/T/g,'U'),cd=cat(m),L=d.st==='mo'?0:d.p.length+(d.st==='het'?1:0);[...m].forEach((a,i)=>{g.globalAlpha=i<L*3?1:.3;o(a,x0+c*i,y2);g.globalAlpha=1});
    cd.forEach((_,i)=>{if(i<L)line([[x0+c*3*i+2,y2+hp+3],[x0+c*(3*i+3)-2,y2+hp+3]],'#475569',1.6)});const r=Math.min(c*1.35,hp*.78,gap+hp*.6,19),yy=y3+r*.75;d.p.forEach((a,i)=>{const x=x0+c*(3*i+1.5);if(i)line([[x-c*3+r,yy],[x-r,yy]],'#475569',3);if(q&&A.p[i]!==a){g.beginPath();g.arc(x,yy,r+3.5,0,TAU);g.fillStyle='#dc2626';g.fill()}hat(a,x,yy,r)});
    const xe=x0+c*(3*d.p.length+1.5);if(d.st==='het')T(c>18?'kết thúc':'hết',xe,yy,{s:13,min:12,w:650,c:K.red});else if(d.st==='mo')T('không có codon mở đầu nên không dịch mã được',x0,yy,{a:'left',s:13,min:12,w:650,c:K.red});else T('...',xe,yy-3,{s:18,w:700,a:xe>W-12?'right':'center'});
    if(w){T('DNA',x0-10,y1+hp,{a:'right',s:14,w:650,c:'#1e3a8a'});T('mRNA',x0-10,y2+hp/2,{a:'right',s:14,w:650,c:'#be185d'});T('protein',x0-10,yy,{a:'right',s:14,w:650,c:K.org})}
    if(!q){const X=x0+c*vt;box(X-1.5,y1-3,c+3,hp*2+7,4,null,'#1f2937',2.5);for(let i=0;i<24;i++)nut.push({x:x0+c*(i+.5),y:y1+hp,r:hp,on:px=>{const v=clamp(Math.floor((px-x0)/c),0,23);if(v!==vt){vt=v;rv.put(v+1);if(kd)ap(kd)}}})}
    else if(kd){const i=kd==='them'?vt+1:vt,X=x0+c*i;if(kd==='mat')line([[X,y1-4],[X,y1+hp*2+5]],'#dc2626',4);else box(X-1.5,y1-3,c+3,hp*2+7,4,null,'#dc2626',3)}});
  const i=Math.floor(vt/3),c0=cat(G0.replace(/T/g,'U'))[i],c1=cat(G1.replace(/T/g,'U'))[i],nh=A.p.join()===B.p.join()&&B.st==='het',pr=G0[vt]+'-'+dtBu[G0[vt]];
  say(!kd?`<p>Chọn một cặp nucleotide (đang chọn cặp ${pr}), rồi bấm <b>Thay</b>, <b>Mất</b> hoặc <b>Thêm</b>. Thử thách: thay một cặp mà protein không đổi.</p>`:B.st==='mo'?`<p>Codon mở đầu AUG bị hỏng nên ribosome không biết bắt đầu từ đâu. Protein không được tạo ra.</p>`:kd!=='thay'?nh?'<p>Thay đổi nằm ngoài phần mã hoá nên protein giữ nguyên.</p>':`<p>${kd==='mat'?'Mất':'Thêm'} một cặp làm <b>mọi codon phía sau</b> bị đọc lệch, nên protein đổi từ đó trở đi. Thử làm ở cặp gần đầu và gần cuối gene.</p>`:nh?`<p><span class="ok">Đạt: protein không đổi.</span> Codon ${c0} thành ${c1}, nhưng cả hai cùng ${ma(c0)==='*'?'là mã kết thúc':'mã hoá '+TN[ma(c0)][0]}.</p>`:ma(c0)==='*'?`<p>Mã kết thúc ${c0} thành ${c1} (${TN[ma(c1)][0]}), nên ribosome đọc tiếp và chuỗi dài thêm.</p>`:ma(c1)==='*'?`<p>Codon ${c0} thành ${c1} là <b>mã kết thúc</b>. Chuỗi ngắn lại, protein thường không hoạt động được.</p>`:`<p>Codon ${c0} thành ${c1}, nên ${TN[ma(c0)][0]} bị thay bằng <b>${TN[ma(c1)][0]}</b>. Bấm Thay lần nữa để thử cặp khác ở cùng vị trí.</p>`)}
drags(()=>che==='dot-bien'?nut:[]);
lam();for(let i=+(Q.get('k')||0);i-->0&&!het();)buoc();if(Q.has('k')){t=+(Q.get('t')||1);thoat=het()?1:0;tu=false}rv.put(vt+1);ui();
start((W,H,dt,rt)=>che==='dich-ma'?dich(W,H,dt,rt):dot(W,H),{noPause:true});
