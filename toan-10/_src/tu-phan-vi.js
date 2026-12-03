/*{"title":"Tìm tứ phân vị: cắt mẫu cho cân hai bên","height":430,"out":76}*/
let n=clamp(+Q.get('n')||9,6,12),A=[],st,sel=[],qs=[],msg;const D0={6:[2,4,5,9,11,12],7:[2,3,5,8,8,12,14],8:[1,4,4,7,10,11,15,16],9:[2,3,5,5,9,12,13,17,20],10:[1,3,6,6,8,11,12,15,15,19],11:[2,2,5,7,8,10,13,14,16,18,19],12:[1,4,5,5,7,9,12,13,14,17,18,20]};
range('Số giá trị n',6,12,n,v=>{n=v;moi(D0[n])}).closest('.f').style.flexBasis=innerWidth<480?'100%':'';
const ok=button('Chốt',chot,true);ok.style.minWidth='110px';button('Mẫu khác',()=>moi(Array.from({length:n},()=>1+Math.floor(Math.random()*20)).sort((x,y)=>x-y)));
const ten=['Q<sub>2</sub>','Q<sub>1</sub>','Q<sub>3</sub>'],nua=['cả mẫu','nửa dưới','nửa trên'];
// khoảng chỉ số [đầu, cuối] của phần đang xét
const doan=s=>{const h=Math.floor(n/2);return s===0?[0,n-1]:s===1?[0,h-1]:[n-h,n-1]};
function moi(x){A=x;st=0;sel=[];qs=[];msg='';upd()}
function bam(i){if(st>2)return;const[l,h]=doan(st);if(i<l||i>h)msg=n%2&&i===(n-1)/2?`${ten[0]} là số ở chính giữa, không thuộc nửa nào cả.`:`Đang tìm ${ten[st]}, chỉ chọn trong ${nua[st]}.`;
  else{msg='';sel=sel.includes(i)?sel.filter(x=>x!==i):[...sel,i].slice(-2).sort((x,y)=>x-y)}upd()}
function chot(){const[l,h]=doan(st),i=sel[0],j=sel[sel.length-1];
  if(sel.length===2&&j-i>1)msg='<span class="no">Chưa được.</span> Hai số ở giữa phải đứng cạnh nhau.';
  else if(i-l!==h-j)msg=`<span class="no">Chưa cân.</span> Bên trái còn ${i-l} số, bên phải còn ${h-j} số.`;
  else{qs[st]=[(A[i]+A[j])/2,i,j];st++;sel=[];msg=''}upd()}
function upd(){const ch=`<p>${qs.length?qs.map((q,s)=>[`${ten[s]} = ${vn(q[0])}`,s]).sort((x,y)=>[1,0,2][x[1]]-[1,0,2][y[1]]).map(x=>`<b class="q">${x[0]}</b>`).join('; ')+'. ':''}`;
  say(st>2?ch+`</p><p><span class="ok">Đủ ba tứ phân vị.</span> ${n%2?`n = ${n} lẻ nên Q<sub>2</sub> đứng riêng, mỗi nửa có ${(n-1)/2} số.`:`n = ${n} chẵn nên mẫu chia hết vào hai nửa, mỗi nửa ${n/2} số.`}</p>`
    :ch+(msg||(st?`Giờ tìm <b>${ten[st]}</b>, trung vị của ${nua[st]}.`:`Mẫu đã sắp xếp. Tìm <b>Q<sub>2</sub></b>, trung vị của cả mẫu.`))+`</p><p>Bấm vào một số, hoặc hai số cạnh nhau, ở chính giữa rồi chốt.</p>`);
  ok.disabled=!sel.length||st>2;redraw()}
start((W,H)=>{const cut=st>0,gap=cut?(W<480?10:30):0,odd=n%2,h0=Math.floor(n/2),u=Math.min(58,(W-gap*(odd?2:1)-4)/n),x0=(W-u*n-gap*(odd?2:1))/2,c=u-(u<32?3:7),y=H*.5-c/2+8,hh=Math.max(c,38);
  const X=i=>x0+i*u+(i>=h0?gap:0)+(odd&&i>h0?gap:0)+(u-c)/2;
  A.forEach((v,i)=>{const[l,h]=st<3?doan(st):[0,n-1],inn=i>=l&&i<=h,s=sel.includes(i),q=qs.findIndex(q=>q&&(q[1]===i||q[2]===i));
    put('c'+i,{x:X(i),y,w:c,h:hh,t:v,on:()=>bam(i),l:`giá trị thứ ${i+1}: ${v}`,s:`border-radius:8px;font-size:${Math.min(20,c*.62)}px;font-weight:700;border:${s?3:1.5}px solid ${s?C.blue:q>=0?C.green:'#aeb8c7'};background:${s?'#dbe7ff':q>=0?'#e2f5e8':'#fff'};opacity:${inn||q>=0?1:.42}`})});
  qs.forEach((q,s)=>{const x1=X(q[1]),x2=X(q[2])+c,m=(x1+x2)/2;put('q'+s,{x:m-40,y:y-62,w:80,h:26,t:`<span>${ten[s]}${W<480?'':' = '+vn(q[0])}</span>`,s:'font-weight:700;font-size:17px;color:#15803d'});ln(m,y-34,m,y-7,C.green,2.2)});
  if(cut){const k=(a,b,t)=>{const x1=X(a),x2=X(b)+c,yy=y+hh+12;ln(x1,yy,x2,yy,C.mut,1.8);ln(x1,yy,x1,yy-6,C.mut,1.8);ln(x2,yy,x2,yy-6,C.mut,1.8);txt((x1+x2)/2,yy+16,t,{c:C.mut,s:14.5})};k(0,h0-1,`nửa dưới: ${h0} số`);k(n-h0,n-1,`nửa trên: ${h0} số`)}});moi(D0[n]);
