/*{"title":"Lực đẩy Archimedes","height":580,"out":66,"label":"Vật treo vào lực kế nhúng dần vào bình tràn, hoặc vật thả trong chất lỏng để xem nổi hay chìm"}*/
// ?che-do=luc-ke (ha=độ hạ cm, V=40..100, long=) | noi-chim (D=kg/m³, long=, thu=noi|lo|chim, xong=1). g = 10 N/kg.
const CL={nuoc:['Nước',1000,'rgba(120,185,240,.5)','#3b82f6'],muoi:['Nước muối đặc',1200,'rgba(90,180,170,.5)','#0f766e'],dau:['Dầu ăn',900,'rgba(250,205,80,.55)','#ca8a04']},g10=10;
let mode=Q.get('che-do')==='noi-chim'?'noi-chim':'luc-ke',cl=CL[Q.get('long')]?Q.get('long'):'nuoc',ha=+(Q.get('ha')||0),V=+(Q.get('V')||80),D=+(Q.get('D')||700),doan='',y=.45,v=0,chay=false,xong=false,nhac=false;
const CAO=8,Pv=1.3,vNgap=(ha,V)=>V*clamp(ha/CAO,0,1),lucDay=(V,d)=>d*g10*V*1e-6;// vật cao 8 cm, V cm³ → N
seg('',[['luc-ke','Đo bằng lực kế'],['noi-chim','Nổi hay chìm']],mode,m=>{mode=m;doi()});
const sC=select('Chất lỏng',Object.entries(CL).map(([k,c])=>[k,c[0]]),cl,k=>{cl=k;lai()}),
 r1=range('Hạ vật xuống',0,9.6,.4,ha,v=>vn(v,1)+' cm',v=>{nhac=v<ha;ha=v}),r2=range('Thể tích vật',40,100,20,V,v=>v+' cm³',v=>{V=v}),r3=range('Khối lượng riêng của vật',300,1500,100,D,v=>v+' kg/m³',v=>{D=v;lai()});nhNua(110,r1,r2);r3.closest('.f').style.flex='1 1 250px';
const DO={noi:'Nổi lên',lo:'Lơ lửng',chim:'Chìm xuống'},bs=Object.entries(DO).map(([k,t])=>button(t,()=>tha(k)));
function lai(){chay=xong=false;doan='';y=.45;v=0;mau()}function tha(k){y=.45;v=0;xong=false;doan=k;chay=true;mau()}function mau(){bs.forEach((b,i)=>b.classList.toggle('p',Object.keys(DO)[i]===doan))}
function doi(){const l=mode==='luc-ke';nhHien(l,r1,r2);nhHien(!l,r3,...bs)}doi();const ketQua=(D,d)=>D<d?'noi':D>d?'chim':'lo';
const so=x=>String(x).replace(/\B(?=(\d{3})+$)/g,' ');
function lucKe(W,H){const w=W>560,c=CL[cl],s=Math.min((H-16)/31,11.5),h=CAO,Vn=vNgap(ha,V),FA=lucDay(Vn,c[1]),F=Pv-FA,yn=H-8-11*s,cx=w?W*.27:W*.27,r=Math.sqrt(V/CAO/Math.PI)*s,day=yn-.8*s+ha*s+(ha?.8*s:0),dinh=day-h*s;
  const bw=w?8*s:6.6*s,L0=8.5*s,yk=dinh-L0-2.4*s;// lực kế dài L0, móc tới đỉnh vật bằng dây
  // giá
  const gx=cx-bw/2-(w?5:1.5)*s;box(gx-2.2*s,H-7,(w?5.5:4.2)*s,7,2,'#475569');box(gx-3,2,6,H-9,2,'#94a3b8','#475569',1.1);line([[gx,yk],[cx,yk]],'#64748b',6);box(gx-7,yk-7,14,14,3,'#475569');
  // bình tràn
  const bx=cx-bw/2,by=H-8,sx=bx+bw+(w?3.6:2.4)*s;g.fillStyle=c[2];g.fillRect(bx,yn,bw,by-yn);line([[bx,yn],[bx+bw,yn]],c[3],1.8);
  // vật
  const X=cx;line([[X,yk+L0],[X,dinh]],'#475569',1.6);const G1=g.createLinearGradient(X-r,0,X+r,0);G1.addColorStop(0,'#b45309');G1.addColorStop(.4,'#fbbf24');G1.addColorStop(1,'#b45309');box(X-r,dinh,2*r,h*s,3,G1,'#7c2d12',1.5);if(Vn)box(X-r,Math.max(dinh,yn),2*r,day-Math.max(dinh,yn),3,c[2]);
  line([[bx,yn-1.4*s],[bx,by],[bx+bw,by],[bx+bw,yn+5]],K.line,3);line([[bx+bw,yn+5],[sx,yn+1.6*s]],K.line,3);line([[bx+bw,yn-1.4*s],[bx+bw,yn-5],[sx+4,yn+.7*s]],K.line,3);if(Vn)line([[bx+bw+2,yn],[sx,yn+1.15*s]],c[3],4);
  // ống đong hứng
  const ow=3.4*s,ox=sx-ow*.25,oh=8*s,oy=by-5,u=(oh-.6*s)/100;if(Vn){g.fillStyle=c[2];g.fillRect(ox,oy-Vn*u,ow,Vn*u);line([[ox,oy-Vn*u],[ox+ow,oy-Vn*u]],c[3],1.8)}line([[ox,oy-oh],[ox,oy],[ox+ow,oy],[ox+ow,oy-oh]],'#64748b',2);box(ox-5,oy,ow+10,5,2,'#94a3b8');for(let i=1;i<=5;i++){line([[ox+ow,oy-i*20*u],[ox+ow-7,oy-i*20*u]],'#475569',1.2);T(i*20,ox+ow+5,oy-i*20*u,{a:'left',s:11,min:10,c:K.mut})}T('cm³',ox+ow+(w?24:5),oy-100*u-(w?0:13),{a:'left',s:11,min:10,c:K.mut});
  // lực kế 0..2 N
  const k=L0*.62,z=yk+L0*.2,rr=s*.95;box(X-rr,yk,2*rr,L0*.9,4,'#fef9c3','#a16207',1.6);for(let i=0;i<=20;i++){const q=z+i/20*k;line([[X+rr,q],[X+rr-(i%10?i%5?4:6:9),q]],'#475569',i%10?.8:1.4)}for(const i of[0,1,2])T(i,X-rr*.3,z+i/2*k,{s:11,min:10,w:600});const q=z+F/2*k;line([[X-rr,q],[X+rr,q]],K.red,2.6);line([[X,yk+L0*.9],[X,yk+L0]],'#475569',2.5);
  // số liệu
  const tx=w?W*.55:W*.47,f=(i,t,a,c)=>{const Y=w?H*.12+i*H*.27:12+i*36;T(t,tx,Y,{a:'left',s:14,min:13,c:K.mut});T(a,tx,Y+(w?26:16),{a:'left',s:22,min:15,w:700,c})};f(0,'Lực kế chỉ',vn(F,2)+' N'+(Vn||!w?'':' (trọng lượng vật)'),K.red);f(1,'Lực đẩy = 1,30 − số chỉ',vn(FA,2)+' N',K.vio);f(2,cl==='nuoc'?'Nước tràn ra có trọng lượng':'Phần tràn ra có trọng lượng',vn(FA,2)+' N',K.blue);
  say('<p>'+(!ha?'Vật đang ở ngoài chất lỏng. Đoán xem: nhúng vật xuống thì số chỉ lực kế tăng hay giảm? Kéo <b>Hạ vật xuống</b>.':nhac&&Vn<V?'Vật ngập ít đi nên lực đẩy giảm. (Phần chất lỏng đã tràn được rót trả lại bình.)':Vn<V?'Số chỉ giảm vì chất lỏng đẩy vật lên. Lực đẩy bằng <b>trọng lượng phần chất lỏng tràn ra</b>.':ha>CAO+.3?'Vật đã ngập hết: hạ sâu thêm thì lực đẩy <b>không đổi</b>, vì vật không chiếm thêm chỗ. Đổi thể tích hoặc chất lỏng xem sao.':'Vật vừa ngập hết. Hạ sâu thêm nữa thì lực đẩy có tăng không?')+'</p>')}
function noiChim(W,H,dt){const w=W>560,c=CL[cl],d=c[1],yn=H*.2,by=H-34,bw=w?W*.5:W*.6,bx=w?24:6,e=w?64:52,hb=by-yn,kq=ketQua(D,d);
  // y: vị trí tâm vật, 0 = mặt thoáng, 1 = chạm đáy (tính theo px quãng hb)
  let cy=yn+y*hb;const ngap=c=>clamp((c+e/2-yn)/e,0,1);
  if(chay){const nn=Math.ceil(dt/.005)||0,hh=dt/(nn||1);for(let i=0;i<nn;i++){const a=(1-d*ngap(cy)/D)*900;v+=(a-v*(2.2+.02*Math.abs(v)))*hh;cy+=v*hh;if(cy>by-e/2-2){cy=by-e/2-2;v=0}}y=(cy-yn)/hb;const dich=kq==='noi'?yn+D/d*e-e/2:kq==='chim'?by-e/2-2:cy;
    if(Q.has('xong')){cy=dich;v=0;y=(cy-yn)/hb}if(Math.abs(cy-dich)<1&&Math.abs(v)<3){tlo+=dt;if(tlo>.6||Q.has('xong')){xong=true}}else tlo=0}else tlo=0;
  g.fillStyle=c[2];g.fillRect(bx,yn,bw,by-yn);const X=bx+bw*.5,k=(D-300)/1200,mau=k<.45?'#d9a35f':k<.75?'#9a8f86':'#6b7280';box(X-e/2,cy-e/2,e,e,4,mau,'#334155',1.8);if(k<.45)for(const q of[-.22,.05,.28])line([[X-e*.4,cy+q*e],[X,cy+q*e+3],[X+e*.4,cy+q*e-2]],'#a8732f',1.2);
  if(cy+e/2>yn)box(X-e/2,Math.max(yn,cy-e/2),e,cy+e/2-Math.max(yn,cy-e/2),3,c[2]);line([[bx,yn],[bx+bw,yn]],c[3],2);line([[bx,yn-24],[bx,by],[bx+bw,by],[bx+bw,yn-24]],K.line,3.5);
    // lực: 100 cm³; cùng tỉ lệ
  const P=D*1e-3,FA=d*1e-3*ngap(cy),f=Math.min(H*.12,38);vec(X-9,cy,0,P*f,K.green,'P',{ox:-15,oy:-15});vec(X+9,cy,0,-FA*f,K.vio,'F_A',{ox:20,oy:13});ball(X-9,cy,2.5,K.ink);ball(X+9,cy,2.5,K.ink);
  if(!chay){line([[X,yn-38],[X,cy-e/2]],'#64748b',6);T('đang giữ vật',X+8,yn-14,{a:'left',s:13,min:12,c:K.mut})}
  const tx=w?W*.58:bx+bw+10;[[`Vật (100 cm³)`,`${so(D)} kg/m³`,K.green,`P = ${vn(P,2)} N`],[c[0],`${so(d)} kg/m³`,c[3],`F đẩy = ${vn(FA,2)} N`]].forEach(([a,b,q,n],i)=>{const Y=w?H*.24+i*104:H*.2+i*82;T(a,tx,Y,{a:'left',s:14,min:12,c:K.mut});T(b,tx,Y+(w?25:20),{a:'left',s:20,min:14,w:700,c:q});T(n,tx,Y+(w?50:39),{a:'left',s:16,min:13,w:600,c:i?K.vio:K.green})});
  const vs={noi:`Khối lượng riêng của vật nhỏ hơn của chất lỏng, nên khi ngập hết, lực đẩy lớn hơn trọng lượng: vật <b>nổi lên</b>.`,lo:`Hai khối lượng riêng bằng nhau nên lực đẩy bằng trọng lượng: vật <b>lơ lửng</b>.`,chim:`Khối lượng riêng của vật lớn hơn của chất lỏng, nên lực đẩy nhỏ hơn trọng lượng: vật <b>chìm xuống</b>.`}[kq];
  say('<p>'+(!chay?'Vật đang được giữ trong chất lỏng. <b>Thả ra thì vật thế nào?</b> Bấm điều em đoán để thả.':!xong?'Đang thả vật. So độ dài hai mũi tên lực.':(doan===kq?'<span class="ok">Đoán đúng.</span> ':'<span class="no">Không như đoán.</span> ')+vs)+'</p>')}
let tlo=0;if(Q.has('thu'))tha(Q.get('thu'));
start((W,H,_,dt)=>(mode==='luc-ke'?lucKe:noiChim)(W,H,dt),{noPause:true});
