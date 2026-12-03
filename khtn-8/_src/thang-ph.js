/*{"title":"Thang pH","height":560,"out":66,"label":"Dải màu chuẩn pH từ 1 đến 14, mẩu giấy pH đã nhúng và cốc chất lỏng cần đo"}*/
// ?mau=0..9 ; doc = pH em đọc ; khop=1 ; N = lượng kiềm thêm (mol/L) ; pl = số lần pha loãng
// pH giải từ cân bằng điện tích: [H⁺] + N = Kw/[H⁺] + Σ C·Ka/(Ka + [H⁺]). N: ion dương kim loại trừ ion âm của acid mạnh (mol/L).
const M=[['Nước chanh','#f4f0b4',.02,[[.3,3.13],[.3,4.76],[.3,6.4]]],['Giấm ăn','#f6ead2',0,[[.8,4.76]]],['Sữa tươi','#ffffff',.03,[[.06,6.6]]],['Nước cất','#dbeefb',0,[]],['Nước xà phòng','#e3edf5',.02005,[[.02,5]]],['Máu (huyết tương)','#f5dc9a',.0307,[[.05,7.2]]],['Dịch dạ dày','#eee7c4',-.02,[]],['Nước mưa','#dbeefb',0,[[1.2e-5,6.35]]],['Nước baking soda','#e6eef4',.5,[[.5,6.35],[.5,10.33]]],['Nước vôi trong','#e6eef4',.04,[]]];
function giaiPH(N,A){let a=-1,b=15;for(let i=0;i<60;i++){const p=(a+b)/2,h=10**-p,f=h+N-1e-14/h-A.reduce((s,[c,k])=>s+c*10**-k/(10**-k+h),0);f>0?a=p:b=p}return(a+b)/2}
const MAU=['#d81f26','#e8432a','#f0692a','#f59331','#fbbf3b','#e9d83f','#6dbb45','#2f9e5f','#1f8f8a','#2476b5','#2c55a8','#3b3f9c','#4d2f8f','#5f2483'];
const mauPH=p=>{const x=clamp(p,1,14)-1,i=Math.min(12,Math.floor(x)),c=k=>[1,3,5].map(j=>parseInt(MAU[k].substr(j,2),16)),a=c(i),b=c(i+1);return`rgb(${a.map((v,j)=>Math.round(lerp(v,b[j],x-i)))})`};
let m=+(Q.get('mau')||0),them=+(Q.get('N')||0),pl=+(Q.get('pl')||0),doc=+(Q.get('doc')||14),khop=Q.get('khop')==='1',thu=false,p0=0,ps=0,nh=0,viec=them||pl?pl?'nuoc':them<0?'acid':'base':'',tg=0,xd=doc,ro=null,hien_=0;
const pH=()=>{const k=10**-pl,x=M[m];return giaiPH(x[2]*k+them,x[3].map(([c,q])=>[c*k,q]))};p0=giaiPH(M[m][2],M[m][3]);ps=pH();
select('',M.map((x,i)=>[''+i,x[0]]),''+m,v=>{m=+v;moi(false)});const bm=button('Làm lại',()=>moi(true));
const rd=range('So màu: em đọc pH',1,14,1,doc,v=>''+v,v=>{doc=v;if(!khop)thu=false});rd.addEventListener('change',()=>{thu=true;if(!khop&&Math.abs(doc-p0)<=.75)khop=true;nut()});
nhNua(innerWidth>560?370:250,rd);const B=[['Thêm nước','nuoc'],['Thêm acid','acid'],['Thêm base','base']].map(([t,k])=>button(t,()=>{viec=k;if(k==='nuoc'){pl++;them/=10}else them+=k==='acid'?-.01:.01;p1=ps;nh=0;ro={t:0,k};nut()}));let p1=ps;
function moi(giu){them=0;pl=0;viec='';p0=ps=p1=giaiPH(M[m][2],M[m][3]);nh=0;if(!giu){khop=false;thu=false;doc=14;rd.put(14)}nut()}
function nut(){B[0].disabled=!khop||pl>=3;B[1].disabled=!khop||pH()<1.6;B[2].disabled=!khop||pH()>12.5;bm.disabled=!viec}nut();nh=Q.size?1:0;
const loai=p=>p<6.9?'acid':p>7.1?'base':'trung tính',la=p=>Math.abs(p-7)<=.1?'trung tính':`có tính ${loai(p)}${Math.abs(p-7)<.7?' rất yếu':''}`;
start((W,H,_,dt)=>{tg+=dt;nh=Math.min(1,nh+dt*.9);const P=pH();if(nh>.45)ps+=(P-ps)*(1-Math.exp(-dt*5));xd+=(doc-xd)*(1-Math.exp(-dt*14));const w=W>560,cw=(W-8)/14,y0=w?50:46,ch=w?52:44,X=p=>4+(p-.5)*cw;
 // dải màu chuẩn
 T('có tính acid',X(1)-cw/2,y0-(w?27:26),{s:15,min:13,a:'left',w:700,c:'#b91c1c'});T('trung tính',X(7),y0-(w?27:26),{s:15,min:13,w:700,c:'#15803d'});T('có tính base',X(14)+cw/2,y0-(w?27:26),{s:15,min:13,a:'right',w:700,c:'#3b3f9c'});
 for(let i=1;i<=14;i++){box(X(i)-cw/2,y0,cw,ch,i===1?[7,0,0,7]:i===14?[0,7,7,0]:0,MAU[i-1],'#fff',1.2);T(''+i,X(i),y0+ch/2,{s:18,min:14,w:700,c:i>3&&i<7?K.ink:'#fff'})}
 // mẩu giấy so màu, đặt sát dải
 const sx=X(xd),sy=y0+ch+3,sh=w?44:36,da=nh>.6;box(sx-cw/2,sy,cw,sh,3,da?mauPH(ps):'#f3dd8c','#475569',1.6);T('giấy pH',clamp(sx,34,W-34),sy+sh+13,{s:14,min:12.5,w:650});
 // cốc và giấy đang nhúng
 const bx=w?W*.2:W*.08,bw=w?170:130,bh=Math.min(w?170:130,H-sy-sh-64),by=H-bh-10,Y=nhCoc(bx,by,bw,bh,.62+Math.min(.2,pl*.07),M[m][1]);g.globalAlpha=1;
 const nhung=Math.sin(Math.PI*clamp(nh/.75,0,1)),gx=bx+bw*.5,gy=lerp(by-64,Y-44,nhung);if(nh<.8){box(gx-6,gy,12,62,2,'#f3dd8c','#a1893a',1.3);if(nh>.36)box(gx-6,gy+40,12,22,2,mauPH(P),'#475569',1.2)}
 if(ro){ro.t+=dt*1.5;if(ro.t>=1)ro=null;else for(let i=0;i<3;i++){const z=clamp(ro.t*1.4-i*.2,0,1);ball(bx+bw*.25,lerp(by-20,Y,z*z),4.5,ro.k==='nuoc'?'#8fc4ea':ro.k==='acid'?'#fca5a5':'#a5b4fc','','','#475569')}}
 T(M[m][0],bx+bw/2,by+bh*.72,{s:16,min:13,w:700});
 // bút đo pH, chỉ hiện số khi đã đọc đúng bằng giấy
 const ux=w?W*.63:W*.6,uw=w?190:124,uh=w?92:74,uy=by+bh*.12;g.beginPath();g.moveTo(ux,uy+uh*.6);g.bezierCurveTo(ux-40,uy+uh,bx+bw*.8,by-70,bx+bw*.8,by-(w?6:4));g.strokeStyle='#475569';g.lineWidth=3;g.stroke();box(bx+bw*.8-5,by-8,10,Y-by+34,[3,3,5,5],'#cbd5e1','#475569',1.5);box(ux,uy,uw,uh,10,'#334155','#1f2937',1.6);box(ux+10,uy+10,uw-20,uh-38,4,'#d9f2e0','#1f2937',1);T(khop?'pH '+vn(ps,1):'pH ?',ux+uw/2,uy+10+(uh-38)/2+1,{s:26,min:20,w:700,c:'#14532d'});T('máy đo pH',ux+uw/2,uy+uh-14,{s:14,min:12.5,c:'#fff'});
 // vị trí pH trên dải sau khi đọc được
 if(khop){const q=X(ps),y=y0-3;V3.poly([[q,y+1],[q-7,y-9],[q+7,y-9]],K.ink);if(viec&&Math.abs(p1-ps)>.25){const u=X(p1);g.globalAlpha=.45;V3.poly([[u,y+1],[u-6,y-8],[u+6,y-8]],K.mut);g.globalAlpha=1}}
 const d=P-p1,it=Math.abs(d)<.25,ten=M[m][0].toLowerCase(),yy=vn(P,1);let s;
 if(!khop)s=thu?`<span class="no">Màu chưa khớp.</span> ${doc>p0?'Giấy ngả về phía màu của ô có số nhỏ hơn.':'Giấy ngả về phía màu của ô có số lớn hơn.'} Kéo tiếp.`:`Giấy pH đã nhúng vào ${ten}. Kéo mẩu giấy dọc dải màu tới ô <b>giống màu nhất</b> để đọc pH.`;
 else if(!viec)s=`<span class="ok">Khớp màu.</span> ${M[m][0]} có pH khoảng ${vn(p0,1)}, ${la(p0)}. Thêm nước, acid hoặc base thì pH đổi về phía nào?`;
 else if(viec==='nuoc')s=Math.abs(P-7)<.15?'pH ở sát 7. Thêm nước nữa cũng không vượt qua 7.':it?`Loãng gấp 10 lần mà pH hầu như không đổi (${yy}).`:`Thêm nước cho loãng gấp 10 lần, pH tiến <b>về phía 7</b> (${yy}) nhưng không vượt qua 7.`;
 else s=it?`Thêm một ít ${viec}, pH chỉ ${viec==='acid'?'giảm':'tăng'} rất nhẹ (${yy}) vì lượng thêm vào quá ít so với các chất có sẵn trong cốc.`:`Thêm ${viec} thì pH <b>${viec==='acid'?'giảm':'tăng'}</b> tới ${yy}. Chất lỏng ${la(P)}.`;
 say('<p>'+s+'</p>')},{noPause:true});
