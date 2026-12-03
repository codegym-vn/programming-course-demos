/*{"title":"Liên kết ion","height":590,"out":66,"label":"Electron lớp ngoài cùng chuyển từ nguyên tử kim loại sang nguyên tử phi kim, hai ion trái dấu hút nhau"}*/
// ?cap=NaCl|MgO ; n= số electron đã chuyển
const C={NaCl:{a:11,b:17,k:1,ten:['Na','Cl'],kh:['neon','argon']},MgO:{a:12,b:8,k:2,ten:['Mg','O'],kh:['neon','neon']}};
let cap=Q.get('cap')||'NaCl',n=+(Q.get('n')||0),t=0,gan=n===C[cap].k?1:0,bay=[];
const MX=3,sc=seg('Cặp nguyên tử',[['NaCl','Na và Cl'],['MgO','Mg và O']],cap,v=>{cap=v;n=0;bay=[];ui()}),b1=button('',()=>chuyen(1),true),b2=button('Trả lại 1',()=>chuyen(-1));
function chuyen(d){if(n+d<0||n+d>MX)return;n+=d;bay=[{d,p:0}];ui()}
function ui(){b1.textContent='Chuyển 1 electron';b1.disabled=n>=MX;b2.disabled=n<=0}ui();
const mu=q=>{const s=['','','²','³'][Math.abs(q)];return q?s+(q>0?'⁺':'⁻'):''},mq=q=>q?(q>0?'+':'−')+Math.abs(q):'0';
start((W,H,d)=>{if(running)t+=d;const w=W>560,c=C[cap],ok=n===c.k,[X,Y]=c.ten;gan+=((ok&&!bay.length?1:0)-gan)*Math.min(1,d*3);
  const la=ntLop(c.a-n),lb=ntLop(c.b+n),ba=H-(w?112:118),R=Math.min(w?W*.2:W*.2,ba/2-(w?24:28)),cy=ba/2+(w?14:16),er=w?7:5.5;
  // bán kính hình theo số lớp: mỗi lớp cách nhau như nhau ở hai nguyên tử
  const rr=l=>l.length<2?R*.55:l.length===2?R*.76:R;const pa=rr(la)+12,pb=rr(lb)+12,gp=w?84:40,x0=(W-2*pa-2*pb-gp)/2,xa=lerp(W*.25,x0+pa,gan),xb=lerp(W*.75,x0+2*pa+gp+pb,gan),ve=(x,l,Z,ten,q,day)=>{const r=rr(l),day8=l.at(-1)===(l.length===1?2:8);ntVo(x,cy,r,l,{t:t*.1,er,ngoai:day8?K.green:K.org,hn:'+'+Z,hr:Math.max(11,R*.17)});
    if(q){const p=r+11,z=10;for(const s of[-1,1])line([[x+s*(p-z),cy-p],[x+s*p,cy-p],[x+s*p,cy+p],[x+s*(p-z),cy+p]],'#64748b',1.8);T((Math.abs(q)>1?Math.abs(q):'')+(q>0?'+':'−'),x+(q>0?-1:1)*(p-2),cy-p-11,{s:18/U,w:800,c:q>0?K.red:K.blue,a:q>0?'left':'right'})}
    return day8};
  const da=ve(xa,la,c.a,X,n),db=ve(xb,lb,c.b,Y,-n);
  // electron đang bay
  for(const b of bay){b.p+=d*1.5;const p=ease(clamp(b.p,0,1)),u=b.d>0?p:1-p,x=lerp(xa+rr(la),xb-rr(lb),u),y=cy-Math.sin(u*Math.PI)*30;ball(x,y,er+4,'#fde68a','','',K.org);ball(x,y,er+1,K.blue,'−','#fff','#1e3a8a')}bay=bay.filter(b=>b.p<1);
  // lực hút khi hai ion trái dấu
  if(n&&!bay.length){const f=w?32:15,y=cy,m=xa+pa+3,k=xb-pb-3;if(k-m>2*f+4){arrow(m,y,m+f,y,K.vio,3);arrow(k,y,k-f,y,K.vio,3);T('hút',(m+k)/2,y-18,{s:14/U,w:700,c:K.vio})}}
  // bảng so sánh với khí hiếm
  const hy=H-(w?84:88);[[W*.25,X,n,la,da,c.kh[0]],[W*.75,Y,-n,lb,db,c.kh[1]]].forEach(([x,ten,q,l,day,kh],i)=>{const bw=Math.min(W/2-10,300),dung=day&&(ok);box(x-bw/2,hy,bw,w?78:82,8,dung?'#ecfdf3':'#fff7ed',dung?'#16a34a':'#d9a066',1.5);T((q?'Ion ':'Nguyên tử ')+ten+mu(q),x,hy+16,{s:17/U,min:14,w:750});T(`Các lớp: ${l.join(', ')}`,x,hy+39,{s:15/U,min:13,w:600});T(dung?w?`bền, giống vỏ khí hiếm ${kh}`:`bền, giống ${kh}`:w?`lớp ngoài có ${l.at(-1)}, chưa bền`:'chưa bền',x,hy+61,{s:14/U,min:12,w:600,c:dung?K.green:K.org})});
  const de=`Chuyển electron để cả ${X} và ${Y} có lớp ngoài cùng đủ 8 electron.`;
  say(`<p>${!n?de+` ${X} đang có ${la.at(-1)}, ${Y} đang có ${lb.at(-1)}.`:ok?`<span class="ok">Cả hai đều bền.</span> Ion ${X}${mu(n)} và ${Y}${mu(-n)} mang điện tích trái dấu nên hút nhau, đó là <b>liên kết ion</b>.`:n<c.k?`${X} còn ${la.at(-1)} electron ngoài cùng, ${Y} mới có ${lb.at(-1)}. Chuyển tiếp.`:`<span class="no">Chuyển quá nhiều.</span> ${X} bị lấy mất electron ở lớp đã đủ 8, còn ${Y} phải mở thêm lớp mới. Trả lại bớt.`}</p>${ok?`<p>Trong thực tế, rất nhiều ion ${X}${mu(n)} và ${Y}${mu(-n)} xếp xen kẽ thành chất rắn.</p>`:''}`)
},{noPause:true});
