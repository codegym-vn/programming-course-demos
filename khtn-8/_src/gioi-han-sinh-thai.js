/*{"title":"Giới hạn sinh thái về nhiệt độ","height":565,"out":64,"label":"Ao nuôi cá có nhiệt kế và đồ thị mức độ sinh trưởng, phát triển của cá theo nhiệt độ nước"}*/
// Đường cong sơ đồ: bằng 0 ở hai giới hạn, cao nhất ở điểm cực thuận. ?loai=ro|hoi ; ?t=0..45 ; ?da=1 (đã đo hết cả hai loài)
// Cá rô phi: 5,6 - 30 - 42 °C. Cá hồi vân: khoảng 0 - 15 - 25 °C (làm tròn), khoảng thuận lợi 10 - 18 °C
const LO={ro:['Cá rô phi',5.6,30,42,20,35,'#7f95a8','#b45309'],hoi:['Cá hồi vân',0,15,25,10,18,'#e39a86','#0f766e']};
const f=(k,T)=>{const[,a,o,b]=LO[k];if(T<=a||T>=b)return 0;const m=(o-a)/(b-o),u=((T-a)/(o-a))**m*(b-T)/(b-o);return u**.75};
let k=LO[Q.get('loai')]?Q.get('loai'):'ro',T0=+(Q.get('t')??24),xem={ro:new Set(),hoi:new Set()},chet={ro:0,hoi:0},tt=0,song=T0<=LO[k][1]||T0>=LO[k][3]?0:1;
const ghi=()=>{xem[k].add(Math.round(T0*2))};if(Q.get('da'))for(const l in LO)for(let i=0;i<=90;i++)xem[l].add(i);ghi();
let truoc=T0;seg('Loài trong ao',[['ro','Cá rô phi'],['hoi','Cá hồi vân']],k,v=>{k=v;song=1;ghi()});
const rg=range('Nhiệt độ nước',0,45,.5,T0,v=>vn(v,v%1?1:0)+' °C',v=>{const a=Math.round(Math.min(T0,v)*2),b=Math.round(Math.max(T0,v)*2);T0=v;for(let i=a;i<=b;i++)xem[k].add(i)});
const CA=Array.from({length:7},(_,i)=>({x:(i*.618+.15)%1,y:(i*.4+.08)%1,d:i%2?1:-1,s:.75+nhNg(i)*.5,p:i*1.7,q:0}));
let hs=[];drags(()=>hs);
start((W,H,dt)=>{tt+=dt;const w=W>560,v=f(k,T0),L=LO[k],het=T0<=L[1]||T0>=L[3];
  // ao
  const aw=w?W*.46:W-4,ah=w?H-4:H*.45,ax=2,ay=2,my=ay+ah*.15;g.save();g.beginPath();g.roundRect(ax,ay,aw,ah,10);g.clip();g.fillStyle='#e6f3fb';g.fillRect(ax,ay,aw,ah);const nc=g.createLinearGradient(0,my,0,ay+ah);nc.addColorStop(0,nhMau(T0/45,.16));nc.addColorStop(1,nhMau(T0/45,.36));g.fillStyle='#b3dcee';g.fillRect(ax,my,aw,ah);g.fillStyle=nc;g.fillRect(ax,my,aw,ah);
  g.beginPath();g.moveTo(ax,ay+ah);for(let i=0;i<=20;i++)g.lineTo(ax+aw*i/20,ay+ah-9-Math.sin(i*1.3)*4);g.lineTo(ax+aw,ay+ah);g.fillStyle='#b98d57';g.fill();for(const c of[.1,.16,.72,.9]){const x=ax+aw*c,h=ah*.2;for(const q of[-1,0,1])line([[x+q*4,ay+ah-8],[x+q*7+Math.sin(tt*1.2+c*9)*3,ay+ah-8-h*.55],[x+q*9+Math.sin(tt*1.2+c*9+1)*6,ay+ah-8-h]],'#3f8a4a',3)}
  line(Array.from({length:25},(_,i)=>[ax+aw*i/24,my+Math.sin(i*1.1+tt*1.5)*1.8]),'#5b9fc9',2);
  song=clamp(song+(het?-1:1)*(dt?dt*.9:het?-1:1),0,1);const cs=w?54:42;for(const c of CA){const sp=het?song*.04:.012+v*.15;if(dt){c.x+=c.d*sp*dt*c.s;if(c.x>1){c.x=1;c.d=-1}if(c.x<0){c.x=0;c.d=1}}const y=lerp(my+14,my+(ah*.83-30)*c.y+20,song)+Math.sin(tt*(1+v*3)+c.p)*3*song,nt=aw-cs*1.1-(w?40:34),x=ax+cs*.55+c.x*nt;g.save();g.translate(x,y);g.scale(1,k==='hoi'?.74:1);g.translate(-x,-y);svVe('ca',x,y,cs*c.s,{lat:c.d<0,up:song<.35,c:L[6],mo:song<.35?.8:1,xoay:song>.35?Math.sin(tt*(3+v*9)+c.p)*.06*(.3+v):0});g.restore();if(song>.6&&k==='hoi'){g.globalAlpha=.6;line([[x-cs*c.s*.22,y],[x+cs*c.s*.2,y]],'#c2415d',3);g.globalAlpha=1}}
  g.restore();box(ax,ay,aw,ah,10,null,'#64748b',2);nhNhietKe(ax+aw-(w?22:18),ay+8,ah-18,T0/45,w?6:5);T(vn(T0,T0%1?1:0)+' °C',ax+aw-(w?36:30),ay+(w?22:15),{a:'right',s:18,min:15,w:700,halo:true});
  T(het?'cá chết':v<.28?'bơi yếu, bỏ ăn':T0>=L[4]&&T0<=L[5]?'bơi nhanh, ăn khoẻ':'bơi chậm, ăn ít',ax+10,ay+(w?22:15),{a:'left',s:15,min:13,w:700,c:het?K.red:T0>=L[4]&&T0<=L[5]?K.green:K.org,halo:true});
  // đồ thị hiện dần theo nhiệt độ đã thử
  const gx=w?aw+40:24,gy=w?46:ah+32,gw=W-gx-(w?20:16),gh=H-gy-(w?88:40),A=axes(gx,gy,gw,gh,{x:[0,45,w?5:10],y:[0,1.1,3],xl:'°C',yl:w?'mức sinh trưởng, phát triển':'mức sinh trưởng'});
  const ve=(l,m)=>{const q=LO[l],S=xem[l];if(S.size<2&&m<1)return;g.globalAlpha=m;let p=[];const x=()=>{if(p.length>1)line(p,q[7],m<1?2.4:3.4,m<1?[7,5]:0);p=[]};for(let i=0;i<=91;i++){if(S.has(i)&&i<91)p.push([A.X(i/2),A.Y(f(l,i/2))]);else x()}g.globalAlpha=1;if(S.size>18&&m<1)T(q[0].toLowerCase(),A.X(q[2]),A.Y(.5),{s:12,min:11,w:650,c:q[7],halo:true})};
  const du=xem[k].has(Math.ceil(L[1]*2))&&xem[k].has(Math.floor(L[3]*2))&&xem[k].size>30;ve(k==='ro'?'hoi':'ro',.55);ve(k,1);
  ball(A.X(T0),A.Y(v),6.5,L[7]);hs=[{x:A.X(T0),y:A.Y(v),r:34,on:x=>{const n=clamp(Math.round((x-gx)/gw*90)/2,0,45);rg.value=n;rg.oninput()}}];
  if(xem[k].has(Math.round(L[2]*2)))T(w?'điểm cực thuận':'cực thuận',A.X(L[2]),A.Y(1)+18,{s:13,min:11,w:650,c:L[7],halo:true});
  // thước giới hạn
  const yb=gy+gh+(w?38:26);if(du){line([[A.X(L[1]),yb],[A.X(L[3]),yb]],L[7],7);line([[A.X(L[4]),yb],[A.X(L[5]),yb]],'#16a34a',7);const t=q=>vn(q,q%1?1:0);T(t(L[1]),A.X(L[1])-7,yb,{a:'right',s:12,min:11,w:650,halo:true});T(t(L[3]),A.X(L[3])+7,yb,{a:'left',s:12,min:11,w:650,halo:true});if(w){T('khoảng thuận lợi',A.X((L[4]+L[5])/2),yb+17,{s:13,w:600,c:K.green});T('giới hạn sinh thái',A.X((L[1]+L[3])/2),yb+36,{s:13.5,w:650,c:L[7]})}}else if(w)T('Kéo từ 0 °C đến 45 °C để vẽ hết đường này',gx+gw/2,yb+8,{s:13,c:K.mut});
  const ca2=xem.ro.size>60&&xem.hoi.size>60;
  say('<p>'+(het?`Nước ${T0<=L[1]?'lạnh dưới':'nóng trên'} giới hạn chịu đựng của ${L[0].toLowerCase()} nên cá chết. ${du?'Em đã tìm được cả hai giới hạn. ':''}${du&&xem[k==='ro'?'hoi':'ro'].size<20?'Thử loài kia để so sánh.':'Đổi nhiệt độ để thả lứa cá mới.'}`:ca2?'Hai khoảng thuận lợi không chung nhau: rô phi hợp nước ấm, cá hồi hợp nước lạnh. Vì vậy cá hồi được nuôi ở vùng núi lạnh như Sa Pa.':T0>=L[4]&&T0<=L[5]?`${L[0]} đang ở khoảng thuận lợi nên lớn nhanh. Nhiệt độ nào khiến cá bắt đầu bơi chậm, rồi chết?`:`Nhiệt độ này cá vẫn sống nhưng tốn nhiều năng lượng để chịu đựng nên lớn chậm. Kéo tiếp xem tới đâu cá chết.`)+'</p>')
});
