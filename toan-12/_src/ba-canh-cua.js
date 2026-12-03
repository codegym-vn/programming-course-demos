/*{"title":"Ba cánh cửa bí ẩn: giữ hay đổi?","height":500,"out":74,"ctl":88}*/
const rnd=n=>Math.floor(Math.random()*n),st={g:[0,0],d:[0,0]};let car,pk,op,fin;
const bG=button('',()=>end(0)),bD=button('',()=>end(1)),bN=button('Ván mới',()=>neu(),true),bS=button('Cho máy chơi 100 ván mỗi cách',()=>{for(const k of['g','d'])for(let j=0;j<100;j++){const c=rnd(3),p=rnd(3),o=host(c,p);st[k][0]+=(k==='g'?p:3-p-o)===c;st[k][1]++}neu()});
// người dẫn biết ô tô ở đâu: mở một cửa trống khác cửa người chơi chọn
function host(c,p){const f=[0,1,2].filter(x=>x!==c&&x!==p);return f[rnd(f.length)]}
function neu(){car=rnd(3);pk=op=fin=null;upd()}
function pick(k){pk=k;op=host(car,k);upd()}
function end(ch){fin=ch?3-pk-op:pk;const s=st[ch?'d':'g'];s[0]+=fin===car;s[1]++;end.ch=ch;upd()}
function upd(){const w=fin!=null,c=pk!=null&&!w;bG.hidden=bD.hidden=!c;bN.hidden=!w;if(c){bG.textContent=`Giữ cửa ${pk+1}`;bD.textContent=`Đổi sang cửa ${4-pk-op}`}
  const n=Math.min(st.g[1],st.d[1]);say(w?`<p>${fin===car?'<span class="ok">Trúng ô tô!</span>':'<span class="no">Không trúng.</span>'} Lần chọn đầu của em ${pk===car?'đúng cửa có ô tô':'là cửa không có ô tô'}, nên ${pk===car?'giữ':'đổi'} cửa thì trúng.</p><p>Chơi thêm vài ván với cả hai cách rồi so sánh.</p>`:c?`<p>Người dẫn biết ô tô ở đâu và mở cửa ${op+1}: không có ô tô.</p><p><b>Em giữ cửa ${pk+1} hay đổi sang cửa ${4-pk-op}?</b></p>`:n>=100&&st.d[0]/st.d[1]>st.g[0]/st.g[1]+.1?'<p>Đổi cửa trúng nhiều hơn hẳn. <b>Vì sao?</b> Khi đổi, em trúng đúng vào những ván mà lần chọn đầu bị sai.</p>':'<p>Sau một cánh cửa có ô tô. <b>Em chọn cửa nào?</b></p>');redraw()}
const CAR='<svg width="62" height="34" viewBox="0 0 62 34"><path d="M3 24v-8l10-2 8-10h20l9 10 9 3v7z" fill="#15803d"/><path d="M19 14l5-7h7v7zM34 7h6l6 7H34z" fill="#fff"/><circle cx="16" cy="25" r="6" fill="#1f2937"/><circle cx="46" cy="25" r="6" fill="#1f2937"/></svg>';
start((W,H)=>{if(car==null)return;const dh=H-112,w=Math.min(130,(W-28)/3),gap=(W-3*w)/4;
  for(let k=0;k<3;k++){const o=k===op||fin!=null&&(k===fin||k===car),me=k===(fin??pk);put('d'+k,{x:gap+k*(w+gap),y:4,w,h:dh-8,on:pk==null?()=>pick(k):null,l:`cửa ${k+1}`,t:o?`<span>${k===car?CAR+'<br><b>Ô tô</b>':'Không có<br>ô tô'}</span>`:`<b style="font-size:34px">${k+1}</b>`,s:`border-radius:8px 8px 2px 2px;text-align:center;line-height:1.3;border:${me?`4px solid #f59e0b`:'2px solid #94a3b8'};background:${o?'#f8fafc':'#1d4ed8'};color:${o?C.ink:'#fff'}`})}
  if(pk!=null)txt(gap+(fin??pk)*(w+gap)+w/2,dh+7,'Em chọn',{s:14,c:C.org});
  [['g','Giữ cửa',C.mut],['d','Đổi cửa',C.blue]].forEach(([k,n,c],j)=>{const y=dh+28+j*40,[a,b]=st[k],x=68,bw=W-x-112;txt(0,y+14,n,{s:15,a:'start'});svg+=`<rect x="${x}" y="${y}" width="${bw}" height="28" rx="4" fill="#eef1f5"/><rect x="${x}" y="${y}" width="${b?bw*a/b:0}" height="28" rx="4" fill="${c}"/>`;txt(W,y+14,b?`${a}/${b} ${a/b*100%1?'≈':'='} ${Math.round(a/b*100)}%`:'0 ván',{s:14,a:'end',c})})});neu();
