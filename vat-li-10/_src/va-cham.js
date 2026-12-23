/*{"title":"Va chạm trên băng đệm khí","height":610,"out":66,"label":"Hai xe trên băng đệm khí trước và sau va chạm, cùng các cột động lượng và động năng"}*/
let kieu=Q.get('kieu')||'dh',xem=Q.get('xem')||'cot',m1=+(Q.get('m1')||.4),m2=+(Q.get('m2')||.2),v1=+(Q.get('v1')||.6),v2=+(Q.get('v2')||0),t=0,run=false,end=false,mo=false;
const LX=.12,LB=1.8,EX=.06,LC=.05,C1=.5,C2=1.3;// xe dài 12 cm, băng 1,8 m, tấm chắn sáng 5 cm, hai cổng
const half=(...r)=>r.forEach(e=>e.closest('.f').style.flex='1 1 130px'),show=(b,...r)=>r.forEach(e=>(e.closest('.f')||e).style.display=b?'':'none'),f1=v=>vn(v,1);
select('Kiểu tương tác',[['dh','Nảy đàn hồi'],['mem','Dính vào nhau'],['day','Đẩy nhau ra']],kieu,k=>{kieu=k;doi()});
seg('Xem',[['cot','Biểu đồ'],['do','Tự đo']],xem,k=>{xem=k;doi()});
const a1=range('Xe 1: m₁',.2,.6,.1,m1,v=>f1(v)+' kg',v=>{m1=v;moi()}),a2=range('Xe 2: m₂',.2,.6,.1,m2,v=>f1(v)+' kg',v=>{m2=v;moi()}),b1=range('v₁',.2,1,.1,v1,v=>f1(v)+' m/s',v=>{v1=v;moi()}),b2=range('v₂',-.8,0,.1,v2,v=>f1(v)+' m/s',v=>{v2=v;moi()});half(a1,a2,b1,b2);
button('Chạy',()=>{moi();run=true;if(!running)$('pause').click()},true);const bK=button('Đáp số',()=>mo=!mo);
function moi(){t=0;run=end=false;mo=false}function doi(){if(xem==='do'){v2=0;b2.put(0)}show(kieu!=='day',b1);show(kieu!=='day'&&xem==='cot',b2);show(xem==='do',bK);moi()}
const V=()=>kieu==='day'?[0,0]:[v1,v2];
function sau(){const[a,b]=V(),M=m1+m2;if(kieu==='mem'){const u=(m1*a+m2*b)/M;return[u,u]}if(kieu==='day'){const J=Math.sqrt(2*EX*m1*m2/M);return[-J/m1,J/m2]}return[((m1-m2)*a+2*m2*b)/M,((m2-m1)*b+2*m1*a)/M]}
// thời điểm tương tác: xe nhanh hơn xuất phát sát đầu băng
const XC=()=>xem==='do'&&kieu!=='day'?.9:.9,Tc=()=>{const[a,b]=V();if(kieu==='day')return .6;return .72/Math.max(a,-b,.2)};
function vt(q){const[a,b]=vt0(q),R=LB-LX/2;return[clamp(a,LX/2,Math.max(LX/2,R-(xem==='do'||1?LX:0))),clamp(b,LX*1.5,R)]}
function vt0(q){const[a,b]=V(),[c,d]=sau(),T=Tc(),u=Math.min(q,T),w=Math.max(0,q-T);return[XC()-LX/2-a*(T-u)+c*w,XC()+LX/2-b*(T-u)+d*w]}
// xe đã tới đầu băng (hoặc đứng yên) thì coi như xong; chế độ đo chờ cả hai xe qua cổng
const toi=(x,u)=>Math.abs(u)<.01||(u>0?x>LB-1.5*LX-.005:x<1.5*LX+.005),qua=(x,u)=>Math.abs(u)<.01||(u>0?x>C2+.08:x<C1-.08),
 het=q=>{if(q<Tc()+.3)return false;const[a,b]=vt(q),[c,d]=sau(),A=toi(a,c),B=toi(b,d);return xem==='do'?qua(a,c)&&qua(b,d)&&(A||B):(A&&Math.abs(c)>.01)||(B&&Math.abs(d)>.01)};doi();
function bd(q){return q>Tc()}
function tg(v){return Math.abs(v)<.01?null:LC/Math.abs(v)}
start((W,H,dt)=>{
  if(run){const[p,q]=vt(t),[c,d]=sau();t+=dt*(t>Tc()+.3&&xem==='do'&&(toi(p,c)||toi(q,d))?4:1);if(het(t)){run=false;end=true}}const wide=W>560,s=(W-16)/LB,X=x=>8+x*s,ty=xem==='do'?(wide?104:92):wide?84:70,[x1,x2]=vt(t),sa=bd(t),[u1,u2]=sa?sau():V(),k=LX*s;
  // băng đệm khí
  g.beginPath();g.moveTo(8,ty);g.lineTo(W-8,ty);g.lineTo(W-14,ty+16);g.lineTo(14,ty+16);g.closePath();g.fillStyle='#cbd5e1';g.fill();g.strokeStyle=K.line;g.lineWidth=1.5;g.stroke();for(let i=20;i<W-14;i+=13)ball(i,ty+6,1.3,'#64748b','','','#64748b');for(const i of[.12,.88])box(W*i-9,ty+16,18,10,2,'#94a3b8');
  if(xem==='do')for(const[c,n]of[[C1,'1'],[C2,'2']]){const x=X(c);line([[x-11,ty],[x-11,ty-58],[x+11,ty-58],[x+11,ty]],'#475569',4);const ch=[x1,x2].some(q=>Math.abs(q-c)<LC/2);ball(x,ty-58,4.5,ch?'#ef4444':'#fca5a5');T('Cổng '+n,x,ty-72,{s:12,min:11,c:K.mut})}
  const xe=(x,m,c,n)=>{const w=k-3,h=13+m*28,y=ty-3;box(X(x)-w/2,y-h,w,h,3,c,'rgba(31,41,55,.6)',1.5);T(n,X(x),y-h/2,{s:13,w:700,c:'#fff'});if(xem==='do'){const f=LC*s;box(X(x)-f/2,y-h-15,f,15,1,'#1f2937')}return y-h-(xem==='do'?24:13)};
  const y1=xe(x1,m1,'#2563eb','1'),y2=xe(x2,m2,'#c2410c','2');
  if(kieu==='dh'||kieu==='day'){const p=[],a=X(x1)+k/2-2,b=a+Math.min(13,Math.max(4,(x2-x1)*s-k+4));for(let i=0;i<=6;i++)p.push([lerp(a,b,i/6),ty-9+(i%2?3:-3)]);line(p,'#475569',1.4)}
  const kv=wide?70:44;if(xem==='cot'){const dinh=kieu==='mem'&&sa;if(!dinh)vec(X(x1),y1-2,u1*kv,0,K.blue,'v_1',{oy:-3});vec(dinh?(X(x1)+X(x2))/2:X(x2),(dinh?Math.min(y1,y2):y2)-2,u2*kv,0,K.blue,dinh?'v':'v_2',{oy:-3})}
  const y0=ty+34;
  if(xem==='cot'){const pa=V(),pb=sau(),R=[['Trước',pa,true],['Sau',pb,sa]],gw=(W-8)/2,md=Math.max(.3,...[pa,pb].flatMap(q=>[Math.abs(m1*q[0]),Math.abs(m2*q[1]),Math.abs(m1*q[0]+m2*q[1])]));
    R.forEach(([n,q,on],j)=>{const bx=j*gw+2,bh=H-y0-22;box(bx,y0,gw-4,bh,8,'#f8fafc','#e2e8f0',1.4);T(n+(kieu==='day'?' khi đẩy':' va chạm'),bx+gw/2-2,y0+13,{s:13,w:650});if(!on){T('chưa xảy ra',bx+gw/2-2,y0+bh/2,{s:13,c:K.mut});return}
      const a=[m1*q[0],m2*q[1],m1*q[0]+m2*q[1]],cx=bx+gw/2+(wide?0:4),sc=(gw/2-(wide?76:44))/md,rh=Math.min(56,(bh-52)/3),c=['#2563eb','#c2410c',K.vio];line([[cx,y0+26],[cx,y0+28+rh*3]],K.line,1.4);
      a.forEach((v,i)=>{const y=y0+29+i*rh,w=v*sc;box(Math.min(cx,cx+w),y,Math.max(1,Math.abs(w)),rh-8,1,c[i]);T(['p₁','p₂','tổng'][i],v<-.0005?cx+6:cx-6,y+rh/2-4,{a:v<-.0005?'left':'right',s:13,w:600});T(vn(Math.abs(v)<.0005?0:v,2),v<-.0005?cx+w-5:cx+w+5,y+rh/2-4,{a:v<-.0005?'right':'left',s:13,w:650,c:c[i]})});
      const E=m1*q[0]**2/2+m2*q[1]**2/2;T(`Động năng ${vn(E*1000,0)} mJ`,bx+gw/2-2,y0+rh*3+37,{s:13,w:600,c:K.green});});
    T('động lượng tính theo kg·m/s',W/2,H-9,{s:12,min:11,c:K.mut})}
  else{const q0=V(),q1=sau(),rows=[],w1=wide?110:66;const cong=(i,tr)=>{const v=(tr?q0:q1)[i];if(Math.abs(v)<.01)return'đứng yên';if(!tr&&!(end||(sa&&(v>0?vt(t)[i]>C2+.03:vt(t)[i]<C1-.03))))return'chưa qua';if(tr&&vt(t)[i]<C1+.03&&!sa)return'chưa qua';return vn(LC/Math.abs(v),3)+' s'};
    const cs=wide?[W*.18,W*.37,W*.56,W*.82]:[W*.13,W*.35,W*.58,W*.84],rh=Math.min(50,(H-y0-40)/3);box(2,y0,W-4,rh*3+8,8,'#f8fafc','#e2e8f0',1.4);['Xe','t trước','t sau','Cổng (sau)'].forEach((n,i)=>T(n,cs[i],y0+rh/2+2,{s:13,w:650,c:K.mut}));line([[10,y0+rh],[W-10,y0+rh]],'#cbd5e1',1.2);
    [0,1].forEach(i=>{const y=y0+rh*(i+1.5)+2,v=q1[i];T(`${i+1} (${f1([m1,m2][i])} kg)`,cs[0],y,{s:13,w:650,c:['#2563eb','#c2410c'][i]});T(cong(i,true),cs[1],y,{s:14});const c=cong(i,false);T(c,cs[2],y,{s:14});T(c.includes('s')&&c.includes(',')?(v>0?'2, đi sang phải':'1, đi sang trái'):'',cs[3],y,{s:wide?13:12,min:11})});
    T(mo&&end?`Tổng p: trước ${vn(m1*q0[0]+m2*q0[1],3)}, sau ${vn(Math.abs(m1*q1[0]+m2*q1[1])<5e-4?0:m1*q1[0]+m2*q1[1],3)} kg·m/s`:'Tấm chắn sáng rộng 5 cm, v = 5 cm : t',W/2,y0+rh*3+25,{s:14,w:mo&&end?700:500,c:mo&&end?K.vio:K.ink});if(bK)bK.disabled=!end}
  const[c1,c2]=sau(),mat=kieu==='mem';
  say(xem==='do'?(!end?`<p>${run?'Đồng hồ ghi thời gian mỗi tấm chắn sáng che cổng quang điện.':'Bấm Chạy để đo thời gian chắn cổng. Từ đó em tự tính vận tốc và tổng động lượng trước, sau.'}</p>`:`<p>Tính v = 0,05 : t cho từng xe, nhớ dấu âm nếu đi sang trái. Cộng các tích m·v rồi so trước với sau.</p>`)
   :!sa?`<p>${kieu==='day'?'Hai xe ép vào một lò xo rồi được thả ra.':'Đoán xem sau va chạm mỗi xe chạy hướng nào,'} ${kieu==='day'?'Bấm Chạy: xe nào chạy nhanh hơn?':'rồi bấm Chạy. Chiều dương sang phải.'}</p>`
   :kieu==='day'?`<p>Hai động lượng bằng nhau nhưng ngược chiều nên tổng vẫn bằng 0. Xe nhẹ hơn chạy nhanh hơn; động năng lấy từ lò xo.</p>`
   :mat?`<p>Hai xe dính vào nhau: tổng động lượng giữ nguyên, còn động năng giảm vì một phần biến thành nhiệt và năng lượng làm biến dạng.</p>`
   :`<p>Va chạm đàn hồi: cả tổng động lượng lẫn động năng đều giữ nguyên.${m1===m2&&!v2?' Hai xe nặng bằng nhau nên xe 1 dừng lại, trao hết vận tốc cho xe 2.':''}</p>`);
});
if(Q.has('t')){t=Tc()+ +Q.get('t');running=false;run=true;if(het(t)){run=false;end=true}if(Q.has('mo'))mo=true}
