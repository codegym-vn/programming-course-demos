/*{"title":"Thay đổi nội năng của khí","height":560,"out":62,"label":"Khí trong xi lanh có pit-tông, đèn cồn và chậu nước đá; ba cột công, nhiệt lượng và độ biến thiên nội năng"}*/
// Khí lí tưởng hai nguyên tử, U = 2,5nRT, nR = 1/3 J/K (T = 300 K: U = 250 J). Mỗi lần bấm trao đổi đúng 20 J.
// Nén, giãn: không trao đổi nhiệt, V tỉ lệ T^-2,5. Hơ, làm lạnh: chốt pit-tông, V không đổi.
// ?viec=nen,gian,ho,lanh (danh sách, cách nhau dấu phẩy) ; nv=0..3
const C=2.5/3,E0=20;let A=0,Qn=0,Vk=1,To=300,cho=[],dg=null,nv=+(Q.get('nv')||0),tg=0;const khi=nhKhi(60,3);
const BD={nen:[1,0,'Pit-tông đẩy khí, khí nhận công nên <b>A > 0</b>.'],gian:[-1,0,'Khí đẩy pit-tông ra, khí thực hiện công nên <b>A < 0</b>.'],ho:[0,1,'Khí nhận nhiệt từ ngọn lửa nên <b>Q > 0</b>. Pit-tông bị chốt nên không có công.'],lanh:[0,-1,'Khí truyền nhiệt cho nước đá nên <b>Q < 0</b>. Pit-tông bị chốt nên không có công.']};
const V=(v,a,b)=>v*Math.pow(a/b,2.5);
const duoc=k=>{const[a,q]=BD[k],T2=To+E0*(a+q)/C,V2=a?V(Vk,To,T2):Vk;return T2>=200&&T2<=420&&V2>=.44&&V2<=1.75};
const NV=[['làm nội năng <b>tăng mà không hơ nóng</b> (Q = 0)',()=>A+Qn>0&&Qn===0,'Nội năng tăng nhờ nhận công.'],['làm khí nhận nhiệt (Q > 0) mà nội năng <b>không đổi</b>',()=>Qn>0&&A+Qn===0,'Nhận nhiệt bao nhiêu, khí thực hiện công bấy nhiêu.'],['làm nội năng <b>tăng dù khí bị làm lạnh</b> (Q < 0)',()=>Qn<0&&A+Qn>0,'Công nhận được lớn hơn nhiệt lượng truyền đi.']];
const bs={};for(const[k,t]of[['nen','Nén khí'],['gian','Cho giãn'],['ho','Hơ nóng'],['lanh','Làm lạnh']])bs[k]=button(t,()=>{if(!dg&&duoc(k))lam(k)});
function lam(k){dg={k,s:0,A,Qn,T:To,V:Vk}}
function xong(){const[a,q]=BD[dg.k];A=dg.A+a*E0;Qn=dg.Qn+q*E0;To=dg.T+E0*(a+q)/C;Vk=a?V(dg.V,dg.T,To):dg.V;cuoi=dg.k;dg=null}
let cuoi='',dat=false;button('Làm lại',()=>{if(dat)nv=(nv+1)%NV.length;dat=false;A=Qn=0;Vk=1;To=300;dg=null;cuoi=''});
for(const k of(Q.get('viec')||'').split(',').filter(k=>BD[k])){lam(k);xong()}if(Q.get('dang')){lam(Q.get('dang'));dg.s=.5}
start((W,H,dt,ui)=>{tg+=dt;let a=A,q=Qn;if(dg){dg.s+=ui/1.1;if(dg.s>=1)xong();if(dg){const[x,y]=BD[dg.k],s=ease(dg.s);a=dg.A+x*E0*s;q=dg.Qn+y*E0*s;To=dg.T+E0*(x+y)*s/C;Vk=x?V(dg.V,dg.T,To):dg.V}else{a=A;q=Qn}}
  const w=W>560,cw=w?W*.5:W*.52,xw=w?150:98,hs=H*(w?.66:.6),x=w?cw/2-xw/2:46,yb=H-(w?74:62),yt=yb-hs,py=yb-(hs-22)*Vk/1.8,k=dg&&dg.k,kt=(To-200)/220;
  // khí, hạt
  g.fillStyle=nhMau(kt,.28);g.fillRect(x,py,xw,yb-py);khi.buoc(dt,xw,yb-py,90*Math.sqrt(To/300));khi.ve(x,py,xw,yb-py,w?3.6:3,nhMau(kt,1));
  nhXi(x,yt,xw,hs,py,Math.max(14,py-yt-4));const xc=x+xw/2;
  if(k==='nen'||k==='gian'){const d=k==='nen'?1:-1,X=x+xw+24,y=(py+yt)/2+10;arrow(X,py-d*28,X,py+d*18,K.green,5);T(k==='nen'?'nhận công':'sinh công',X+(w?12:-4),py+(d>0?36:-42),{s:14,w:650,c:K.green,a:w?'left':'center',halo:true})}
  else if(k){for(const X of[x-3,x+xw+3]){box(X-8,py-27,16,9,2,'#b45309','#7c2d12',1.2)}if(w)T('chốt',x+xw+30,py-22,{s:13,c:K.org,w:650,halo:true})}
  const gy=H-5;if(k==='lanh'){const bw=xw+44;box(xc-bw/2,yb-8,bw,38,6,'rgba(125,190,240,.55)','#2563eb',1.6);for(let i=0;i<4;i++)box(xc-bw/2+8+i*(bw-30)/3,yb+6+(i%2)*4,15,14,3,'rgba(255,255,255,.85)','#60a5fa',1.2);T('nước đá',xc,yb+42,{s:13,c:K.blue,w:650})}else{for(const d of[-1,1])line([[xc+d*(xw/2+2),yb+3],[xc+d*(xw/2+12),gy]],'#64748b',4);nhDen(xc,gy,w?46:38,tg,k==='ho',w?26:20)}
  nhNhietKe(x-(w?34:25),yb-hs*.72,hs*.72,(To-180)/260);T(Math.round(To)+' K',x-(w?34:25)+(w?-2:2),yb-hs*.72-13,{s:14,min:13,w:700,c:K.org});
  // ba cột
  const gx=cw+(w?14:4),gw=W-gx-(w?20:2),m=Math.max(60,Math.abs(a),Math.abs(q),Math.abs(a+q)),y0=H*.5,ph=H*.5-(w?44:40),Y=v=>y0-clamp(v,-m*1.12,m*1.12)/m*ph*.86;
  for(const[i,[v,c,t,n]]of[[a,'#16a34a','A','công'],[q,'#ea580c','Q','nhiệt lượng'],[a+q,'#2563eb','ΔU','nội năng']].entries()){const bw=gw/3,X=gx+bw*(i+.5),ww=Math.min(54,bw*.62),r=Math.round(v);box(X-ww/2,Math.min(y0,Y(v)),ww,Math.abs(Y(v)-y0),2,c);if(i)T(i===1?'+':'=',X-bw/2,y0-ph-8,{s:20,w:700});T(t,X,y0-ph-8,{s:19,min:15,w:700,c});T((r>0?'+':'')+vn(r,0)+' J',X,r>=0?Y(v)-12:Y(v)+13,{s:15,min:13,w:700,halo:true});if(w)T(n,X,H-10,{s:13,min:11,c:K.mut})}
  line([[gx,y0],[gx+gw,y0]],K.line,2);
  for(const b in bs)bs[b].disabled=!!dg||!duoc(b);const N=NV[nv];if(!dg&&N[1]())dat=true;if(!dg&&!N[1]())dat=false;
  say(dat?`<p><span class="ok">Đạt.</span> ${N[2]} Bấm Làm lại để nhận thử thách khác.</p>`:`<p>${k||cuoi?BD[k||cuoi][2]:'Mỗi lần bấm, khí trao đổi 20 J.'} Thử thách: ${N[0]}.</p>`)
});
