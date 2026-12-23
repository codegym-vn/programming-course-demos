/*{"title":"Lò xo dãn bao nhiêu khi treo thêm quả nặng?","height":600,"out":62,"label":"Lò xo treo trên giá cạnh thước, treo thêm quả nặng 50 gam; bảng số liệu và đồ thị độ dãn theo khối lượng"}*/
// Lò xo dài 10 cm, mỗi 50 g dãn 2 cm (độ cứng khoảng 24,5 N/m), giới hạn đàn hồi 300 g. ?n=số quả ; ghi=k ghi sẵn k lần đo ; che-do=bi-mat ; vat=0..3 ; doan=g
const L0=10,GH=300,BM=[130,210,80,260];let che=Q.get('che-do')||'do',n=+(Q.get('n')||0),hong=0,D=[],vat=+(Q.get('vat')||0)%4,doan=+(Q.get('doan')||0),kt=+(Q.get('kt')||0),Lx=0,vL=0,tg=0,moi='';
const rd=rng(77);for(let i=0;i<5;i++)rd();const sai=Array.from({length:9},()=>Math.round((rd()-.5)*2)/10);
// độ dãn (cm) khi treo m gam; quá giới hạn thì dãn nhanh hơn và để lại phần dãn hỏng vĩnh viễn
const dan=m=>m*.04+(m>GH?(m-GH)*.06:0),hg=m=>m>GH?(m-GH)*.045:0;
for(let i=1;i<=+(Q.get('ghi')||0);i++)D[i]=dan(i*50)+sai[i];
const m=()=>che==='do'?n*50:BM[vat],dich=()=>L0+Math.max(dan(m()),hong+(m()<=GH?dan(m()):0)),on=()=>Math.abs(Lx-dich())<.04&&Math.abs(vL)<.3;Lx=dich();
const st=seg('',[['do','Đo độ dãn'],['bi-mat','Vật bí mật']],che,v=>{che=v;kt=0;if(v!=='do')thay();hien()});
const b1=button('Bớt',()=>{n=Math.max(0,n-1);moi=''}),b2=button('Thêm quả nặng',()=>{n=Math.min(8,n+1);hong=Math.max(hong,hg(n*50));moi=''},true),b3=button('Ghi số đo',()=>{if(n&&n<=6&&!hong&&on()){D[n]=Lx-L0+sai[n];moi='ghi'}}),b4=button('Làm lại',()=>{n=0;D=[];thay()});
const r1=range('Em đoán khối lượng',0,300,10,doan,v=>v+' g',v=>{doan=v;kt=0}),b5=button('Kiểm tra',()=>kt=1,true),b6=button('Vật khác',()=>{vat=(vat+1)%4;kt=0;doan=0;r1.put(0)});nhNua(150,r1);
function thay(){hong=0;moi=''}function hien(){const a=che==='do';nhHien(a,b1,b2,b3,b4);nhHien(!a,r1,b5,b6)}hien();
start((W,H,dt0,ui)=>{const w=W>560;// lò xo dao động tắt dần rồi đứng yên
  for(let i=0;i<8;i++){const h=ui/8;vL+=((dich()-Lx)*260-vL*13)*h;Lx+=vL*h}if(Math.abs(vL)<.02&&Math.abs(Lx-dich())<.01){Lx=dich();vL=0}
  const cw=w?250:128,tb=w?50:46,ch=w?H:H-tb-8,y0=24,px=(ch-y0-(w?92:80))/33,x=w?150:80,Y=c=>y0+c*px,ye=Y(Lx);
  // giá đỡ
  box(w?30:4,ch-9,w?170:112,9,3,'#64748b','#334155',1.3);box(w?42:8,6,w?8:6,ch-15,2,'#94a3b8','#475569',1.2);box(w?36:5,y0-13,x-(w?36:5)+16,9,3,'#64748b','#334155',1.3);
  // thước
  const tx=w?64:20,tw=w?40:30;box(tx,y0-4,tw,px*35+8,2,'#fde68a','#a16207',1.2);for(let c=0;c<=35;c++){const q=c%5===0;line([[tx+tw,Y(c)],[tx+tw-(q?11:6),Y(c)]],'#713f12',q?1.4:.8);if(q)T(c,tx+(w?14:10),Y(c),{s:12,min:10.5,w:600,c:'#713f12'})}
  spring(x,y0-4,x,ye-5,w?15:11,13,hong?'#b91c1c':'#475569',2.4);line([[x,ye-5],[x,ye+12]],'#475569',2.2);line([[tx+tw,ye],[x+6,ye]],K.red,2.2);line([[tx+tw,Y(L0)],[x+(w?60:40),Y(L0)]],'#2563eb',1.4,[5,4]);
  const bw=w?52:42,hd=w?9:7.5,yb=ye+12;
  if(che==='do'){if(n){const b=yb+14+n*hd;line([[x,yb],[x,b]],'#475569',2.2);for(let i=0;i<n;i++)box(x-bw/2,b-(i+1)*hd,bw,hd-.6,2,'#c9a14a','#5c4a1e',1);box(x-bw/2-3,b,bw+6,3.5,1,'#64748b','#334155',.8);T(n*50+' g',x,b+15,{s:15,min:13,w:750,halo:true})}else T('chưa treo',x,yb+9,{s:13,min:12,c:K.mut,halo:true})}
  else{const s=w?25:20;line([[x,yb],[x,yb+10]],'#475569',2);g.beginPath();g.moveTo(x-s*.35,yb+10);g.quadraticCurveTo(x-s*1.35,yb+s*1.2,x-s*.8,yb+s*2);g.lineTo(x+s*.8,yb+s*2);g.quadraticCurveTo(x+s*1.35,yb+s*1.2,x+s*.35,yb+10);g.closePath();g.fillStyle='#8b5cf6';g.fill();g.strokeStyle='#4c1d95';g.lineWidth=1.6;g.stroke();line([[x-s*.45,yb+12],[x+s*.45,yb+12]],'#fde047',3);T('?',x,yb+s*1.35,{s:24,min:20,w:800,c:'#fff'})}
  const d=Lx-L0;if(on()&&m()){const X=x+(w?42:28);arrow(X,(ye+Y(L0))/2,X,ye-1,K.org,2);arrow(X,(ye+Y(L0))/2,X,Y(L0)+1,K.org,2);T('dãn',X+6,(ye+Y(L0))/2-(w?9:8),{s:14,min:12,a:'left',c:K.org,w:650,halo:true});T(vn(d+(che==='do'&&!hong&&sai[n]||0),1)+' cm',X+6,(ye+Y(L0))/2+(w?9:8),{s:15,min:12.5,a:'left',c:K.org,w:750,halo:true})}
  // đồ thị
  const gx=w?cw+72:cw+56,gy=w?34:34,gw=W-gx-(w?28:20),gh=(w?H-tb-12:ch)-gy-30,A=axes(gx,gy,gw,gh,{x:[0,300,w?50:100],y:[0,14,2],xl:'khối lượng (g)',yl:w?'độ dãn (cm)':'dãn (cm)'});
  const E=che==='do'?D:[0,1,2,3,4,5,6].map(i=>i?dan(i*50)+sai[i]:undefined),so=E.filter(q=>q).length;if(so>=3)line([[A.X(0),A.Y(0)],[A.X(300),A.Y(12)]],'#93c5fd',2.4);E.forEach((q,i)=>{if(q)ball(A.X(i*50),A.Y(q),w?5.5:5,K.blue,'','','#fff')});
  if(che!=='do'){if(on())line([[A.X(0),A.Y(d)],[A.X(300),A.Y(d)]],K.org,2,[6,4]);if(doan){line([[A.X(doan),A.Y(0)],[A.X(doan),A.Y(doan*.04)]],K.vio,2.4);ball(A.X(doan),A.Y(doan*.04),6,K.vio,'','','#fff')}}
  nhBang(w?cw+16:2,H-tb,W-(w?cw+20:4),tb/2,w?92:66,6,[[w?'Khối lượng (g)':'m (g)',K.ink,[50,100,150,200,250,300]],[w?'Độ dãn (cm)':'Dãn (cm)',K.org,[1,2,3,4,5,6].map(i=>E[i]?vn(E[i],1):'')]]);
  b1.disabled=!n;b2.disabled=n>=8;b3.disabled=!n||n>6||!!hong||!!D[n]||!on();
  say('<p>'+(che==='do'?hong?n>6?'<span class="no">Quá tải.</span> Lò xo bị kéo quá mức nên dãn nhiều bất thường. Bớt quả nặng xem lò xo có co lại như cũ không?':'Lò xo không trở về chiều dài ban đầu nữa: nó đã <b>hỏng</b>. Bấm <b>Làm lại</b> để thay lò xo mới.':so>=3?`Các điểm nằm gần một đường thẳng: khối lượng tăng 2 lần, 3 lần thì độ dãn cũng tăng <b>2 lần, 3 lần</b>.${so>=5?' Giờ thử <b>Vật bí mật</b>.':''}`:n===0?'Vạch xanh là đầu dưới của lò xo khi chưa treo vật. Bấm <b>Thêm quả nặng</b>, mỗi quả 50 g.':D[n]?`Đã ghi. Treo thêm quả nặng rồi ghi tiếp, cần ít nhất 3 lần đo (đã có ${so}).`:'Quả nặng kéo lò xo dãn ra. Đợi lò xo đứng yên rồi bấm <b>Ghi số đo</b>.'
    :kt?Math.abs(doan-BM[vat])<=10?`<span class="ok">Đúng, vật nặng khoảng ${BM[vat]} g.</span> Cân lò xo cũng hoạt động theo cách này.`:`<span class="no">Chưa đúng.</span> Với ${doan} g, lò xo chỉ dãn ${vn(doan*.04,1)} cm. Vật này làm lò xo dãn ${vn(dan(BM[vat]),1)} cm.`.replace('chỉ dãn',doan<BM[vat]?'chỉ dãn':'dãn tới'):`Vật bí mật làm lò xo dãn ${vn(dan(BM[vat]),1)} cm (vạch cam). Kéo thanh trượt để chấm tím nằm đúng trên vạch cam.`)+'</p>')
},{noPause:true});
