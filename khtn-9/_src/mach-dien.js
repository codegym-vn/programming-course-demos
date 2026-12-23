/*{"title":"Mạch nối tiếp và mạch song song","height":580,"out":66,"label":"Hai bóng đèn mắc vào nguồn 6 V theo kiểu nối tiếp hoặc song song, ampe kế đặt được ở ba vị trí, các chấm cam chỉ dòng điện"}*/
// ?che-do=song-song|thu-thach ; vt=0..2 vị trí ampe kế ; R1, R2 (5,10,15,20) ; thao=1 đèn 2 đã tháo ; do=1 đã đo cả ba chỗ ; cau=số câu, chon=0..3 (thử thách)
const E0=6,md=Q.get('che-do'),VT={nt:['Trước đèn 1','Giữa hai đèn','Sau đèn 2'],ss:['Mạch chính','Nhánh 1','Nhánh 2']};
let cd=md==='song-song'?'ss':md==='thu-thach'?'tt':'nt',R1=+(Q.get('R1')||10),R2=+(Q.get('R2')||5),vt=+(Q.get('vt')||0),thao=+(Q.get('thao')||0),M={},pha=[0,0,0],kim=0,cau=+(Q.get('cau')||0),de=null,chon=null,dung=0;
// dòng điện [chính, đèn 1, đèn 2]
function dien(k,a,b,t){if(k==='nt'){const i=t?0:E0/(a+b);return[i,i,i]}const i=E0/a,j=t?0:E0/b;return[i+j,i,j]}
const sm=seg('',[['nt','Nối tiếp'],['ss','Song song'],['tt','Thử thách']],cd,v=>{cd=v;M={};vt=0;thao=0;if(v==='tt')ra();ui()});
let sv;const op=[5,10,15,20].map(v=>[String(v),v+' Ω']);
const vA=seg('Đặt ampe kế ở',[[0,'.'],[1,'.'],[2,'.']],vt,v=>{vt=v}),r1=select('Đèn 1',op,String(R1),v=>{R1=+v;M={}}),r2=select('Đèn 2',op,String(R2),v=>{R2=+v;M={}}),bt=button('Tháo đèn 2',()=>{thao=1-thao;M={};ui()});
const sc=seg('Chọn I (A)',[0,1,2,3].map(i=>[i,'.']),null,v=>{if(chon===null){chon=v;if(v===de.dap)dung++;ui()}else sc.set(chon)}),bc=button('Câu khác',()=>{cau++;ra();ui()},true);
function ra(){const r=rng(cau*7919+11);r();r();const V=[5,10,15,20],a=V[Math.floor(r()*4)];let b=a;while(b===a)b=V[Math.floor(r()*4)];const k=cau%2?'nt':'ss',o=[E0/(a+b),E0/a,E0/b,E0/a+E0/b].sort((x,y)=>x-y),d=k==='nt'?E0/(a+b):E0/a+E0/b;de={k,a,b,o,dap:o.indexOf(d)};chon=null;kim=0}
function ui(){const t=cd==='tt';nhHien(!t,vA,r1,r2,bt);nhHien(t,sc,bc);bt.textContent=thao?'Lắp lại đèn 2':'Tháo đèn 2';if(t){[...sc.children].forEach((b,i)=>{b.textContent=vn(de.o[i],2)});sc.set(chon)}else{[...vA.children].forEach((b,i)=>b.textContent=VT[cd][i]);vA.set(vt)}}
if(cd==='tt'){ra();if(Q.has('chon'))chon=+Q.get('chon')}ui();if(Q.has('do'))for(const i of[0,1,2])M[i]=dien(cd,R1,R2,thao)[cd==='nt'?0:i];
vA.box.style.flex='1 1 340px';let cho=[];$('stage').addEventListener('pointerdown',e=>{if(cd==='tt')return;const b=$('stage').getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;cho.forEach((c,i)=>{if(Math.hypot(c[0]-x,c[1]-y)<32){vt=i;vA.set(i)}})});
function pin(x,y,w){const h=w*.27;box(x-w/2,y-h/2,w,h,5,'#fde68a','#92400e',1.5);box(x-w/2,y-h/2,w*.3,h,5,'#ea580c','#92400e',1.5);box(x-w/2-5,y-h*.2,6,h*.4,1,'#94a3b8','#475569',1);T('+',x-w*.35,y+1,{s:18,min:14,w:800,c:'#fff'});T('6 V',x+w*.04,y+1,{s:16,min:13,w:750});T('−',x+w*.4,y+1,{s:18,min:14,w:800,c:K.blue})}
start((W,H,dt)=>{const t=cd==='tt',k=t?de.k:cd,a=t?de.a:R1,b=t?de.b:R2,I=dien(k,a,b,thao),w=Math.min(W-8,640),x0=(W-w)/2,A=clamp(Math.min(w*.17,H*.2),60,92),yt=26,xl=x0+A/2+2,s=clamp(k==='nt'?Math.min(w*.16,H*.29):Math.min(w*.16,H*.17),46,104),SP=70;
  let P,den,pw=clamp(w*.3,104,150),xp;
  if(k==='nt'){const xr=x0+w-A/2-2,yb=H-Math.max(34,s*.14+24),u=(xr-xl)/2,xm=(xl+xr)/2;xp=xm;P=[[[xp-pw/2,yt],[xl,yt],[xl,yb],[xr,yb],[xr,yt],[xp+pw/2,yt]]];den=[[xl+u*.48,yb],[xr-u*.48,yb]];cho=[[xl,(yt+yb)/2],[xm,yb-A*.0],[xr,(yt+yb)/2]]}
  else{const xr=x0+w-9,xM=xl+A/2+14,xN=xr-Math.max(22,w*.06),y2=H-30,y1=y2-Math.max(s*1.62+26,(y2-yt)*.46),ym=(y1+y2)/2;xp=(xl+xr)/2;P=[[[xp-pw/2,yt],[xl,yt],[xl,ym],[xM,ym]],[[xM,ym],[xM,y1],[xN,y1],[xN,ym]],[[xM,ym],[xM,y2],[xN,y2],[xN,ym]],[[xN,ym],[xr,ym],[xr,yt],[xp+pw/2,yt]]];const xd=lerp(xM,xN,.7);den=[[xd,y1],[xd,y2]];cho=[[xl,lerp(yt,ym,.5)],[lerp(xM,xN,.27),y1],[lerp(xM,xN,.27),y2]]}
  for(const p of P)line(p,K.line,3);const Ip=k==='nt'?[I[0]]:[I[0],I[1],I[2],I[0]];I.forEach((v,i)=>pha[i]+=dt*v*SP);P.forEach((p,i)=>{if(Ip[i]>0)dnHat(p,pha[i===3?0:i],24)});
  if(k==='ss')for(const p of[P[1][0],P[3][0]])ball(p[0],p[1],4.5,K.line);pin(xp,yt,pw);
  // đèn: độ sáng theo công suất toả ra trên đèn
  [[a,I[1]],[b,I[2]]].forEach(([r,i],j)=>{const[x,y]=den[j];dnDen(x,y+s*.14,s,clamp((i*i*r/4)**.55,0,1),j===1&&thao)});[a,b].forEach((r,j)=>T(`Đèn ${j+1}: ${r} Ω`,den[j][0],den[j][1]+s*.14+12,{s:14,min:12,w:650,halo:true}));
  const dv=i=>k==='nt'?I[0]:I[i];if(!t){M[vt]=dv(vt)}const v=t?(chon===null?0:I[0]):dv(vt);kim+=(v-kim)*Math.min(1,(dt||.016)*9);
  cho.forEach(([x,y],i)=>{if(i===(t?0:vt)){dnMay(x,y,A,'A',kim,k==='nt'?1:3,t&&chon===null?'? A':vn(v,2)+' A','#b45309')}else if(!t){const d=M[i]!==undefined;box(x-27,y-13,54,26,13,'#fff',d?'#b45309':'#94a3b8',1.5);T(d?vn(M[i],2)+' A':'A ?',x,y+1,{s:13,min:12,w:700,c:d?K.org:K.mut})}});
  const n=Object.keys(M).length,f=x=>vn(x,2);
  if(t){const kt=k==='nt',gt=kt?`R<sub>tđ</sub> = ${a} + ${b} = ${a+b} Ω, nên I = 6/${a+b} = ${f(I[0])} A.`:`I = 6/${a} + 6/${b} = ${f(I[1])} + ${f(I[2])} = ${f(I[0])} A.`,c=chon===null?0:de.o[chon],sai=c===E0/a||c===E0/b?(kt?'Dòng điện phải đi qua cả hai đèn.':'Đó mới là dòng điện trong một nhánh.'):kt?'Đó là khi hai đèn mắc song song.':'Đó là khi hai đèn mắc nối tiếp.';
    say(`<p>${chon===null?`Hai đèn mắc <b>${kt?'nối tiếp':'song song'}</b> vào nguồn 6 V. Tính cường độ dòng điện ${kt?'trong mạch':'trong mạch chính'} rồi chọn đáp án để ampe kế kiểm tra.`:chon===de.dap?`<span class="ok">Đúng.</span> ${gt}`:`<span class="no">Chưa đúng.</span> ${sai} ${gt}`}</p>`)}
  else if(k==='nt')say(`<p>${thao?'Tháo đèn 2 làm mạch bị hở, không còn dòng điện nên <b>đèn 1 cũng tắt</b>. Chuyển sang mạch song song rồi thử lại.':n<3?'Đặt ampe kế lần lượt vào ba vị trí. Đoán xem: qua mỗi đèn, dòng điện có yếu đi không?':`Ba số chỉ bằng nhau: <b>I = I₁ = I₂ = ${f(I[0])} A</b>. Giờ thử tháo đèn 2.`}</p>`);
  else say(`<p>${thao?`Nhánh 1 vẫn nối kín với nguồn nên <b>đèn 1 sáng như cũ</b>. Dòng điện mạch chính chỉ còn ${f(I[0])} A.`:n<3?'Đặt ampe kế ở mạch chính rồi từng nhánh. Ba số chỉ liên hệ với nhau thế nào?':`Dòng điện mạch chính chia vào hai nhánh: <b>${f(I[0])} = ${f(I[1])} + ${f(I[2])}</b> (A). Giờ thử tháo đèn 2.`}</p>`)
});
