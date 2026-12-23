/*{"title":"Đồ thị quãng đường – thời gian","height":620,"out":66,"label":"Người đi xe đạp trên đường và đồ thị quãng đường theo thời gian vẽ cùng lúc"}*/
// ?v=4,0,6 ; t= giây ; mau= đồ thị mẫu số mấy ; ?che-do=dua&cap=0&chon=0|1|2&t=
const DUA=Q.get('che-do')==='dua',TD=20,MAU=[[2,0,4],[5,1,0],[0,6,3],[6,4,2],[3,0,6]];
let t=+(Q.get('t')||0),chay=false,f=2;
if(!DUA){
  let v=(Q.get('v')||'4,0,2').split(',').map(Number),mau=Q.has('mau')?+Q.get('mau'):-1;
  const R=v.map((x,i)=>range('Đoạn '+(i+1),0,6,1,x,q=>q+' m/s',q=>{v[i]=q}));nhNua(88,...R);
  const rt=range('Thời điểm',0,60,1,t,q=>'t = '+q+' s',q=>{t=q;chay=false;ui()}),bc=button('Chạy',()=>{if(!chay&&t>=60)t=0;chay=!chay;ui()},true),bm=button('Đồ thị mẫu',()=>{mau=mau+1>=MAU.length?-1:mau+1;ui()});rt.closest('.f').style.flex='1 1 150px';
  function ui(){bc.textContent=chay?'Dừng':t>=60?'Chạy lại':'Chạy';bm.textContent=mau<0?'Đồ thị mẫu':mau+1<MAU.length?'Mẫu khác':'Bỏ mẫu'}ui();
  const S=(v,t)=>v.reduce((a,x,i)=>a+x*clamp(t-i*TD,0,TD),0);
  start((W,H,_,d)=>{if(chay){t=Math.min(60,t+d*6);rt.put(Math.round(t));if(t>=60){chay=false;ui()}}
    const w=W>560,i=Math.min(2,Math.floor((t-1e-6)/TD<0?0:(t-1e-6)/TD)),s=S(v,t),k=w?1.05:.85,yd=w?84:72,xa=34,xb=W-30,X=s=>xa+s/360*(xb-xa);if(chay)f+=d*v[i]*4;
    box(0,yd-1,W,11,0,'#cbd5e1');line([[0,yd+4.5],[W,yd+4.5]],'#fff',2,[12,10]);for(let q=0;q<=360;q+=w?60:120){line([[X(q),yd+10],[X(q),yd+16]],K.line,1.6);T(q+(q===360?' m':''),X(q),yd+26,{s:13/U,min:11,c:K.mut})}
    cdVe('dap',X(s),yd+1,k,f);line([[xa,yd+13],[X(s),yd+13]],K.blue,4);
    // đồ thị
    const gx=46,gy=yd+64,gw=W-gx-26,gh=H-gy-24,A=axes(gx,gy,gw,gh,{x:[0,60,10],y:[0,360,60],xl:'t (s)',yl:'s (m)'});for(const q of[20,40])line([[A.X(q),gy],[A.X(q),gy+gh]],'#94a3b8',1.4,[5,5]);for(const q of[0,1,2])T(w?'Đoạn '+(q+1):''+(q+1),A.X(10+20*q),gy+9,{s:13/U,c:K.mut,w:q===i?750:500,halo:true});
    if(mau>=0)line([0,20,40,60].map(q=>[A.X(q),A.Y(S(MAU[mau],q))]),K.org,6,[2,11]);
    const P=[0,20,40,60].map(q=>[A.X(q),A.Y(S(v,q))]);line(P,'rgba(37,99,235,.28)',2.4);line([...[0,20,40].filter(q=>q<t).map(q=>[A.X(q),A.Y(S(v,q))]),[A.X(t),A.Y(s)]],K.blue,3.6);
    line([[A.X(t),A.Y(0)],[A.X(t),A.Y(s)],[gx,A.Y(s)]],K.vio,1.5,[4,4]);ball(A.X(t),A.Y(s),6,K.blue,'','','#fff');if(t>0){const r=t>44;T(`${vn(t,0)} s, ${vn(s,0)} m`,A.X(t)+(r?-12:12),A.Y(s)+(r?-14:16),{s:14/U,a:r?'right':'left',w:700,c:K.vio,halo:true})}
    const kh=mau>=0&&MAU[mau].every((x,j)=>x===v[j]),lech=mau>=0?MAU[mau].findIndex((x,j)=>x!==v[j]):-1;
    say(mau>=0?`<p>${kh?`<span class="ok">Khớp.</span> ${v.includes(0)?'Đoạn nằm ngang là đứng yên, ':''}đoạn càng dốc thì đi càng nhanh.`:`<b>Thử thách:</b> chỉnh tốc độ từng đoạn để đường xanh trùng đường chấm cam. Đoạn ${lech+1} đang ${v[lech]>MAU[mau][lech]?'đi nhanh quá nên dốc hơn mẫu':'đi chậm quá nên ít dốc hơn mẫu'}.`}</p>`:
      t===0?'<p>Đặt tốc độ cho ba đoạn, mỗi đoạn 20 s, rồi bấm Chạy. Xem đường đi và đồ thị cùng lúc.</p>':`<p>Sau ${vn(t,0)} s, xe đi được ${vn(s,0)} m. ${v[i]?`Trong đoạn ${i+1}, mỗi giây xe đi thêm ${v[i]} m nên đồ thị đi lên đều.`:`Trong đoạn ${i+1} xe đứng yên: thời gian trôi nhưng quãng đường không tăng, đồ thị nằm ngang.`}</p>`)
  },{noPause:true})
}else{
  // [loại, tên, dữ kiện, tốc độ m/s, cách tính]
  const C=[[['dap','Xe đạp','120 m trong 24 s',5,'120 : 24'],['chay','Người chạy','60 m trong 10 s',6,'60 : 10']],[['may','Xe máy','300 m trong 25 s',12,'300 : 25'],['oto','Ô tô','1,8 km trong 3 phút',10,'1800 : 180']],[['dap','Xe đạp','90 m trong 15 s',6,'90 : 15'],['chay','Người chạy','1,2 km trong 5 phút',4,'1200 : 300']],[['may','Xe máy','36 km/h',10,'36 : 3,6'],['oto','Ô tô','150 m trong 15 s',10,'150 : 15']],[['chay','Người chạy','100 m trong 20 s',5,'100 : 20'],['dap','Xe đạp','21,6 km/h',6,'21,6 : 3,6']]];
  let c=+(Q.get('cap')||0),chon=Q.has('chon')?+Q.get('chon'):null,sg=null;const DA=100;
  const bd=button('Cho đua',()=>{t=0;chay=true;ui()},true),bk=button('Cặp khác',()=>{c=(c+1)%C.length;chon=null;t=0;chay=false;ui()});
  function ui(){if(sg)sg.box.remove();const[a,b]=C[c];sg=seg('Bên nào nhanh hơn?',[[0,a[1]],[2,'Bằng nhau'],[1,b[1]]],chon,x=>{chon=x;ui()});ctl.prepend(sg.box);bd.disabled=chon===null||chay;bd.textContent=t>0&&!chay?'Đua lại':'Cho đua'}ui();
  start((W,H,_,d)=>{const w=W>560,[a,b]=C[c],th=DA/Math.max(a[3],b[3]);if(chay){t+=d*Math.max(1,th/6);if(t>=th){t=th;chay=false;ui()}}
    const xa=w?60:40,xb=W-(w?70:44),lh=(H-20)/2,k=w?1.35:.95;[a,b].forEach((q,i)=>{const y=lh*(i+1)-(w?34:30),s=Math.min(DA,q[3]*t),X=s=>xa+s/DA*(xb-xa),y0=lh*i+(w?20:16);
      T(`${q[1]}: ${q[2]}`,10,y0+2,{s:(w?18:15)/U,a:'left',w:700,c:i?K.org:K.blue});if(chon!==null)T(`v = ${q[4]} = ${q[3]} m/s`,10,y0+(w?30:25),{s:(w?17:14.5)/U,a:'left',w:650});
      box(0,y-2,W,w?18:15,0,'#cbd5e1');line([[0,y+(w?7:6)],[W,y+(w?7:6)]],'#fff',2,[14,12]);for(let j=0;j<4;j++)for(let z=0;z<2;z++){g.fillStyle=(j+z)%2?'#1f2937':'#fff';g.fillRect(X(DA)+k*30+z*5-5,y-2+j*(w?4.5:3.75),5,w?4.5:3.75)}
      if(chay)f+=d*q[3]*.9;cdVe(q[0],X(s),y+2,k*(q[0]==='oto'?.85:1),f,i?'#f59e0b':'#2563eb');if(t>0)T(vn(s,0)+' m',X(s),y+(w?28:23),{s:14/U,w:700,c:K.vio})});
    const dg=a[3]===b[3]?2:a[3]>b[3]?0:1,nh=C[c][dg===1?1:0],ch=C[c][dg===1?0:1];
    say(`<p>${chon===null?'Quãng đường và thời gian của hai bên đều khác nhau, nên phải tính tốc độ. Tính ra m/s rồi chọn.':chon===dg?`<span class="ok">Đúng.</span> ${dg===2?'Hai bên cùng 10 m/s, tức là 36 km/h.':`Mỗi giây ${nh[1].toLowerCase()} đi được ${nh[3]} m, nhiều hơn ${ch[1].toLowerCase()} ${nh[3]-ch[3]} m.`} Bấm Cho đua để kiểm tra.`:`<span class="no">Chưa đúng.</span> So hai tốc độ cùng đơn vị m/s, đừng chỉ nhìn quãng đường dài hay thời gian ngắn.`}</p>`)
  },{noPause:true})
}
