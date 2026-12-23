/*{"title":"Thang nhiệt độ Celsius và thang Kelvin","height":600,"out":50,"label":"Một cột nhiệt kế nằm giữa thang Kelvin và thang Celsius, các mốc nhiệt độ quen thuộc ở bên phải"}*/
// T = t + 273 (nấc chia như nhau). ?T=K ; ?che=do (câu đố) ; cau ; xong=1 (bấm kiểm tra)
const MAX=400,MO=[[0,'độ không tuyệt đối','động năng chuyển động nhiệt của phân tử bằng 0: không có nhiệt độ nào thấp hơn.'],[20,'hydrogen sôi','hydrogen hoá lỏng phải được giữ lạnh tới mức này.'],[77,'nitrogen sôi','nitrogen lỏng dùng để bảo quản mẫu sinh học.'],[195,'đá khô thăng hoa','carbon dioxide rắn chuyển thẳng sang thể khí.'],[273,'nước đá tan','mốc 0 °C. Điểm ba của nước ở 273,16 K, chỉ cao hơn một chút.'],[310,'cơ thể người','khoảng 37 °C ở người khoẻ mạnh.'],[373,'nước sôi','mốc 100 °C của thang Celsius, ở áp suất 1 atm.']];
let T0=+(Q.get('T')||300),che=Q.get('che')||'xem',cau=+(Q.get('cau')||0),kq=0,keo=0;
// câu đố: [đề, đáp án (K), thang bị che, giải thích]
const C=[['Đặt cột ở <b>−73 °C</b>',200,'C','−73 + 273 = 200 K.'],['Cột đang ở 300 K. Làm nóng thêm <b>20 °C</b>',320,'C','Nấc chia hai thang như nhau: tăng 20 °C cũng là tăng 20 K.'],['Đặt cột ở <b>350 K</b>',350,'K','350 − 273 = 77 °C.'],['Đặt cột ở <b>37 °C</b>',310,'C','37 + 273 = 310 K.'],['Đặt cột ở <b>4 K</b>, nhiệt độ của helium lỏng',4,'K','4 − 273 = −269 °C.'],['Cột đang ở 280 K. Làm lạnh đi <b>50 K</b>',230,'K','Giảm 50 K cũng là giảm 50 °C: từ 7 °C xuống −43 °C.']];
const che1=()=>che==='do'&&kq!==1?C[cau][2]:'';
const sg=seg('Chế độ',[['xem','Khám phá'],['do','Đổi thang']],che,v=>{che=v;kq=0;dat();ui()}),rT=range('Nhiệt độ',0,MAX,1,T0,v=>nhan(v),v=>{T0=v;kq=0}),bk=button('Kiểm tra',()=>{kq=T0===C[cau][1]?1:-1;rT.put(T0)},true),bt=button('Câu khác',()=>{cau=(cau+1)%C.length;kq=0;dat()});
function nhan(v){const c=typeof cau==='number'&&che1?che1():'';return c==='C'?v+' K':c==='K'?vn(v-273,0)+' °C':`${v} K = ${vn(v-273,0)} °C`}
function dat(){T0=che==='do'?[300,300,273,273,273,280][cau]:T0;rT.put(T0)}function ui(){nhHien(che==='do',bk,bt)}ui();dat();if(Q.has('T')){T0=+Q.get('T');rT.put(T0)}if(Q.get('xong'))bk.click();
let hs=[];drags(()=>hs);
start((W,H)=>{const w=W>560,y0=H-38-T0/MAX*(H-76),x=w?W*.4:96,yt=38,yb=H-30,Y=T=>yb-8-T/MAX*(yb-yt-8),hd=che1(),r=w?9:8,c=nhMau(T0/MAX,1);
  // nhiệt kế
  box(x-r-3,yt-12,2*r+6,yb-yt+14,r+3,'#fff','#64748b',2);ball(x,yb+6,r*1.9,c,'','','#64748b');g.fillStyle=c;g.fillRect(x-r*.55,Y(T0),r*1.1,yb-Y(T0)+4);line([[x-r+1,yt],[x-r+1,yb-16]],'rgba(148,163,184,.5)',2);
  const t1=x-r-4,t2=x+r+4;T('K',t1-18,yt-14,{s:17,w:800,c:K.vio});T('°C',t2+20,yt-14,{s:17,w:800,c:K.org});
  for(let v=0;v<=MAX;v+=10){const b=v%50===0;if(hd!=='K'){line([[t1,Y(v)],[t1-(b?12:6),Y(v)]],K.vio,b?1.8:1);if(b)T(v,t1-17,Y(v),{s:14,min:12,a:'right',c:K.vio})}}
  for(let v=-270;v<=120;v+=10){const b=v%50===0;if(hd!=='C'){line([[t2,Y(v+273)],[t2+(b?12:6),Y(v+273)]],K.org,b?1.8:1);if(b)T(vn(v,0),t2+17,Y(v+273),{s:14,min:12,a:'left',c:K.org})}}
  if(hd)T('?',hd==='K'?t1-24:t2+26,(yt+yb)/2+(Math.abs(y0-(yt+yb)/2)<36?70:0),{s:34,w:800,c:'#94a3b8'});
  // số đọc
  const y=Y(T0);line([[t1-14,y],[t2+12,y]],'#1f2937',1.6);ball(x,y,7,'#fff','','','#1f2937');hs=[{x,y,r:40,on:(a,b)=>{T0=Math.round(clamp((yb-8-b)/(yb-yt-8)*MAX,0,MAX));kq=0;rT.put(T0)}}];
  const pill=(s,X,a,c)=>{const ww=w?92:66,X0=a==='r'?X-ww:X;box(X0,y-14,ww,28,7,c);T(s,X0+ww/2,y,{s:17,min:13,w:750,c:'#fff'})};pill(hd==='K'?'? K':T0+' K',t1-14,'r',K.vio);if(hd!=='C')pill(vn(T0-273,0)+' °C',t2+12,'l',K.org);else pill('? °C',t2+12,'l',K.org);
  // các mốc
  const xm=w?t2+135:t2+92;if(che==='xem')MO.forEach(([v,n],i)=>{const gan=Math.abs(v-T0)<4,m=clamp(Y(v)+(i===0?5:i===1?-5:0),8,H-8);line([[t2+(w?112:82),m],[xm-4,m]],'#94a3b8',1.4);T(n,xm,m,{s:15,min:12,a:'left',w:gan?700:500,c:gan?K.red:K.ink})});
  const m=MO.find(q=>Math.abs(q[0]-T0)<4),q=C[cau];
  say(`<p>${che==='xem'?(m?`<b>${m[1][0].toUpperCase()+m[1].slice(1)}</b>, ${m[0]} K: ${m[2]}`:'Kéo cột tới từng mốc. Hai số luôn chênh nhau 273, còn mỗi nấc chia thì bằng nhau: <b>T = t + 273</b>.'):kq===1?`<span class="ok">Đúng.</span> ${q[3]}`:`${kq?'<span class="no">Chưa đúng.</span> ':''}${q[0]}, rồi bấm Kiểm tra. Thang ${q[2]==='C'?'Celsius':'Kelvin'} đang bị che.`}</p>`)
},{noPause:true});
