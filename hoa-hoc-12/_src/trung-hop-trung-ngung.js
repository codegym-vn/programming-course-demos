/*{"title":"Trùng hợp và trùng ngưng","height":540,"out":74,"label":"Các monomer lần lượt nối vào mạch polymer"}*/
// n: số monomer đã đưa vào; p: tiến độ của lần nối đang chạy; cx: tâm khung nhìn (theo đơn vị mắt xích)
let k=pick(['h','n'],'h'),n=1,p=1,q=0,cx=0;
const reset=()=>{n=1;p=1;q=0;cx=0;info()};
seg('Phản ứng',[['h','Trùng hợp ethylene'],['n','Trùng ngưng tạo capron']],k,v=>{k=v;reset()});
button('Nối thêm 1 phân tử',()=>{q=Math.min(q+1,4)},true);button('Làm lại',reset);
function info(){say(k==='h'?`<p>Mạch gồm <b>${n}</b> phân tử ethylene. Phân tử nhỏ tách ra: <b>không có</b>.</p><p>${n>1?'Một liên kết của C=C mở ra, nhờ vậy mỗi carbon nối thêm được với phân tử bên cạnh.':'Mỗi phân tử ethylene có một liên kết đôi C=C.'}</p>`
 :`<p>Mạch gồm <b>${n}</b> phân tử 6-aminohexanoic acid. Tách ra: <b class="ca">${n-1} phân tử H₂O</b>.</p><p>${n>1?'OH của –COOH và H của –NH₂ tách ra thành nước, tạo liên kết –CO–NH–.':'Phân tử có sẵn hai nhóm chức: –NH₂ và –COOH.'}</p>`)}info();
start((W,H,_,dt)=>{if(p<1){p=Math.min(1,p+dt/(k==='h'?1.4:2.4));if(p===1)info()}else if(q){q--;n++;p=0}
 const e=ease(clamp(p/.45,0,1)),o=ease(clamp((p-.5)/.45,0,1)),u=k==='h'?Math.min(H*.2,W*.115):0;
 const F=clamp(W/34,13,19),font=()=>{g.font=`700 ${F}px system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif`;g.textBaseline='middle'};font();const m=s=>g.measureText(s).width,core='NH–[CH₂]₅–CO',cw=m(core),dw=m('–')+2,step=k==='h'?2*u:cw+dw;
 const vis=Math.max(1,Math.floor(W*.9/step));cx+=((n<=vis?(n-1)/2:n-1-(vis-1)/2)-cx)*(1-Math.exp(-dt*4));
 const X=j=>W/2+(j-cx)*step,y=H*.43;
 if(k==='h'){const r=u*.37,h=u*.23,top=[];
  for(let j=Math.max(0,n-vis-4);j<n;j++){const neu=j===n-1&&n>1,d=neu?(1-e)*W*.4+(1-o)*u*.7:0,x=X(j)-u/2+d,c1=[x,y],c2=[x+u,y],dbl=n===1?1:neu||n===2?1-o:0;
   line([c1,c2],K.ink,4);if(dbl>.01){g.globalAlpha=dbl;line([[x,y+9],[x+u,y+9]],K.red,4);g.globalAlpha=1}
   if(j>0){g.globalAlpha=neu?o:1;line([[X(j-1)+u/2,y],c1],neu&&p<1?K.red:K.ink,4);g.globalAlpha=1}
   if(n>1&&(j===0||j===n-1)){g.globalAlpha=n===2||neu?o:1;if(j===0)line([[x-u*.85,y],c1],K.mut,3,[4,6]);if(j===n-1)line([c2,[x+u*1.85,y]],K.mut,3,[4,6]);g.globalAlpha=1}
   for(const c of[c1,c2])for(const s of[-1,1])line([c,[c[0],y+s*u*.82]],K.ink,2.5);top.push(c1,c2)}
  for(const c of top){for(const s of[-1,1])ball(c[0],y+s*u*.82,h,'#fff','H');ball(c[0],y,r,'#4b5563','C','#fff')}
  T(n===1?'CH₂=CH₂':'(–CH₂–CH₂–)ₙ',W/2,H-16*U,{w:700,s:18});
 }else{const bh=F*2.4,tx=(s,x,c,a)=>{font();g.textAlign='left';g.globalAlpha=a;g.fillStyle=c;g.fillText(s,x,y);g.globalAlpha=1},oh=m('–OH'),hh=m('H–'),gap=oh+hh+8-dw;
  for(let j=Math.max(0,n-vis-3);j<n;j++){const neu=j===n-1&&n>1,d=neu?(1-e)*W*.45+(1-o)*gap:0,x=X(j)-cw/2+d;box(x-3,y-bh/2,cw+6,bh,7,j%2?'#dbe9fe':'#fdebc3');tx(core,x,K.ink,1);
   const L=j===0?1:neu?1-o:0,Rr=j===n-1?1:j===n-2?1-o:0;if(L)tx('H–',x-hh-2,K.red,L);if(Rr)tx('–OH',x+cw+2,K.red,Rr);if(j>0){const a=neu?o:1;if(a)tx('–',x-dw+1,K.ink,a)}}
  const pr=F*1.15,per=Math.floor((W-16)/(2*pr+5)),done=n-1-(p<1?1:0),slot=i=>8+pr+(i%per)*(2*pr+5);
  if(!done&&p===1)T('Nước tách ra sẽ xếp ở đây',8,H-pr-4,{a:'left',s:14,c:K.mut});
  for(let i=0;i<Math.min(done,per);i++)ball(slot(i),H-pr-3,pr,'#cfe6fb','H₂O',K.blue,K.blue);
  if(n>1&&o>0&&p<1){const x=(X(n-2)+X(n-1))/2;g.globalAlpha=Math.min(1,o*3);ball(lerp(x,slot(Math.min(done,per-1)),o*o),lerp(y,H-pr-3,o),pr,'#cfe6fb','H₂O',K.blue,K.blue);g.globalAlpha=1}}
},{noPause:true});
