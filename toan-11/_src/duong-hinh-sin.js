/*{"title":"Đường hình sin vẽ ra từ đường tròn lượng giác","height":430,"out":50}*/
// lo, hi: phần đồ thị đã vẽ được
// Màn hình hẹp: chỉ vẽ một chu kì (từ −π đến π) để hình đủ lớn.
const PI=Math.PI,T=2*PI,one=innerWidth<480,E=one?PI:T;let x=+(Q.get('x')??0)*PI,lo=Math.min(x,0),hi=Math.max(x,0);
const go=v=>{x=clamp(v,-E,E);lo=Math.min(lo,x);hi=Math.max(hi,x);upd()};
const rx=range('x',one?-12:-24,one?12:24,Math.round(x/PI*12),v=>go(v*PI/12),()=>name(x));
const bq=button('Quay M',()=>{const a=x>=E-.01?-E:x,b=Math.min(E,a+T);if(a!==x)lo=hi=x=a;anim(5000*(b-a)/T,t=>{go(a+(b-a)*t);rx.put(Math.round(x/PI*12))})},true);
button('Vẽ lại',()=>{cancelAnimationFrame(rafId);x=lo=hi=0;rx.put(0);upd()});
function name(v){const n=Math.round(v/PI*12);if(!n)return'0';const g=gcd(Math.abs(n),12),a=Math.abs(n)/g,b=12/g;return(n<0?M:'')+(a>1?a:'')+'π'+(b>1?'/'+b:'')}
function upd(){const n=Math.round(x/PI*12),s=Math.sin(x),c=Math.cos(x);let t;
  if(!n&&hi-lo<.1)t='<b>Kéo điểm M quanh đường tròn.</b> Đoán trước: khi M lên tới chỗ cao nhất, đường cong đi tiếp thế nào?';
  else if(one&&hi-lo>T-.05)t='M đi đủ một vòng thì đường cong xong một nhịp, dài 2π: đó là một chu kì. Vòng sau lặp lại y hệt.';
  else if(hi-lo>2*T-.05)t='M đi đủ hai vòng thì đường cong có hai nhịp giống hệt nhau. Mỗi vòng dài 2π chính là một chu kì.';
  else if(Math.abs(Math.abs(s)-1)<.01)t=`M đang ở chỗ ${s>0?'cao nhất':'thấp nhất'} nên sin x = ${neg(Math.round(s))}. Đây là ${s>0?'đỉnh':'đáy'} của đường cong.`;
  else if(Math.abs(s)<.01)t=`M nằm trên trục hoành nên sin x = 0: đường cong cắt trục Ox.`;
  else t=`Khi x tăng, M đang <b>đi ${c>0?'lên':'xuống'}</b> nên đường cong cũng đi ${c>0?'lên':'xuống'}.`;
  say(`<p>${t}</p>`);redraw()}
start((W,H)=>{const m=W<480,r=Math.min(H/2-26,m?72:92),cy=H/2,cx=r+(m?5:14),gx=2*r+(m?20:46),gw=W-gx-(m?12:16),u=gw/(2*E),X=v=>gx+gw/2+v*u,Y=v=>cy-v*r;
  arrow(cx-r-4,cy,cx+r+(m?9:16),cy,C.mut,1.3);arrow(cx,cy+r+12,cx,cy-r-17,C.mut,1.3);circ(cx,cy,r,{c:C.ink});txt(cx-8,cy+11,'O',{s:12});
  for(const v of[-1,1])ln(X(-E),Y(v),X(E),Y(v),'#dfe4ec',1.2);for(let k=one?-2:-4;k<=(one?2:4);k++){const a=k*PI/2;ln(X(a),Y(1),X(a),Y(-1),'#eceff4',1)}
  arrow(X(-E)-4,cy,X(E)+8,cy,C.mut,1.3);arrow(X(0),Y(-1)+12,X(0),Y(1)-17,C.mut,1.3);txt(X(E)+(one?6:4),cy+13,'x',{i:1,s:14});txt(X(0)+11,Y(1)-14,'y',{i:1,s:14});
  if(one){txt(X(-PI)+20,cy-13,M+'π',{s:12,c:C.mut});txt(X(PI)-9,cy+13,'π',{s:12,c:C.mut})}else for(const k of[-2,-1,1,2])txt(X(k*PI)+(k%2?-11:k>0?-2:10),cy+(k===2?-13:13),name(k*PI),{s:m?12:13,c:C.mut});txt(X(0)-8,Y(1)+(m?9:-8),'1',{s:12,c:C.mut});txt(X(0)-11,Y(-1)+9,M+'1',{s:12,c:C.mut});
  let d='';for(let i=0;i<=200;i++){const v=lo+(hi-lo)*i/200;d+=(i?'L':'M')+X(v).toFixed(1)+' '+Y(Math.sin(v)).toFixed(1)}svg+=`<path d="${d}" fill="none" stroke="${C.blue}" stroke-width="3" stroke-linejoin="round"/>`;
  const px=cx+r*Math.cos(x),py=Y(Math.sin(x)),n=Math.max(2,Math.ceil(Math.abs(x)*12));d='';
  for(let i=0;i<=n;i++){const a=x*i/n,q=r*(.22+.05*Math.abs(a)/PI);d+=(i?'L':'M')+(cx+q*Math.cos(a)).toFixed(1)+' '+(cy-q*Math.sin(a)).toFixed(1)}svg+=`<path d="${d}" fill="none" stroke="${C.org}" stroke-width="2.4"/>`;
  ln(cx,cy,px,py,C.org,2);ln(px,py,X(x),py,C.red,1.4,'4 4');ln(px,cy,px,py,C.red,3.4);ln(X(x),cy,X(x),py,C.red,3.4);
  txt(Math.max(9,px+(Math.cos(x)<-.2?-13:13)),py-(Math.cos(x)<-.8?20:13),'M');
  const turn=(qx,qy)=>{let a=Math.atan2(cy-qy,qx-cx);a+=T*Math.round((x-a)/T);const v=Math.round(a/PI*12)/12*PI;cancelAnimationFrame(rafId);go(v);rx.put(Math.round(x/PI*12))};
  dot(X(x),py,C.red,6);grip(px,py,turn,C.red)});upd();
