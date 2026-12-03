/*{"title":"Thú ăn thịt và con mồi","height":590,"out":64,"label":"Đồng cỏ có thỏ và linh miêu, đồ thị số lượng của chúng theo năm"}*/
// Mô hình ba bậc: cỏ mọc có giới hạn, thỏ ăn cỏ, linh miêu ăn thỏ (Rosenzweig – MacArthur). Chu kì khoảng 10 năm. ?nam=số năm đã chạy ; ?san=năm săn hết ; ?tha=năm thả lại
const o={r:1.1,a:2,h:.5,e:.7,m:.4,b:2,k:.4,f:.45,d:.25},V=2.06,CS=40;let s,t,H_,SK,con,tt=0;
function buoc(h){const[C,R,P]=s,u=o.a*C*R/(C+o.h),v=o.b*R*P/(R+o.k);s=[Math.max(.01,C+h*(o.r*C*(1-C)-u)),Math.max(.002,R+h*(o.e*u-o.m*R-v)),P?Math.max(.002,P+h*(o.f*v-o.d*P)):0]}
function chay(nam){const n=Math.max(1,Math.round(nam*V/.01));for(let i=0;i<n;i++)buoc(nam*V/n);t+=nam;if(!H_.length||t-H_[H_.length-1][0]>=.1)H_.push([t,...s])}
function moi(){s=[.87,.11,.08];t=0;H_=[[0,...s]];SK=[];con=true}
const doi=()=>{if(con){s[2]=0;SK.push([t,'săn hết linh miêu',K.red])}else{s[2]=.06;SK.push([t,'thả lại linh miêu',K.green])}con=!con;b1.textContent=con?'Săn hết linh miêu':'Thả lại linh miêu'};
moi();const b1=button('Săn hết linh miêu',doi,true);button('Làm lại',()=>{moi();b1.textContent='Săn hết linh miêu'});
{const sn=+(Q.get('san')||1e9),th=+(Q.get('tha')||1e9),N=+(Q.get('nam')||0);while(t<N){if(con&&t>=sn&&t<th)doi();if(!con&&t>=th)doi();chay(.05)}}
const soT=()=>Math.round(s[1]*400),soL=()=>Math.round(s[2]*60),CO=Array.from({length:60},(_,i)=>[(i*.618)%1,nhNg(i+40)]).sort((a,b)=>a[1]-b[1]);
start((W,H,dt)=>{tt+=dt;if(dt)chay(dt*1.3);const w=W>560,sh=w?H*.46:H*.44,kh=clamp(s[0],0,1);
  // đồng cỏ: mỗi con vẽ ứng với vài con thật
  g.save();g.beginPath();g.roundRect(2,2,W-4,sh,8);g.clip();g.fillStyle='#dff0fb';g.fillRect(0,0,W,sh);const y0=sh*.3;g.beginPath();g.moveTo(0,sh*2);for(let i=0;i<=20;i++)g.lineTo(W*i/20,y0+Math.sin(i*.6)*6);g.lineTo(W,sh*2);g.fillStyle=`rgb(${Math.round(lerp(205,158,kh))},${Math.round(lerp(176,203,kh))},${Math.round(lerp(122,116,kh))})`;g.fill();for(const c of[.05,.13,.9,.97])svVe('thong',W*c,y0-sh*.05,sh*.34);
  const nT=Math.min(45,Math.round(soT()/5)),nL=s[2]?Math.max(1,Math.round(soL()*.8)):0,ds=[];CO.forEach((c,i)=>{const q=clamp(kh*1.15-(i*7%60)/60*.95,0,1);if(q>.02)ds.push([c[1],0,c[0],q])});
  for(let i=0;i<nT;i++)ds.push([nhNg(i+9),1,(i*.618+.3+Math.sin(tt*.5+i*2)*.012)%1,i]);for(let i=0;i<nL;i++)ds.push([.12+nhNg(i+77)*.85,2,(i*.382+.12+tt*.02*(1+i%3*.3))%1,i]);
  ds.sort((a,b)=>a[0]-b[0]);for(const[y,l,x,q]of ds){const Y=y0+14+y*(sh-y0-26),k=(.72+y*.5)*(w?1:.72),X=12+x*(W-24);if(l===0)svVe('co',X,Y-7*k,25*k*(.4+.6*q),{mo:.85});else if(l===1)svVe('tho',X,Y-12*k-Math.abs(Math.sin(tt*5+q*1.9))*3,27*k,{lat:q%2});else svVe('linhmieu',X,Y-16*k,44*k)}g.restore();box(2,2,W-4,sh,8,null,'#64748b',1.6);
  T(`thỏ: ${soT()}`,12,16,{a:'left',s:16,min:13,w:700,c:'#8a5a2b',halo:true});T(`linh miêu: ${soL()}`,w?120:90,16,{a:'left',s:16,min:13,w:700,c:K.red,halo:true});T(kh<.2?'cỏ gần cạn':kh<.6?'cỏ vừa':'cỏ nhiều',W-12,16,{a:'right',s:15,min:13,w:700,c:kh<.2?K.red:'#3f7a2e',halo:true});
  // đồ thị
  const a0=Math.max(0,Math.ceil((t-CS)/5)*5),gx=w?46:34,gy=sh+(w?44:46),gw=W-gx-(w?26:16),gh=H-gy-22,A=axes(gx,gy,gw,gh,{x:[a0,a0+CS,w?5:10],y:[0,250,w?50:125],xl:'năm',yl:''}),D=H_.filter(q=>q[0]>=a0);while(H_.length&&H_[0][0]<a0-1)H_.shift();
  if(D.length>1){const X=q=>A.X(q[0]);g.beginPath();g.moveTo(X(D[0]),A.Y(0));D.forEach(q=>g.lineTo(X(q),A.Y(q[1]*120)));g.lineTo(X(D[D.length-1]),A.Y(0));g.fillStyle='rgba(101,163,60,.22)';g.fill();line(D.map(q=>[X(q),A.Y(q[2]*400)]),'#a0692f',3);line(D.map(q=>[X(q),A.Y(q[3]*600)]),'#dc2626',2.6,[7,4])}
  const u=A.X(t);ball(u,A.Y(s[1]*400),5,'#a0692f');ball(u,A.Y(s[2]*600),5,'#dc2626');SK.forEach(([z,n,c],i)=>{if(z<a0)return;line([[A.X(z),gy],[A.X(z),gy+gh]],c,1.5,[4,4]);T(n,clamp(A.X(z),gx+62,gx+gw-60),gy+6+(i%2)*15,{s:12.5,min:11,w:650,c,halo:true})});
  const ly=sh+18;let lx=w?gx+14:6;for(const[n,c,k]of[['thỏ','#a0692f',0],[w?'linh miêu (số con × 10)':'linh miêu × 10','#dc2626',1],['cỏ (mức nhiều ít)','rgba(101,163,60,.5)',2]]){line([[lx,ly],[lx+18,ly]],c,k===2?9:3,k===1?[6,4]:0);lx+=24+T(n,lx+24,ly,{a:'left',s:13,min:11.5,w:600})+(w?20:10)}
  const p=H_[Math.max(0,H_.length-4)],tang=s[1]-p[2],sk=SK[SK.length-1],lau=sk?t-sk[0]:0;
  say('<p>'+(!con?(kh<.2&&tang<0?'Thỏ ăn cạn cỏ rồi <b>chết đói hàng loạt</b>. Không có thú ăn thịt, đồng cỏ cũng mất cân bằng.':tang>0&&kh>.2?'Không còn linh miêu, thỏ <b>tăng vọt</b>. Nhìn cỏ: đồng cỏ chịu được bao lâu?':kh<.35?'Cỏ bị ăn gần hết nên thỏ thiếu thức ăn và giảm nhanh.':'Thiếu kẻ khống chế, số thỏ tăng giảm rất mạnh theo lượng cỏ.'):sk&&lau<14?'Linh miêu trở lại khống chế số thỏ, cỏ có thời gian mọc lại. Cân bằng cần nhiều năm để phục hồi.':t<13?'Theo dõi một chu kì khoảng 10 năm: đường nào lên đỉnh trước, thỏ hay linh miêu?':'Thỏ nhiều thì linh miêu đủ ăn nên tăng; linh miêu nhiều thì thỏ giảm. Giờ thử <b>săn hết linh miêu</b>.')+'</p>')
});
