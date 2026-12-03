/*{"title":"Tung hai đồng xu: ba biến cố có đồng khả năng?","height":500,"out":72}*/
const n=[0,0,0,0];let g=null,cut=0,last=null;// SS, NS, SN, NN
const ys=button('Đồng khả năng',()=>{g=1;upd()}),no=button('Không đồng khả năng',()=>{g=0;upd()}),b1=button('Tung 1 lần',()=>go(1)),b2=button('Tung 100 lần',()=>go(100),true),bc=button('Tách theo từng đồng xu',()=>{cut=1-cut;upd()}),b0=button('Xoá',()=>{n.fill(0);last=null;cut=0;upd()});
function go(k){while(k--){last=Math.floor(Math.random()*4);n[last]++}upd()}
const T=()=>n[0]+n[1]+n[2]+n[3],pc=v=>vn(v/T()*100,1)+'%';
function upd(){const t=T(),m=n[1]+n[2],sp=x=>x.toString().replace(/\B(?=(\d{3})+$)/g,' ');for(const b of[ys,no])b.hidden=g!==null;for(const b of[b1,b2,b0])b.hidden=g===null;bc.hidden=t<200;b2.disabled=b1.disabled=t>=5000;bc.textContent=cut?'Gộp lại':'Tách theo từng đồng xu';
  say(g===null?`<p>Tung hai đồng xu cân đối rồi đếm số mặt ngửa. Có ba biến cố: 0, 1 hoặc 2 mặt ngửa.</p><p><b>Em đoán: ba biến cố này có đồng khả năng không?</b></p>`
  :!t?`<p>Em đoán là ${g?'đồng khả năng. Nếu vậy thì tung thật nhiều, ba cột phải cao gần bằng nhau.':'không đồng khả năng. Nếu vậy thì tung thật nhiều, ba cột phải cao thấp khác nhau.'}</p><p><b>Tung thử để kiểm tra.</b></p>`
  :cut?`<p><span class="ok">Bốn kết quả mới đồng khả năng:</span> (ngửa, ngửa), (ngửa, sấp), (sấp, ngửa), (sấp, sấp).</p><p>“1 mặt ngửa” gồm hai kết quả trong số đó, nên không được lấy xác suất là ${frac(1,3)}.</p>`
  :t<200?`<p>Lần vừa rồi: đồng xu 1 ${last===1||last===3?'ngửa':'sấp'}, đồng xu 2 ${last>1?'ngửa':'sấp'}. Đã tung ${t} lần.</p><p>Tung thêm cho đến ít nhất 200 lần rồi so sánh ba cột.</p>`
  :`<p>Sau ${sp(t)} lần: “1 mặt ngửa” xảy ra ${pc(m)}, ${g?'<span class="no">nhiều hẳn hơn</span>':'<span class="ok">nhiều hẳn hơn</span>'} hai biến cố kia. Vậy chúng không đồng khả năng.</p><p><b>Vì sao? Bấm “Tách theo từng đồng xu”.</b></p>`);redraw()}
start((W,H)=>{const t=T(),b=H-30,top=34,m=Math.max(n[0],n[1]+n[2],n[3],6),cw=W/3,bw=Math.min(120,cw*.62),k=(b-top)/m;ln(0,b,W,b,C.mut,2);
  [[n[0]],[n[1],n[2]],[n[3]]].forEach((a,j)=>{const x=cw*(j+.5),v=a[0]+(a[1]||0);txt(x,H-11,j+' mặt ngửa',{s:15});let y=b;
    a.forEach((h,q)=>{const c=['#93b4f8','#fcd9a5','#a7e3bd'][j];y-=h*k;put(j+'_'+q,{x:x-bw/2,y,w:bw,h:Math.max(0,h*k),t:cut&&h*k>20?[['sấp, sấp'],['ngửa, sấp','sấp, ngửa'],['ngửa, ngửa']][j][q].replace(', ',W<480?',<br>':', '):'',s:`transition:none;font-size:${W<480?13:15}px;text-align:center;line-height:1.2;font-weight:600;background:${c};${cut?'box-shadow:inset 0 0 0 2px #475569':''}`})});
    if(t)txt(x,y-12,t<200?v:pc(v),{s:16})})});upd();
