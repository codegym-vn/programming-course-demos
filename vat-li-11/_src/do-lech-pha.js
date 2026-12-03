/*{"title":"Độ lệch pha","height":560,"out":86,"label":"Hai con lắc lò xo cùng chu kì dao động lệch pha nhau và hai đồ thị li độ chồng lên nhau"}*/
// A = 4 cm, T = 2 s; con lắc 1 có pha đầu 0, con lắc 2 có pha đầu d·π/12
let d=+(Q.get('d')||5),t=+(Q.get('t')||0),iv=0,da=Q.has('d');const A=4,Tk=2,TM=4,OR='#b45309';
const phaS=q=>{const k=(a,b)=>b?k(b,a%b):a,n=Math.abs(q),u=k(n,12)||1,a=n/u,b=12/u;return!n?'0':(q<0?'−':'')+(a===1?'':a)+'π'+(b===1?'':'/'+b)};
const NV=[[q=>q===6,'con lắc 2 sớm pha π/2 so với con lắc 1','Con lắc 2 sớm pha π/2: nó tới đỉnh trước đúng T/4 = 0,5 s.'],[q=>Math.abs(q)===12,'hai con lắc ngược pha','Ngược pha: li độ hai vật luôn trái dấu, hai đồ thị đối xứng qua trục t.'],[q=>q===-4,'con lắc 2 trễ pha π/3 so với con lắc 1','Trễ pha π/3 là 1/6 vòng, nên con lắc 2 tới đỉnh sau T/6 ≈ 0,33 s.'],[q=>q===0,'hai con lắc đồng pha','Đồng pha: hai vật luôn lên xuống cùng nhau, hai đồ thị trùng khít.']];
const r=range('Độ lệch pha của con lắc 2 so với con lắc 1',-12,12,1,d,v=>phaS(v)+' rad',v=>{d=v;da=true});
button('Nhiệm vụ khác',()=>{iv=(iv+1)%NV.length;da=false;r.put(d=2)});
function vat(X,Y,w,h,c1,c2,n){const q=g.createLinearGradient(X-w/2,0,X+w/2,0);q.addColorStop(0,c1);q.addColorStop(.4,'#fff');q.addColorStop(1,c1);box(X-w/2,Y-h/2,w,h,5,q,c2,1.8);T(n,X,Y+.5,{w:700,s:15,c:c2})}
start((W,H,dt)=>{t=(t+dt*.7)%TM;const wide=W>560,gx=wide?220:128,top=66,M=axes(gx,top,W-gx-20,H-top-14,{x:[0,TM,1],y:[-6,6,2],xl:'t (s)',yl:'x (cm)'}),w=TAU/Tk,ph=d*Math.PI/12,x1=s=>A*Math.cos(w*s),x2=s=>A*Math.cos(w*s+ph),c1=wide?58:26,c2=wide?132:72,mw=wide?40:30;
  ground(c1-mw/2-6,c2+mw/2+6,16,true);line([[c1-mw/2-6,M.Y(0)],[gx-24,M.Y(0)]],'#94a3b8',1.3,[4,4]);
  for(const[c,f,a,b,n]of[[c1,x1,'#bfdbfe',K.blue,'1'],[c2,x2,'#fed7aa',OR,'2']]){const y=M.Y(f(t));spring(c,17,c,y-15,wide?10:8,10);vat(c,y,mw,30,a,b,n)}
  plot(M,x1,0,TM,K.blue,2.6);plot(M,x2,0,TM,OR,2.6,[8,5]);line([[M.X(t),top],[M.X(t),H-14]],'#94a3b8',1.4);ball(M.X(t),M.Y(x1(t)),5.5,K.blue);ball(M.X(t),M.Y(x2(t)),5.5,OR);
  // khoảng thời gian lệch giữa hai đỉnh gần nhau
  const dT=Math.abs(d)/24*Tk,tp=Tk,tq=tp-ph/w;if(d&&dT*(M.X(1)-M.X(0))>14){const y=M.Y(5.1);for(const q of[tp,tq])line([[M.X(q),M.Y(4)],[M.X(q),y-4]],K.vio,1.3);line([[M.X(tp),y],[M.X(tq),y]],K.vio,2.4);T(`Δt = ${vn(dT,2)} s`,(M.X(tp)+M.X(tq))/2,y-11,{c:K.vio,w:650,s:13,halo:true})}
  const[f,nv,gt]=NV[iv],ai=!d?'Hai con lắc <b>đồng pha</b>: lên xuống cùng lúc.':Math.abs(d)===12?'Hai con lắc <b>ngược pha</b>: vật này ở biên trên thì vật kia ở biên dưới.':`Con lắc 2 <b>${d>0?'sớm':'trễ'} pha</b>: nó tới đỉnh ${d>0?'trước':'sau'} con lắc 1 là ${vn(dT,2)} s.`;
  say(f(d)&&da?`<p><span class="ok">Đạt.</span> ${gt} Thử nhiệm vụ khác.</p>`:`<p>Nhiệm vụ: kéo thanh trượt để <b>${nv}</b>.</p><p>${da?ai:'Con lắc nào tới đỉnh trước thì con lắc đó sớm pha.'}</p>`);
});
if(Q.has('t'))running=false;
