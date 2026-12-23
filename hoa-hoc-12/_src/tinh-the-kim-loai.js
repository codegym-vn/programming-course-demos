/*{"title":"Bên trong một mẩu kim loại","height":520,"out":70,"label":"Ion dương kim loại ở nút mạng và electron tự do chuyển động xung quanh"}*/
let mode=pick(['k','d'],'k'),push=0,volt=true;const R=rng(5),E=Array.from({length:34},(_,i)=>{const a=R()*TAU,v=.12+.12*R();return{x:(i*.618)%1,y:(i*.381+.07)%1,u:Math.cos(a)*v,w:Math.sin(a)*v*1.5}});
// electron bay thẳng, dội ở mép; khi có điện áp thì trôi thêm theo một chiều
function move(dt,drift){E.forEach(e=>{e.x+=(e.u+drift)*dt;e.y+=e.w*dt;if(drift)e.x=(e.x+1)%1;else if(e.x<0||e.x>1){e.x=clamp(e.x,0,1);e.u=-e.u}if(e.y<0||e.y>1){e.y=clamp(e.y,0,1);e.w=-e.w}})}
seg('Thử làm gì?',[['k','Đẩy lệch lớp trên'],['d','Nối với nguồn điện']],mode,v=>{mode=v;sl.parentNode.style.display=v==='k'?'':'none';vo.box.style.display=v==='d'?'':'none';info()});
const sl=range('Lực đẩy',0,1,.01,0,v=>v?Math.round(v*100)+'%':'chưa đẩy',v=>{push=v;info()});
const vo=seg('Nguồn điện',[[1,'Nối'],[0,'Ngắt']],1,v=>{volt=!!v;info()});vo.box.style.display=mode==='d'?'':'none';sl.parentNode.style.display=mode==='k'?'':'none';
function info(){say(mode==='k'?(push<.35?'<p>Kéo thanh lực đẩy để so sánh tinh thể kim loại với tinh thể ion.</p>':push<.7?'<p>Trong tinh thể ion, các ion <b>cùng dấu</b> đang đến gần nhau và đẩy nhau.</p>':'<p><b>Kim loại:</b> lớp ion dương trượt đi nhưng vẫn nằm giữa các electron tự do, nên không tách rời. <b>Tinh thể ion:</b> vỡ ra.</p>')
 :volt?'<p>Electron tự do di chuyển thành dòng <b>từ cực âm về cực dương</b>. Ion dương chỉ dao động tại nút mạng.</p>':'<p>Chưa nối nguồn: electron chuyển động hỗn loạn theo mọi hướng, không tạo thành dòng.</p>')}info();
let t=0;
start((W,H,dt)=>{t+=dt;
 if(mode==='d'){const m=Math.max(44,58*U),x=m,w=W-2*m,y=H*.26,h=H*.66,n=Math.max(5,Math.round(w/(64*U+14))),ry=3,r=Math.min(w/n,h/ry)*.27;
  box(x,y,w,h,14,'#f0f3f7','#94a3b8',2);const wy=H*.1;
  line([[x,y+h/2],[x-m*.5,y+h/2],[x-m*.5,wy],[W/2-9,wy]],K.ink,2.5);line([[x+w,y+h/2],[x+w+m*.5,y+h/2],[x+w+m*.5,wy],[W/2+9,wy]],K.red,2.5);
  if(volt){line([[W/2-9,wy-8],[W/2-9,wy+8]],K.ink,7);line([[W/2+9,wy-15],[W/2+9,wy+15]],K.red,3)}else T('ngắt',W/2,wy,{s:13,c:K.mut});
  T('−',W/2-28,wy-11,{w:700,s:18});T('+',W/2+28,wy-11,{w:700,s:18,c:K.red});
  move(dt,volt?.13:0);const er=Math.max(5.5,6.5*U);E.slice(0,W<480?20:34).forEach(e=>electron(x+er+e.x*(w-2*er),y+er+e.y*(h-2*er),er));
  for(let i=0;i<n;i++)for(let j=0;j<ry;j++)ball(x+(i+.5)*w/n+Math.sin(t*9+i*3+j)*1.2,y+(j+.5)*h/ry+Math.cos(t*8+i+j*5)*1.2,r,'#fbd58a','+',K.ink);
  return}
 const gap=W*.05,w=(W-gap)/2,n=W<480?3:4,c=Math.min(w/(n+1.45),(H-30)/3.9),r=c*.4,top=H*.5-c*1.45;
 const sh=push*c,hit=clamp((push-.45)/.4,0,1);
 T('Kim loại',w/2,12,{w:700,s:16});T('Tinh thể ion',w+gap+w/2,12,{w:700,s:16});
 for(let k=0;k<2;k++){const ox=(k?w+gap:0)+(w-n*c-c*1.1)/2,lift=k?hit*c*.75:0;
  if(!k){g.globalAlpha=.9;box(ox-4+sh,top-6,n*c+8,c+7,[10,10,0,0],'#e4edfd');box(ox-4,top+c,n*c+8,c*2+6,[0,0,10,10],'#e4edfd');g.globalAlpha=1;move(dt,0);const er=Math.max(5,6*U);E.slice(0,n*5).forEach(e=>electron(ox+er+e.x*(n*c-2*er)+(e.y<.333?sh:0),top+e.y*3*c,er))}
  for(let j=0;j<3;j++)for(let i=0;i<n;i++){const up=j===0,x=ox+(i+.5)*c+(up?sh+lift*.15:0),y=top+(j+.5)*c-(up?lift:0)+(k?0:0),neg=k&&(i+j)%2;
   ball(x,y,k&&neg?r*1.08:r*.92,!k?'#fbd58a':neg?'#bfe8cb':'#fbd58a',neg?'−':'+',K.ink)}
  if(k&&hit>.15){g.globalAlpha=hit;const yy=top+c-lift*.5+lift*.02;for(let i=0;i<n;i++){const x=ox+(i+.9)*c;arrow(x,yy+2,x,yy-lift*.42-4,K.red,2)}g.globalAlpha=1}}
});
