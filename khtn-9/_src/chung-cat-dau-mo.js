/*{"title":"Tháp chưng cất dầu mỏ","height":590,"out":72,"label":"Tháp chưng cất: phân tử ngắn bay lên cao, phân tử dài ngưng tụ ở tầng thấp"}*/
// ?che-do=cong-dung, ?T=nhiệt độ lò, ?chon=0..4
// TS: nhiệt độ sôi (°C) của alkane mạch thẳng n carbon. Phần trăm khối lượng là số điển hình, thay đổi theo mỏ dầu.
const TS={3:-42,4:0,5:36,6:69,7:98,8:126,9:151,10:174,11:196,12:216,13:235,14:254,15:271,16:287,17:302,18:316,19:330,20:344,26:412,28:432,30:450};
const SP=[['Khí hoá lỏng',[3,4],5,'#dbeafe','3 đến 4','dưới 35 °C','bếp gas, sưởi ấm','Nhiên liệu cho bếp gas ở nhà'],['Xăng',[5,6,7,8,9,10],25,'#fde68a','5 đến 10','35 đến 180 °C','xe máy, ô tô','Nhiên liệu cho xe máy'],['Dầu hoả',[11,12,13],15,'#fcd34d','11 đến 13','180 đến 250 °C','động cơ phản lực','Nhiên liệu cho động cơ phản lực của máy bay'],['Dầu diesel',[14,15,16,17,18,19,20],20,'#d99a3a','14 đến 20','250 đến 350 °C','động cơ diesel, lò nung','Nhiên liệu cho xe tải, tàu thuỷ'],['Cặn dầu',[26,28,30],35,'#33261f','hơn 20','trên 350 °C','tách tiếp thành dầu bôi trơn, sáp paraffin, nhựa đường','Có nhựa đường để rải mặt đường']];
const NG=[35,180,250,350];
let Tn=Q.has('T')?+Q.get('T'):370,chon=Q.has('chon')?+Q.get('chon'):-1,mode=Q.get('che-do')==='cong-dung'?'cd':'th',cau=0,diem=0,da=null,thu=[],lv=[0,0,0,0,0];
const phan=T=>{const r=SP.map(([,n,p],i)=>i===4?p:p*n.filter(k=>TS[k]<=T).length/n.length);r[4]+=100-r.reduce((a,b)=>a+b,0);return r};
lv=phan(Tn);const xao=()=>{thu=[0,1,2,3,4].sort(()=>Math.random()-.5);cau=0;diem=0;da=null};xao();
seg('',[['th','Vận hành tháp'],['cd','Ghép công dụng']],mode,v=>{mode=v;chon=-1;sp.set(-1);if(v==='cd')xao();hien();info()});
const rT=range('Nhiệt độ lò nung',20,370,10,Tn,v=>v+' °C',v=>{Tn=v;chon=-1;sp.set(-1);info()});
const sp=seg('Sản phẩm',SP.map((s,i)=>[i,innerWidth<480?['Khí','Xăng','Dầu hoả','Diesel','Cặn'][i]:s[0]]),chon,v=>{if(mode==='cd'){if(da===null&&cau<5){da=v;if(v===thu[cau])diem++}sp.set(da??-1)}else chon=v;info()});
const tiep=button('Câu tiếp',()=>{if(cau>=5)xao();else if(da===null)return;else{cau++;da=null}sp.set(-1);info()},true);
const hien=()=>{nhHien(mode==='th',rT);nhHien(mode==='cd',tiep)};hien();
function info(){tiep.textContent=cau>=5?'Làm lại':'Câu tiếp';tiep.disabled=da===null&&cau<5;
 if(mode==='cd'){if(cau>=5)return say(`<p><b>Đúng ${diem}/5.</b> ${diem===5?'Em đã ghép đúng tất cả.':'Làm lại để ghép đúng cả năm.'}</p>`);const t=SP[thu[cau]];return say(`<p><b>Câu ${cau+1}/5.</b> ${t[7]}. Đó là sản phẩm nào?</p>`+(da===null?'':da===thu[cau]?`<p class="ok">Đúng, ${t[0].toLowerCase()}.</p>`:`<p><span class="no">Chưa đúng.</span> Đó là ${t[0].toLowerCase()}: mạch ${t[4]} carbon.</p>`))}
 if(chon>=0){const s=SP[chon];return say(`<p><b>${s[0]}:</b> mạch ${s[4]} carbon, sôi ở ${s[5]}.</p><p>${chon===4?'Được':'Dùng cho'} ${s[6]}.</p>`)}
 const r=phan(Tn),m=SP.filter((s,i)=>i<4&&r[i]===0).map(s=>s[0].toLowerCase());
 say(Tn>=350?'<p><b>Phân tử càng ngắn càng bay lên cao.</b> Lên cao tháp nguội dần, chất nào nguội tới nhiệt độ sôi của nó thì ngưng tụ.</p><p>Hạ nhiệt độ lò xem sản phẩm nào mất trước.</p>':m.length?`<p><b>Chưa thu được ${m.join(', ')}.</b> Lò chưa đủ nóng để các phân tử dài hoá hơi, chúng chảy xuống đáy tháp.</p>`:'<p><b>Dầu diesel ít đi.</b> Các phân tử dài nhất của nó không hoá hơi, chảy xuống đáy cùng cặn dầu.</p>')}info();
// phân tử
let hat=[],wait=0,t=0,id=0;const R=rng(9);
function moi(s=0){let r=R()*100,k=0;while(k<4&&(r-=[14,24,18,20,24][k])>0)k++;const n=SP[k][1],c=n[Math.floor(R()*n.length)];hat.push({n:c,k:TS[c]<=Tn?k:4,hoi:TS[c]<=Tn,s,j:R()*2-1,d:id++})}
for(let i=0;i<26;i++)moi(i/26);
start((W,H,dt)=>{t+=dt;wait-=dt;if(wait<0&&dt){moi();wait=.42}const r=phan(Tn);lv=lv.map((v,i)=>v+(r[i]-v)*(1-Math.exp(-dt*1.2)));
 const nar=W<480,tx=nar?W*.24:W*.27,tw=nar?W*.31:W*.25,y0=H*.035,zh=(H*.93)/5,Z=i=>y0+zh*i,xr=tx+tw,hot=c=>nhMau(clamp((c+20)/400,0,1),.42);
 // thân tháp
 g.save();g.beginPath();g.roundRect(tx,y0,tw,zh*5,[tw*.35,tw*.35,12,12]);g.clip();const G=g.createLinearGradient(0,y0,0,Z(5));[25,110,215,300,370].forEach((c,i)=>G.addColorStop((i+.5)/5,hot(Math.min(c,Tn))));g.fillStyle='#fff';g.fillRect(tx,y0,tw,zh*5);g.fillStyle=G;g.fillRect(tx,y0,tw,zh*5);
 g.fillStyle='#33261f';g.fillRect(tx,Z(5)-zh*.2,tw,zh*.2);g.restore();
 // khay: khe hở ở giữa, chất lỏng đọng trên khay
 for(let i=0;i<4;i++){const y=Z(i+1)-5,c=tx+tw/2,q=tw*.13;for(const[a,b]of[[tx+2,c-q],[c+q,xr-2]]){if(i&&lv[i]>.5){g.fillStyle=SP[i][3];g.fillRect(a,y-5,b-a,5)}line([[a,y],[b,y]],'#475569',3)}line([[c-q,y],[c-q,y-9]],'#475569',2.5);line([[c+q,y],[c+q,y-9]],'#475569',2.5)}
 // lò nung
 const yi=Z(4)+zh*.38,lx=nar?4:W*.05,lw=nar?W*.15:W*.12,ly=yi-zh*.25,lh=Z(5)-ly;box(lx,ly,lw,lh,5,'#b5654a','#7b3f2b',2);box(lx+lw*.14,ly+lh*.36,lw*.72,lh*.56,4,'#3b1d14');for(const q of[.32,.5,.68])nhLua(lx+lw*q,ly+lh*.9,lh*(.14+.38*Tn/370),t+q*9);
 const ong=[[0,yi],[lx+lw*.3,yi],[lx+lw*.7,yi],[tx+3,yi]];line(ong,'#475569',9);line(ong,'#5b4636',5.5);T('Dầu thô',nar?2:lx-2,nar?Z(4)-24:ly-14,{a:'left',s:13,w:700});
 // phân tử
 const st=tw/36;for(const h of hat){h.s+=dt/(h.hoi?4+(4-h.k)*1.3:3.2);const c=tx+tw/2+h.j*tw*.07,p=h.hoi?[[tx,yi],[tx+tw*.3,yi-6]]:[[tx,yi],[tx+tw*.28,yi+4],[tx+tw*(.4+.2*h.j),Z(5)-zh*.1],[xr+4,Z(5)-zh*.1]];
  if(h.hoi){for(let i=3;i>=h.k;i--)p.push([c,Z(i+1)+4],[c+h.j*tw*.2*(i%2?1:-1),Z(i)+zh*.42]);p.push([tx+tw*(.72+.1*h.j),Z(h.k+1)-12-(h.k?0:zh*.35)],[xr+4,Z(h.k+1)-11-(h.k?0:zh*.35)])}
  const q=along(p,h.s),L=h.n*st*.5,o=h.hoi&&h.s<.86?Math.sin(t*1.6+h.d)*.35:0,m=[];for(let i=0;i<h.n;i++){const u=(i-(h.n-1)/2)*st,v=(i%2?1:-1)*st*.5;m.push([clamp(q[0]+u*Math.cos(o)-v*Math.sin(o),h.s>.4?tx+4:-9,xr+6),q[1]+u*Math.sin(o)+v*Math.cos(o)])}
  g.globalAlpha=clamp((1-h.s)*9,0,1)*clamp(h.s*14,0,1);line(m,'#fff',st*1.5+2);line(m,h.k===chon?'#1d4ed8':'#1f2937',Math.max(2,st*.62));for(const a of m){g.beginPath();g.arc(a[0],a[1],Math.max(1.5,st*.48),0,TAU);g.fillStyle=h.k===chon?'#1d4ed8':'#374151';g.fill()}g.globalAlpha=1}
 hat=hat.filter(h=>h.s<1);
 g.beginPath();g.roundRect(tx,y0,tw,zh*5,[tw*.35,tw*.35,12,12]);g.strokeStyle='#475569';g.lineWidth=3;g.stroke();
 NG.forEach((c,i)=>{if(c<=Tn)T(c+' °C',tx-6,Z(i+1)-6,{a:'right',s:13,c:K.mut,halo:true})});
 // bình chứa
 const cw=nar?26:40,gx=nar?12:34,cx=xr+gx;SP.forEach((s,i)=>{const y=i===4?Z(5)-zh*.1:Z(i+1)-11-(i?0:zh*.35),ch=Math.min(zh*.56,44),cy=Math.min(y-ch*.45,H-ch-3);line([[xr,y],[cx+3,y]],'#475569',8);line([[xr,y],[cx+3,y]],lv[i]>.5?s[3]:'#e5e7eb',5);
  const k=clamp(lv[i]/45,0,1);box(cx,cy,cw,ch,i?3:cw*.4,'#f8fafc');g.save();g.beginPath();g.roundRect(cx,cy,cw,ch,i?3:cw*.4);g.clip();g.fillStyle=s[3];g.fillRect(cx,cy+ch*(1-k),cw,ch);g.restore();box(cx,cy,cw,ch,i?3:cw*.4,null,i===chon?'#1d4ed8':'#475569',i===chon?3:2);
  const x=cx+cw+(nar?5:12);T(s[0],x,cy+ch*.3,{a:'left',s:15,w:700,c:i===chon?'#1d4ed8':K.ink});T(vn(lv[i],0)+'%',x,cy+ch*.3+17,{a:'left',s:13,c:K.mut})});
 if(!nar){T('phân tử ngắn',W-10,Z(0)+10,{a:'right',s:13,c:K.mut});arrow(W-40,Z(4)+10,W-40,Z(0)+24,'#94a3b8',2);T('phân tử dài',W-10,Z(4)+24,{a:'right',s:13,c:K.mut})}
});
