/*{"title":"Thí nghiệm đo các đại lượng nhiệt của nước","height":620,"out":64,"label":"Nhiệt lượng kế có dây điện trở nối với oát kế, bảng số liệu và đồ thị để kẻ đường thẳng"}*/
// ?che-do=dung-rieng | nong-chay | hoa-hoi ; do=phút đã đo ; buoc=2 ; a,b hai đầu đường kẻ (hoặc a = phút tan hết) ; kq ; cham=1
const CD=Q.get('che-do')||'dung-rieng',c=4200,La=3.34e5,Lh=2.26e6,TM=16,rd=rng(Date.now?+(Q.get('mam')||Math.floor(Math.random()*1e6)+7):7);rd();
// mỗi chế độ: khối lượng (kg), công suất (W), hàm số đo theo giây, trục, kết quả
const M={'dung-rieng':{m:.15,P:15,f:s=>{const k=.02,C=.15*c+10;return 25+15/k*(1-Math.exp(-k*s/C))},y:[20,50,5],yl:'t (°C)',r:.1,q:'c',dv:'J/(kg·K)',R:[3000,6000,20,3000],sh:v=>vn(v,0),dung:4200,ct:'c = Pτ/(mΔt)',tn:'Nước lạnh trong nhiệt lượng kế',ly:'Phần năng lượng làm nóng bình và toả ra ngoài bị tính cả vào nước, nên c đo được thường lớn hơn 4200 một chút.'},
'nong-chay':{m:.025,P:14.2,f:s=>{const p=14.2+.4,t=.025*La/p;return s<t?0:(s-t)*p/(.145*c+10)},y:[0,12,2],yl:'t (°C)',r:.1,q:'λ',dv:'·10⁵ J/kg',R:[2,5,.02,2],sh:v=>vn(v,2),dung:3.34,ct:'λ = Pτ/m',tn:'25 g nước đá lẫn trong nước lạnh',ly:'Bình còn nhận thêm nhiệt từ phòng ấm mà oát kế không đo, nên λ đo được thường nhỏ hơn 3,34·10⁵ một chút.'},
'hoa-hoi':{m:.2,P:40,f:s=>200-(40-1.6)/Lh*s*1e3,y:[180,202,4],yl:'m (g)',r:.1,q:'L',dv:'·10⁶ J/kg',R:[1.5,3.5,.02,1.5],sh:v=>vn(v,2),dung:2.26,ct:'L = Pτ/Δm',tn:'Nước đang sôi trên cân',ly:'Một phần năng lượng toả ra ngoài chứ không làm nước hoá hơi, nên L đo được thường lớn hơn 2,26·10⁶ một chút.'}}[CD];
const NC=CD==='nong-chay',HH=CD==='hoa-hoi';if(HH)M.y=[180,205,5];
let b=+(Q.get('buoc')||1),s=0,chay=false,D=[],a1=+(Q.get('a')||(NC?4:lerp(M.y[0],M.y[1],.5))),a2=+(Q.get('b')||lerp(M.y[0],M.y[1],.5)),kq=+(Q.get('kq')||M.R[3]),ch=0,tg=0,pw=M.P;
const ghi=()=>{const i=D.length;D.push([i*2,Math.round((M.f(i*120)+(i&&!(NC&&M.f(i*120)===0)?(rd()-.5)*.16:0))/M.r)*M.r,M.P+(rd()-.5)*.1])};
const sb=seg('Bước',[[1,'1. Đo'],[2,'2. Xử lí']],b,v=>{b=v;chay=false;ui()}),bn=button('Bật nguồn',()=>{if(s>=TM*60)lai();else chay=!chay;ui()},true),bl=button('Đo lại',()=>{lai();ui()});
function lai(){s=0;chay=false;D=[];ch=0;ghi()}
const fy=v=>vn(v,1)+(HH?' g':' °C'),r1=range(NC?'Nước đá tan hết lúc':'Đầu trái',NC?2:M.y[0],NC?16:M.y[1],NC?.1:.1,a1,NC?v=>vn(v,1)+' phút':fy,v=>{a1=v;ch=0}),r2=range('Đầu phải',M.y[0],M.y[1],.1,a2,fy,v=>{a2=v;ch=0}),r3=range('Kết quả: '+M.q,M.R[0],M.R[1],M.R[2],kq,v=>M.sh(v)+(M.dv[0]==='·'?'':' ')+M.dv,v=>{kq=v;ch=0}),bc=button('Chấm',()=>ch=1,true);nhNua(130,r1,r2);r3.closest('.f').style.flex='1 1 200px';
function ui(){nhHien(b===1,bn,bl);nhHien(b===2,r1,r3,bc);nhHien(b===2&&!NC,r2);bn.textContent=chay?'Tắt nguồn':'Bật nguồn';bn.disabled=s>=TM*60}
lai();for(const n=+(Q.get('do')||0);s<n*60;){s+=120;ghi()}ui();if(Q.has('cham'))ch=1;
const hoi=()=>{const n=D.length,x=D.reduce((a,p)=>a+p[0],0)/n,y=D.reduce((a,p)=>a+p[1],0)/n,k=D.reduce((a,p)=>a+(p[0]-x)*(p[1]-y),0)/D.reduce((a,p)=>a+(p[0]-x)**2,0);return[y-k*x,y+k*(TM-x)]};
const ptb=()=>D.reduce((a,p)=>a+p[2],0)/D.length;
// giá trị tính từ đường kẻ của học sinh
const tinh=()=>NC?ptb()*a1*60/M.m/1e5:HH?ptb()*TM*60/((a1-a2)/1e3)/1e6:ptb()*TM*60/(M.m*(a2-a1));
const khop=()=>{if(NC){const t=M.m*La/(M.P+.4)/60;return Math.abs(a1-t)<.55}const[u,v]=hoi();return Math.abs(a1-u)<(HH?.6:.8)&&Math.abs(a2-v)<(HH?.6:.8)};
let hs=[];drags(()=>hs);
start((W,H,dt)=>{tg+=dt;if(chay){const s0=s;s=Math.min(TM*60,s+dt*60);for(let k=Math.floor(s0/120)+1;k*120<=s;k++)ghi();if(s>=TM*60){chay=false;ui()}}
  const w=W>560,v=M.f(s),cw=w?W*.4:W,an=!w&&b===2,ch0=w?H:an?8:H*.42,xt=w?cw*.62:W*.6,bw=w?146:104,bh=w?Math.min(200,H*.43):ch0*.56,yb=w?H-(HH?92:66):ch0-(HH?40:12),by=yb-bh,bx=xt-bw/2,on=chay;
  if(!an){// bình cách nhiệt, nước
  if(!HH){box(bx-14,by-2,bw+28,bh+14,10,'#f8ecd8','#b08d57',1.6);for(let i=0;i<14;i++)ball(bx-7+(i%2)*(bw+14),by+8+Math.floor(i/2)*(bh/7),1.4,'#d6b98a','','','#d6b98a');g.fillStyle='#fff';g.fillRect(bx,by,bw,bh)}
  const k=HH?.78*v/200:.72,Y=nhCoc(bx,by,bw,bh,k,HH?'rgba(150,195,240,.5)':nhMau((NC?0:(v-20)/60)*.9,.35));
  // đá
  if(NC){const f=clamp(1-s/(M.m*La/(M.P+.4)),0,1);if(f>0)for(let i=0;i<5;i++){const e=(w?25:20)*Math.cbrt(f),x=bx+bw*(.16+i*.17);g.save();g.translate(x,Y+e*.22+Math.sin(tg*2+i)*1.2);g.rotate(Math.sin(i*2.3)*.25);box(-e/2,-e/2,e,e,e*.18,'rgba(240,248,255,.95)','#60a5fa',1.3);g.restore()}}
  // dây điện trở nối ra oát kế
  const yr=yb-(w?20:15),x1=xt-bw*.3,x2=xt+bw*.22,ox=w?54:48,oy=w?by-52:34,ow=w?92:84,oh=w?62:54,p=[];line([[x1,yr],[x1,by-16],[ox+ow/2-4,by-16>oy?by-16:oy]],'#dc2626',2);line([[x2,yr],[x2,by-(w?26:24)],[ox+ow/2-4,by-(w?26:24)]],'#1f2937',2);
  for(let i=0;i<=60;i++)p.push([lerp(x1,x2,i/60),yr+Math.sin(i/60*TAU*6)*(w?7:6)]);line(p,on||HH&&!b?'#ea580c':'#92400e',3);if(on)line(p,'rgba(251,146,60,.5)',7);
  const ky=w?by-34:oy;box(ox-ow/2,ky-oh/2,ow,oh,7,'#facc15','#854d0e',1.6);box(ox-ow/2+6,ky-oh/2+6,ow-12,oh*.48,3,'#dfe9d8','#64748b',1.2);T(on?vn(M.P+Math.sin(tg*3)*.04,2)+' W':'0,00 W',ox,ky-oh/2+6+oh*.24,{s:16,min:13,w:700});T('oát kế',ox,ky+oh*.3,{s:13,min:11,w:700});
  if(!HH)box(bx-8,by-9,bw+16,10,3,'#a16207','#713f12',1.3);
  // nhiệt kế cắm trong bình
  const tx=xt+bw*.36,th=bh*.72+(w?84:26),ty=yb-(w?38:30)-th+10;nhNhietKe(tx,ty,th,HH?.9:(v+3)/55,4.5);const tv=HH?'100,0 °C':vn(Math.round(v*10)/10,1)+' °C';T(tv,tx+(w?10:12),ty-(w?12:10),{s:17,min:13,w:750,c:K.org,halo:true,a:w?'center':'left'});
  if(HH&&on){for(let i=0;i<12;i++){const q=(tg*.9+nhNg(i))%1;ball(lerp(x1,x2,nhNg(i+30))+Math.sin(tg*5+i)*2,yr-6-q*Math.max(0,yr-10-Y),1.4+q*3.5,'rgba(255,255,255,.85)','','','#60a5fa')}for(let i=0;i<4;i++){const q=(tg*.45+nhNg(i+5))%1;g.globalAlpha=.6*(1-q);line([0,1,2,3].map(j=>[bx+bw*(.15+i*.16)+Math.sin(j*1.5+tg*3+i)*4,Y-6-q*bh*.5-j*6]),'#94a3b8',3);g.globalAlpha=1}}
  if(HH){const h=w?44:30;box(bx-24,yb+3,bw+48,7,2,'#cbd5e1','#64748b',1.3);box(bx-14,yb+10,bw+28,h-4,5,'#475569','#1f2937',1.4);box(xt-42,yb+14,84,h-12,3,'#dfe9d8','#64748b',1);T(vn(Math.round(v*10)/10,1)+' g',xt,yb+14+(h-12)/2,{s:16,min:13,w:750})}
  const tx0=w?ox:ox;T(vn(Math.floor(s/60),0)+' phút '+String(Math.floor(s%60)).padStart(2,'0')+' s',tx0+4,w?24:ky+oh/2+18,{s:15,min:12,w:700});T('m = '+vn(M.m*1e3,0)+' g'+(NC?' đá':''),tx0+(w?0:0),w?48:ky+oh/2+36,{s:14,min:12,c:K.mut});
  }// đồ thị
  const gx=w?cw+66:42,gy=w?30:ch0+22,gw=W-gx-26,gh=H-gy-(w?78:66),A=axes(gx,gy,gw,gh,{x:[0,TM,2],y:M.y,xl:'τ (phút)',yl:M.yl});
  if(M.y[0]){line([[gx-5,gy+gh-6],[gx+5,gy+gh-10]],K.line,1.6);line([[gx-5,gy+gh-2],[gx+5,gy+gh-6]],K.line,1.6)}
  hs=[];if(b===2){if(NC){const l=D[D.length-1],e=[A.X(l[0]),A.Y(l[1])],m=[A.X(a1),A.Y(0)];line(a1<l[0]?[[gx,A.Y(0)],m,e]:[[gx,A.Y(0)],m],K.vio,2.6);ball(...m,9,'#ede9fe','','',K.vio);hs.push({x:m[0],y:m[1],on:x=>{a1=Math.round(clamp((x-gx)/gw*TM,2,16)*10)/10;ch=0;r1.put(a1)}})}
    else{line([[gx,A.Y(a1)],[gx+gw,A.Y(a2)]],K.vio,2.4);[[gx,a1,r1],[gx+gw,a2,r2]].forEach(([x,u,r],i)=>{const y=A.Y(u);ball(x,y,9,'#ede9fe','','',K.vio);hs.push({x,y,on:(_,n)=>{const z=Math.round(clamp(M.y[0]+(gy+gh-n)/gh*(M.y[1]-M.y[0]),M.y[0],M.y[1])*10)/10;if(i)a2=z;else a1=z;ch=0;r.put(z)}})})}}
  for(const q of D)ball(A.X(q[0]),A.Y(q[1]),4.5,HH?K.blue:'#ea580c','','','#fff');
  // bảng số liệu
  const ty0=H-(w?42:36),rh=w?20:17,hd=w?58:44,x0=gx-(w?44:40),cwt=(W-x0-4-hd)/(TM/2+1);box(x0,ty0,W-x0-4,rh*2,3,'#f8fafc','#cbd5e1',1);line([[x0,ty0+rh],[W-4,ty0+rh]],'#cbd5e1',1);['τ (phút)',M.yl].forEach((t,i)=>T(w?t:['phút',M.yl][i],x0+hd/2,ty0+rh*(i+.5),{s:12,min:11,w:700}));
  for(let i=0;i<=TM/2;i++){const x=x0+hd+cwt*(i+.5);line([[x-cwt/2,ty0],[x-cwt/2,ty0+rh*2]],'#e2e8f0',1);T(i*2,x,ty0+rh/2,{s:12,min:11,c:K.mut});if(D[i])T(vn(D[i][1],1),x,ty0+rh*1.5,{s:12,min:10.5,w:600})}
  const du=D.length>=(NC?7:5),x=tinh(),ok=khop(),dg=Math.abs(kq-x)<=.025*x,P=vn(ptb(),1),mt=`P = ${P} W, m = ${vn(M.m*1e3,0)} g`;
  say(`<p>${b===1?(s>=TM*60?'Đã đủ số liệu. <b>Sang bước 2</b> để xử lí.':chay?(NC?(v===0?'Đá đang tan nên nhiệt độ giữ ở 0 °C dù vẫn nhận năng lượng.':'Đá đã tan hết, năng lượng giờ làm nước nóng lên.'):HH?'Nhiệt độ giữ ở 100 °C, khối lượng giảm đều vì nước hoá hơi.':'Nước nhận năng lượng từ dây điện trở nên nóng lên đều.')+' Cứ 2 phút ghi một lần số liệu.':`${M.tn}, m = ${vn(M.m*1e3,0)} g. Bật nguồn để đo; ở đây 1 giây bằng 1 phút thật.`.replace(NC?', m = 25 g':'\u0000','')):!du?'Chưa đủ số liệu. Quay lại bước 1 và đo tiếp.':ch&&!ok?`<span class="no">Đường kẻ chưa sát các điểm.</span> Kéo lại rồi tính tiếp.`:ch&&!dg?`<span class="no">Chưa khớp với đường em kẻ.</span> Dùng ${M.ct}, ${mt}, đổi phút ra giây và gam ra kilôgam.`:ch?`<span class="ok">Đúng: ${M.q} ≈ ${M.sh(kq)}${M.dv[0]==='·'?'':' '}${M.dv}.</span> ${M.ly}`:NC?`Kéo điểm gãy để đường đi sát các điểm đo, rồi tính ${M.ct} với ${mt}.`:`Kéo hai đầu để đường thẳng đi sát các điểm, rồi tính ${M.ct} trong 16 phút với ${mt}.`}</p>`)
},{noPause:true});
