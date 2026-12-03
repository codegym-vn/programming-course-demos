/*{"title":"Định luật Charles: hơ nóng khí ở áp suất không đổi","height":620,"out":62,"label":"Xi lanh có pit-tông trượt tự do nhúng trong cốc nước, bảng số liệu và đồ thị thể tích theo nhiệt độ"}*/
// V = 0,2 cm³/K · T. ?b=-78|0|25|50|80 ; truc=C|K ; do=1 ghi sẵn cả năm
const BT=[-78,0,25,50,80],rd=rng(Math.floor(Math.random()*1e6)+5);rd();let b=+(Q.get('b')||25),tr=Q.get('truc')||'C',t=b,D=[],tg=0,doi=0;
const khi=nhKhi(60,5),VT=t=>.2*(t+273),sb=seg('Nhúng xi lanh vào chất lỏng ở (°C)',BT.map(v=>[v,vn(v,0)]),b,v=>{b=v;doi=1}),st=seg('Trục nhiệt độ',[['C','°C'],['K','K']],tr,v=>tr=v),bg=button('Ghi số liệu',()=>ghi(),true),bx=button('Xoá',()=>D=[]);
const on=()=>Math.abs(t-b)<.4;function ghi(){if(!on()||D.some(q=>q[0]===b))return;D.push([b,Math.round((VT(b)+(rd()-.5)*.7)*10)/10]);D.sort((a,c)=>a[0]-c[0])}
if(Q.get('do')){const a=b;for(b of BT){t=b;ghi()}b=t=a}
const hoi=()=>{const n=D.length,x=D.reduce((a,p)=>a+p[0],0)/n,y=D.reduce((a,p)=>a+p[1],0)/n,k=D.reduce((a,p)=>a+(p[0]-x)*(p[1]-y),0)/D.reduce((a,p)=>a+(p[0]-x)**2,0);return[k,y-k*x]};
start((W,H,dt,ui)=>{tg+=running?dt:0;t+=(b-t)*Math.min(1,ui*1.4);if(Math.abs(b-t)<.15)t=b;const w=W>560,V=VT(t),cw=w?W*.36:W,ch=w?H:H*.41,xw=w?96:80,xc=w?cw*.5:W*.34,yb=w?H-34:ch-16,hs=w?H*.66:ch-40,x=xc-xw/2,px=(hs-34)/80,py=yb-V*px,km=(b+20)/110;
  // cốc chất lỏng bao quanh xi lanh
  const bw=xw+(w?92:78),bh=hs*.84;nhCoc(xc-bw/2,yb-bh+12,bw,bh+4,.9,nhMau(km,.3));const ym=yb-bh*.8;
  g.fillStyle='#fff';g.fillRect(x-2,yb-hs,xw+4,hs);g.fillStyle=nhMau((t+20)/110,.28);g.fillRect(x,py,xw,yb-py);khi.buoc(running?dt:0,xw,yb-py,80*Math.sqrt((t+273)/300));khi.ve(x,py,xw,yb-py,w?3.2:2.6,nhMau((t+20)/110));
  nhXi(x,yb-hs,xw,hs,py,0);box(xc-xw*.22,py-14-(w?24:18),xw*.44,w?24:18,3,'#64748b','#334155',1.4);
  for(let v=0;v<=80;v+=20){const y=yb-v*px;line([[x+xw-12,y],[x+xw-3,y]],'#1f2937',1.4);if(v)T(v,x+xw-24,y,{s:12,min:11,w:600,halo:'rgba(255,255,255,.8)'})}
  if(b<=0)for(let i=0;i<4;i++){const s=i%2?1:-1,X=xc+s*(xw/2+(w?24:20))+(i>1?4*s:0),Y=yb-bh*.82+(i>1?20:2)+Math.sin(tg*1.6+i)*1.5;box(X-9,Y-8,18,16,3,b<0?'rgba(255,255,255,.97)':'rgba(240,248,255,.9)','#60a5fa',1.2)}
  if(b>=50)for(let i=0;i<6;i++){const q=(tg*.35+nhNg(i))%1,s=i%2?1:-1,X=xc+s*(xw/2+12+nhNg(i+9)*18);g.globalAlpha=(b>60?.7:.4)*(1-q);line([0,1,2,3].map(j=>[X+Math.sin(j*1.5+tg*3+i)*3,ym-18-q*38-j*5]),'#94a3b8',2.6);g.globalAlpha=1}
  if(!on()){const d=b>t?-1:1,X=x-(w?20:16);arrow(X,py-d*16,X,py+d*16,K.blue,4)}
  const tx=w?xc+bw/2+20:xc+bw/2+22;nhNhietKe(tx,yb-bh*.9,bh*.9,(t+90)/185,5);T(vn(t,0)+' °C',w?tx+6:tx+34,w?yb-bh*.9-14:yb-bh*.6,{s:16,min:13,w:750,c:K.org,halo:true});
  T(`V = ${vn(V,1)} cm³`,w?xc:tx+62,w?18:yb-bh*.9+2,{s:17,min:14,w:750,c:K.blue,halo:true});T(w?['cồn và đá khô','nước đá','nước thường','nước ấm','nước nóng'][BT.indexOf(b)]:'p không đổi',w?xc:tx+60,w?H-10:yb-bh*.35,{s:14,min:12,w:600,c:K.mut});
  // đồ thị
  const C=tr==='C',o=C?0:273,gx=w?cw+46:20,gy=w?30:ch+26,gw=W-gx-28,gh=H-gy-(w?118:104),A=axes(gx,gy,gw,gh,{x:C?[-300,100,w?50:100]:[0,400,w?50:100],y:[0,80,w?10:20],xl:C?'t (°C)':'T (K)',yl:'V (cm³)'});
  let cat=null;if(D.length>=3){const[k,m]=hoi();cat=-m/k;const X=v=>A.X(v+o),a=Math.min(...D.map(q=>q[0]));line([[X(cat),A.Y(0)],[X(a),A.Y(k*a+m)]],K.blue,2,[7,5]);line([[X(a),A.Y(k*a+m)],[X(95),A.Y(k*95+m)]],K.blue,2.4);ball(X(cat),A.Y(0),5,'#fff','','',K.red);if(C||Math.abs(cat+273)>1)T(C?vn(cat,0)+' °C':vn(cat+273,0)+' K',X(cat)+(C?4:8),A.Y(0)-16,{s:14,w:700,c:K.red,a:'left',halo:true});else T('gốc toạ độ',X(cat)+10,A.Y(0)-16,{s:13,w:650,c:K.red,a:'left',halo:true})}
  for(const q of D)ball(A.X(q[0]+o),A.Y(q[1]),4.5,K.org,'','','#fff');const X=A.X(t+o),Y=A.Y(V);line([[X-7,Y],[X+7,Y]],'#1f2937',1.6);line([[X,Y-7],[X,Y+7]],'#1f2937',1.6);
  const x0=w?gx-36:4;nhBang(x0,H-(w?82:74),W-x0-4,w?20:18,w?78:74,5,[['t (°C)',K.org,D.map(q=>vn(q[0],0))],['T (K)',K.org,D.map(q=>q[0]+273)],['V (cm³)',K.blue,D.map(q=>vn(q[1],1))],['V/T',K.ink,D.map(q=>vn(q[1]/(q[0]+273),3))]]);
  const co=D.some(q=>q[0]===b);bg.disabled=!on()||co;
  say(`<p>${!on()?(b>t?'Khí nóng lên, phân tử va mạnh hơn nên đẩy pit-tông lên cho tới khi áp suất trở lại như cũ.':'Khí lạnh đi, phân tử va yếu hơn nên pit-tông hạ xuống cho tới khi áp suất trở lại như cũ.'):D.length<3?`${co?'Đã ghi. Nhúng xi lanh vào chất lỏng ở nhiệt độ khác':'Pit-tông trượt tự do nên áp suất không đổi. Bấm Ghi số liệu'}, cần ít nhất 3 nhiệt độ (đã có ${D.length}).`:C?`Kéo dài đường thẳng thì V = 0 ở gần <b>−273 °C</b>: gợi ý có một nhiệt độ thấp nhất. Khí thật đã hoá lỏng trước đó. Đổi trục sang K.`:'Tính từ độ không tuyệt đối, đường thẳng đi qua gốc toạ độ và V/T gần như không đổi: V <b>tỉ lệ thuận với T</b>.'}</p>`)
},{noPause:true});
