/*{"title":"Giảm 20% rồi tăng 20%, giá có trở về như cũ?","height":440,"out":72}*/
const P=200;let m=+Q.get('m')||20,t=m,g=null;
const sm=seg('Giảm',[[20,'20%'],[50,'50%']],m,v=>{m=v;t=v;g=null;rt.put(t);upd()}),opts=[['Thấp hơn',-1],['Như cũ',0],['Cao hơn',1]].map(([s,v])=>button(s,()=>{g=v;upd()}));
const rt=range('Rồi tăng',0,120,t,v=>{t=v;upd()},v=>v+'%',5);
function upd(){const a=P*(100-m)/100,z=a+a*t/100,up=a*t/100,dn=P-a;opts.forEach(b=>b.hidden=g!==null);rt.closest('.f').hidden=sm.box.hidden=g===null;
  say(g===null?`<p>Chiếc áo giá ${P} nghìn đồng được giảm ${m}%. Sau đó cửa hàng tăng giá ${m}%.</p><p><b>Em đoán giá cuối so với ${P} nghìn đồng thì thế nào?</b></p>`
  :t===m?`<p>${g<0?'<span class="ok">Em đoán đúng: thấp hơn.</span>':'<span class="no">Giá cuối thấp hơn.</span>'} Giảm ${m}% của ${P} là ${vn(dn)}, còn tăng ${m}% của ${vn(a)} chỉ là ${vn(up)}.</p><p>Kéo thanh “Rồi tăng” để giá về đúng ${P} nghìn đồng.</p>`
  :z===P?`<p><span class="ok">Về đúng ${P} nghìn đồng.</span> Phải tăng ${t}%, vì ${t}% của ${vn(a)} mới bằng ${vn(dn)}.</p><p>Hai tỉ số phần trăm này tính trên hai số khác nhau.</p>`
  :`<p>${t}% của ${vn(a)} là ${vn(up)}. Giá mới: <b class="q">${vn(a)} + ${vn(up)} = ${vn(z)}</b> nghìn đồng.</p><p>${z<P?'Vẫn thấp hơn':'Đã vượt quá'} giá ban đầu ${vn(Math.abs(P-z))} nghìn đồng.</p>`);redraw()}
start((W,H)=>{const sm=W<480,x=8,k=(W-x-12)/(P*1.2),a=P*(100-m)/100,up=a*t/100,rh=H/3,bh=Math.min(38,rh-30),y=j=>j*rh+24,z=a+up,cl=Math.min(z,P*1.17);
  const bar=(id,j,l,w,c,s='')=>put(id,{x:x+l*k,y:y(j),w:Math.max(0,w*k),h:bh,s:`background:${c};border-radius:4px;${s}`}),lab=(j,s)=>txt(x,y(j)-12,s,{s:15,a:'start'});
  lab(0,`Ban đầu: ${P} nghìn đồng`);bar('a',0,0,P,'#93b4f8');
  lab(1,`Sau khi giảm ${m}% của ${P}: ${vn(a)} nghìn đồng`);bar('b',1,0,a,'#93b4f8');bar('b2',1,a,P-a,'#fff','border:2px dashed #b91c1c');txt(x+(a+(P-a)/2)*k,y(1)+bh/2,M+vn(P-a),{c:C.red});
  if(g===null){lab(2,`Sau khi tăng ${m}%: ? nghìn đồng`);bar('c',2,0,a,'#93b4f8');txt(x+(a+(P-a)/2)*k,y(2)+bh/2,'?',{s:20})}
  else{lab(2,`Sau khi tăng ${t}% của ${vn(a)}: ${vn(z)} nghìn đồng`);bar('c',2,0,a,'#93b4f8');bar('c2',2,a,cl-a,'#fcd9a5','box-shadow:inset 0 0 0 2px #b45309');if(t)txt(clamp(x+(a+cl)/2*k,0,W-24),y(2)+bh/2,'+'+vn(up),{c:C.org});if(z>cl)txt(W-8,y(2)+bh/2,'»',{c:C.org,s:18})}
  for(const j of[0,1,2])ln(x+P*k,y(j)-4,x+P*k,y(j)+bh+4,'#475569',2,'3 5')});
// vạch và số phải nằm trên các thanh màu
stage.querySelector('svg').style.zIndex=2;stage.querySelector('svg').style.pointerEvents='none';upd();
