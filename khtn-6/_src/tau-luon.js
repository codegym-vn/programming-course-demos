/*{"title":"Tàu lượn: năng lượng đi đâu?","height":600,"out":62,"label":"Xe trượt trên đường ray lên xuống, ba thanh động năng, thế năng, năng lượng nhiệt thay đổi theo vị trí"}*/
// Xe 100 kg. Đường ray: các nút [x, độ cao] nối bằng đường cong trơn. ?h=độ cao thả ; ma-sat=1 ; t=giây đã chạy
const NU=[[2,16],[17,1],[30,9.5],[43,1],[58,16]],GG=9.8,MUY=.045;let h0=+(Q.get('h')||8),ms=Q.get('ma-sat')==='1',x,v,q,chay=false,xong=false,qua=false,dinh,lan=0;
function cao(x){x=clamp(x,2,58);let i=0;while(i<3&&x>NU[i+1][0])i++;const[a,b]=NU[i],[c,d]=NU[i+1],t=(x-a)/(c-a);return b+(d-b)*(1-Math.cos(Math.PI*t))/2}
const doc=x=>(cao(x+.01)-cao(x-.01))/.02;
function xTu(h){let a=2,b=17;for(let i=0;i<40;i++){const m=(a+b)/2;cao(m)>h?a=m:b=m}return a}
function lai(){x=xTu(h0);v=0;q=0;chay=false;xong=false;qua=false;dinh=0}lai();
function buoc(dt){const n=Math.ceil(dt/.0005),h=dt/n;for(let i=0;i<n&&!xong;i++){const k=doc(x),L1=Math.hypot(1,k),a=-GG*k/L1,m=ms?MUY*GG/L1:0;
  if(Math.abs(v)<.03&&Math.abs(a)<=m&&ms){xong=true;v=0;q=GG*h0-GG*cao(x);break}
  const v1=v+(a-(v?Math.sign(v)*m:0))*h;if(v*v1<0&&x>30)dinh=Math.max(dinh,cao(x));v=v1;const dx=v*h/L1;x+=dx;q+=ms?MUY*GG*Math.abs(dx):0;
  const e=2*(GG*h0-q-GG*cao(x));if(e>1)v=Math.sign(v)*Math.sqrt(e);if(x>31)qua=true}}
const rh=range('Thả xe từ độ cao',4,15,1,h0,k=>k+' m',k=>{h0=k;lai()}),sm=seg('Ma sát',[[false,'Không'],[true,'Có']],ms,k=>{ms=k;lai()}),bt=button('Thả xe',()=>{const c=chay;lai();if(!c)chay=true},true);nhNua(150,rh);
if(Q.get('t')){chay=true;buoc(+Q.get('t'))}
start((W,H,dt)=>{const w=W>560;if(chay&&!xong)buoc(dt);const eh=w?104:100,h=H-eh,S=W/60,y0=h-(w?20:14),sy=(y0-(w?26:24))/17,X=a=>a*S,Y=b=>y0-b*sy;
  g.fillStyle='#e6f4fe';g.beginPath();g.roundRect(0,0,W,h-4,8);g.fill();g.fillStyle='#a7d68f';g.fillRect(0,y0,W,h-4-y0);line([[0,y0],[W,y0]],'#4d7c0f',2);
  // cột chống và ray
  for(let a=3;a<58;a+=w?3:4.5){const b=cao(a);line([[X(a),Y(b)+3],[X(a),y0]],'#b6c2d1',w?3:2)}const p=[];for(let a=2;a<=58;a+=.4)p.push([X(a),Y(cao(a))]);line(p,'#475569',w?7:5.5);line(p,'#f8fafc',w?2:1.4);
  line([[4,Y(h0)],[W-4,Y(h0)]],K.vio,1.8,[7,5]);T('mức lúc thả: '+h0+' m',X(43),Y(h0)-(w?11:10),{s:14,min:12,w:650,c:K.vio,halo:'#e6f4fe'});T('9,5 m',X(30),Y(9.5)+(w?20:17),{s:14,min:12,w:650,halo:true});
  const k=doc(x)*sy/S,b=cao(x);g.save();g.translate(X(x),Y(b));g.rotate(-Math.atan(k));const s=w?1:.72;g.scale(s,s);box(-21,-23,42,15,5,'#ef4444','#7f1d1d',1.8);for(const e of[-9,9]){ball(e,-30,6,'#f2c6a0','','','#8a5a3b');g.beginPath();g.arc(e,-31.5,6.3,Math.PI,0);g.fillStyle=e<0?'#1f2937':'#92400e';g.fill()}box(-21,-19,42,11,4,'#ef4444','#7f1d1d',1.2);for(const e of[-13,13]){ball(e,-5,5.5,'#334155');ball(e,-5,2,'#e2e8f0')}g.restore();
  // ba thanh năng lượng (kJ), xe 100 kg
  const E=GG*h0/10,P=GG*b/10,N=Math.max(0,Math.min(E-P,q/10)),D=Math.max(0,E-P-N),lx=w?104:88,vx=w?84:66,bw=W-lx-vx,rh1=(eh-20)/3;[['Thế năng',P,K.vio],['Động năng',D,K.blue],['Nhiệt',N,'#ea580c']].forEach(([t,e,c],i)=>{const y=h+2+i*rh1;T(t,lx-8,y+rh1/2,{s:15,min:13,a:'right',w:700,c});box(lx,y+2,bw*E/14.7,rh1-5,3,'#f1f5f9','#cbd5e1',1);if(e>.02)box(lx,y+2,bw*e/14.7,rh1-5,3,c);T(vn(e,1)+' kJ',W-6,y+rh1/2,{s:15,min:13,a:'right',w:700,c})});
  T(`Cộng lại luôn bằng ${vn(E,1)} kJ`,lx,H-9,{s:14,min:12.5,a:'left',w:600,c:K.ink});
  bt.textContent=chay?'Đặt lại':'Thả xe';
  say('<p>'+(!chay?ms?'Có ma sát. Đoán xem xe lượn mấy lần thì dừng, và năng lượng lúc đầu biến thành gì?':`Xe có vượt qua được ngọn đồi 9,5 m ở giữa không? Đoán rồi bấm <b>Thả xe</b>.`:xong?'Xe đã dừng. Năng lượng không mất đi: phần lớn đã thành <b>năng lượng nhiệt</b> làm nóng bánh xe, đường ray và không khí.':ms&&q>GG*.4?`Ma sát biến dần năng lượng thành <b>năng lượng nhiệt</b> hao phí, nên mỗi lần xe lên thấp hơn lần trước.`:qua?'Xe qua được đồi vì thả từ nơi <b>cao hơn</b> đồi. Nhưng xe không bao giờ lên cao hơn mức lúc thả.':h0<=9?'Thế năng và động năng đổi qua lại cho nhau. Xe chỉ lên tới <b>mức lúc thả</b>, chưa vượt được đồi. Thả cao hơn xem.':v>0&&doc(x)<0?'Xe xuống dốc: <b>thế năng</b> chuyển hoá thành <b>động năng</b>, xe chạy nhanh dần.':'Xe lên dốc: <b>động năng</b> chuyển hoá thành <b>thế năng</b>, xe chạy chậm dần.')+'</p>')
});
